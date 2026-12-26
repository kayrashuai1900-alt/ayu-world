# 《阿鱼的世界》V5.0.1

## 走进房间

V5.0.1 按阿鱼的反馈，把夫妇从前景重新画进两座远处的小拱桥。这一版沿用原来的手绘海底。宽屏场景铺满视口，书房、游戏厅、工具间另有竖屏画稿。阿鱼的房间和苏七镇可以左右看，画、家具和可点击的位置随同一个镜头移动。站序保持原样，游戏房现在叫游戏厅。

- 新画的阿鱼房间从门内的视点出发，桌椅落在地板上，阿鱼、红鱼、求求和喜多在屋里。物件有轻微的光效，电视、书架、小帆船、沙发、地图及指南针先发出邀请，再选择去对应的房间。开关落地灯和台灯、换季节、写信及回海面均可在原处完成。
- 海里从瓶子扩展到周围礁岛都能进入。海面路牌上的阿鱼探出头打招呼，点开名片能快速看到她的经历、作品和研究方向。放映厅增加「阿鱼和小克」的片场标题和「2 周 · 40 集」，小克坐在前排迎人。
- 苏七镇两扇门以原版 2D 夫妇立绘和毛毡版原游戏模型为参照重绘。两对小人物站在各自远处桥面上，桥栏遮住下半身，人物比例与旁边灯笼和房屋相称。桌面进门可直接扫码，二维码内容为 2D 版公开地址，旁边是真实游戏画面。电脑试玩保留 393:660 的竖屏比例，手机点入口直接开游戏。毛毡版暂时只有展示和故事。
- 游戏厅默认电视播落日飞车的游戏画面。大卡带墙支持用配置文件新增游戏，捏捏乐的卡带已预留。工具墙可继续挂工具，已有三件工具和抽屉保持可用。
- 书房的经历书使用阿鱼给出的文字。疆小猫保留公仔实拍，其余采用文字题页和照片留位。在读的七本书可单独选中，地图、便签和台灯都有交互提示。

## 走查

桌面 Chrome 1440 × 900 与手机模拟 Chrome 390 × 844（DPR 2）通过六站进出、电影胶片选择、苏七镇入口与二维码、竖屏试玩、游戏卡带、书页/实拍/在读书、工具加载、房间邀请确认或取消、灯和回海面。桌面二维码与 2D 地址比对一致，毛毡版没有二维码；两支游戏真实地址均返回 HTTP 200。

V5.0 在 1280 × 800 的公网试玩补测中，苏七镇实际 H5 在 429 × 720 的内嵌窗口完成加载，390 宽手机模拟也打开了正确的 2D 地址。V5.0.1 仅修正镇门画面与手机视角，复测中 2D 版实际 iframe 已创建画布并保持 429 × 720 的比例，第二次联网加载时仍在等待游戏自身资源。落日飞车的实际游戏出现菜单，点击后成功撤去本地预览层。两个游戏的完整流程及真机尚未逐关测试。

V5.0 完成 390 × 844、320 × 568（英文）与 844 × 390 横屏的电影排片表后退、房间横向拖动、邀请弹层后退及跨房间再回家检查。V5.0.1 重新核对两个镇门、手机桥头入口牌和回海面。

用系统二维码识别器独立扫描 V5.0.1 的桌面实际截图，解出 `https://sqzqy.ayu.thinkinggyro.com/`。修正录屏经系统视频解码器完整读取 618 帧。

| 测试环境 | 海里连续滚动 | 放映厅转胶片 |
| --- | ---: | ---: |
| 电脑 1440 × 900 | 59.74 FPS | 60.00 FPS |
| 手机模拟 390 × 844 | 59.74 FPS | 60.00 FPS |

V5.0 整体版本基线在 Chrome 无头浏览器中测得，CPU 降速 4 倍，分别用 7.5 秒连续海景滚动、6 秒胶片轮转采样 requestAnimationFrame。V5.0.1 复测了 1440 宽和 390 宽镇门的画面、二维码、视角切换和试玩容器。

新版录屏是真实浏览器操作，约 26 秒，MP4/H.264 1280 × 800，输出 24 FPS，未录制声音。录屏采样率与页面实际回调帧率是两个数据。

## 我的设计判断

我最喜欢两扇苏七镇门的并置。两对小小的夫妇分别站在画中的两座远桥上，让同一段爱情的两个版本成为场景里的生活细节。进阿鱼家后也终于能看出桌椅和生活的空间层次。

还想继续打磨的是手机里房间的连续转身手感。手机首屏只能看见室内的一角，要拖动或选择视角来发现房间的全貌，实际真机滑动与声音听感还需要体验。毛毡版和捏捏乐的真实入口正在等待阿鱼提供，六本经历书以后可以补原照片。

[新场景和角色素材记录](art.md) · [观看录屏](walkthrough.mp4)

## 双端场景截图

点击可查看原尺寸。

| 场景 | 电脑 | 手机 |
| --- | --- | --- |
| 海边 | [![电脑 · 海边](desktop/01-shore.jpg)](desktop/01-shore.jpg) | [<img src="mobile/01-shore.jpg" alt="手机 · 海边" width="185">](mobile/01-shore.jpg) |
| 入海 · 放映厅门口 | [![电脑 · 入海 · 放映厅门口](desktop/02-dive.jpg)](desktop/02-dive.jpg) | [<img src="mobile/02-dive.jpg" alt="手机 · 入海 · 放映厅门口" width="185">](mobile/02-dive.jpg) |
| 放映厅 | [![电脑 · 放映厅](desktop/03-cinema.jpg)](desktop/03-cinema.jpg) | [<img src="mobile/03-cinema.jpg" alt="手机 · 放映厅" width="185">](mobile/03-cinema.jpg) |
| 苏七镇 | [![电脑 · 苏七镇](desktop/04-town.jpg)](desktop/04-town.jpg) | [<img src="mobile/04-town.jpg" alt="手机 · 苏七镇" width="185">](mobile/04-town.jpg) |
| 游戏厅 | [![电脑 · 游戏厅](desktop/05-arcade.jpg)](desktop/05-arcade.jpg) | [<img src="mobile/05-arcade.jpg" alt="手机 · 游戏厅" width="185">](mobile/05-arcade.jpg) |
| 书房 | [![电脑 · 书房](desktop/06-study.jpg)](desktop/06-study.jpg) | [<img src="mobile/06-study.jpg" alt="手机 · 书房" width="185">](mobile/06-study.jpg) |
| 工具间 | [![电脑 · 工具间](desktop/07-workshop.jpg)](desktop/07-workshop.jpg) | [<img src="mobile/07-workshop.jpg" alt="手机 · 工具间" width="185">](mobile/07-workshop.jpg) |
| 阿鱼的房间 | [![电脑 · 阿鱼的房间](desktop/08-house.jpg)](desktop/08-house.jpg) | [<img src="mobile/08-house.jpg" alt="手机 · 阿鱼的房间" width="185">](mobile/08-house.jpg) |
| 回海面 | [![电脑 · 回海面](desktop/09-return.jpg)](desktop/09-return.jpg) | [<img src="mobile/09-return.jpg" alt="手机 · 回海面" width="185">](mobile/09-return.jpg) |
| 认识阿鱼 | [![电脑 · 认识阿鱼](desktop/10-profile.jpg)](desktop/10-profile.jpg) | [<img src="mobile/10-profile.jpg" alt="手机 · 认识阿鱼" width="185">](mobile/10-profile.jpg) |
| 转动胶片 | [![电脑 · 转动胶片](desktop/11-reel.jpg)](desktop/11-reel.jpg) | [<img src="mobile/11-reel.jpg" alt="手机 · 转动胶片" width="185">](mobile/11-reel.jpg) |
| 毛毡版与原角色 | [![电脑 · 毛毡版与原角色](desktop/12-felt.jpg)](desktop/12-felt.jpg) | [<img src="mobile/12-felt.jpg" alt="手机 · 毛毡版与原角色" width="185">](mobile/12-felt.jpg) |
| 经历书 · 文字页 | [![电脑 · 经历书 · 文字页](desktop/13-memory.jpg)](desktop/13-memory.jpg) | [<img src="mobile/13-memory.jpg" alt="手机 · 经历书 · 文字页" width="185">](mobile/13-memory.jpg) |
| 经历书 · 疆小猫原照片 | [![电脑 · 经历书 · 疆小猫原照片](desktop/14-photo.jpg)](desktop/14-photo.jpg) | [<img src="mobile/14-photo.jpg" alt="手机 · 经历书 · 疆小猫原照片" width="185">](mobile/14-photo.jpg) |
| 阿鱼在读 | [![电脑 · 阿鱼在读](desktop/15-reading.jpg)](desktop/15-reading.jpg) | [<img src="mobile/15-reading.jpg" alt="手机 · 阿鱼在读" width="185">](mobile/15-reading.jpg) |
| 阿鱼的邀请 | [![电脑 · 阿鱼的邀请](desktop/16-invite.jpg)](desktop/16-invite.jpg) | [<img src="mobile/16-invite.jpg" alt="手机 · 阿鱼的邀请" width="185">](mobile/16-invite.jpg) |
| 房间的灯 | [![电脑 · 房间的灯](desktop/17-lamp.jpg)](desktop/17-lamp.jpg) | [<img src="mobile/17-lamp.jpg" alt="手机 · 房间的灯" width="185">](mobile/17-lamp.jpg) |
| 果冻 Logo 生成器 | [![电脑 · 果冻 Logo 生成器](desktop/18-tool.jpg)](desktop/18-tool.jpg) | [<img src="mobile/18-tool.jpg" alt="手机 · 果冻 Logo 生成器" width="185">](mobile/18-tool.jpg) |

[电脑的六个海底入口](desktop/doors) · [手机的六个海底入口](mobile/doors)

手机室内镜头补充截图

[另一扇镇门](mobile/19-felt-gate.jpg) · [看电视](mobile/20-tv-view.jpg) · [看窗边](mobile/21-window-view.jpg)

[苏七镇试玩容器](desktop/19-town-game.jpg)

[落日飞车试玩容器](desktop/20-arcade-game.jpg)
