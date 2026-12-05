/* ================= 全站个性化配置：只改这个文件 ================= */

export const siteConfig = {
  // 站点名称（左上角 Logo 文字与页脚）
  siteName: "Breezexing.xyz",
  // 站名手写体（可选值见 src/fonts.js 的 SITE_FONTS，写错自动回退 pacifico）：
  //   pacifico   圆润复古手写（默认）   dancing  优雅拉丁书法
  //   greatvibes 铜版体、花饰最多       lobster  复古粗体连字
  //   kaushan    笔刷手写、有动感       sacramento 细单线连笔、最轻盈
  //   caveat     随性铅笔手写
  siteFont: "greatvibes",
  // Logo 图标（可选）：留空 = 使用内置的「Z」徽章 SVG；
  // 填图片路径或 URL 即可整体替换（载入页、左上角、浏览器标签页 favicon 同步生效），
  // 例如 "/images/logo.png"（图片放 public/images/ 目录）或 "https://xxx.com/logo.png"
  logo: "",
  // 浏览器标签页标题
  pageTitle: "Breeze的主页",
  // 问候语（简介卡片大标题）
  greet: "Hello World!",
  // 一句话介绍（也是打字机轮换的第一句）
  desc: "欢迎来到我的个人主页，这里收录了我的博客与资源站。",
  // 打字机轮换标语：填多项则循环打字展示；只保留一项或删掉此项则固定显示 desc
  motto: [
    "记录、分享、创造。",
    "欢迎来到我的个人主页，这里收录了我的博客与资源站。",
    "山高自自有可行路，水深自有渡船人❤。",
  ],
  // 建站日期（页脚显示「本站已运行 N 天」）
  siteStart: "2026-01-01",
  // 署名（页脚版权显示的名字）
  author: "Breeze",
  // 署名链接（可选）：页脚署名会超链接到此地址，如你的主页仓库，留空则显示纯文字
  repo: "https://github.com/breeze1221/homepage",
  // 鼠标特效：自定义圆点光标 + 移动/点击涟漪
  clickEffect: true,
  // 卡片 3D 倾联动效：鼠标悬停（触屏按住）卡片时 3D 倾斜 + 微放大 + 光泽跟随，
  // 同时作用于主页/面板卡片与音乐全屏播放器封面；false = 关闭（回退纯悬停描边）
  cardTilt: true,
  // 天气城市（可选）：留空 = 按访客 IP 自动定位（uapis 接口，可精确到县级）；
  // 填城市 adcode 可固定显示该城市，如 "410100" 郑州。
  // adcode 查询：https://lbs.amap.com/api/webservice/download
  weatherCity: "",
  // 背景（可选）：留空 = 默认动态极光渐变。两种用法：
  //  1. 静态图：把图片放到 public/images/background.jpg 即自动生效，无需配置
  //  2. 随机壁纸 API：填接口地址，每次打开页面随机换一张，主源失败自动走 bgFallbacks
  // 实测可用（2026-09，国内边缘节点，webp 小图，响应均 <0.8s）：
  //     "https://t.alcy.cc/fj"             （风景横版）
  //     "https://t.alcy.cc/ycy"            （二次元自适应，自动区分横竖屏）
  //     "https://t.alcy.cc/pc"             （桌面横版）/ "mp" 手机竖版 / "ys" 原神
  //     "https://wp.upx8.com/api.php?category=nature" （10 分类：nature/anime/game/city…）
  //     "https://uapis.cn/api/v1/random/image?category=landscape" （landscape/acg/anime）
  bgApi: "https://imgbed.breezexing.xyz/file/1793338739301_earth.png",
  // 壁纸是否每次访问都重新拉取：
  //   false（默认）：请求永远命中同一个 URL，配合服务端 Cache-Control 走浏览器缓存，
  //                 回访时首屏几乎不花下载时间（固定图请用 false）。
  //   true：每次加一个随机 query 绕过缓存，随机壁纸 API 用这个（每次换一张）。
  bgRandom: false,
  // 随机壁纸降级链（仅 bgApi 为远程接口时生效）：主源失败依次重试，全部失败回退极光渐变。
  // 以下均实测存活且 <1s（2026-09）
  bgFallbacks: [
    "https://wp.upx8.com/api.php?category=nature",
    "https://uapis.cn/api/v1/random/image?category=acg",
    "https://www.loliapi.com/acg/",
  ],

  /* ---------- 博客更新卡 ---------- */
  // 你的博客 RSS 完整地址，例如 "https://blog.example.com/rss.xml"。
  // 前端固定请求同源 `/blog-rss`，由函数 `api/blog-rss.mjs` 代为转发
  // （本地开发 / 预览由 vite.config.js 读这个值配代理）。
  // 留空 = 不发请求，博客卡显示下方 siteLinks 里 icon 为 blog 的地址作为兜底；
  // 不想要这张卡就把 homeCards.blog 设成 false。
  blogRss: "",

  /* ---------- 主页卡片开关 ---------- */
  // false = 隐藏对应卡片
  homeCards: {
    greet: true, // 欢迎卡（问候语/打字机文案见上方 greet/desc/motto）
    blog: true, // 博客更新卡
    hitokoto: true, // 一言卡
    clock: true, // 时间卡
    weather: true, // 天气卡（城市见 weatherCity）
    siteLinks: true, // 网站列表卡（内容见下方 siteLinks）
  },

  /* ---------- 「探索更多」面板（点击左上角 Logo 进入） ---------- */
  // 面板卡片排列：数组顺序 = 面板内排列顺序；删掉某项 = 隐藏该卡
  // 可选值：food 今天吃什么 / news 新闻 / hotlist 热榜 / music 音乐 / epic 限免 / history 历史上的今天 /
  //         monitor 站点监控 / github GitHub
  // 注：github 卡需同时配置 githubUser，music 卡需同时配置 musicPlaylist，
  //     monitor 卡跟随下方 siteLinks 网站列表，为空自动隐藏
  // 点击进入二级「探索更多」面板时，鼠标位置会绽开一朵小烟花并冒一句提示；
  // 这里是提示文案池（依次轮播），留空数组则只放烟花不显示提示
  panelTips: ["🎆 欢迎来到探索面板", "🎵 卡片里有全屏播放器", "💡 再点右上角「返回」回来"],
  panelCards: ["food", "hotlist", "music", "epic", "history", "monitor"],
  // GitHub 用户名（GitHub 卡展示 Followers / Repos 数据；不把 github 加进 panelCards 就不显示）
  githubUser: "breeze1221",
  // 音乐平台：netease 网易云 / tencent QQ 音乐
  musicServer: "netease",
  // 网易云歌单 ID，从歌单地址 playlist?id=xxx 获取
  musicPlaylist: "601947159",
  // 自定义网易云兼容 API（提供 /playlist/detail、/song/url、/lyric）
  musicApiBase: "https://musicapi.breezexing.xyz",
  // ── 播放直链来源 ────────────────────────────────
  //   "meting"（默认）：走公共 Meting 接口，开箱即用，不依赖任何额外部署。
  //   "proxy"：走本仓库自带的 serverless 解析（api/ + lib/，跟主页一起部署在 Vercel）——
  //            在 sources/ 里放洛雪自定义源脚本，或配 SOURCE_URLS 指向在线脚本；
  //            前端调同源的 /api/url，不需要额外域名/证书/CORS；解析不到自动降级回 Meting。
  musicSource: "meting",
  // 音质：128k / 320k / flac / flac24bit
  musicQuality: "320k",
  // 站点监控卡（monitor）：跟随下方 siteLinks 的全部网站，无需单独维护。
  // 访客浏览器直连探测，显示连通状态与响应耗时，60 秒自动刷新。
  get siteMonitors() {
    return siteLinks.map(({ name, url }) => ({ name, url }));
  },
  // 热榜平台与顺序（hotlist 卡），可用 key：
  //   weibo 微博 / bilibili B站 / v2ex V2EX / ithome IT之家 / hellogithub HelloGitHub
  //   zhihu 知乎 / juejin 掘金 / sspai 少数派
  hotPlatforms: ["weibo", "bilibili", "v2ex", "ithome", "hellogithub"],
};

/* 外域同源代理（Vercel rewrites；本地由 vite server/preview proxy 提供），
   解决浏览器跨域限制：音乐卡高清封面走网易云官方搜索接口 */

// 社交链接
// icon 可选：github / mail / bilibili / telegram / qq / rss
export const socialLinks = [
  {
    name: "GitHub",
    icon: "github",
    tip: "去 GitHub 看看",
    url: "https://github.com/breeze1221",
  },
  {
    name: "Email",
    icon: "mail",
    tip: "来封邮件吧",
    url: "mailto:me@example.com",
  },
];

// 网站列表（展示在右侧「网站列表」卡片中）
// icon 可选：blog / link / image / notebook / qr-code / newspaper / activity / globe / wrench / book-search
//           toolbox / lightbulb / message-square / analytics / hard-drive / layout-grid
//           home / sparkles / file-text / package / gamepad
//           cloud-search / cloud-zap / image-random / music-app / audio-wave / calendar-check
export const siteLinks = [
  {
    name: "博客",
    desc: "blog.breezexing.xyz",
    icon: "blog",
    url: "https://blog.breezexing.xyz/",
  },
  {
    name: "导航",
    desc: "nav.breezexing.xyz",
    icon: "link",
    url: "https://nav.breezexing.xyz/",
  },
  {
    name: "动态音乐",
    desc: "folia.breezexing.xyz",
    icon: "music-note",
    url: "https://folia.breezexing.xyz/",
  },
  {
    name: "笔记",
    desc: "notes.breezexing.xyz",
    icon: "notebook",
    url: "https://notes.breezexing.xyz/",
  },
  {
    name: "二维码生成",
    desc: "qrcode.breezexing.xyz",
    icon: "qr-code",
    url: "https://qrcode.breezexing.xyz/",
  },
  {
    name: "新闻热点",
    desc: "news.breezexing.xyz",
    icon: "newspaper",
    url: "https://news.breezexing.xyz/",
  },
  {
    name: "小游戏",
    desc: "game.breezexing.xyz",
    icon: "gamepad",
    url: "https://game.breezexing.xyz/",
  },
  {
    name: "站点检测",
    desc: "status.breezexing.xyz",
    icon: "activity",
    url: "https://status.breezexing.xyz/",
  },
  {
    name: "IP查询",
    desc: "ip.breezexing.xyz",
    icon: "globe",
    url: "https://ip.breezexing.xyz/",
  },
  {
    name: "IT工具",
    desc: "ittools.breezexing.xyz",
    icon: "wrench",
    url: "https://ittools.breezexing.xyz/",
  },
  {
    name: "小说搜索",
    desc: "novel.breezexing.xyz",
    icon: "book-search",
    url: "https://novel.breezexing.xyz/",
  },
  {
    name: "网盘搜索",
    desc: "pansou.breezexing.xyz",
    icon: "cloud-search",
    url: "https://pansou.breezexing.xyz/",
  },
  {
    name: "工具宝箱",
    desc: "tools.breezexing.xyz",
    icon: "toolbox",
    url: "https://tools.breezexing.xyz/",
  },
  {
    name: "理想页",
    desc: "idea.breezexing.xyz",
    icon: "lightbulb",
    url: "https://idea.breezexing.xyz/",
  },
  {
    name: "评论页",
    desc: "waline.breezexing.xyz",
    icon: "message-square",
    url: "https://waline.breezexing.xyz/",
  },
  {
    name: "博客站点检测",
    desc: "umami.breezexing.xyz",
    icon: "analytics",
    url: "https://umami.breezexing.xyz/",
  },
  {
    name: "云盘",
    desc: "cloud.breezexing.xyz",
    icon: "hard-drive",
    url: "https://cloud.breezexing.xyz/",
  },
  {
    name: "起始页",
    desc: "tab.breezexing.xyz",
    icon: "layout-grid",
    url: "https://tab.breezexing.xyz/",
  },
  {
    name: "签到控制台",
    desc: "qiandao.breezexing.xyz",
    icon: "calendar-check",
    url: "https://qiandao.breezexing.xyz/",
  },
  {
    name: "图床",
    desc: "imgbed.breezexing.xyz",
    icon: "image",
    url: "https://imgbed.breezexing.xyz/",
  },
  {
    name: "随机图 API",
    desc: "imgapi.breezexing.xyz",
    icon: "image-random",
    url: "https://imgapi.breezexing.xyz/",
  },
  {
    name: "酷狗音乐 API",
    desc: "kgmusic.breezexing.xyz",
    icon: "music-app",
    url: "https://kgmusic.breezexing.xyz/",
  },
  {
    name: "网易云音乐 API",
    desc: "musicapi.breezexing.xyz",
    icon: "audio-wave",
    url: "https://musicapi.breezexing.xyz/",
  },
  {
    name: "CDN 加速",
    desc: "cdn.breezexing.xyz",
    icon: "cloud-zap",
    url: "https://cdn.breezexing.xyz/",
  },
  {
    name: "Web主页",
    desc: "web.breezexing.xyz",
    icon: "home",
    url: "https://web.breezexing.xyz/",
  },
  {
    name: "闪念笔记",
    desc: "blinko.breezexing.xyz",
    icon: "sparkles",
    url: "https://blinko.breezexing.xyz/",
  },
  {
    name: "PDF工具",
    desc: "pdf.breezexing.xyz",
    icon: "file-text",
    url: "https://pdf.breezexing.xyz/",
  },
  {
    name: "文件快递柜",
    desc: "filecode.breezexing.xyz",
    icon: "package",
    url: "https://filecode.breezexing.xyz/",
  },
  // 想加更多站点？照着上面的格式复制一份即可，例如：
  // { name: "导航站", desc: "nav.example.com", icon: "star", url: "https://nav.example.com/" },
];
