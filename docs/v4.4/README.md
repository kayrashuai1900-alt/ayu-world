# 《阿鱼的世界》V4.4

从海边向下滑一次，到放映厅门口。第五次下滑来到工具间。点瓶子进屋，点墙上的挂件使用工具。也可以用下方箭头或键盘逐站走。

## 这一版的变化

- 海面只留波纹开关，入海后自动展开导航。海浪声默认开启，若浏览器限制自动播放，先轻触、点击或按键。手动静音后进出房间仍保持静音。
- 识别滚轮、触控板的惯性和手机滑动。一次手势只走一站，可中途反向。到阿鱼家时停在门前，进屋由访客决定。房间、影片、弹窗和工具里的滚动不会推动海景。
- 入口常显站名、箭头与制作时间，悬停或键盘聚焦再读一句话。收短下潜提示和告别选项，保留原名片和对话内容。
- 增加果冻红鱼、配色扇和行情图三个挂件，按需加载三个完整工具。工具内点击左上角返回，或用右上角在新标签页独立打开。若浏览器报告的内嵌尺寸与窗口严重不符，点击居中的挂件即可独立打开。原有布局调节器、简版封面收在桌沿铜把手里。

## 使用和检查

- 组装前检查了三份 HTML 及股票工具内嵌页面，未发现预置密钥、私人账户或个人持仓。工具在独立的沙箱内运行，只向主页通知就绪或返回。两个生成器已用实际导出的 PNG 核对。
- 股票为开源临时版。当前空白页提供手工录入和导入备份，选股池使用 2026-11-06 静态快照。工具本身不接入作者的券商账户。关闭或刷新会清空临时输入。在线行情与自带密钥的可选功能需要网络，本次未校验服务返回，未提交个人数据。工具信息不构成投资建议。
- 用 1440 × 900 桌面和 390 × 844 手机模拟检查了导航、逐站前进、返回、尾站停留、进出工具间和重新开始。使用 Web Audio 分析节点验证有声音信号，另在 Chrome 里核对了 390 宽高分屏布局。测试时浏览器与模拟窗口使用相同像素倍率。手机真机手感及实际听感未测。

## 帧率抽测

| 环境 | 海里连续滚动 | 放映厅转胶片 |
| --- | ---: | ---: |
| 电脑 1440 × 900 | 59.47 FPS | 59.84 FPS |
| 手机模拟 390 × 844 | 58.94 FPS | 59.84 FPS |

在无头 Chrome 159 中开启正常动画，CPU 降速 4 倍。沿用上版方式，脚本在 7.5 秒内连续滚过整段海景，进入放映厅后连续 6 秒向胶片派发滚轮事件。每项单次采样，按 requestAnimationFrame 回调间隔计算。逐站手势单独测试。

## 每站门口

[电脑六站](desktop-sea.jpg) · [手机六站](mobile-sea.jpg)

## 双端画面

点击查看原图。

| 场景 | 电脑 | 手机 |
| --- | --- | --- |
| 海边 | [![电脑 · 海边](desktop/01-shore.jpg)](desktop/01-shore.jpg) | [<img src="mobile/01-shore.jpg" alt="手机 · 海边" width="185">](mobile/01-shore.jpg) |
| 入海 | [![电脑 · 入海](desktop/02-dive.jpg)](desktop/02-dive.jpg) | [<img src="mobile/02-dive.jpg" alt="手机 · 入海" width="185">](mobile/02-dive.jpg) |
| 放映厅 | [![电脑 · 放映厅](desktop/03-cinema.jpg)](desktop/03-cinema.jpg) | [<img src="mobile/03-cinema.jpg" alt="手机 · 放映厅" width="185">](mobile/03-cinema.jpg) |
| 苏七镇 | [![电脑 · 苏七镇](desktop/04-town.jpg)](desktop/04-town.jpg) | [<img src="mobile/04-town.jpg" alt="手机 · 苏七镇" width="185">](mobile/04-town.jpg) |
| 游戏房 | [![电脑 · 游戏房](desktop/05-game.jpg)](desktop/05-game.jpg) | [<img src="mobile/05-game.jpg" alt="手机 · 游戏房" width="185">](mobile/05-game.jpg) |
| 书房 | [![电脑 · 书房](desktop/06-study.jpg)](desktop/06-study.jpg) | [<img src="mobile/06-study.jpg" alt="手机 · 书房" width="185">](mobile/06-study.jpg) |
| 工具间 | [![电脑 · 工具间](desktop/07-tools.jpg)](desktop/07-tools.jpg) | [<img src="mobile/07-tools.jpg" alt="手机 · 工具间" width="185">](mobile/07-tools.jpg) |
| 阿鱼的房间 | [![电脑 · 阿鱼的房间](desktop/08-house.jpg)](desktop/08-house.jpg) | [<img src="mobile/08-house.jpg" alt="手机 · 阿鱼的房间" width="185">](mobile/08-house.jpg) |
| 回海面 | [![电脑 · 回海面](desktop/09-return.jpg)](desktop/09-return.jpg) | [<img src="mobile/09-return.jpg" alt="手机 · 回海面" width="185">](mobile/09-return.jpg) |
| 果冻 Logo | [![电脑 · 果冻 Logo](desktop/10-jelly.jpg)](desktop/10-jelly.jpg) | [<img src="mobile/10-jelly.jpg" alt="手机 · 果冻 Logo" width="185">](mobile/10-jelly.jpg) |
| 纯色封面 | [![电脑 · 纯色封面](desktop/11-cover.jpg)](desktop/11-cover.jpg) | [<img src="mobile/11-cover.jpg" alt="手机 · 纯色封面" width="185">](mobile/11-cover.jpg) |
| 股票工具 | [![电脑 · 股票工具](desktop/12-stocks.jpg)](desktop/12-stocks.jpg) | [<img src="mobile/12-stocks.jpg" alt="手机 · 股票工具" width="185">](mobile/12-stocks.jpg) |
| 小抽屉 | [![电脑 · 小抽屉](desktop/13-drawer.jpg)](desktop/13-drawer.jpg) | [<img src="mobile/13-drawer.jpg" alt="手机 · 小抽屉" width="185">](mobile/13-drawer.jpg) |
