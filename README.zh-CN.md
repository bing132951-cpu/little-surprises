# little-surprises

**送给另一半的小网页。改一个文件，发一个链接。**

[English](README.md) · 中文 · [日本語](README.ja.md)

一组可以自己定制、发给喜欢的人的小网页：

- **点餐**：一家只接待 TA 一个人的「餐厅」。TA 点菜、留言，下单后出一张小票发给你，然后你下厨。
- **选片器**：选一个心情，抽一部今晚一起看的电影，看完打分，慢慢攒成你们的观影记录。

以后还会加更多（倒数日历、约会抽签、回忆地图……），欢迎提点子。

| 首页                      | 点餐（日语）               | 小票                         | 选片器                       |
| ------------------------- | -------------------------- | ---------------------------- | ---------------------------- |
| ![首页](docs/home-zh.jpg) | ![点餐](docs/order-ja.jpg) | ![小票](docs/receipt-en.jpg) | ![选片器](docs/movie-zh.jpg) |

## 特点

- **只改一个文件**：名字、菜单、片单都在 `config.js` 里，不用碰代码。
- **不用构建、不要服务器、不用注册**：纯 HTML、CSS、JavaScript，双击 `index.html` 就能打开。
- **隐私优先**：不联网、不统计、不加载任何第三方脚本。点过的单、打过的分只存在对方自己的浏览器里。
- **中日英三语**：每个页面都能切换语言，你写的内容也可以分语言写。
- **能让 AI 帮你改**：`skill/SKILL.md` 教 Claude、Codex 这类编程 AI 帮你填好 `config.js`。

## 快速开始（约 5 分钟，不用写代码）

1. 点右上角 **Fork**，复制一份到自己的账号（需要免费的 GitHub 账号）。
2. 在你的仓库里打开 **`config.js`**，点铅笔图标，改文字：
   - `site.title`：首页标题；
   - `order.shopName`、`order.tabs`：店名和菜单；
   - `movie.movies`：想一起看的电影。

   改完点 **Commit changes**。

3. 打开 **Settings → Pages**，在「Build and deployment」里选 **Deploy from a branch**，分支选 **main**，文件夹选 **/ (root)**，点 **Save**。
4. 等一分钟左右，网页地址是 `https://<你的用户名>.github.io/little-surprises/`，把它发给 TA。

想先试试？下载 ZIP 解压，双击 `index.html` 就行。

> **隐私提醒**：GitHub Pages 的网页是公开的，拿到链接的人都能打开。住址、电话这类不想让陌生人看到的内容，不要写进 `config.js`。

## 怎么改 `config.js`

任何文字都可以直接写，也可以分语言写：

```js
shopName: "小李食堂",
// 或者
shopName: { zh: "小李食堂", ja: "リー食堂", en: "Lee's Kitchen" },
```

缺了某种语言时，按「当前语言 → 英语 → 中文 → 日语」的顺序找替代。

| 设置                             | 作用                                                                       |
| -------------------------------- | -------------------------------------------------------------------------- |
| `site.language`                  | `"auto"` 跟随浏览器；也可以固定成 `"zh"`、`"ja"`、`"en"`                   |
| `site.theme`                     | `"shokudo"`（暖色食堂）、`"sakura"`（樱花粉）、`"night"`（深色）           |
| `order.tabs`                     | 菜单分栏，每栏有 `title`、`note` 和 `dishes`（`name`、`desc`，可选 `tag`） |
| `order.when`                     | 「想什么时候吃」的选项                                                     |
| `order.currency`、`order.total`  | 每道菜的价格和小票合计（比如写「一个拥抱」）                               |
| `movie.moods`                    | 心情按钮：`id`、`emoji`、`label`                                           |
| `movie.movies`                   | `title`、`year`、`mood`（填上面某个心情的 id）、`note`                     |
| `order.enabled`、`movie.enabled` | 设成 `false` 就不显示这个工具                                              |

写错或者删掉某一项时，页面会用默认值，不会白屏。`config.js` 整个缺失或主题名写错时，浏览器控制台里还会有提示。

**菜单小提示**：写菜单前，先把对方的过敏和忌口记下来。

## 让 AI 帮你做

如果你用 Claude Code、Codex 之类的编程 AI，让它读 [`skill/SKILL.md`](skill/SKILL.md)，再说「帮我给女朋友做一个 little-surprises 页面」。它会先问你对方的喜好，再填好 `config.js`。情话、留言它会留给你自己写。

## 开发

```bash
npm install
npm run check   # Prettier、ESLint、html-validate、单元测试
```

想加新工具或新翻译，见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可证

[MIT](LICENSE)。示例配置里的电影只用了片名，不含海报等受版权保护的素材。
