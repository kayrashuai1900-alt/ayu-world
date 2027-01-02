// 这个世界里所有的字。每一句都是 [中文, English]。
// 阿鱼写过、说过、定过的话原样放；为了把路连起来新补的句子，句尾标了 ✎，另有清单给阿鱼过目。
let lang = 'en';
export const setLang = l => { lang = l === 'en' ? 'en' : 'zh'; };
export const getLang = () => lang;
export const VERSION = 'v3.2  2027-01-01';   // 地图右下角的小字，用来确认线上是哪一版
// 手写字体里的弯引号是全角的，英文里换成直的
export const t = p => p == null ? '' : typeof p === 'string' ? p : lang === 'en' ? (p[1] ?? p[0]).replace(/[’‘]/g, "'").replace(/[“”]/g, '"') : p[0];

export const UI = {
  title: ['阿鱼的世界', 'Ayu’s World'], motto: ['Make the world just a little better.', 'Make the world just a little better.'],
  loading: ['正在点灯', 'Lighting the lamps'], enter: ['走过去', 'Walk in'],
  walk: ['往前走', 'Walk on'], back: ['回头', 'Back'], hintKeys: ['滚一下滚轮，也能往前走', 'You can scroll to walk, too'], hintTouch: ['往上滑也能走', 'You can swipe up, too'], dots: ['鼠标靠近小点，看看那是什么', 'Move near a dot to see what it is'], dotsTouch: ['亮着的小点都能点', 'You can tap the small lights'],
  resume: ['简历', 'Résumé'], map: ['这是哪儿', 'Where am I'], sound: ['声音', 'Sound'], soundOn: ['声音开着', 'Sound on'], soundOff: ['声音关着', 'Sound off'],
  close: ['放回去', 'Put it back'], prev: ['上一页', 'Previous'], next: ['下一页', 'Next'], shut: ['合上', 'Close'], closer: ['拿近看', 'Look closer'],
  again: ['回屋', 'Back to the house'], copy: ['复制', 'Copy'], copied: ['已复制', 'Copied'], open: ['打开', 'Open'], newTab: ['在新窗口打开', 'Open in a new tab'],
  nogl: ['你的浏览器画不出这片湖。下面是这个世界里的东西，可以直接看。', 'Your browser can’t draw this lake. Here is what’s in this world, to read directly.'],
  lang: ['EN', '中'], langLabel: ['Switch to English', '切换到中文'], you: ['你', 'You'],
};

export const STOPS = [
  { id: 'road', name: ['路上', 'On the road'], lines: [
    ['在冰岛那次，我看到了我的 dreamland，所以我想留在这里。', 'That time in Iceland, I saw my dreamland. So I want to stay here.'],           // 阿鱼原话，英文 ✎
    ['2023 年夏末，我一个人开着一辆特斯拉环冰岛。', 'Late summer, 2023. I drove a Tesla around Iceland on my own.'],
    ['直到湖边出现一间小屋，一个男人和他的金毛正在做晚饭。那一刻很安静。', 'Then a small house appeared by a lake. A man and his golden retriever were making dinner. It was very quiet.'],
    ['我是阿鱼。我喜欢把想法变成可以体验的东西。', 'I’m Ayu. I like turning ideas into things you can experience.'],
    ['后来，我也给自己做了一间。我和一只猫、一只狗住在这里。', 'Later, I made one of my own. I live here with a cat and a dog.'],                 // ✎
    ['你正好路过。进来坐坐吧。', 'And you happen to be passing by. Come in and sit for a while.'] ] },          // ✎
  { id: 'cross', name: ['路口', 'The crossroads'], lines: [['喜多来接你了。', 'Xiduo has come to meet you.']] },   // ✎
  { id: 'yard', name: ['门口', 'At the door'], lines: [], fwd: ['进屋', 'Go inside'] },
  { id: 'home', name: ['屋里', 'Inside'], fwd: ['到窗边坐下', 'Sit by the window'], back: ['出门', 'Step outside'], lines: [['这里是我主要生活的地方。随便看，随便坐。', 'This is where I mostly live. Look around, sit anywhere.']] },      // ✎
  { id: 'seat', name: ['窗边', 'By the window'], fwd: ['出门走走', 'Go for a walk'], back: ['站起来', 'Stand up'], lines: [['这个位子是给你留的。什么都不做也可以。', 'This seat was kept for you. You don’t have to do anything.']] },   // ✎
  { id: 'dock', back: ['回屋', 'Back to the house'], name: ['码头', 'The dock'], lines: [['这些东西对我来说，是有人陪伴过的记忆。', 'To me, these are memories of people who kept me company.']] },
  { id: 'town', name: ['苏七镇', 'Suqi Town'], lines: [
    ['8 个月。我把我们的爱情，做成了一座可以走进去的小镇。欢迎你来。', '8 months. I turned our love story into a small town you can walk into. Welcome.'],
    ['人们常说，人与人相遇的缘分，是万分之一的偶然。所以我们歌颂爱情。', 'People say that two people meeting is a one-in-ten-thousand chance. That is why we sing about love.'] ] },
  { id: 'cinema', name: ['爱 AI 电影院', 'The AI cinema'], short: ['电影院', 'Cinema'], lines: [['2 周，40 集。零剪辑基础的我，和 AI 小克拍了一部迷你剧。来看看？', '2 weeks, 40 episodes. I had never edited a film, and I made a mini-series with my AI partner Xiaoke. Come and see?']] },
];

// ---------- 屋里 ----------
export const HOME = {
  ayu: ['阿鱼', 'Ayu'], desk: ['工作台', 'The workbench'], shelf: ['书墙', 'The book wall'], music: ['唱片和电台', 'Records and radio'], film: ['幕布', 'The film screen'], madeName: ['我做过的东西', 'Things I made'],
  made: [['Phantom 无人机', 'Phantom drone'], ['Action 运动相机', 'Action camera'], ['RoboMaster S1', 'RoboMaster S1'], ['机甲大师赛的 mini 奖杯', 'RoboMaster mini trophy']], madeLine: ['这些都是我曾经做出来的产品和相关的项目。', 'These are products I once made, and the projects around them.'],
  madeBook: ['翻到手记里那一页', 'Open that page in the notebook'], card: ['名片', 'Business card'], cardLine: ['Trip 公司，高级产品经理负责人。', 'Trip. Senior product manager, team lead.'], badge: ['工牌', 'My badge'], badgeLine: ['HKUST 的工牌，上面有一只火鸟。', 'My HKUST badge, with the firebird on it.'], putBack: ['放回去', 'Put it back'],   // ✎ 这一行是照她列的物件写的   // ✎ 英文是我译的
  loft: ['阁楼客房', 'The guest loft'], lie: ['躺下，看星星', 'Lie down and watch the stars'], lieDay: ['躺一会儿', 'Lie down for a while'], lieLine: ['这张床是留给你的。', 'This bed is for you.'], sleep: ['睡到天亮', 'Sleep until morning'], getUp: ['起来', 'Get up'], night: ['晚安。', 'Good night.'], morning: ['早。你在这儿住了一晚。', 'Good morning. You stayed the night.'],   // ✎ 客房
  townModel: ['毛毡版苏七镇', 'Suqi Town, in felt'], townStory: ['这个小镇的来历', 'How this town came to be'], townDone: ['看好了', 'Done looking'],   // ✎ 工作台上的小模型
  guest: ['给你备好的', 'Set out for you'], guestLine: ['毛巾是干净的，拖鞋在床边。想住几天都行。', 'Clean towels, and slippers by the bed. Stay as many days as you like.'], craft: ['手工桌', 'The craft table'], felt: ['毛毡小镇', 'The felt town'], tools: ['小工具', 'Small tools'], flower: ['花房', 'The flower corner'], easel: ['画架', 'The easel'], easelLine: ['画到一半。画的就是窗外这片湖。', 'Half finished. It’s the lake outside this window.'],   // ✎
  tv: ['电视', 'The TV'], table: ['岛台', 'The kitchen island'], stove: ['炉边', 'By the stove'],
  window: ['窗边的位子', 'The window seat'], rooms: ['屋里逛逛', 'Around the house'], door: ['出门走走', 'Go for a walk'], back: ['站回屋中间', 'Step back'], look: ['动一动鼠标，可以四处看', 'Move the mouse to look around'], lookTouch: ['左右拖一拖，可以四处看', 'Drag sideways to look around'],
  laptop: ['电脑里的小工具', 'Small tools on the laptop'], films: ['看我们拍的短片', 'Watch our films'], playRally: ['开一局落日飞车', 'Play Sunset Rally'], rallyMore: ['这个游戏', 'About this game'], bigger: ['去露天电影看大的', 'Watch on the big screen outside'], off: ['关掉电视', 'Turn the TV off'],
  talk: ['和阿鱼聊聊', 'Talk to Ayu'], leave: ['我该走了', 'I should go'], goHome: ['回屋', 'Back to the house'], goSeat: ['回窗边坐着', 'Back to the window seat'],
  journal: ['你的手账', 'Your journal'], lightOn: ['开灯', 'Lights on'], lightOff: ['关灯', 'Lights off'], season: ['换个季节', 'Another season'], seasons: [['春', 'Spring'], ['夏', 'Summer'], ['秋', 'Autumn'], ['冬', 'Winter']], today: ['回到今天', 'Back to today'],
  wx: [['晴', 'clear'], ['多云', 'cloudy'], ['下雨', 'rain'], ['下雪', 'snow'], ['起雾', 'fog']],
  part: [['深夜', 'late night'], ['清晨', 'early morning'], ['上午', 'morning'], ['中午', 'midday'], ['下午', 'afternoon'], ['傍晚', 'evening'], ['夜里', 'night']],
  rest: ['“想坐多久都行。”动一下鼠标，字就回来。', '“Stay as long as you like.” Move the mouse and the words come back.'], restTouch: ['“想坐多久都行。”点一下屏幕，字就回来。', '“Stay as long as you like.” Tap and the words come back.'],
  doing: {                                                                                // ✎ 阿鱼在做什么，她自己说
    type: ['我在干活，远程办公。你随意，有事叫我。', 'I’m working, remotely. Make yourself at home, and call me if you need me.'],
    craft: ['我在做手工。你随意。', 'I’m making something by hand. Make yourself at home.'],
    cook: ['我在做饭，一会儿就好。', 'I’m cooking. It won’t be long.'],
    read: ['我在看书。你随意。', 'I’m reading. Make yourself at home.'],
    fish: ['我在钓鱼。小声点，鱼会跑。', 'I’m fishing. Quietly, or the fish will go.'],
    doze: ['（她看着书睡着了。）', '(She fell asleep over her book.)'],
  },
};
export const TIME = {                                                                     // ✎ 左上角的钟
  title: ['这里的时间', 'Time here'], season: ['换季节', 'Change the season'], date: ['年月日', 'Date'], clock: ['时间', 'Time'], speed: ['倍速', 'Speed'],
  year: ['年', 'Year'], month: ['月', 'Month'], day: ['日', 'Day'], hour: ['点', 'Hour'], minute: ['分', 'Minute'],
  rates: [['real', ['照常', 'As usual']], ['hour', ['一分钟一小时', '1 min = 1 hour']], ['day', ['一分钟一天', '1 min = 1 day']], ['year', ['一分钟一年', '1 min = 1 year']]],
  now: ['回到现在', 'Back to now'], map: ['地图', 'Map'],
  arrive: ['刚进来的时候，湖边总是这片极光夜。拨一拨，就换成你要的时间。', 'When you first arrive, the lake is always in this aurora night. Turn a wheel to choose your own time.'],
  holdNote: ['钟点停在 {t}，日子在往前走。', 'The hour holds at {t} while the days run on.'], zone: ['你的时区：', 'Your time zone: '],
};
export const JOURNAL = {                                                                  // ✎
  title: ['你的手账', 'Your journal'], sub: ['这一本是你的。只存在你自己的设备上，别人看不到，阿鱼也看不到。', 'This one is yours. It is kept only on your own device. Nobody else can read it, not even Ayu.'],
  first: ['第一次来', 'First visit'], nth: ['第 {n} 次来', 'Visit {n}'], and: ['，', ', '], end: ['。', '.'], you: ['你', 'You '],
  write: ['写点什么', 'Write something'], ph: ['今天想记下的事', 'Something to remember from today'], saved: ['记下了', 'Saved'],
  did: { in: ['进了屋', 'came inside'], sat: ['在窗边坐了一会儿', 'sat by the window'], slept: ['在阁楼住了一晚', 'slept in the loft'], cat0: ['摸了求求', 'stroked Qiuqiu'], film: ['看了短片', 'watched a film'], town: ['去了苏七镇', 'went to Suqi Town'], rally: ['开了一局落日飞车', 'drove a round of Sunset Rally'],
    squish: ['捏了捏捏乐', 'played with the squishy'], book: ['翻了阿鱼的手记', 'read Ayu’s notebook'], tool: ['用了小工具', 'tried a small tool'], fish: ['钓了鱼', 'went fishing'], radio: ['听了收音机', 'listened to the radio'], letter: ['给阿鱼写了信', 'wrote to Ayu'], talk: ['和阿鱼聊了聊', 'talked with Ayu'] },
  none: ['路过', 'passed by'],
};
export const RADIO2 = {                                                                   // ✎
  on: ['打开收音机', 'Turn the radio on'], off: ['关掉收音机', 'Turn the radio off'], next: ['换个台', 'Next station'],
  band: ['换一类', 'Another kind'], more: ['再找几个台', 'Find more stations'], tuning: ['正在调台…', 'Tuning…'],
  stations: [['湖边', 'Lakeside'], ['炉火', 'Fireside'], ['清晨', 'First light']], playing: ['正在放：', 'Playing: '],
  house: ['屋子自己弹的', 'The house’s own tunes'],
  fallback: ['外面的台这会儿接不上，先听屋子自己弹的。', 'The stations are out of reach just now, so the house is playing its own tunes.'],
  none: ['没找到新的台。', 'No new stations turned up.'],
  note: ['这些是世界各地电台自己的直播，声音从电台直接传过来。', 'These are live broadcasts from stations around the world, straight from each station.'],
};

export const SAY = {
  hello: [['Hi～欢迎你来，我的朋友！我是阿鱼。', 'Hi! Welcome, my friend. I’m Ayu.'], ['门开着，进来吧。', 'The door’s open. Come in.']],   // 第二句 ✎
  again: [['你又来啦。', 'You’re back.'], ['门没锁，进来吧。', 'The door’s never locked. Come in.']],                  // ✎ 回头客
  cat: ['它叫求求。', 'This is Qiuqiu.'],                                                // ✎
  petHint: ['摸摸它', 'Stroke the cat'],
  ke: ['你好呀，我是小克，和阿鱼一起干活的 AI 伙伴。想看哪一集？我给你留了好位置。', 'Hello! I’m Xiaoke, the AI partner who works with Ayu. Which episode would you like? I saved you a good seat.'],
  keNext: ['下一集也不错哦。', 'The next one is good, too.'],
  seat: ['坐吧。', 'Have a seat.'],          // ✎
  ask: ['今天想和我聊点什么？', 'What would you like to talk about today?'],
  seen: {
    film: ['你看过爱 AI 电影院啦？感觉怎么样？', 'You’ve been to the AI cinema? How was it?'],
    town: ['苏七镇你去了吗？那里的故事都是真的哦！', 'Did you go to Suqi Town? Every story there is true!'],
    rally: ['赛车开得还不错哟！', 'You’re not a bad driver!'],
    squish: ['刚才玩了捏捏乐呀，好玩吗？', 'You played with the squishy just now. Was it fun?'],
    book: ['看过我的经历，想再聊聊别的吗？', 'You’ve read about my work. Shall we talk about something else?'],
    tool: ['小摊上的东西，随时可以找我更新哟！还想要别的，也可以告诉我～', 'I can update anything on the stand, any time. If you’d like something else, tell me!'],
    none: ['这么快就来啦！路上藏着好多小彩蛋，都看到了吗？', 'Here already! There are lots of little surprises along the way. Did you spot them?'],
  },
  answers: [
    { id: 'together', q: ['想找你一起做点什么', 'I’d like to make something with you'], a: ['那太好了。我喜欢和人一起做事，一起变强。说说你在做什么？', 'Wonderful. I love making things with people and getting better together. Tell me what you’re working on.'], then: 'letter' },
    { id: 'idea', q: ['有个想法想做出来', 'I have an idea I want to build'], a: ['说来听听。我擅长的，是把没人愿意碰的功能，做成人愿意靠近的东西。', 'Tell me about it. What I’m good at is turning the feature nobody wants to touch into something people want to come close to.'], then: 'letter' },
    { id: 'teacher', q: ['我是老师', 'I’m a teacher'], a: ['老师好。我的研究意向和一页名片在书桌上，也可以直接写信给我。', 'Hello, Professor. My research interests and a one-page card are on the desk. You can also write to me directly.'], then: 'card' },
    { id: 'passing', q: ['就是路过', 'Just passing by'], a: ['随便坐。喜多不咬人，就是见了鱼就追。', 'Make yourself at home. Xiduo doesn’t bite. It just chases anything that looks like a fish.'], then: '' },
  ],
  bye: ['谢谢你来看我，下次见！', 'Thank you for coming to see me. See you next time!'],
  dawnHint: ['天亮了。', 'It’s morning.'],                                                // ✎
};

// ---------- 路口 ----------
const visited = ['去过。', 'I’ve been here.'], nowIn = ['现在常在的城市之一。', 'One of the cities I spend time in now.'];
export const PLACES = [
  [['冰岛', 'Iceland'], ['2023 年夏末，一个人，一辆特斯拉，环岛自驾。', 'Late summer, 2023. Just me, a Tesla and the road around Iceland.'],
    ['在冰岛那次我看到了我的 dreamland，所以我想留在这里。', 'On that trip to Iceland I saw my dreamland. That’s why I want to stay here.']],   // 阿鱼 12-30 的原话；英文 ✎
  [['挪威', 'Norway'], visited], [['英国', 'UK'], visited], [['德国', 'Germany'], visited],
  [['中东', 'Middle East'], ['做海外直播时的用户在这里。', 'People here used the live-streaming product I worked on.']],
  [['日本', 'Japan'], ['去过，也做过这里的海外直播。', 'I’ve visited, and I worked on live streaming for people here.']],
  [['韩国', 'Korea'], visited],
  [['成都', 'Chengdu'], ['求学、生活了十年的地方，留下很多回忆。求求也是在这里抱回来的。', 'I spent ten years studying and living here. So many memories, including bringing Qiuqiu home.']],
  [['上海', 'Shanghai'], nowIn], [['香港', 'Hong Kong'], nowIn],
  [['悉尼', 'Sydney'], ['现在常在的城市之一，也一个人来旅行过。', 'One of my regular cities now. I’ve also travelled here alone.']],
  [['墨尔本', 'Melbourne'], ['一个人来旅行过。', 'I’ve travelled here alone.']],
];
export const CROSS = {
  sign: ['去过的地方', 'Places I’ve been'], signHint: ['点一个地名', 'Pick a place'],
  mail: ['给阿鱼写信', 'Write to Ayu'],
  stand: ['小工具，随意取用', 'Small tools, help yourself'], standSign: ['随意取用', 'Help yourself'],
  standLine: ['顺手做的小工具，如有需要，随意取用呀。', 'A few tools I made along the way. If you need one, help yourself.'],
  dog: ['喜多', 'Xiduo'],
  dogLines: [['喜多是我的柯基。从深圳、到广州、到成都，到乐山，它一路陪着我。', 'Xiduo is my corgi. From Shenzhen to Guangzhou to Chengdu to Leshan, it has kept me company all the way.'],
    ['聪明活泼的喜多很招爸妈喜欢，最喜欢踢足球，一年能玩烂 4 个足球。从 2020 年到 2026 年，它始终是我们家重要的一员。', 'Clever, lively Xiduo is a favourite with my parents. It loves football most of all and wears out four balls a year. From 2020 to 2026, it has always been an important member of our family.']],
};
export const TOOLS = [
  { id: 'stock', file: 'tools/stocks.html', name: ['股票雷达小工具', 'Stock radar'], note: ['我每天在用的股票工具。游客版不用登录。不构成投资建议。', 'The stock tool I use every day. The guest version needs no sign-in. Not investment advice.'] },
  { id: 'jelly', file: 'tools/jelly.html', name: ['果冻 logo 绘制器', 'Jelly logo maker'], note: ['把字做成一颗果冻。', 'Turn a few letters into a piece of jelly.'] },     // ✎
  { id: 'cover', file: 'tools/cover.html', name: ['纯色封面生成器', 'Solid cover maker'], note: ['给文章和视频做一张纯色封面。', 'Make a plain-colour cover for a post or a video.'] },   // ✎
];

// ---------- 书桌 ----------
export const DESK = {
  sit: ['坐到书桌前', 'Sit at the desk'], up: ['站起来', 'Stand up'],                                   // ✎
  note: ['手记：我的十年', 'Notebook'], draft: ['一叠 2020 年的旧稿', 'Drafts from 2020'], fig: ['DJI 疆小喵', 'DJI 疆小喵'], sketch: ['速写本', 'Sketchbook'],
  want: ['便签：在找什么', 'A note'], books: ['在读的七本书', 'Seven books'], radio: ['收音机', 'The radio'], photos: ['绳子上的照片', 'Photos'],
  figLine: ['这是照着求求画的，后来它成了公司里很多人都认识的猫。', 'We modelled it on Qiuqiu. Later, so many people at work knew this cat.'],
};
export const NOTEBOOK = {
  title: ['我的十年', 'My ten years'],
  first: ['2017 年冬天，我做了第一份产品经理实习。到今天，快十年了。', 'In the winter of 2017 I started my first product management internship. It has been almost ten years.'],
  intro: ['大学毕业后，我拿着校招的 Special Offer 进了大疆深圳总部，做产品管培生。后来在日本斗鱼做直播，在上海携程做境外出行，一直带着团队，把直播做得更好玩，把出门旅行变得更方便。现在，我回到大学时的专业心理学，在心理普筛与数字健康领域创业，常驻上海和香港。初心没变：希望一个人微小的力量，也能让这个世界变好一点点。',
    'After university I joined DJI’s Shenzhen headquarters on a Special Offer from campus recruiting, as a product management trainee. Later I worked on live streaming at Douyu in Japan and on overseas travel at Ctrip in Shanghai, always leading a team, making live streams more fun and travel a little easier. Now I have gone back to what I studied, psychology, and I’m building a company in mental-health screening and digital health, based in Shanghai and Hong Kong. What I started with hasn’t changed: I hope one person’s small effort can make the world just a little better.'],
  pages: [
    { h: ['2017 · 成都', '2017 · Chengdu'], s: ['第一份产品实习', 'My first product internship'],
      p: ['我跟着 mentor，从 0 到 1 做了一款给美国用户用的自拍 App。做着做着发现，这份工作要的是耐心、创造力和共情，而这三样我都喜欢。', 'My mentor and I built a selfie app from scratch for people in the US. As I worked, I discovered that the job called for patience, creativity and empathy, three things I love.'],
      end: ['我喜欢这份工作！', 'I love this work!'] },
    { h: ['2019 · 深圳', '2019 · Shenzhen'], s: ['RoboMaster 直播', 'RoboMaster live'],
      p: ['校招进大疆后，我做过全球商城、官网和内部通讯软件，但最喜欢的还是 RoboMaster。这是一个面向全球工科生的机器人大赛，玩法有点像王者荣耀。我从 0 到 1 做了赛事直播的小程序、H5 和互动玩法，7 天迭代 30 多个版本是常事。很累。可是坐在决赛现场的观众中间，看着身边的人用我做的直播看比赛，那一刻作为产品经理，我很幸福。',
        'At DJI I worked on the global store, the official site and internal messaging. My favourite was RoboMaster, an international robotics competition for engineering students. It plays a bit like Honor of Kings. I built its live-streaming mini program, mobile site and interactive features from scratch. Shipping more than 30 versions in seven days was normal. It was exhausting. Then I sat in the crowd at the finals and saw the people next to me watching the match on the stream I had made. In that moment, as a product manager, I was so happy.'],
      end: ['这个比赛让我感觉全世界工程师最帅。', 'This competition made me think engineers are the coolest people in the world.'] },
    { h: ['2020 · 深圳', '2020 · Shenzhen'], s: ['DJI 疆小喵', 'DJI 疆小喵'],
      p: ['公司内部要做一个反馈入口。常见的做法，就是放一个「常见问题」。我觉得，如果只是这样，可能没有人会点。怎么样才能让同事们愿意来反馈呢？', 'We needed a way to give feedback at work. The usual answer is an FAQ. I thought that if that was all we did, nobody would click it. How could I make colleagues want to give feedback?'],
      end: ['先替用户想一步，比塞给他们一个功能有用。', 'Thinking one step ahead for people helps more than handing them another feature.'], link: ['后面的事，在公仔下面那叠旧稿里。', 'The rest is in the stack of drafts under the figurine.'] },   // link ✎
    { h: ['日本', 'Japan'], s: ['斗鱼海外直播', 'Douyu overseas live streaming'],
      p: ['从大疆出来，我接着做直播，这次是做给日本和中东的用户。还是产品经理，担子更重了，带着团队把直播做得更好玩。我看到了世界更多的可能，也遇见了很多不一样的人。', 'After DJI I kept working on live streaming, this time for people in Japan and the Middle East. Still a product manager, with more on my shoulders, leading a team to make live streams more fun. I saw more of what the world could be, and met many different kinds of people.'] },
    { h: ['上海', 'Shanghai'], s: ['携程国际出行', 'Ctrip international travel'],
      p: ['在携程，我做国际站的车票，也做海外景点的拓展，想让出门旅行更方便一点。做着做着，我对世界越来越好奇。2023 年夏末，我一个人开着车，绕冰岛走了一圈。路口的路牌上有这一段。', 'At Ctrip I worked on train tickets for the international site and on bringing in overseas attractions, hoping to make travel a little easier. The more I did, the more curious I became about the world. In late summer 2023 I drove around Iceland on my own. It’s on the signpost at the crossroads.'] },
    { h: ['音乐', 'Music'], s: ['音乐软件', 'A music app'],
      p: ['因为喜欢音乐，我去做了音乐软件的产品经理，主导了一次 App 改版。', 'Because I love music, I became a product manager for a music app and led a redesign of the app.'] },
    { h: ['现在 · 上海和香港', 'Now · Shanghai & Hong Kong'], s: ['心理健康', 'Mental health'],
      p: ['我回到大学时的专业心理学，开始做心理健康和咨询方向的创业，和医院、大学一起合作。我做这一行的原因，就是这一句：', 'I went back to what I studied, psychology, and started a company in mental health and counselling, working with hospitals and universities. The reason I do this is one sentence:'],
      end: ['Make the world just a little better.', 'Make the world just a little better.'] },
  ],
};
export const SKETCH = {
  title: ['阿鱼的速写本', 'Ayu’s sketchbook'], sub: ['做东西的时候，我说过的话', 'Things I said while making things'],   // sub ✎
  quotes: [
    [['地板太细了，感觉不好看，你或者可以做的颜色更深点，整体更大气一点。', 'The floorboards are too narrow. It doesn’t look right. Maybe try a deeper colour so the whole thing feels grander.'], ['苏七镇 · 麻将室第一版', 'Suqi Town · The first mahjong room']],
    [['因为中国是绕右开，所以应该是先看见喷泉广场，然后直接往右开，拐进停车场。', 'We drive on the right in China, so we should see the fountain square first, then drive straight to the right and turn into the car park.'], ['苏七镇 · 走完第 67 版后', 'Suqi Town · After testing version 67']],
    [['美术的东西服务于叙事的骨架。', 'The art serves the structure of the story.'], ['阿鱼的世界', 'Ayu’s World']],
    [['这个规划首先要理得特别清楚，不然就会出现这样反复的返工。', 'We need to get the plan really clear first, or we’ll keep having to redo things like this.'], ['阿鱼的世界 · 第四版之后', 'Ayu’s World · After version four']],
    [['你别急着制作，先把素材集齐。', 'Don’t rush into making it. Gather all the materials first.'], ['阿鱼的世界', 'Ayu’s World']],
    [['现在的文字太多了   不够简洁', 'Too much writing. It could be simpler.'], ['阿鱼的世界 · 首页', 'Ayu’s World · The first screen']],
    [['你现在最大的问题是强行要把鱼跟车绑定到一起。', 'The biggest problem is trying to tie the fish to the car by force.'], ['阿鱼的世界 · 最初的开场', 'Ayu’s World · The first opening']],
  ],
  rulesTitle: ['定下来的规矩', 'Ground rules'],
  rules: [['先出效果图，再出布局图。布局图是可以根据效果图改变的。', 'Mockup first, layout second. The layout can change to match the mockup.'], ['拆完必须自己拼回去，和效果图对一遍才算交。', 'After you take it apart, put it back together yourself and check it against the mockup before handing it over.'], ['「这章完成」，我说了才算完成。', '“This chapter is done” only when I say it’s done.']],
  facts: [['对话测到第 62 版，场景走到第 67 版。', 'Dialogue tested through version 62, scenes through version 67.'], ['苏七镇的版本号分四段，真用上了，一路写到 V1.0.1.3。', 'Suqi Town used a four-part version number for real. We got as far as V1.0.1.3.']],
};
export const WANT = {
  q1: ['阿鱼正在找什么？', 'What is Ayu looking for?'],
  a1: ['我在找认真做研究的心理健康团队。研究证明什么有效，我负责让人愿意用、愿意回来。我想找的是能一起定方向、一起负责的位置，不是一次外包。', 'I’m looking for a mental health team that takes research seriously. Research shows what works. My job is to make people want to use it and come back. I want a role with a shared say in direction and shared responsibility, not a one-off contract.'],
  q2: ['阿鱼正在做的事？', 'What is Ayu working on?'],
  a2: ['在一家新成立的心理健康公司做产品负责人。项目在和三甲医院合作，和大学联合做普测。', 'I lead product at a new mental health company. We work with a major hospital and run population-wide screening together with a university.'],
  q3: ['学术背景', 'Studies'],
  a3: ['专业第一 · 985 重点 · GPA 3.8 · 现任职学校 QS 33。涉及隐私，想了解可以私聊。', 'First in my major · Project 985 university · GPA 3.8 · Current institution ranked 33rd by QS. For privacy, I’m happy to share more in private.'],
};
export const BOOKS = {
  a: ['这几本，是我重新回到心理学时读的。', 'I read these when I came back to psychology.'], b: ['这几本，和工作没关系，是我。', 'These have nothing to do with work. They’re me.'], foot: ['我在读，也推荐。', 'I’m reading these. I recommend them, too.'],
  psy: [['心理学与生活', 'Psychology and Life'], ['社会心理学', 'Social Psychology'], ['自卑与超越', 'What Life Could Mean to You']],
  me: [['平凡的世界', 'Ordinary World'], ['白夜行', 'Journey Under the Midnight Sun'], ['红楼梦', 'Dream of the Red Chamber'], ['窄门', 'Strait Is the Gate']],
};
// ---------- 书墙：抽一本下来读 ----------
// ✎ 这一段的说明、七本书的简介都是我补的，阿鱼可以在编辑页里改；书里阿鱼自己写的字原样不动。
export const LIBRARY = {
  title: ['书墙', 'The book wall'], take: ['抽一本书下来', 'Take a book down'],
  hint: ['抽一本下来读。读到哪一页，下次来还在那一页。', 'Take one down. Next time you come, it opens where you stopped.'],
  mine: ['这几本，是我自己写的。', 'These few, I wrote myself.'],
  resume: ['接着读', 'Keep reading'], at: ['读到第', 'page '], atEnd: ['页', ''], back: ['放回书架', 'Back on the shelf'], done: ['读完了。', 'That’s the end.'],
  zhOnly: ['这一本只有中文。', 'This one is in Chinese only.'],
  about: ['这本书讲什么', 'What it is about'], partial: ['这里只放了简介，没有放全书。想读的话，去找一本纸的。', 'Only a short introduction is kept here, not the book itself. To read it, find a paper copy.'],
  excerpt: ['第一回 · 开头', 'Chapter One · the opening'],
  ten: { by: ['阿鱼', 'Ayu'] },
  cats: { title: ['为什么猫咪要在深夜开会？', 'Why do cats hold meetings late at night?'], by: ['阿鱼，2020 年', 'Ayu, 2020'], note: ['2020 年在大疆写的故事，DJI 疆小喵从这里来。', 'A story I wrote at DJI in 2020. DJI 疆小喵 came from here.'] },
  seasons: { title: ['和小克的四季', 'Four seasons with Ke'], by: ['阿鱼和小克', 'Ayu and Ke'], note: ['四十集短片的创作者手记。片子在幕布上放。', 'Creator’s notes for forty short films. The films play on the screen.'], ask: ['留给你的问题', 'A question for you'] },
  fav: [
    { by: ['理查德·格里格、菲利普·津巴多', 'Richard Gerrig & Philip Zimbardo'], about: ['一本心理学的入门教科书。从感觉、记忆、学习，讲到情绪、人格和心理障碍，例子都取自日常生活。', 'An introductory psychology textbook. It runs from sensation, memory and learning to emotion, personality and mental disorders, with examples taken from everyday life.'] },
    { by: ['戴维·迈尔斯', 'David Myers'], about: ['讲人在别人面前会怎样想、怎样被影响、怎样相处：从众、说服、偏见、吸引和帮助。', 'How people think about, influence and relate to one another: conformity, persuasion, prejudice, attraction and helping.'] },
    { by: ['阿尔弗雷德·阿德勒', 'Alfred Adler'], about: ['阿德勒说，人人都有自卑感，要紧的是怎样对待它；人生的意义，在于对别人的兴趣和与人合作。', 'Adler says everyone feels inferior at times, and what matters is what we do with that feeling; the meaning of life lies in interest in others and in cooperation.'] },
    { by: ['路遥', 'Lu Yao'], about: ['1975 到 1985 年的陕北。孙少安、孙少平两兄弟，在黄土地上各自走出自己的路。', 'Northern Shaanxi, 1975 to 1985. Two brothers, Sun Shao’an and Sun Shaoping, each find their own way on the loess plateau.'] },
    { by: ['东野圭吾', 'Keigo Higashino'], about: ['大阪一桩当铺老板的命案之后，嫌疑人的女儿和被害人的儿子各自长大，一位警察追了十九年。', 'After a pawnbroker is murdered in Osaka, the suspect’s daughter and the victim’s son grow up apart, and one detective keeps following the case for nineteen years.'] },
    { by: ['曹雪芹', 'Cao Xueqin'], about: ['贾府由盛转衰。贾宝玉、林黛玉、薛宝钗，和大观园里一群女儿的故事。', 'The rise and fall of the Jia household, and the story of Jia Baoyu, Lin Daiyu, Xue Baochai and the young women of the Grand View Garden.'],
      text: ['此开卷第一回也。作者自云：因曾历过一番梦幻之后，故将真事隐去，而借“通灵”之说，撰此《石头记》一书也。故曰“甄士隐”云云。', '但书中所记何事何人？自又云：“今风尘碌碌，一事无成，忽念及当日所有之女子，一一细考较去，觉其行止见识，皆出于我之上。何我堂堂须眉，诚不若彼裙钗哉？”', '满纸荒唐言，一把辛酸泪。', '都云作者痴，谁解其中味？'] },
    { by: ['安德烈·纪德', 'André Gide'], about: ['杰罗姆爱着表姐阿丽莎，阿丽莎也爱他，却为了更高的信仰，一步一步退开。', 'Jérôme loves his cousin Alissa, and she loves him, yet for the sake of a higher faith she draws back, step by step.'] },
  ],
  rec: { open: ['留一本你推荐的书', 'Leave a book you recommend'], to: ['阿鱼，我想推荐你读：', 'Ayu, I think you should read:'], name: ['书名', 'The book'], why: ['为什么想推荐它（可以不写）', 'Why this one (optional)'], who: ['怎么称呼你（可以不写）', 'What should I call you (optional)'],
    send: ['放到书架上', 'Put it on the shelf'], sending: ['正在放…', 'Putting it there…'], empty: ['先写上书名。', 'Write the title first.'],
    ok: ['收到了，阿鱼会看到。谢谢你。', 'Got it. Ayu will see it. Thank you.'], preview: ['这里是备用的小屋，推荐送不到阿鱼那里。书名先替你记在这台设备上了。', 'This is the backup house, so it can’t reach Ayu. The title is kept on this device for now.'],
    fail: ['没送到，等一会儿再试一次。', 'It didn’t go through. Try again in a little while.'], yours: ['你推荐过：', 'You recommended: '] },
};
// ---------- 屏幕上：阿鱼最近在做的事 ----------
// ✎ 这一页是我按阿鱼说过的话整理的，阿鱼可以在编辑页里改。
export const NOWDOING = {
  hot: ['屏幕上：最近在做的事', 'On the screen: what I’m working on'], title: ['最近在做的事', 'What I’m working on'], doing: ['正在做', 'In progress'],
  items: [
    { name: ['这间湖边的屋子', 'This house by the lake'], note: ['就是你现在站的地方。我和 Claude 一起，一点一点把它搭起来，还在搭。', 'The place you are standing in. Claude and I are building it together, bit by bit, and we are still building.'], ver: true, doing: true },
    { name: ['心理普筛与数字健康', 'Mental health screening and digital health'], note: ['我现在的创业方向，常驻上海和香港。', 'What my company works on now, between Shanghai and Hong Kong.'], doing: true },
    { name: ['和小克的四季短片', 'Four seasons of short films with Ke'], note: ['四季，一共 40 集。从「假如 AI 有假期」聊起，聊到 AI 的世界、心理疾病和人生的大问题。', 'Four seasons, forty episodes. It starts with “what if an AI had a holiday” and goes on to the world of AI, mental illness and life’s big questions.'], go: 'film', act: ['去幕布上看', 'Watch on the screen'] },
    { name: ['苏七镇奇缘', 'Suqi Town'], note: ['做了约 8 个月的游戏世界，讲的是我和 Toretto 的真实故事。出门往镇上走就是。', 'A game world I spent about eight months on, telling the true story of Toretto and me. It is down the road, in town.'] },
  ],
  foot: ['桌上永远有我想要探索的下一个项目和好奇心。', 'There is always a next project on this desk, and the curiosity to explore it.'],
};
// ---------- 在屋里找阿鱼说话（她的 AI） ----------
// ✎ 界面上的字是我补的。「阿鱼会看到」的提示、关心的话那几句在 ayu-agent.js 里，是另一份定稿，不在这里改。
export const ASK = {
  open: ['找阿鱼问点事', 'Ask Ayu something'], short: ['问阿鱼', 'Ask Ayu'], title: ['和阿鱼说说话', 'Talk with Ayu'], who: ['阿鱼（AI）', 'Ayu (AI)'], you: ['你', 'You'],
  ph: ['想问阿鱼什么？', 'What would you like to ask Ayu?'], send: ['说', 'Send'], thinking: ['在想', 'Thinking'], share: ['给阿鱼本人看', 'Let Ayu read this'],
  page: ['整理成一页给阿鱼', 'Turn this into one page for Ayu'], making: ['正在整理…', 'Putting it together…'], pageHint: ['先看一遍，可以改。点了寄才会寄出去。', 'Read it through and change anything you like. Nothing is sent until you press send.'],
  contact: ['怎么回你（邮箱、微信都行，可以不填）', 'How to reply (email or WeChat; optional)'], sendPage: ['寄给阿鱼', 'Send to Ayu'], sent: ['寄到了。', 'It has arrived.'], failed: ['没寄出去，等一会儿再试。', 'It didn’t go through. Try again in a little while.'],
  write: ['给阿鱼写信', 'Write Ayu a letter'], again: ['重新开一段', 'Start a new conversation'],
};
export const SONGS = { title: ['收音机里常放的歌', 'Songs the radio keeps playing'], hint: ['点一首，去网易云听', 'Pick one to hear it on NetEase Music'],    // ✎
  list: [['我是一只鱼', '落日飞车'], ['Silent Day', '便利商店'], ['水星记', '郭顶'], ['吴哥窟', '吴雨霏'], ['My Jinji', '落日飞车'], ['爱人错过', '告五人'], ['唯一', '告五人'], ['你在终点等我', '王菲'], ['鱼', '怕胖团'], ['Sunny', 'Boney M.']] };
export const PETS = {
  title: ['求求和喜多', 'Qiuqiu and Xiduo'],
  items: [
    { img: 'img/pets/qiuqiu-hat.webp', name: ['求求', 'Qiuqiu'], alt: ['求求戴着一顶棕色小熊帽', 'Qiuqiu in a brown bear-ear hat'] },
    { img: 'img/pets/xiduo-puppy.webp', name: ['喜多', 'Xiduo'], alt: ['小时候的喜多趴在地上笑', 'Xiduo as a puppy, lying on the floor and grinning'], lines: CROSS.dogLines },
    { img: 'img/pets/qiuqiu-bath.webp', name: ['求求', 'Qiuqiu'], alt: ['求求趴在浴缸边，歪着头看镜头', 'Qiuqiu by the bath, head tilted at the camera'] },
    { img: 'img/pets/xiduo-birthday.webp', name: ['喜多', 'Xiduo'], alt: ['喜多趴在木地板上，旁边是它的生日蛋糕', 'Xiduo lying on a wooden floor beside its birthday cake'], wide: true },
  ],
};

// ---------- 求求和 DJI 疆小喵（阿鱼认可的样稿，文字原样） ----------
export const CAT = {
  title: ['求求和 DJI 疆小喵', 'Qiuqiu and DJI 疆小喵'], skip: ['先不读了，看后来', 'Skip the story'], shut: ['放回桌上', 'Put them back'], nextSheet: ['下一张', 'Next sheet'],
  tapeA: ['阿鱼', 'Ayu'], tapeB: ['设计同事', 'Designer'], credit: ['想法、人设和故事：阿鱼；绘制：当时的设计同事', 'Idea, character and story: Ayu. Drawings: a designer colleague at the time.'],
  sheets: [
    { k: 'cover', img: 'img/cat/cover.webp', alt: ['汇报封面：OA 内部 IP 形象设计汇报', 'Cover of the 2020 design report'], ink: [
      ['2020 年，这是我离开大疆前做的最后一个项目。', '2020. This was the last project I did before leaving DJI.'],
      ['公司内部要做一个反馈入口。常见的做法，就是放一个「常见问题」。', 'We needed a way to give feedback at work. The usual answer is an FAQ.'],
      ['我觉得，如果只是这样，<u>可能没有人会点。</u>', 'I thought that if that was all we did, <u>nobody would click it.</u>'],
      ['怎么样才能让同事们愿意来反馈呢？', 'How could I make colleagues want to give feedback?']] },
    { k: 'cat', img: 'img/pets/qiuqiu-bath.webp', alt: ['求求趴在浴缸边，歪着头看镜头', 'Qiuqiu by the bath, head tilted at the camera'], cap: ['求求', 'Qiuqiu'], ink: [
      ['当时我家有一只猫，叫求求，是一只美短。', 'I had a cat at home called Qiuqiu, an American Shorthair.'],
      ['2016 年在成都，700 块，我养的第一只猫。', 'Chengdu, 2016. 700 yuan. My first cat.'],
      ['我看到它，灵机一动。', 'I looked at it and had an idea.'],
      ['小时候的电脑桌面上，不是有一只瑞星小狮子吗？', 'When we were kids, wasn’t there a little Rising lion living on the computer desktop?'],
      ['<u>那就让求求也住到大家的桌面上去。</u>', '<u>So let Qiuqiu live on everyone’s desktop, too.</u>']] },
    { k: 'draft', img: 'img/cat/drafts.webp', alt: ['32 只猫的草图，其中一只上了颜色', 'Sketches of 32 cats, one of them coloured in'], cards: [['img/cat/mavic.webp', ['第二只的人设：Mavic，喜欢无人机和拼乐高，最爱看星球大战', 'Character sheet for Mavic: loves drones and Lego, and Star Wars most of all']], ['img/cat/momo.webp', ['第一只的人设：Momo，温柔，喜欢音乐、烹饪和心理学', 'Character sheet for Momo: gentle, loves music, cooking and psychology']]], ink: [
      ['我给它写了人设，写了背景故事。其实一共设计了两只。', 'I wrote its character and its backstory. There were two cats, in fact.'],
      ['Momo 先上线，擅长倾听，喜欢音乐、烹饪和心理学。', 'Momo launched first: a good listener who loves music, cooking and psychology.'],
      ['Mavic 是工程师，喜欢玩无人机、拼乐高，最爱看《星球大战》。', 'Mavic is an engineer who loves drones and Lego, and Star Wars most of all.'],
      ['两只都在。现在更火的是男猫 Mavic。', 'Both are still around. The one people love most now is Mavic, the boy.'],   // ✎ 照阿鱼 12-31 说的「现在火的是男猫」
      ['画是设计同事画的。画了 32 只，<u class="red">留下这一只。</u>', 'A designer colleague drew them. 32 cats, and <u class="red">this one stayed.</u>']] },
    { k: 'eyes', img: 'img/cat/mavic-preview.webp', eyes: [[361, 508], [575, 508]], er: [12, 22], alt: ['疆小喵的形象预览：男猫 Mavic，黑白花，黄眼睛', 'Preview of 疆小喵: Mavic, the boy cat, black and white with yellow eyes'], say: [['喵~你好呀，初次见面，我是疆小喵。', 'Meow~ Hello, nice to meet you. I’m 疆小喵.'], ['你的工作小助手~', 'Your little helper at work~'], ['多喝热水，有益健康~', 'Drink more hot water. It’s good for you~']], ink: [
      ['它会动，就挂在桌面上，有任何问题都可以找它。', 'It moved. It sat on your desktop, and you could ask it anything.'],
      ['那时候还没有 AI Agent 的概念。', 'Nobody talked about AI agents back then.'],
      ['现在回头看，它和今天的桌面宠物很像。', 'Looking back, it was a lot like today’s desktop pets.']] },
    { k: 'tale' },
    { k: 'after', imgs: [['img/cat/box.webp', ['几盒 DJI 疆小喵公仔，后面是一整面展示架', 'Boxes of DJI 疆小喵 figurines in front of a wall of shelves']], ['img/cat/fig.webp', ['桌上的 DJI 疆小喵公仔', 'A DJI 疆小喵 figurine on a desk']]], cap: ['DJI 疆小喵', 'DJI 疆小喵'], ink: [
      ['离职之后，我其实不知道它怎么样了。', 'After I left, I didn’t really know what had become of it.'],
      ['直到有一天，我在朋友圈看到前同事分享它。有它的红包，有它的公仔，它还和大疆的旗舰产品一起，摆在展厅里。', 'Then one day I saw former colleagues sharing it on WeChat. It had its own red packets and its own figurine, and it stood in the showroom beside DJI’s flagship products.'],
      ['虽然可能大家都不知道，它的产品经理是我。但看到的那一瞬间，我还是很感动。我做的东西，留在了用户心里。', 'Most people probably don’t know I was its product manager. But the moment I saw it, I was moved. Something I made had stayed with the people who used it.'],
      ['知道的人不多，<u>只要有人知道是我就行。</u>', 'Not many people know. <u>It’s enough that someone knows it was me.</u>']] },
    { k: 'last', img: 'img/pets/qiuqiu-bath.webp', alt: ['求求', 'Qiuqiu'], years: ['求求　2016 — 2026', 'Qiuqiu　2016 — 2026'], stay: ['好像我的求求也并没有离开。', 'It feels as if my Qiuqiu never really left.'] },
  ],
};

// ---------- 码头：钓上来的回忆 ----------
export const FISH = {
  rod: ['钓一会儿鱼', 'Fish for a while'], cast: ['抛竿', 'Cast'], wait: ['等一等…', 'Wait…'], bite: ['咬钩了，提竿！', 'A bite! Pull!'], again: ['再抛一竿', 'Cast again'], all: ['不钓了，直接看', 'Stop fishing and just look'], done: ['都钓上来了。', 'That’s everything.'],   // 这一行都是按钮上的字 ✎
  missed: ['跑了。再等一会儿。', 'It got away. Wait a little longer.'],                         // ✎
  album: ['钓上来的回忆', 'What came up'],                                                  // ✎
  items: [
    { k: 'name', img: 'img/wow/liangyu.webp', alt: ['魔兽世界里的角色，头上写着「良鱼」', 'A World of Warcraft character with the name 良鱼 above her head'], title: ['良鱼在渊，小鱼在渚。', '“Fine fish lie in the deep; small fish swim by the shore.”'],
      lines: [['取自《诗经 · 小雅 · 鹤鸣》：真正的大鱼平时潜在深处，要游下去才看得见。', 'From the Book of Songs. The truly big fish stay deep down; you have to swim down to see them.'], ['这个名字我在魔兽世界里用了十四年，它陪我过完了整个青春。', 'I used this name in World of Warcraft for fourteen years. It kept me company through my whole youth.'], ['阿鱼的鱼，就是良鱼的鱼。', 'The 鱼 in Ayu is the 鱼 in 良鱼.']] },
    { k: 'photo', img: 'img/wow/poster-a.webp', title: ['红叶下的合影', 'Under red leaves'], alt: ['魔兽世界里，阿鱼的角色和朋友站在红叶树下', 'In World of Warcraft, Ayu’s character and a friend under red-leaved trees'] },
    { k: 'memo', img: 'img/wow/memo-1.webp', title: ['2016 年 6 月 10 日的备忘录', 'A memo from 10 June 2016'], alt: ['手机备忘录截图，第一页', 'Screenshot of a phone memo, page one'],
      lines: [['对于每一个魔兽玩家而言，不论是我认识最厉害的，还是很菜鸡的我，这都是一个完整的世界，是另一个家园。', 'For every WoW player, whether the best I know or a total beginner like me, this is a whole world. Another home.']] },
    { k: 'photo', img: 'img/wow/poster-b.webp', title: ['月下的合影', 'Under the moon'], alt: ['魔兽世界里，两个角色站在月亮下', 'In World of Warcraft, two characters standing under the moon'] },
    { k: 'memo', img: 'img/wow/memo-2.webp', title: ['备忘录的最后一页', 'The last page of the memo'], alt: ['手机备忘录截图，第二页', 'Screenshot of a phone memo, page two'],
      lines: [['魔兽没老，只是我们都还有更重要的事情，必须先下线了。', 'WoW hasn’t grown old. It’s just that we all have more important things to do, and had to log off first.']] },
    { k: 'photo', img: 'img/wow/poster-c.webp', title: ['树屋里的灯火', 'Lights in the tree house'], alt: ['魔兽世界里，一座挂满灯笼的树屋', 'In World of Warcraft, a tree house hung with lanterns'] },
  ],
};

// ---------- 苏七镇 ----------
export const TOWN = {
  hot: ['桥上的两个人', 'The two on the bridge'], title: ['苏七镇奇缘', 'Suqi Town'],
  real: ['这里讲的是我和 Toretto 的真实故事。', 'This is the true story of Toretto and me.'],        // 来自阿鱼的任务说明
  twoD: ['2026 年 5 月到 12 月，我一个人，把我们的故事还原成了一个游戏。', 'From May to December 2026, on my own, I rebuilt our story as a game.'],
  felt: ['又用了 3 周，它变成了一个可以走动的世界。', 'Three more weeks, and it became a world you can walk around in.'],
  scan: ['手机扫码，走进我的回忆。', 'Scan with your phone and walk into my memories.'], play: ['走进苏七镇', 'Walk into Suqi Town'], play3: ['走进 3D 毛毡版', 'Walk into the 3D felt version'], play2: ['玩 2D 版', 'Play the 2D version'], phone: ['2D 版是手机竖屏玩的', 'The 2D version is made for a phone held upright'],   // phone ✎
  shots: [['img/suqi/suqi-opening.webp', ['苏七镇的夜晚，河边挂满灯笼，两个人在桥头挥手', 'Suqi Town at night, lanterns along the river, two people waving by the bridge']], ['img/suqi/suqi-harbour.webp', ['码头上停着一艘乌龟船', 'A turtle-shaped boat moored at the harbour']], ['img/suqi/suqi-letter.webp', ['一个人坐在书桌前写信', 'Someone writing a letter at a desk']]],
  couple: ['img/suqi/couple-felt.webp', ['毛毡版里的两个人', 'The two of us in the felt version']],
};

// ---------- 游戏角 ----------
export const GAMES = {
  tv: ['落日飞车', 'Sunset Rally'], squish: ['捏捏乐', 'Squeeze & play'],
  hi: [['Hi，你来啦！', 'Hi, you’re here!'], ['这是我做的另一款小游戏，电脑和手机都能玩哦～', 'This is another little game I made. It plays on a computer or a phone.'], ['快来一起变好玩！', 'Come and have some fun!']],
  drive: ['来，这把你开。', 'Go on, you drive this one.'], controls: ['方向键 / WASD 驾驶 · 空格漂移', 'Arrow keys / WASD to drive · Space to drift'],
  scan: ['想在手机上玩？扫这里。', 'Want to play on your phone? Scan here.'], play: ['开一局', 'Play a round'], playSquish: ['去捏一捏', 'Go and squeeze'],
  squishLine: ['捏一下试试。', 'Give it a squeeze.'],                                       // ✎
};

// ---------- 电影院 ----------
export const CINEMA = {
  hot: ['挑一集看', 'Pick an episode'], ke: ['小克', 'Xiaoke'], title: ['阿鱼和小克', 'Ayu & Xiaoke'],
  wall: ['AI 能抹平的，是技术的门槛。抹不平的，是想讲的故事。', 'AI can level the barrier of technique. It can’t level the story you want to tell.'],
  notice: ['《阿鱼的好朋友克劳德》为同人创作，角色形象灵感来自 Claude，与 Anthropic 无关联。', '“Ayu’s Good Friend Claude” is a fan work. The character is inspired by Claude and is not affiliated with Anthropic.'],
  seasons: [['第一季', 'Season 1'], ['第二季', 'Season 2'], ['第三季', 'Season 3'], ['第四季', 'Season 4']],
  note: ['创作者手记', 'Creator’s note'], ask: ['看完聊聊', 'After watching'], play: ['放这一集', 'Play this one'], back: ['回片单', 'Back to the list'], nextEp: ['下一集', 'Next episode'],
  fail: ['这里放不了影片。可以在新窗口里看。', 'The film can’t play here. You can watch it in a new tab.'], openFilm: ['在新窗口看这一集', 'Watch this episode in a new tab'],
  zhOnly: ['短片是中文的。', 'The films are in Chinese.'],
};

// ---------- 信 ----------
export const DINNER = { letter: ['桌上的信纸', 'Letter paper on the table'], ayu: ['阿鱼', 'Ayu'] };                 // ✎
export const LETTER = {
  title: ['给阿鱼留一句话', 'Leave Ayu a note'], to: ['阿鱼：', 'Dear Ayu,'],
  why: ['来意', 'I’m here because'], whys: [['找阿鱼一起做点什么？', 'I’d like to make something with Ayu'], ['有个想法，请阿鱼帮忙做出来', 'I have an idea I’d like Ayu’s help to build'], ['我是老师，想了解研究意向', 'I’m a teacher and want to hear about your research interests'], ['就是想说句话', 'I just want to say something']],   // 最后一项 ✎
  body: ['想说的话', 'What you’d like to say'], name: ['怎么称呼你', 'What should I call you'], contact: ['怎么回你（邮箱、微信都行，可以不填）', 'How to reply (email or WeChat; optional)'],
  send: ['投进邮筒', 'Post it'], sending: ['正在寄…', 'Posting…'], empty: ['先写一句话再寄。', 'Write a line before posting.'],
  ok: ['信寄到了。谢谢你。', 'Your note has arrived. Thank you.'],                                  // ✎
  preview: ['这里是备用的小屋，信寄不出去。想找我，可以直接发邮件：', 'This is the backup house, so notes can’t be posted from here. To reach me, email me directly:'],   // ✎
  fail: ['没寄出去。可以再试一次，或者直接发邮件：', 'It didn’t go through. Try again, or email me directly:'],   // ✎
  busy: ['寄得太勤了，等一会儿再试。', 'Too many notes at once. Try again in a little while.'],          // ✎
  mailto: ['用邮件写', 'Write an email instead'],
};
export const CARD = {
  head: ['阿鱼 · 产品经理', 'Ayu · Product manager'], sub: ['2017 年起一直做产品', 'Building products since 2017'],
  one: ['我把没人愿意碰的功能，做成人愿意靠近的东西。', 'I turn the feature nobody wants to touch into something people want to come close to.'],
  rows: [
    [['做过', 'Worked at'], ['大疆、斗鱼海外直播、携程、音乐软件。现在在心理普筛与数字健康领域创业。', 'DJI, Douyu overseas live streaming, Ctrip, a music app. Now building a company in mental-health screening and digital health.']],
    [['作品', 'Made'], ['2 周 40 集的 AI 短片、8 个月的苏七镇、7 天的落日飞车，还有你现在看的这个站。', '40 AI short films in 2 weeks, Suqi Town in 8 months, Sunset Rally in 7 days, and the site you’re looking at.']],
    [['在找', 'Looking for'], ['认真做研究的心理健康团队。一个能一起定方向、一起负责的位置。', 'A mental health team that takes research seriously. A role with a shared say in direction and shared responsibility.']],
    [['在哪', 'Based in'], ['常驻上海和香港。', 'Shanghai and Hong Kong.']],
    [['学术', 'Studies'], WANT.a3],
  ],
  walk: ['不赶时间的话，走进去看看', 'If you’re not in a hurry, walk in and look around'],
  open: ['一页名片', 'One-page card'],                                                         // ✎              // ✎
};
export const DAWN = { card: ['今天的湖', 'The lake today'], save: ['存下这张明信片', 'Save this postcard'], saved: ['存好了', 'Saved'], hold: ['长按或右键图片，可以存下来', 'Press and hold or right-click the picture to save it'], from: ['阿鱼的世界', 'Ayu’s World'], write: ['给阿鱼留一句话', 'Leave Ayu a note'] };
// ---------- 右上角的更新提示 ----------
// 每一条更新不写在这里，在编辑页（edit.html）里加；这里只是按钮上的字  ✎
export const NEWS = { label: ['更新', 'New'], title: ['最近更新', 'What’s new'], unread: ['{n} 条没看过', '{n} unread'], go: ['去看看', 'Take me there'], ok: ['知道了', 'Got it'] };

export const MAPT = { title: ['阿鱼的湖边小屋', 'Ayu’s house by the lake'], here: ['你在这儿', 'You are here'] };
