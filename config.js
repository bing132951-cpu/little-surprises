/* ============================================================
 *  little-surprises · config.js
 *  This is the ONLY file you need to edit.
 *  这是唯一需要改的文件。 / 編集するのはこのファイルだけです。
 *
 *  Any text can be a plain string:      "Hello"
 *  or one string per language:          { zh: "你好", ja: "こんにちは", en: "Hello" }
 *  Missing languages fall back: current → en → zh → ja.
 *  Delete a field and the page uses a sensible default instead of breaking.
 * ============================================================ */
window.LS_CONFIG = {
  site: {
    // Shown on the home page and in the browser tab.
    title: { zh: "给你的小惊喜", ja: "きみへのちいさなサプライズ", en: "Little surprises for you" },
    // Who made it (optional). e.g. "Leo"
    from: "",
    // "auto" follows the visitor's browser. Or force "zh", "ja", "en".
    language: "auto",
    // "shokudo" (warm diner) · "sakura" (soft pink) · "night" (dark)
    theme: "shokudo",
  },

  /* ---------- Tool 1: Order (点餐 / 注文) ---------- */
  order: {
    enabled: true,
    // Big letters at the top. Short names look best (2–6 characters).
    shopName: { zh: "小厨房", ja: "おうち食堂", en: "Home Kitchen" },
    tagline: { zh: "本店只接待一位客人", ja: "お客さまは、きみひとりだけ", en: "Table for one: you" },
    // The round stamp in the corner. Keep it very short.
    stamp: { zh: "用心做", ja: "手作り", en: "Home made" },
    hours: {
      zh: "营业时间：你饿了就开门",
      ja: "営業時間：きみのお腹がすいたら",
      en: "Open whenever you're hungry",
    },
    // Shown as the price of every dish.
    currency: { zh: "¥0", ja: "¥0", en: "$0" },
    // Shown as the total on the receipt.
    total: { zh: "一个拥抱", ja: "ハグひとつ", en: "One hug" },
    footer: {
      zh: "截图或复制小票发给厨师",
      ja: "スクショするか、コピーしてシェフに送ってね",
      en: "Screenshot or copy this and send it to the chef",
    },
    // Menu tabs. Add, remove or rename freely.
    // Tip: write allergies and dislikes down before you plan the menu.
    tabs: [
      {
        title: { zh: "快手菜", ja: "すぐできる", en: "Quick bites" },
        note: { zh: "二十分钟上桌", ja: "20分でお出しします", en: "Ready in 20 minutes" },
        dishes: [
          {
            name: { zh: "番茄炒蛋饭", ja: "トマたま丼", en: "Tomato & egg rice" },
            desc: {
              zh: "酸甜的番茄配嫩滑的鸡蛋，盖在热米饭上。",
              ja: "甘酸っぱいトマトとふわふわ卵を、あつあつご飯にのせて。",
              en: "Sweet-sour tomato and soft scrambled egg over hot rice.",
            },
          },
          {
            name: { zh: "照烧鸡腿饭", ja: "照り焼きチキン丼", en: "Teriyaki chicken bowl" },
            desc: {
              zh: "鸡腿煎到焦香，照烧汁收得亮亮的。",
              ja: "皮はパリッと、照り焼きソースはつやつやに。",
              en: "Crispy chicken thigh in a glossy teriyaki glaze.",
            },
            tag: { zh: "推荐", ja: "おすすめ", en: "Pick" },
          },
          {
            name: { zh: "热可可", ja: "ホットココア", en: "Hot cocoa" },
            desc: {
              zh: "加一颗棉花糖。",
              ja: "マシュマロをひとつ浮かべて。",
              en: "With one marshmallow on top.",
            },
          },
        ],
      },
      {
        title: { zh: "周末大餐", ja: "週末のごちそう", en: "Weekend feast" },
        note: { zh: "值得等的那种", ja: "待つ価値あり", en: "Worth the wait" },
        dishes: [
          {
            name: { zh: "在家烤肉", ja: "おうち焼肉", en: "Home BBQ" },
            desc: {
              zh: "铁板烤肉和蔬菜，蘸料管够。",
              ja: "ホットプレートで肉と野菜を。タレはたっぷり。",
              en: "Grilled meat and veggies on a hot plate, plenty of sauce.",
            },
            tag: { zh: "招牌", ja: "看板メニュー", en: "Signature" },
          },
          {
            name: { zh: "手作披萨", ja: "手作りピザ", en: "Homemade pizza" },
            desc: {
              zh: "薄底，芝士拉丝，配料你来定。",
              ja: "薄い生地にとろけるチーズ。トッピングはきみが決めて。",
              en: "Thin crust, stretchy cheese, toppings of your choice.",
            },
          },
          {
            name: { zh: "电影夜零食拼盘", ja: "映画ナイトのおやつプレート", en: "Movie night snack plate" },
            desc: {
              zh: "爆米花和你爱吃的零食，配今晚的电影。",
              ja: "ポップコーンと好きなお菓子。今夜の映画といっしょに。",
              en: "Popcorn and your favorite snacks for tonight's movie.",
            },
          },
        ],
      },
    ],
    // Choices for "when do you want it?"
    when: [
      { zh: "今晚", ja: "今夜", en: "Tonight" },
      { zh: "这周末", ja: "今週末", en: "This weekend" },
      { zh: "你说了算", ja: "おまかせ", en: "Your call" },
    ],
  },

  /* ---------- Tool 2: Movie picker (选片器 / 映画ガチャ) ---------- */
  movie: {
    enabled: true,
    moods: [
      { id: "scream", emoji: "😱", label: { zh: "想尖叫", ja: "ゾクゾクしたい", en: "Scare me" } },
      { id: "think", emoji: "🌀", label: { zh: "想烧脑", ja: "頭を使いたい", en: "Make me think" } },
      { id: "cozy", emoji: "☕", label: { zh: "想放松", ja: "ほっこりしたい", en: "Something cozy" } },
    ],
    // mood must match one of the ids above.
    movies: [
      {
        mood: "scream",
        year: 2013,
        title: { zh: "招魂", ja: "死霊館", en: "The Conjuring" },
        note: {
          zh: "老房子、灵异事件，经典吓人片。",
          ja: "古い家で起きる怪奇現象。定番のホラー。",
          en: "A haunted farmhouse. A modern classic.",
        },
      },
      {
        mood: "scream",
        year: 2017,
        title: { zh: "逃出绝命镇", ja: "ゲット・アウト", en: "Get Out" },
        note: {
          zh: "见女友父母那天，一切都不太对劲。",
          ja: "恋人の実家を訪ねたら、何かがおかしい。",
          en: "Meeting the girlfriend's parents goes very wrong.",
        },
      },
      {
        mood: "scream",
        year: 2018,
        title: { zh: "寂静之地", ja: "クワイエット・プレイス", en: "A Quiet Place" },
        note: { zh: "发出一点声音就会被发现。", ja: "音を立てたら、見つかる。", en: "Make a sound and they find you." },
      },
      {
        mood: "scream",
        year: 1998,
        title: { zh: "午夜凶铃", ja: "リング", en: "Ringu" },
        note: {
          zh: "看了那盘录像带，七天后……",
          ja: "あのビデオを見たら、7日後に……",
          en: "Watch the tape, and seven days later…",
        },
      },
      {
        mood: "think",
        year: 2010,
        title: { zh: "盗梦空间", ja: "インセプション", en: "Inception" },
        note: {
          zh: "在梦里的梦里偷一个想法。",
          ja: "夢の中の夢で、アイデアを盗む。",
          en: "Stealing an idea inside a dream inside a dream.",
        },
      },
      {
        mood: "think",
        year: 2014,
        title: { zh: "星际穿越", ja: "インターステラー", en: "Interstellar" },
        note: {
          zh: "穿过虫洞，为人类找新家园。",
          ja: "ワームホールの先に、人類の新しい故郷を探す。",
          en: "Through a wormhole to find humanity a new home.",
        },
      },
      {
        mood: "think",
        year: 2016,
        title: { zh: "降临", ja: "メッセージ", en: "Arrival" },
        note: {
          zh: "语言学家试着听懂外星人。",
          ja: "言語学者が、異星人の言葉を解き明かす。",
          en: "A linguist learns to talk to aliens.",
        },
      },
      {
        mood: "think",
        year: 1999,
        title: { zh: "黑客帝国", ja: "マトリックス", en: "The Matrix" },
        note: { zh: "红药丸还是蓝药丸？", ja: "赤いピルか、青いピルか。", en: "Red pill or blue pill?" },
      },
      {
        mood: "cozy",
        year: 2016,
        title: { zh: "你的名字。", ja: "君の名は。", en: "Your Name." },
        note: {
          zh: "两个陌生人在梦里互换了身体。",
          ja: "夢の中で入れ替わる、見知らぬふたり。",
          en: "Two strangers swap bodies in their dreams.",
        },
      },
      {
        mood: "cozy",
        year: 2016,
        title: { zh: "爱乐之城", ja: "ラ・ラ・ランド", en: "La La Land" },
        note: {
          zh: "洛杉矶、爵士乐和梦想。",
          ja: "ロサンゼルス、ジャズ、そして夢。",
          en: "Los Angeles, jazz and big dreams.",
        },
      },
      {
        mood: "cozy",
        year: 2001,
        title: { zh: "千与千寻", ja: "千と千尋の神隠し", en: "Spirited Away" },
        note: {
          zh: "误入神灵的世界，在汤屋打工。",
          ja: "神々の世界に迷い込み、湯屋で働くことに。",
          en: "Lost in a spirit world, working at a bathhouse.",
        },
      },
      {
        mood: "cozy",
        year: 2013,
        title: { zh: "时空恋旅人", ja: "アバウト・タイム〜愛おしい時間について〜", en: "About Time" },
        note: {
          zh: "能回到过去的人，学会珍惜今天。",
          ja: "過去に戻れる青年が、今日を大切に生きることを学ぶ。",
          en: "A man who can time travel learns to love today.",
        },
      },
    ],
  },
};
