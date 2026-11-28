/* little-surprises · tools/order/order.js */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const CJK = /[぀-ヿ㐀-鿿]/;

  // State survives language switches; dishes are keyed by position, not by name.
  const state = { tab: 0, when: 0, qty: {} };
  let lastText = "";
  let wired = false;
  let current;

  LS.start((ctx) => {
    const { cfg, ui, t, esc } = ctx;
    const o = cfg.order;
    const tabs = (o.tabs || []).filter((tab) => tab && Array.isArray(tab.dishes));
    if (state.tab >= tabs.length) state.tab = 0;

    document.title = t(o.shopName) || ui("order.toolName");
    $("home").setAttribute("aria-label", ui("common.home"));

    // Shop header: one sign per character for short CJK names, one sign otherwise.
    const name = t(o.shopName);
    const parts = name.length <= 6 && CJK.test(name) ? [...name] : [name];
    $("shopName").innerHTML = parts.map((c) => `<span>${esc(c)}</span>`).join("");
    $("tagline").textContent = t(o.tagline);
    $("hours").textContent = t(o.hours);
    const stamp = t(o.stamp);
    $("stamp").hidden = !stamp;
    $("stamp").textContent = stamp;

    $("tabs").innerHTML = tabs
      .map(
        (tab, i) =>
          `<button type="button" role="tab" data-tab="${i}" aria-selected="${i === state.tab}">${esc(t(tab.title))}</button>`,
      )
      .join("");
    $("tabs").hidden = tabs.length < 2;

    function renderMenu() {
      const tab = tabs[state.tab];
      $("tabnote").textContent = tab ? t(tab.note) : "";
      $("menu").innerHTML = tab
        ? tab.dishes
            .map((d, i) => {
              const key = `${state.tab}:${i}`;
              const n = state.qty[key] || 0;
              const dname = esc(t(d.name));
              return `<div class="card dish">
                <h3>${dname}${t(d.tag) ? `<span class="tag">${esc(t(d.tag))}</span>` : ""}</h3>
                <div class="qty">
                  ${
                    n
                      ? `<button type="button" data-dec="${key}" aria-label="${esc(ui("order.remove"))}: ${dname}">−</button><output>${n}</output>`
                      : ""
                  }
                  <button type="button" class="add" data-inc="${key}" aria-label="${esc(ui("order.add"))}: ${dname}">+</button>
                </div>
                <p>${esc(t(d.desc))}</p>
              </div>`;
            })
            .join("")
        : "";
      const total = Object.values(state.qty).reduce((a, b) => a + b, 0);
      $("submit").disabled = !total;
      $("submit").textContent = total ? ui("order.submit", { n: total }) : ui("order.empty");
    }

    const whenList = o.when || [];
    if (state.when >= whenList.length) state.when = 0;
    function renderWhen() {
      $("when").innerHTML = whenList
        .map(
          (w, i) =>
            `<button type="button" class="chip" data-when="${i}" aria-pressed="${i === state.when}">${esc(t(w))}</button>`,
        )
        .join("");
    }
    $("whenLabel").textContent = ui("order.when");
    $("whenLabel").parentElement.hidden = !whenList.length;
    $("memoLabel").textContent = ui("order.memo");
    $("memo").placeholder = ui("order.memoPlaceholder");
    $("historyLabel").textContent = ui("order.history");
    $("copy").textContent = ui("order.copy");
    $("close").textContent = ui("order.again");

    function renderHistory() {
      const h = LS.storage.get("orders", []);
      const list = Array.isArray(h) ? h : [];
      $("history").hidden = !list.length;
      $("historyList").innerHTML = list
        .slice(-5)
        .reverse()
        .map((x) => `<li>No.${esc(x.no)} · ${esc(x.date)} · ${esc((x.items || []).join(", "))}</li>`)
        .join("");
    }

    function submit() {
      const history = LS.storage.get("orders", []);
      const list = Array.isArray(history) ? history : [];
      const no = String(list.length + 1).padStart(3, "0");
      const now = new Date();
      const date = now.toLocaleString(document.documentElement.lang, {
        month: "numeric",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      const items = [];
      for (const [key, n] of Object.entries(state.qty)) {
        if (!n) continue;
        const [ti, di] = key.split(":").map(Number);
        const dish = tabs[ti] && tabs[ti].dishes[di];
        if (dish) items.push(n > 1 ? `${t(dish.name)} ×${n}` : t(dish.name));
      }
      const when = t(whenList[state.when]);
      const memo = $("memo").value.trim();
      list.push({ no, date, items });
      LS.storage.set("orders", list.slice(-50));

      const price = esc(t(o.currency));
      $("ticket").innerHTML = `
        <div class="center"><h2 id="ticketTitle">${esc(name)}</h2><span class="small">${esc(t(o.tagline))}</span></div>
        <div class="redstamp">${esc(ui("order.accepted"))}</div>
        <hr>
        <div class="row"><span>${esc(ui("order.ticketNo"))}</span><span class="big">No.${no}</span></div>
        <div class="row"><span>${esc(ui("order.ticketTime"))}</span><span>${esc(date)}</span></div>
        ${when ? `<div class="row"><span>${esc(ui("order.ticketWhen"))}</span><span>${esc(when)}</span></div>` : ""}
        <hr>
        ${items.map((i) => `<div class="row"><span>${esc(i)}</span><span>${price}</span></div>`).join("")}
        ${t(o.total) ? `<hr><div class="row"><span>${esc(ui("order.ticketTotal"))}</span><span>${esc(t(o.total))}</span></div>` : ""}
        ${memo ? `<hr><div>${esc(ui("order.ticketMemo"))}: ${esc(memo)}</div>` : ""}
        ${t(o.footer) ? `<hr><div class="center small">${esc(t(o.footer))}</div>` : ""}`;
      lastText = [
        `【${name} No.${no}】`,
        items.join(", "),
        when && `${ui("order.ticketWhen")}: ${when}`,
        memo && `${ui("order.ticketMemo")}: ${memo}`,
        t(o.total) && `${ui("order.ticketTotal")}: ${t(o.total)}`,
      ]
        .filter(Boolean)
        .join("\n");
      $("overlay").classList.add("show");
      $("copy").focus();
      state.qty = {};
      $("memo").value = "";
      renderMenu();
      renderHistory();
    }

    // Event listeners are attached once; render functions are re-bound per language.
    current = { renderMenu, renderWhen, submit, ctx };
    if (!wired) {
      wired = true;
      $("tabs").addEventListener("click", (e) => {
        const b = e.target.closest("button[data-tab]");
        if (!b) return;
        state.tab = Number(b.dataset.tab);
        $("tabs")
          .querySelectorAll("button")
          .forEach((x) => x.setAttribute("aria-selected", String(x === b)));
        current.renderMenu();
      });
      $("menu").addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.inc) state.qty[b.dataset.inc] = (state.qty[b.dataset.inc] || 0) + 1;
        if (b.dataset.dec) state.qty[b.dataset.dec] = Math.max(0, (state.qty[b.dataset.dec] || 0) - 1);
        current.renderMenu();
      });
      $("when").addEventListener("click", (e) => {
        const b = e.target.closest("button[data-when]");
        if (!b) return;
        state.when = Number(b.dataset.when);
        current.renderWhen();
      });
      $("submit").addEventListener("click", () => current.submit());
      $("close").addEventListener("click", () => $("overlay").classList.remove("show"));
      $("overlay").addEventListener("keydown", (e) => {
        if (e.key === "Escape") $("overlay").classList.remove("show");
      });
      $("copy").addEventListener("click", async () => {
        const ok = await LS.copyText(lastText);
        current.ctx.toast(ok ? current.ctx.ui("common.copied") : current.ctx.ui("common.copyFailed"));
      });
    }

    renderMenu();
    renderWhen();
    renderHistory();
  });
})();
