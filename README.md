# 阿鱼的世界 · 提灯入海 V5.7

[打开 V5.7 预览](https://ayu-world-v563.kayrashuai1900.chatgpt.site/) · [回到 PR #1](https://github.com/kayrashuai1900-alt/ayu-world/pull/1)

沿着小红鱼的路线走进爱 AI 电影院、浪漫游戏厅、奇思妙想工具房和阿鱼的家。游戏小屋在河街，书房在家里。告别、上岸后，可以收下一张带当天日期的海面。

## 直接走访

| 地方 | 链接参数 |
| --- | --- |
| 爱 AI 电影院 | `?walk=cinema` |
| 第四季第四集 | `?walk=cinema&episode=S4E04` |
| 浪漫游戏厅和游戏小屋 | `?walk=street`、`?walk=cabin` |
| 奇思妙想工具房 | `?walk=workshop` |
| 阿鱼的家、书房 | `?walk=home`、`?walk=study` |
| 写信预览 | `?walk=letter` |

点「提灯入海」或向下滚动。点站名、瓶子或礁岛进屋，按 Esc 可关掉当前图层。用方向键或 Page Up、Page Down 逐站浏览。

进书房，翻开桌上的经历书，或点 DJI 疆小喵公仔和稿纸。原稿可单独保存。影院有四季手记、四十集概要和每集的「看完聊聊」。写信、留言均未接入公开提交服务。

## 湖边的小屋（备用站）

**[进入湖边的小屋](https://kayrashuai1900-alt.github.io/ayu-world/lake/)**

[ayu.thinkinggyro.com](https://ayu.thinkinggyro.com/) 的备用地址，文件在 [lake/](lake/)。主站打不开时，从这里进。备用站不能寄信，也不能和 AI 阿鱼聊天，短片要从主站读取。

## 本地打开

下载当前分支，解压后用浏览器打开 `index.html`。也可以在仓库根目录启动本地预览。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

访问 [本地预览](http://127.0.0.1:8000/)。网页无需构建，短片和外部游戏需要联网。仅本地联调时可用 `?localTalk=1` 启用已安装的讨论服务。

## 内容与代码

- [配置](assets/config.js) 维护游戏、工具和外链。苏七镇毛毡版地址留空时不会借用 2D 版的二维码。
- [海面和旅程](assets/ocean.js) 管理入海、站点、访问历史、上岸和明信片。[场景镜头](assets/space.js) 负责不同屏幕上的取景。
- [放映与游戏](assets/play.js)、[四季文案](assets/film-notes.js)、[讨论](assets/talk53.js)。
- [书房与工具房](assets/cabinet.js)、[求求和 DJI 疆小喵](assets/story.html)、[阿鱼的家与写信](assets/hearth.js)。
- 七份主样式按区域维护。独立阅读页只加载自己的 story.css。

《阿鱼的好朋友克劳德》为同人创作，角色形象灵感来自 Claude，与 Anthropic 无关联。

[查看 V5.1 书房、游戏厅、苏七镇和放映厅的双端截图](docs/v5.1/README.md) · [V5.0.1 走查存档](docs/v5/README.md)
