# 阿鱼的世界 · 提灯入海 V5.0.1

> 不想用 AI 写游戏的产品经理，不是好学生。

从海边出发，跟着提灯的访客潜入海里。沿途经过放映厅、苏七镇、游戏厅、书房和工具间，最后到阿鱼的房间敲敲门，再回到海面。

[查看 V5.0.1 双端截图、录屏和走查记录](docs/v5/README.md)

## 体验

V5.0.1 在 PR #1 的分支上。下载本分支后打开 `index.html`，或按下方步骤本地预览。[公开站点](https://kayrashuai1900-alt.github.io/ayu-world/)跟随已发布的版本。

点「提灯入海」或向下滚动一次。每次滑动到下一站门口，反方向可回上一站。点瓶子、所在礁岛或站名进屋。顶部导航入海后展开，右上角波纹随时收放。海浪声默认打开，受浏览器限制时首次点击、轻触或按键后开始播放。可点声波图标静音。

工具墙上已挂有[果冻 Logo](assets/tools/jelly.html)、[纯色封面](assets/tools/cover.html)和[股票工具](assets/tools/stocks.html)。三个文件在点击时独立加载，也能单独打开。桌沿的铜把手收着布局调节器和简版封面。股票工具使用临时会话，关闭或刷新前请自行导出需要的数据。

选一集短片，或在游戏厅墙上挑一盒卡带、坐下来一起玩。苏七镇的 2D 入口直接展示正确的二维码，电脑试玩保持竖屏比例。阿鱼的房间可以拖动镜头或选择视角，电视和书架会先发出邀请，再决定是否过去。到家时，阿鱼会根据刚才的经历打招呼。最近一次互动和观看的集数存在当前标签页的 sessionStorage 里。人物使用预先写好的台词。

键盘支持方向键 ↑ ↓ 和 Page Up、Page Down 逐站浏览，Home、End 前往开头和结尾，Esc 关闭当前窗口。

## 增加游戏和工具

配置集中在 [assets/config.js](assets/config.js)。

- 游戏厅的 `games` 数组中，每个游戏使用独立的 `id`、中英文 `title` 和 `url`。可选填 `images`（assets 里的真实画面文件名）、`duration` 和 `controls`。选择卡带后电视改放这个游戏，二维码由对应 URL 生成。没有链接的卡带会显示待上架。捏捏乐的卡带已经预留。
- 苏七镇仍独立一站。将毛毡版的真实 URL 填入 `town.felt` 后，毛毡版详情会显示自己的二维码。
- 新工具 HTML 放入 `assets/tools/`，在 `tools` 添加 `id`、中英文 `title`、短名称 `label` 和 `file`。图标可用 `image`（assets 下的文件名），也可复用现有的 `icon`（0–2）。工具会自动排在墙上的下一个位置。工具需要弹窗时可设置 `popups: true`。已接入主页消息协议的工具可设 `bridge: true`，在加载完成及按 Escape 时分别通过 `postMessage` 通知主页 `ayuTool: 'ready'` 和 `ayuTool: 'escape'`；一般独立 HTML 可以沿用浏览器加载事件。每个工具仍可独立打开。

## 本地打开

下载当前分支，解压后用浏览器打开 `index.html`。也可以在仓库根目录启动本地预览。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

访问 [本地预览](http://127.0.0.1:8000/)。网页无需构建。影片、外部游戏等在线内容需要联网，放映厅的 40 张封面随站保存。写信功能只在正式域名寄出，本地和 GitHub Pages 预览时可以复制信件。

## 代码导览

| 文件 | 用途 |
| --- | --- |
| [index.html](index.html) | 站点入口与导航 |
| [assets/config.js](assets/config.js) | 版本号与在线内容地址 |
| [assets/ocean.js](assets/ocean.js)、[assets/ocean.css](assets/ocean.css)、[assets/tide.css](assets/tide.css) | 下潜、鱼的游动、进出各站与返回海面 |
| [assets/paint/](assets/paint/) | 礁岛、海岸和天空的预渲染图层 |
| [assets/space.js](assets/space.js)、[assets/space.css](assets/space.css) | 室内镜头、全屏场景和交互提示 |
| [assets/play.js](assets/play.js)、[assets/projection.css](assets/projection.css) | 放映厅、苏七镇与游戏厅 |
| [assets/cabinet.js](assets/cabinet.js) | 书房与工具间 |
| [assets/hearth.js](assets/hearth.js) | 阿鱼的房间、名片与写信 |
| [assets/sound.js](assets/sound.js) | 用 Web Audio 合成的海浪声和旋律 |

《阿鱼和小克》为同人创作，角色形象灵感来自 Claude，与 Anthropic 无关联。
