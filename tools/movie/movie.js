/* little-surprises · tools/movie/movie.js */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);

  // A movie's id is its English (or first available) title plus year, so the
  // watch log survives language switches and small config edits.
  const idOf = (m) => `${LS.pick(m.title, "en")}|${m.year || ""}`;

  const state = { mood: null, current: null, rating: false };
  let current;
  let wired = false;

  LS.start((ctx) => {
    const { cfg, ui, t, esc } = ctx;
    const moods = (cfg.movie.moods || []).filter((m) => m && m.id);
    const movies = (cfg.movie.movies || []).filter((m) => m && m.title);
    if (state.mood && !moods.some((m) => m.id === state.mood)) state.mood = null;

    document.title = ui("movie.toolName");
    $("home").setAttribute("aria-label", ui("common.home"));
    $("title").textContent = ui("movie.toolName");
    $("moodLabel").textContent = ui("movie.mood");
    $("logLabel").textContent = ui("movie.log");
    $("reset").textContent = ui("movie.reset");

    const getLog = () => {
      const v = LS.storage.get("watched", {});
      return v && typeof v === "object" && !Array.isArray(v) ? v : {};
    };

    function renderMoods() {
      $("moods").innerHTML = moods
        .map(
          (m) => `<button type="button" class="mood" data-mood="${esc(m.id)}" aria-pressed="${m.id === state.mood}">
            <span class="emoji" aria-hidden="true">${esc(m.emoji || "🎬")}</span>${esc(t(m.label))}</button>`,
        )
        .join("");
    }

    function draw() {
      const log = getLog();
      const pool = movies.filter((m) => (!state.mood || m.mood === state.mood) && !log[idOf(m)] && m !== state.current);
      const fallback = movies.filter((m) => (!state.mood || m.mood === state.mood) && !log[idOf(m)]);
      const list = pool.length ? pool : fallback;
      state.current = list.length ? list[Math.floor(Math.random() * list.length)] : null;
      state.rating = false;
      renderStage();
    }

    function renderStage() {
      const m = state.current;
      if (!state.mood) {
        $("stage").innerHTML = "";
        return;
      }
      if (!m) {
        $("stage").innerHTML = `<p class="empty">${esc(ui("movie.allWatched"))}</p>`;
        return;
      }
      const mood = moods.find((x) => x.id === m.mood);
      const film = `<article class="film">
          <div class="main">
            <p class="kicker">${esc(ui("movie.ticket"))}</p>
            <h3>${esc(t(m.title))}</h3>
            <p class="meta">${[m.year, mood && t(mood.label)].filter(Boolean).map(esc).join(" · ")}</p>
            <p class="note">${esc(t(m.note))}</p>
          </div>
          <div class="stub" aria-hidden="true">${esc((mood && mood.emoji) || "🎬")}</div>
        </article>`;
      const controls = state.rating
        ? `<p class="label rate-label">${esc(ui("movie.rate"))}</p>
           <div class="stars">${[1, 2, 3, 4, 5]
             .map(
               (n) => `<button type="button" data-star="${n}" aria-label="${esc(ui("movie.stars", { n }))}">★</button>`,
             )
             .join("")}</div>`
        : `<div class="row-btns">
             <button type="button" class="btn ghost" id="another">${esc(ui("movie.another"))}</button>
             <button type="button" class="btn" id="watched">${esc(ui("movie.watched"))}</button>
           </div>`;
      $("stage").innerHTML = film + controls;
    }

    function renderLog() {
      const log = getLog();
      const rows = Object.entries(log)
        .map(([id, v]) => {
          const m = movies.find((x) => idOf(x) === id);
          return { title: m ? t(m.title) : id.split("|")[0], stars: v.stars || 0, at: v.at || 0 };
        })
        .sort((a, b) => b.at - a.at);
      $("log").hidden = !rows.length;
      $("logList").innerHTML = rows
        .map((r) => `<li><span>${esc(r.title)}</span><span>${"★".repeat(r.stars)}</span></li>`)
        .join("");
    }

    function rate(n) {
      const log = getLog();
      log[idOf(state.current)] = { stars: n, at: Date.now() };
      LS.storage.set("watched", log);
      state.current = null;
      state.rating = false;
      renderLog();
      draw();
    }

    current = { draw, renderMoods, renderStage, renderLog, rate, ctx };
    if (!wired) {
      wired = true;
      $("moods").addEventListener("click", (e) => {
        const b = e.target.closest("button[data-mood]");
        if (!b) return;
        state.mood = b.dataset.mood;
        state.current = null;
        current.renderMoods();
        current.draw();
      });
      $("stage").addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.id === "another") current.draw();
        else if (b.id === "watched") {
          state.rating = true;
          current.renderStage();
          const first = $("stage").querySelector("[data-star]");
          if (first) first.focus();
        } else if (b.dataset.star) current.rate(Number(b.dataset.star));
      });
      $("reset").addEventListener("click", () => {
        if (!window.confirm(current.ctx.ui("movie.confirmReset"))) return;
        LS.storage.remove("watched");
        current.renderLog();
        current.draw();
      });
    }

    renderMoods();
    renderStage();
    renderLog();
  });
})();
