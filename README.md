# 阿鱼的世界 · 提灯入海 V4.4

> 不想用 AI 写游戏的产品经理，不是好学生。

从海边出发，跟着提灯的访客潜入海里。沿途经过放映厅、苏七镇、游戏房、书房和工具间，最后到阿鱼的房间敲敲门，再回到海面。

[查看 V4.4 双端截图和帧率记录](docs/v4.4/README.md)

## 体验

V4.4 在 PR #1 的分支上。下载本分支后打开 `index.html`，或按下方步骤本地预览。[公开站点](https://kayrashuai1900-alt.github.io/ayu-world/)跟随已发布的版本。

点「提灯入海」或向下滚动一次。每次滑动到下一站门口，反方向可回上一站。点瓶子或站名进屋。顶部导航入海后展开，右上角波纹随时收放。海浪声默认打开，受浏览器限制时首次点击、轻触或按键后开始播放。可点声波图标静音。

工具间从左到右是[果冻 Logo](assets/tools/jelly.html)、[纯色封面](assets/tools/cover.html)和[股票工具](assets/tools/stocks.html)。三个文件在点击时独立加载，也能单独打开。桌沿的铜把手收着布局调节器和简版封面。股票工具使用临时会话，关闭或刷新前请自行导出需要的数据。

选一集短片，或者在游戏房坐下。到家时，阿鱼会根据刚才的经历打招呼。最近一次互动和观看的集数存在当前标签页的 sessionStorage 里。人物使用预先写好的台词。

键盘支持方向键 ↑ ↓ 和 Page Up、Page Down 逐站浏览，Home、End 前往开头和结尾，Esc 关闭当前窗口。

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
| [assets/play.js](assets/play.js)、[assets/projection.css](assets/projection.css) | 放映厅、苏七镇与游戏房 |
| [assets/cabinet.js](assets/cabinet.js) | 书房与工具间 |
| [assets/hearth.js](assets/hearth.js) | 阿鱼的房间、名片与写信 |
| [assets/sound.js](assets/sound.js) | 用 Web Audio 合成的海浪声和旋律 |

《阿鱼和小克》为同人创作，角色形象灵感来自 Claude，与 Anthropic 无关联。
