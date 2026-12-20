# 阿鱼的世界 · 提灯入海 V4.2

> 我是阿鱼，和 AI 一起做游戏、产品和短片。<br>
> 我把作品装进漂流瓶，留了一只给你。

从海边出发，跟着提灯的访客潜入海里。沿途经过放映厅、苏七镇、游戏房、书房和工具间，最后到阿鱼的房间敲敲门。

## 体验

**[进入阿鱼的世界](https://kayrashuai1900-alt.github.io/ayu-world/)**

用鼠标滚轮、触控板或手指向下滑，在感兴趣的地方点开瓶子。左上角能打开海浪声，点击时钟可以切换四种光线。海边的「赶时间？」可以直接打开名片。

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
| [assets/ocean.js](assets/ocean.js)、[assets/ocean.css](assets/ocean.css) | 下潜、鱼的游动、进出各站与返回海面 |
| [assets/paint/](assets/paint/) | 礁岛、海岸和天空的预渲染图层 |
| [assets/play.js](assets/play.js) | 放映厅、苏七镇与游戏房 |
| [assets/cabinet.js](assets/cabinet.js) | 书房与工具间 |
| [assets/hearth.js](assets/hearth.js) | 阿鱼的房间、名片与写信 |
| [assets/sound.js](assets/sound.js) | 用 Web Audio 合成的海浪声和旋律 |

《阿鱼和小克》为同人创作，角色形象灵感来自 Claude，与 Anthropic 无关联。
