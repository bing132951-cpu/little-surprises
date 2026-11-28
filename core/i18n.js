/* little-surprises · core/i18n.js
 * Interface text in Chinese, Japanese and English.
 * Content (menus, movies, names) lives in config.js, not here.
 */
(function (root) {
  "use strict";

  const STRINGS = {
    common: {
      langName: { zh: "中文", ja: "日本語", en: "English" },
      language: { zh: "语言", ja: "言語", en: "Language" },
      home: { zh: "首页", ja: "ホーム", en: "Home" },
      copied: { zh: "已复制", ja: "コピーしました", en: "Copied" },
      copyFailed: {
        zh: "复制不了，截图也可以",
        ja: "コピーできませんでした。スクリーンショットでも大丈夫です",
        en: "Couldn't copy. A screenshot works too",
      },
      close: { zh: "关闭", ja: "閉じる", en: "Close" },
      privacy: {
        zh: "这个页面不联网、不收集任何数据，记录只存在你自己的浏览器里。",
        ja: "このページは外部との通信を行わず、データも収集しません。記録はあなたのブラウザにだけ保存されます。",
        en: "This page makes no network requests and collects no data. Your records stay in your own browser.",
      },
    },
    home: {
      intro: {
        zh: "一些只做给你的小东西。",
        ja: "あなたのためだけに作った、小さなものたち。",
        en: "A few little things, made just for you.",
      },
      open: { zh: "打开", ja: "ひらく", en: "Open" },
    },
    order: {
      toolName: { zh: "点餐", ja: "注文", en: "Order" },
      toolDesc: {
        zh: "从专属菜单里点菜，下单后出一张小票。",
        ja: "専用メニューから注文すると、レシートが出てきます。",
        en: "Order from a menu made for you and get a receipt.",
      },
      add: { zh: "加一份", ja: "ひとつ追加", en: "Add one" },
      remove: { zh: "减一份", ja: "ひとつ減らす", en: "Remove one" },
      when: { zh: "想什么时候吃？", ja: "いつ食べたい？", en: "When do you want it?" },
      memo: {
        zh: "给厨师留言（口味、想加的）",
        ja: "シェフへのひとこと（味の好み・追加したいもの）",
        en: "Note to the chef (taste, extras)",
      },
      memoPlaceholder: { zh: "比如：多放点酱", ja: "例：ソース多めで", en: "e.g. extra sauce, please" },
      empty: { zh: "还没点菜", ja: "まだ選んでいません", en: "Nothing ordered yet" },
      submit: { zh: "下单（{n} 份）", ja: "注文する（{n}点）", en: "Place order ({n})" },
      ticketNo: { zh: "单号", ja: "伝票番号", en: "Order" },
      ticketTime: { zh: "下单", ja: "注文日時", en: "Placed" },
      ticketWhen: { zh: "开饭", ja: "お届け", en: "Serve" },
      ticketTotal: { zh: "合计", ja: "合計", en: "Total" },
      ticketMemo: { zh: "留言", ja: "メモ", en: "Note" },
      accepted: { zh: "已接单", ja: "受付済", en: "Accepted" },
      copy: {
        zh: "复制小票，发给厨师",
        ja: "レシートをコピー",
        en: "Copy receipt to send to the chef",
      },
      again: { zh: "继续逛逛", ja: "メニューに戻る", en: "Back to menu" },
      history: { zh: "点过的单", ja: "これまでの注文", en: "Past orders" },
    },
    movie: {
      toolName: { zh: "选片器", ja: "映画ガチャ", en: "Movie picker" },
      toolDesc: {
        zh: "选一个心情，抽一部今晚一起看的电影。",
        ja: "気分を選んで、今夜いっしょに観る映画を引こう。",
        en: "Pick a mood and draw tonight's movie.",
      },
      mood: { zh: "今晚的心情？", ja: "今夜の気分は？", en: "Tonight's mood?" },
      draw: { zh: "抽一部", ja: "引く", en: "Draw" },
      another: { zh: "换一部", ja: "別のにする", en: "Another one" },
      watched: { zh: "看完了，打个分", ja: "観た！採点する", en: "Seen it · rate" },
      rate: { zh: "给几颗星？", ja: "星いくつ？", en: "How many stars?" },
      stars: { zh: "{n} 颗星", ja: "星{n}つ", en: "{n} stars" },
      allWatched: {
        zh: "这个心情的片子都看完了，换个心情吧。",
        ja: "この気分の映画は全部観たよ。別の気分を選んでね。",
        en: "You've watched them all for this mood. Try another mood.",
      },
      log: { zh: "看过的", ja: "観た映画", en: "Watched" },
      reset: { zh: "清空记录", ja: "記録を消す", en: "Clear history" },
      confirmReset: { zh: "确定清空看过的记录？", ja: "観た記録を消しますか？", en: "Clear your watch history?" },
      ticket: { zh: "今晚放映", ja: "今夜の上映", en: "Now showing" },
    },
  };

  root.LS = root.LS || {};
  root.LS.STRINGS = STRINGS;
})(typeof window !== "undefined" ? window : globalThis);
