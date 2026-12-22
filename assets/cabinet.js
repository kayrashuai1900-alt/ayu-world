/* The study and the workshop share a visitor and a stack of loose sheets. */
(() => {
  'use strict';
  const rooms = window.AyuRooms ||= {};
  const el = (parent,tag,cls,text) => {
    const e = document.createElement(tag);
    if (cls) e.className = 'cab-' + cls;
    if (text) e.textContent = text;
    parent.append(e);
    return e;
  };
  const div = (p,c,t) => el(p,'div',c,t);
  const btn = (p,c,t,action) => {
    const b = el(p,'button',c,t);
    b.type = 'button';
    if (action) b.onclick = action;
    return b;
  };
  const studyPlan = t => t(
    '未来几年，我希望继续深造，把「怎么让人愿意留在一段心理干预里」当成研究问题来做。目标在英国和美国。',
    'I hope to continue studying in the next few years. How do we help people stay engaged in a psychological intervention? That’s the question I want to research. I’m looking at the UK and the US.'
  );
  const where = t => t('常在香港、悉尼、上海，支持远程。','I spend time in Hong Kong, Sydney and Shanghai, and can work remotely.');
  const introduction = t=>t(
    '大学毕业后，我拿着校招的 Special Offer 进了大疆深圳总部，做产品管培生。后来在日本斗鱼做直播，在上海携程做境外出行，一直带着团队，把直播做得更好玩，把出门旅行变得更方便。现在，我回到大学时的专业心理学，在香港做心理健康和咨询方向的创业。初心没变：希望一个人微小的力量，也能让这个世界变好一点点。',
    'After university, I joined DJI’s Shenzhen headquarters as a product management trainee through a Special Offer on campus. I went on to work on live streaming at Douyu in Japan and international travel at Trip.com in Shanghai, leading teams to make streams more fun and travel easier. Now I’ve come back to my university subject, psychology. I’m starting a business in mental health and counselling in Hong Kong. I still hope that one person, in some small way, can make the world a little better.'
  );
  function library(t) {
    return [
      [t('经历','Career'),[
        [t('实习','2017'),t('2017 · 成都 · 第一份产品实习','2017 · Chengdu · My first product internship'),
          t('我跟着 mentor，从 0 到 1 做了一款给美国用户用的自拍 App。做着做着发现，这份工作要的是耐心、创造力和共情，而这三样我都喜欢。我喜欢这份工作！',
            'My mentor and I built a selfie app from scratch for people in the US. I discovered that the job called for patience, creativity and empathy, three things I love. I love this work!')],
        [t('赛事直播','Live'),t('2019 · 深圳 · RoboMaster 直播','2019 · Shenzhen · RoboMaster live'),
          t('校招进大疆后，我做过全球商城、官网和内部通讯软件，但最喜欢的还是 RoboMaster。这是一个面向全球工科生的机器人大赛，玩法有点像王者荣耀。我从 0 到 1 做了赛事直播的小程序、H5 和互动玩法，7 天迭代 30 多个版本是常事。很累。可是坐在决赛现场的观众中间，看着身边的人用我做的直播看比赛，那一刻作为产品经理，我很幸福。',
            'At DJI I worked on the global store, the official site and internal messaging. My favourite was RoboMaster, an international robotics competition for engineering students. It plays a bit like Honor of Kings. I built its live-streaming mini program, mobile site and interactive features from scratch. We often shipped over 30 versions in seven days. It was exhausting. Then I sat in the crowd at the finals and saw people next to me watching the stream I’d made. In that moment I felt so happy to be a product manager.'),
          t('这个比赛让我感觉全世界工程师最帅。','This competition made me think engineers are the coolest people in the world.')],
        [t('疆小猫','Kitty'),t('2020 · 深圳 · 疆小猫','2020 · Shenzhen · Jiang Xiaomao'),
          t('这是我离开大疆前的最后一个项目。内部系统临时要加一个反馈入口，可常见问题页根本没人点。我照着家里的猫求求，画了一只会跟着鼠标转眼睛的小猫，还给它写了人设和故事。我走以后，它长成了红包、公仔，摆进了大疆的展厅。',
            'This was my last project before I left DJI. We suddenly needed a way for people to send feedback in an internal system. Nobody clicked on the FAQ. So I drew a kitten based on my cat Qiuqiu, made its eyes follow the cursor and gave it a personality and a story. After I left, it appeared on red envelopes and as a figurine in DJI’s showroom.'),
          t('先替用户想一步，比塞给他们一个功能有用。','Thinking a step ahead for people helps more than handing them another feature.')],
        [t('海外直播','Global'),t('日本 · 斗鱼海外直播','Japan · Douyu live streaming'),
          t('从大疆出来，我接着做直播，这次是做给日本和中东的用户。还是产品经理，担子更重了，带着团队把直播做得更好玩。我看到了世界更多的可能，也遇见了很多不一样的人。',
            'After leaving DJI, I continued working on live streaming, this time for audiences in Japan and the Middle East. I was still a product manager, with more on my shoulders. I led a team to make live streaming more fun. I discovered new possibilities in the world and met people from so many walks of life.')],
        [t('车票','Rail'),t('上海 · 携程国际出行','Shanghai · International travel at Trip.com'),
          t('在携程，我做国际站的车票，也做海外景点的拓展，想让出门旅行更方便一点。做着做着，我对世界越来越好奇。2023 年夏末，我一个人开着车，绕冰岛走了一圈。墙上的地图里有这一段。',
            'At Trip.com I worked on train tickets for international travellers and added attractions abroad to make travel a little easier. I became more and more curious about the world. In late summer 2023, I drove around Iceland on my own. That trip is on the wall map.')],
        [t('音乐','Music'),t('音乐软件','A music app'),
          t('因为喜欢音乐，我去做了音乐软件的产品经理，主导了一次 App 改版。',
            'I love music, so I became a product manager for a music app and led a redesign.')],
        [t('现在','Now'),t('现在 · 香港 · 心理健康','Now · Hong Kong · Mental health'),
          t('我回到大学时的专业心理学，开始做心理健康和咨询方向的创业，和医院、大学一起合作。我做这一行的原因，就是海面上那句话：Make the world just a little better.',
            'I’ve returned to psychology, my subject at university, and started a business in mental health and counselling, working with hospitals and universities. The reason I do this is right there at the surface. Make the world just a little better.')]
      ]],
      [t('在读','Reading'),[
        ['心理学','Life','心理学与生活','Psychology and Life'],
        ['社会','Social','社会心理学','Social Psychology'],
        ['超越','Self','自卑与超越','What Life Could Mean to You'],
        ['平凡','World','平凡的世界','Ordinary World'],
        ['白夜行','Night','白夜行','Journey Under the Midnight Sun'],
        ['红楼梦','Dream','红楼梦','Dream of the Red Chamber'],
        ['窄门','Gate','窄门','Strait Is the Gate']
      ].map(([cn,en,title,titleEn])=>[t(cn,en),t(title,titleEn)])],
      [t('作品','Work'),[
        [t('短片','Films'),t('阿鱼和小克（短片 40 集）','Ayu & Xiaoke · 40 shorts'),
          t('2 周，40 集。零剪辑基础，和 AI 小克一起拍的。在放映厅。','2 weeks, 40 episodes. I made them with my AI partner Xiaoke, starting with no editing experience. Visit the cinema.')],
        [t('苏七镇','Suqi'),t('苏七镇奇缘','Suqi Town'),
          t('8 个月做 2D 版，3 周做毛毡版。在苏七镇。','8 months for 2D, 3 weeks for felt. Visit Suqi Town.')],
        [t('飞车','Rally'),t('落日飞车','Sunset Rally'),
          t('7 天做完，电脑和手机都能玩。在游戏房。','Made in 7 days for desktop and mobile. Visit the game room.')],
        [t('心理','Care'),t('高校心理服务系统','Campus mental health services'),
          t('心理健康项目里的产品，和三甲医院、大学合作。只讲思路，不放客户名和数据。','A mental health product built with a major hospital and a university. I can share the thinking behind it. Client names and data are private.')],
        [t('正念','Mind'),t('正念训练 App','Mindfulness training app'),
          t('心理健康项目里的另一款产品。只讲思路，不放客户名和数据。','Another mental health product. I can share the thinking behind it. Client names and data are private.')],
        [t('本站','Here'),t('阿鱼的世界（这个网站）','Ayu’s World · This site'),t('你现在就在里面。','You’re here right now.')]
      ]]
    ];
  }

  function places(t) {
    const visited=t('去过。','I’ve been here.'), now=t('现在常在的城市之一。','One of the cities I spend time in now.');
    return [
      [t('冰岛','Iceland'),64.9,-18.6,t('2023 年夏末，一个人，一辆特斯拉，环岛自驾。','Late summer, 2023. Just me, a Tesla and the road around Iceland.')],
      [t('挪威','Norway'),60.5,8.5,visited],
      [t('英国','UK'),52.5,-1.5,visited],
      [t('德国','Germany'),51,10,visited],
      [t('中东','Middle East'),25,52,t('做海外直播时的用户在这里。','People here used the live-streaming product I worked on.')],
      [t('日本','Japan'),36,138,t('去过，也做过这里的海外直播。','I’ve visited and worked on live streaming for people here.')],
      [t('韩国','Korea'),36.5,128,visited],
      [t('成都','Chengdu'),30.6,104,t('求学、生活了十年的地方，留下很多回忆。求求也是在这里抱回来的。','I spent ten years studying and living here. Many memories, including bringing Qiuqiu home.')],
      [t('上海','Shanghai'),31.2,121.5,now,true],
      [t('香港','Hong Kong'),22.3,114.2,now,true],
      [t('悉尼','Sydney'),-33.9,151.2,t('现在常在的城市之一，也一个人来旅行过。','One of my regular cities now. I’ve also travelled here alone.'),true],
      [t('墨尔本','Melbourne'),-37.8,145,t('一个人来旅行过。','I’ve travelled here alone.')]
    ];
  }
  function scraps(t) {
    return [
      [
        t('「地板太细了，感觉不好看，你或者可以做的颜色更深点，整体更大气一点。」\n苏七镇 · 麻将室第一版','“The floorboards are too narrow. It doesn’t look right. Maybe try a deeper colour so the whole thing feels grander.”\nSuqi Town · The first mahjong room'),
        t('「因为中国是绕右开，所以应该是先看见喷泉广场，然后直接往右开，拐进停车场。」\n苏七镇 · 走完第 67 版后','“We drive on the right in China, so we should see the fountain square first, then drive straight to the right and turn into the car park.”\nSuqi Town · After testing version 67'),
        t('「美术的东西服务于叙事的骨架。」\n阿鱼的世界','“The art serves the structure of the story.”\nAyu’s World'),
        t('「这个规划首先要理得特别清楚，不然就会出现这样反复的返工。」\n阿鱼的世界 · 第四版之后','“We need to get the plan really clear first or we’ll keep having to redo things like this.”\nAyu’s World · After version four'),
        t('「你别急着制作，先把素材集齐。」\n阿鱼的世界','“Don’t rush into making it. Gather all the materials first.”\nAyu’s World')
      ],[
        t('原来「绕喷泉开一圈」的走法，作废。\n苏七镇 · 第 67 版','The original route around the fountain was scrapped.\nSuqi Town · Version 67'),
        t('「允许重新尝试，最多三次。」三次之后道路还是接不上，那一轮就不再画道路了。\n苏七镇 · 道路样板','“Up to three retries allowed.” If the roads still didn’t connect after three attempts, there’d be no more road drawing that round.\nSuqi Town · Road prototype'),
        t('对话测到第 62 版，场景走到第 67 版。\n苏七镇','Dialogue tested through version 62, scenes through version 67.\nSuqi Town')
      ]
    ];
  }

  // The room itself stays put when an object is opened. Native dialogs keep
  // keyboard focus inside the current book or tool and restore it on close.
  function interior(host,api,kind) {
    const {t,en,reduced}=api;
    const world=div(host,'scene');
    world.classList.add('cab-'+kind);
    world.lang=en?'en':'zh-CN';
    const frame=div(world,'frame');
    const art=div(frame,'art');
    const floor=div(world,'floor');
    const hint=kind==='study'?btn(world,'hint'):div(world,'hint');
    const dialog=el(world,'dialog','dialog');
    const action=btn(dialog,'close',t('合上　×','Close　×'),()=>dismiss());
    const paper=div(dialog,'paper');
    const signal = new AbortController();
    let homeText='', visitor=12, selected=null, active=null;
    let step=0;
    function walk(target) {
      if (dialog.open) return;
      const b=world.getBoundingClientRect();
      if (!b.width) return;
      const p=typeof target==='number'?target:(target.left+target.width/2-b.left)*100/b.width;
      const x=Math.min(kind==='workshop'?78:94,Math.max(6,p));
      const moving=Math.abs(x-visitor)>5 && !reduced;
      visitor=x;
      world.style.setProperty('--foot',x+'%');
      const y=floor.offsetTop/world.clientHeight*100;
      clearTimeout(step);
      api.guest(x,y,moving?'walk':'stand');
      if (moving) step=setTimeout(()=>api.guest(x,y,'stand'),520);
    }
    function select(target) {
      selected?.classList.remove('is-on');
      selected=target;
      selected?.classList.add('is-on');
      world.classList.toggle('cab-focused',!!selected);
      if(selected){
        const rect=selected.getBoundingClientRect();
        world.style.setProperty('--point-x',(rect.x+rect.width/2)+'px');
        world.style.setProperty('--point-y',(rect.y+rect.height/2)+'px');
        world.style.setProperty('--radius',Math.max(82,Math.max(rect.width,rect.height)*.74)+'px');
        walk(rect);
      }
      hint.textContent=target?.dataset.hint||homeText;
    }
    function use(node,label,desc,activate) {
      node.setAttribute('aria-label',label);
      node.dataset.hint=desc||label;
      node.onpointerenter=e=>{if(e.pointerType==='mouse'&&!dialog.open)select(node)};
      node.onfocus=()=>{if(!dialog.open)select(node)};
      node.onblur=()=>{if(!dialog.open&&selected===node)select(null)};
      node.onpointerleave=()=>{if (!dialog.open)select(null)};
      node.onclick=e=>{select(node);activate(node,e)};
      return node;
    }
    function dismiss() {
      if (!dialog.open) return;
      host.dismiss=null;
      dialog.close();
      active?.classList.remove('is-taken');
      active=null;
      paper.replaceChildren();
      dialog.onkeydown=null;
      select(null);
    }
    function open(node,cls,title) {
      active=node;
      active.classList.add('is-taken');
      dialog.dataset.kind=cls;
      action.textContent=cls==='workspace'?t('← 工具间','← Workshop'):t('合上　×','Close　×');
      dialog.setAttribute('aria-label',title);
      paper.replaceChildren();
      if(!dialog.open)dialog.showModal();
      action.focus({preventScroll:true});
      host.dismiss=dismiss;
      return paper;
    }
    dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
    dialog.addEventListener('pointerdown',e=>{
      const b=dialog.getBoundingClientRect();
      if(e.target===dialog&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))dismiss();
    });
    world.addEventListener('pointerdown',e=>{
      const b=world.getBoundingClientRect();
      if(!e.target.closest('button,dialog,a'))walk((e.clientX-b.left)*100/b.width);
    });
    const size=new ResizeObserver(()=>walk(visitor));
    size.observe(world);
    function done() {
      dismiss();
      signal.abort();
      clearTimeout(step);
      size.disconnect();
      host.dismiss=null;
      world.remove();
    }
    return {world,frame,art,walk,open,use,done,signal:signal.signal,dialog,select,dismiss,hint,
      say(text){homeText=text;hint.textContent=text}};
  }

  // Hand-drawn, deliberately borderless chart. The coordinates in the
  // source use an equirectangular graticule from 84°N to 60°S.
  const chart=`<svg viewBox="0 0 360 144" aria-hidden="true">
    <g fill="none" stroke="#587685" opacity=".22" stroke-width=".45">
      <path d="M0 24H360M0 54H360M0 84H360M0 114H360M30 0V144M60 0V144M90 0V144M120 0V144M150 0V144M180 0V144M210 0V144M240 0V144M270 0V144M300 0V144M330 0V144"/>
    </g>
    <g fill="#296076" stroke="#205164" stroke-width=".5" stroke-linejoin="round">
      <path d="M12 19L20 13 33 14 43 15 57 13 65 16 85 16 86 21 96 25 88 28 95 32 104 29 102 21 111 26 118 25 121 32 127 34 118 38 113 38 104 43 103 48 99 51 99 58 96 55 96 53 90 54 85 55 83 60 86 65 91 63 89 67 96 72 103 75 98 76 95 74 85 69 77 66 72 61 68 53 67 57 64 55 60 49 56 44 55 35 48 31 42 27 36 25 31 24 21 25 16 29 11 30 18 23 20 22Z"/>
      <path d="M68 14L62 10 78 7 89 7 82 11ZM99 14L93 9 97 7 111 14 115 21 107 18 102 15ZM118 8L127 3 143 1 159 4 155 16 141 19 133 24 126 18 123 12Z"/>
      <path d="M96 62L105 63 107 65 100 64ZM109 65L115 65 109 67ZM102 76L109 73 118 75 128 81 131 85 143 89 144 96 138 101 134 110 127 115 121 117 119 126 113 131 114 137 109 137 106 130 108 117 110 106 104 98 99 93 99 89 102 86 100 81Z"/>
      <path d="M162 36L170 36 177 32 175 28 181 28 187 29 193 30 191 25 195 22 202 18 193 20 192 25 185 25 185 20 195 14 205 12 214 13 222 18 218 13 237 15 244 12 263 12 272 8 294 12 304 11 315 14 329 12 341 16 355 18 356 22 346 21 343 27 337 33 338 26 328 25 318 29 321 34 311 41 309 45 306 41 304 43 301 47 304 53 299 60 291 63 288 68 289 72 286 74 282 72 281 77 285 83 281 81 277 69 273 64 266 62 261 67 258 76 255 73 252 65 248 60 242 59 237 58 232 56 228 55 232 59 238 61 236 66 223 70 219 62 215 57 217 54 215 51 207 49 205 44 214 41 220 42 218 38 209 38 204 41 201 40 202 45 198 43 197 40 194 39 195 41 193 42 190 38 188 37 185 40 180 40 179 47 171 46 170 41 175 40 177 38 177 35 172 38 166 38Z"/>
      <path d="M172 33L172 29 175 28 174 32ZM177 32L176 27 179 25 181 31ZM157 19L161 17 166 20 161 21ZM163 69L166 61 172 56 175 49 189 47 191 51 201 53 208 52 212 53 214 58 219 67 225 72 231 72 224 81 221 86 220 95 214 102 214 108 208 116 199 118 194 101 193 92 187 84 188 79 178 78 173 80 164 75ZM224 102L230 97 227 108 224 110Z"/>
      <path d="M311 52L318 46 320 41 323 44 319 47ZM317 39L323 40 322 42 318 41ZM299 59L301 58 301 62 299 62ZM300 65L305 69 304 75 300 71ZM276 80L285 88 285 92 280 88ZM286 91L295 92 291 94ZM288 85L295 80 299 84 295 88 290 87ZM301 86L306 82 305 88 304 90ZM312 86L321 86 331 93 323 94 318 90 314 92Z"/>
      <path d="M293 107L300 104 302 99 308 98 311 96 316 99 320 101 322 96 326 101 333 111 331 118 325 123 319 121 315 118 313 116 308 116 300 119 295 118ZM323 125L327 125 326 128 324 127ZM354 119L357 122 354 126ZM353 126L349 129 346 127 351 125Z"/>
    </g>
    <path d="M43 89L45 97 49 100 45 102 43 111 41 102 37 100 41 97Z" fill="#aa4f36"/>
  </svg>`;
  function mapPage(p,t) {
    const list=places(t);
    el(p,'h2','heading',t('墙上的世界地图','The map on the wall'));
    const wall=div(p,'map');
    wall.innerHTML=chart;
    const row=div(p,'places');
    const location=div(p,'location');
    location.setAttribute('aria-live','polite');
    const pins=[],links=[];
    function choose(n) {
      const [name,,,line]=list[n];
      pins.forEach((b,i)=>b.classList.toggle('is-on',i===n));
      links.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
      location.replaceChildren();
      el(location,'b','',name);
      el(location,'span','',line);
    }
    list.forEach(([name,lat,lon],i)=>{
      const b=btn(wall,'pin','',()=>choose(i));
      b.style.left=((lon+180)/360*100)+'%';
      b.style.top=((84-lat)/144*100)+'%';
      b.title=name;
      b.classList.toggle('base',!!list[i][4]);
      b.setAttribute('aria-label',name);
      b.tabIndex=-1;
      b.onpointerenter=e=>{if(e.pointerType==='mouse')choose(i)};
      pins.push(b);
      links.push(btn(row,'city',name,()=>choose(i)));
    });
    el(p,'p','baseText',where(t));
    choose(0);
  }
  function sheet(p,line,title,body){
    el(p,'small','type',line);
    el(p,'h2','heading',title);
    el(p,'p','body',body);
  }
  // Illustrated keepsakes occupy photo mounts until the originals arrive.
  // The kitten has a real photograph, used without replacing its subject.
  const keepsakes=[
    // A camera at sunset, Chengdu.
    `<circle cx="231" cy="69" r="45" fill="#ffa36c"/>
    <path d="M-4 118L63 62 92 87 137 59 190 88 265 64 330 94V227H-4" fill="#3c8290"/>
    <path d="M0 137L48 104 100 97 174 135 250 107 320 90V240H0" fill="#174e75"/>
    <path d="M0 156Q79 136 167 157T320 151V240H0" fill="#143356"/>
    <path d="M40 40q11 -5 17 0q4 -6 14 -9M116 25q7 -3 11 1q4 -5 12 -6" fill="none"/>
    <g transform="translate(86 77) rotate(-5 70 60)" stroke="#0d2849" stroke-width="4">
      <path d="M10 24Q-37 26 -29 76C-22 137 -2 117 44 127" fill="none" stroke="#ce6854" stroke-width="7"/>
      <path d="M0 22H42L52 4 98 5 109 23 145 21 147 114 -2 112Z" fill="#ffdaa1"/>
      <path d="M1 47H143V100L0 99Z" fill="#dd694a"/>
      <path d="M7 22V12H29V22M114 31H130V40H113Z" fill="#b8d9cc"/>
      <circle cx="74" cy="66" r="37" fill="#f5deaf"/><circle cx="74" cy="66" r="28" fill="#28647d"/>
      <circle cx="74" cy="66" r="18" fill="#091f3d"/><circle cx="63" cy="55" r="8" fill="#ffebba" stroke="none"/>
    </g>`,
    // Under the arena lights.
    `<path d="M0 84Q160 131 320 82V240H0" fill="#183c68"/>
    <g fill="#ffe887" opacity=".34"><path d="M25 31L185 190 74 199Z"/><path d="M297 27L122 191 236 204Z"/></g>
    <path d="M-25 78Q157 150 345 69M-25 104Q151 173 345 93" stroke="#ffde8e" stroke-dasharray="3 7 5 4" stroke-width="3" fill="none"/>
    <path d="M0 183L320 153V240H0Z" fill="#114967"/>
    <path d="M-13 219L280 170M160 230L320 179" stroke="#68afaa" stroke-width="2"/>
    <g transform="rotate(-9 153 133)" stroke="#081e3d" stroke-width="4">
      <path d="M86 118L193 123 246 99 214 147 95 160Z" fill="#efa253"/>
      <path d="M85 122L106 161 206 171 207 131Z" fill="#e85347"/>
      <path d="M121 121L128 83 178 78 182 123Z" fill="#3f858b"/>
      <path d="M120 59L184 60 197 100 120 94Z" fill="#fc8758"/>
      <path d="M174 71L239 49 242 62 178 84ZM135 56V34" fill="#ffd293"/>
      <circle cx="136" cy="32" r="7" fill="#f76b54"/>
      <circle cx="114" cy="166" r="23" fill="#265777"/><circle cx="114" cy="166" r="11" fill="#f2d094"/>
      <circle cx="193" cy="175" r="23" fill="#265777"/><circle cx="193" cy="175" r="11" fill="#f2d094"/>
    </g><path d="M140 75L161 76" stroke="#fff7b9" stroke-width="7"/>`,
    null,
    // A broadcasting tower, Japan.
    `<circle cx="214" cy="104" r="66" fill="#f77352"/>
    <path d="M0 169L0 95H22V124H36V105H56V133H102V102H119V166H145V137H168V166H214V122H224V104H247V88H271V133H295V109H320V231H0Z" fill="#2a6481"/>
    <path d="M0 221V128H38V165H66V115H90V199H132V146H152V197H199V164H257V142H275V166H320V227Z" fill="#102950"/>
    <path d="M0 148H35M147 167H121M47 183H96M249 198H310M198 178H252M296 125H307" stroke="#fab66a" stroke-dasharray="3 6 4 8" stroke-width="9"/>
    <path d="M200 21L171 150 129 210 165 210Q202 122 236 210H267L219 150Z" fill="#e85741" stroke="#a84040" stroke-width="2"/>
    <path d="M198 33V11M190 74H211M183 94L209 119H179L211 95M175 126L224 150H169L216 127M157 169H177M216 169H237" stroke="#fff2c7" stroke-width="4" fill="none"/>
    <path d="M164 117H228L224 129H170ZM30 215H320V240H0Z" fill="#0a2245"/>
    <path d="M174 121H222" stroke="#ffefb5" stroke-width="3.5" stroke-dasharray="3 4"/>
    <path d="M175 48Q162 34 175 20M222 48Q237 33 220 20M163 58Q141 35 162 11M235 57Q256 32 233 9" stroke="#ffebc9" stroke-width="2" fill="none"/>`,
    // Road through Iceland.
    `<circle cx="213" cy="75" r="36" fill="#fff0a5"/>
    <path d="M0 133L58 35 126 96 147 69 201 123 257 80 294 40 320 67V240H0" fill="#307590"/>
    <path d="M34 78L58 35 102 76 72 64 69 71 55 52ZM257 80L294 40 320 67 299 56 287 64 291 54Z" fill="#e4e6c6"/>
    <path d="M0 110L46 105 118 128 170 132 277 98 320 72V236H0" fill="#276782"/>
    <path d="M0 124Q62 143 166 137T320 110V231H0Z" fill="#66a598"/>
    <path d="M0 164L42 151 198 147 125 169 143 187 320 136V240H0" fill="#276878"/>
    <path d="M87 236C326 166 62 158 170 132C89 151 298 178 276 230Z" fill="#102953"/>
    <path d="M183 225L208 213M220 205L227 200M224 186L217 183M200 175L195 173M181 166L175 163M161 150L164 153" stroke="#ffecab" stroke-width="3"/>
    <g transform="translate(184 165) rotate(10)"><path d="M-18 -4L-8 -16H9L19 -4 18 11H-19Z" fill="#ff724d" stroke="#10284b" stroke-width="3"/>
    <path d="M-13 -5L-7 -12H7L12 -5Z" fill="#24436b"/><path d="M-16 4H-9M9 4H16" stroke="#ffe7a3" stroke-width="4"/></g>`,
    // A record by the window.
    `<path d="M15 0H123V189H15" fill="#ffb476"/><path d="M16 0L51 0 38 88 14 179ZM98 0L120 114 126 0" fill="#fd7250"/>
    <circle cx="161" cy="120" r="91" fill="#0c2645"/>
    <circle cx="161" cy="120" r="82" fill="none" stroke="#2e5879" stroke-width="2"/>
    <circle cx="161" cy="120" r="74" fill="none" stroke="#3c7186" stroke-width="2"/>
    <circle cx="161" cy="120" r="70" fill="none" stroke="#3c7186" stroke-width="2"/>
    <circle cx="161" cy="120" r="55" fill="none" stroke="#3c7186" stroke-width="3"/>
    <circle cx="161" cy="120" r="36" fill="#f16b4e"/>
    <circle cx="161" cy="120" r="6" fill="#fff3bf"/>
    <path d="M274 48L262 126 222 160" fill="none" stroke="#ffe4ac" stroke-width="8"/>
    <circle cx="274" cy="48" r="16" fill="#79bdb2"/><path d="M231 143L240 156 215 175 205 163Z" fill="#ffbf6d"/>
    <path d="M162 118L78 92 102 55ZM194 149L212 192 198 201Z" fill="#ddd8a1" opacity=".22"/>`,
    // Two seats overlooking the harbour.
    `<path d="M0 60Q66 43 106 89L164 61L253 88L320 64V167H0" fill="#37708a"/>
    <circle cx="243" cy="59" r="33" fill="#ffda90"/>
    <path d="M0 134V94H34V66H48V114H74V74H96V128H110V113H121V49L130 35 141 49V114H170V93H191V129H214V103H231V120H248V98H286V81H300V132Z" fill="#17416c"/>
    <path d="M1 113H120M148 121H285M69 101H91M121 73H142M244 111H291" stroke="#ffe099" stroke-dasharray="3 6 4 6" stroke-width="4"/>
    <path d="M0 130H320V217H0" fill="#4494a9"/>
    <path d="M4 153L120 142M93 161H141M213 145H296M222 152H269M218 163H261M83 170H164M13 165H29" stroke="#f7d798" stroke-width="2"/>
    <path d="M0 186Q158 164 320 193V230H0" fill="#113055"/>
    <path d="M62 133H141V170H62ZM174 133H253V170H174ZM55 178L143 176V183H55ZM170 176L258 178V183H170Z" fill="#ef8050" stroke="#122954" stroke-width="3"/>
    <path d="M68 167V199M136 167V199M182 167V201M249 167V199" stroke="#d45947" stroke-width="5"/>`
  ];
  function picture(parent,t,index) {
    const mount=div(parent,'mount');
    if(index===2){
      const photo=el(mount,'img','figurine');
      photo.src='assets/minicat_photo_ayu.jpg';
      photo.alt=t('阿鱼拍的疆小猫公仔','Jiang Xiaomao figurine, photographed by Ayu');
      photo.draggable=false;
      return;
    }
    const dark=index===1||index===5;
    mount.setAttribute('role','img');
    mount.setAttribute('aria-label',t('手绘插图','Illustration'));
    mount.innerHTML=`<svg viewBox="0 0 320 224" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
      <defs>
        <linearGradient id="cab-dusk" x1="0" x2="0" y1="0" y2="1">
          <stop stop-color="${dark?'#082045':'#629fa9'}"/><stop offset=".6" stop-color="${dark?'#465676':'#ffcf8c'}"/><stop offset="1" stop-color="#ee7c58"/>
        </linearGradient>
      </defs>
      <path d="M0 0H320V224H0Z" fill="url(#cab-dusk)"/>
      <path d="M-12 49L69 46 11 53ZM244 95L281 91 328 90 282 96ZM228 55L321 49 310 58Z" fill="#fff1c8" opacity=".4"/>
      <path d="M43 16v6M40 19h6M277 60v8M273 64h8M165 35v5M163 37h4" stroke="#ffe6ae" stroke-width="1.6"/>
      ${keepsakes[index]}
    </svg>`;
  }
  function memory(content,t,row,index) {
    const [,title,text,back]=row;
    const album=div(content,'album');
    const mount=back?btn(album,'postcard'):div(album,'postcard');
    const front=div(mount,'post-front');
    picture(front,t,index);
    if(back){
      el(front,'span','post-tab',t('封底  ↻','Flip  ↻'));
      const reverse=div(mount,'post-back',back);
      mount.setAttribute('aria-pressed','false');
      reverse.setAttribute('aria-hidden','true');
      mount.onclick=()=>{
        const flipped=mount.classList.toggle('flipped');
        mount.setAttribute('aria-pressed',String(flipped));
        reverse.setAttribute('aria-hidden',String(!flipped));
        front.setAttribute('aria-hidden',String(flipped));
      };
    }
    const lines=div(content,'memoir');
    el(lines,'h2','heading',title);
    el(lines,'p','body',text);
  }
  function reading(ctx,t,anchor,group,entries,index) {
    const p=ctx.open(anchor,'reading',group);
    const labels=[
      t('这几本，是我重新回到心理学时读的。','I read these when I came back to psychology.'),
      t('这几本，和工作没关系，是我。','These have nothing to do with work. They’re me.')
    ];
    [entries.slice(0,3),entries.slice(3)].forEach((books,i)=>{
      el(p,'h3','reading-label',labels[i]);
      const tier=div(p,'reading-tier');
      books.forEach(([,title],j)=>{
        const n=j+(i?3:0);
        const book=div(tier,'reading-book',title);
        book.style.setProperty('--cover',colours[(n+5)%colours.length]);
        if(index===n)book.classList.add('current');
      });
    });
    el(p,'p','reading-foot',t('我在读，也推荐。','I’m reading these. I recommend them, too.'));
  }
  function volume(ctx,t,anchor,group,entries,index,album=false) {
    const p=ctx.open(anchor,album?'memory':'book',group);
    const content=div(p,'excerpt');
    const controls=div(p,'controls');
    const prev=btn(controls,'page',t('← 上一本','← Previous'),()=>show(index-1));
    const count=div(controls,'pagecount');
    const next=btn(controls,'page',t('下一本 →','Next →'),()=>show(index+1));
    content.setAttribute('aria-live','polite');
    function show(i) {
      index=(i+entries.length)%entries.length;
      const [,title,text]=entries[index];
      content.replaceChildren();
      if(album)memory(content,t,entries[index],index);
      else sheet(content,group,title,text);
      count.textContent=(index+1)+' / '+entries.length;
      ctx.dialog.scrollTop=0;
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
        content.animate([{opacity:.3,transform:'translateX(5px)'},{opacity:1,transform:'none'}],{duration:220});
    }
    ctx.dialog.onkeydown=e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();e.stopPropagation();
        show(index+(e.key==='ArrowRight'?1:-1));
      }
    };
    show(index);
  }

  const colours=['#7a3937','#326380','#307674','#334d88','#9f4a35','#284d65','#97423b','#3d6f74','#964735'];
  function spine(button,short,n) {
    // Worn leather, pencilled bands and the occasional loose page.
    const shade=colours[n%colours.length],top=3+n%3,trim=n%2===0;
    const paper=div(button,'back');
    paper.style.setProperty('--h',(91-((n*3)%5)*3)+'%');
    paper.style.setProperty('--lean',(n%5===4?4:(n%4===0?-1:0))+'deg');
    paper.innerHTML=`<svg viewBox="0 0 56 128" preserveAspectRatio="none" aria-hidden="true">
      <path fill="#0a1428" d="M2 ${top} Q30 -4 54 ${top}L55 127L1 128Z"/>
      <path fill="#d8b389" d="M4 ${top} Q27 ${top-4} 52 ${top}L51 12L4 11Z"/>
      <path fill="${shade}" d="M1 ${top+3}Q23 ${top-1} 53 ${top+3}L55 124Q24 127 2 125Z"/>
      <path fill="#ffcf8d" opacity=".18" d="M8 6L14 6L11 100 10 84 9 119 6 124ZM29 6L40 5L47 8 40 9Z"/>
      <path fill="#070e2c" opacity=".33" d="M44 6L51 7L54 124L45 124L41 122Z"/>
      <g stroke="#f2bb6b" stroke-width="1.3" fill="none" opacity=".8">
        <path d="M3 13Q21 10 52 13M2 110Q31 113 53 110M3 117Q29 121 52 117"/>
        ${trim?'<path d="M4 17Q26 15 52 17M3 101Q28 104 52 101"/>':'<path d="M27 95L31 99 27 103 23 99Z"/>'}
      </g>
      <path fill="#152744" opacity=".46" d="M1 118L31 122L55 117L55 126H2Z"/>
    </svg>`;
    el(paper,'span','short',short);
  }
  function hotspot(ctx,parent,cls,label,explain,handler) {
    const node=ctx.use(btn(parent,'spot'),label,explain,handler);
    node.classList.add('cab-'+cls);
    el(node,'span','tag',label);
    return node;
  }
  rooms[4]=(host,api)=>{
    const {t}=api,ctx=interior(host,api,'study');
    const books=div(ctx.art,'books');
    const desk=div(ctx.art,'desk');
    const bookList=library(t);
    const zones=[];
    const winter=t('2017 年冬天，我做了第一份产品经理实习。到今天，正好十年。',
                   'In the winter of 2017 I started my first product management internship. It’s been exactly ten years.');
    ctx.hint.setAttribute('aria-haspopup','dialog');
    ctx.hint.setAttribute('aria-label',winter);
    ctx.hint.onclick=()=>{
      api.remember('study');
      const p=ctx.open(ctx.hint,'letter',winter);
      el(p,'h2','heading winter',winter);
      el(p,'p','body',introduction(t));
    };
    bookList.forEach(([name,list],r)=>{
      const shelf=div(books,'shelf');
      shelf.setAttribute('role','group');
      shelf.setAttribute('aria-label',name);
      el(shelf,'span','label',name);
      list.forEach(([short,title],i)=>{
        const b=btn(shelf,'book');
        spine(b,short,[0,5,10][r]+i);
        ctx.use(b,name+' · '+title,'「 '+name+' 」　'+title,()=>{
          api.remember('study');
          if(r===1)reading(ctx,t,b,name,list,i);
          else volume(ctx,t,b,name,list,i,r===0);
        });
        zones.push(b);
      });
    });
    zones.push(hotspot(ctx,desk,'memo',t('在找什么','Looking for'),t('便签 · 在找什么，以后','Notes · What comes next'),b=>{
      const p=ctx.open(b,'letter',b.dataset.hint);
      sheet(p,t('便签','A note'),t('在找什么','What I’m looking for'),
        t('我在找认真做研究的心理健康团队。研究证明什么有效，我负责让人愿意用、愿意回来。我想找的是能一起定方向、一起负责的位置，不是一次外包。',
          'I’m looking for a mental health team that takes research seriously. Research shows us what works. My job is to help people want to use it and come back. I want a role with a shared say in direction and shared responsibility, beyond a one-off contract.'));
      el(p,'h3','subheading',t('以后','Further ahead'));
      el(p,'p','body',studyPlan(t));
    }));
    zones.push(hotspot(ctx,desk,'atlas',t('去过的地方','Places'),where(t),b=>mapPage(ctx.open(b,'atlas',b.dataset.hint),t)));
    zones.push(hotspot(ctx,desk,'work',t('现在与学术','Work & studies'),t('台灯下 · 现在在做的事和学术背景','By the lamp · Work and studies'),b=>{
      const p=ctx.open(b,'letter',b.dataset.hint);
      sheet(p,t('书桌','On the desk'),t('现在在做的事','Current work'),
        t('在一家新成立的心理健康公司做产品负责人。项目在和三甲医院合作，和大学联合做普测。','I lead product at a new mental health company. We work with a major hospital and run population-wide screening in partnership with a university.'));
      el(p,'h3','subheading',t('学术背景','Academic background'));
      el(p,'p','body',t('专业第一 · 985 重点 · GPA 3.8 · 现任职学校 QS 33。涉及隐私，想了解可以私聊。','First in my major · Project 985 university · GPA 3.8 · Current institution ranked 33rd by QS. I’m happy to share more in private.'));
      el(p,'small','credit',t('产品原型 · 待补','Product prototypes · To come'));
    }));
    const pan=btn(ctx.world,'pan','',()=>turn(!atDesk));
    const narrow=matchMedia('(max-aspect-ratio: 11/10)');
    let atDesk=false;
    function turn(right) {
      const single=narrow.matches;
      atDesk=single&&right;
      ctx.world.classList.toggle('to-desk',atDesk);
      books.inert=atDesk;
      desk.inert=single&&!atDesk;
      pan.textContent=atDesk?t('←  回书架','←  Bookshelf'):t('去书桌与地图  →','Desk & map  →');
      ctx.hint.disabled=atDesk;
      ctx.hint.classList.toggle('by-desk',atDesk);
      ctx.hint.removeAttribute('aria-label');
      if(!atDesk)ctx.hint.setAttribute('aria-label',winter);
      ctx.say(atDesk?
        t('翻一翻桌上的纸，看看墙上的地图。','Look through the papers and the map on the wall.'):
        winter);
      ctx.walk(atDesk?68:15);
    }
    turn(false);
    narrow.addEventListener('change',()=>turn(atDesk),{signal:ctx.signal});
    // Wheel and keyboard users browse spines without forcing a page open.
    let recent=0,pick=-1;
    function shift(dir) {
      const visible=zones.filter(b=>!b.closest('[inert]'));
      const chosen=visible.findIndex(b=>b.classList.contains('is-on'));
      pick=(chosen>=0?chosen:pick)+dir;
      pick=(pick+visible.length)%visible.length;
      visible[pick].focus({preventScroll:true});
      ctx.select(visible[pick]);
    }
    ctx.world.addEventListener('wheel',e=>{
      if(ctx.dialog.open||Math.abs(e.deltaY)<8||e.ctrlKey)return;
      if(performance.now()-recent>230){shift(Math.sign(e.deltaY));recent=performance.now()}
    },{passive:true});
    ctx.world.addEventListener('keydown',e=>{
      if(!ctx.dialog.open&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){
        e.preventDefault();e.stopPropagation();shift(e.key==='ArrowRight'?1:-1);
      }
    });
    return ctx.done;
  };

  // These two pocket tools are also exportable as self-contained offline
  // pages. Their entire runtime lives in this function, with no remote data.
  function runTool(root,mode,en,exportable=true) {
    const t=(cn,us)=>en?us:cn;
    const title=mode?t('纯色封面生成器','Solid cover maker'):t('布局调节器','Layout tuner');
    const css=`
      .ayu-tool{display:grid;gap:18px;color:#16344b;font-family:"Songti SC",STSong,Georgia,serif;line-height:1.45}
      .ayu-tool *{box-sizing:border-box;min-width:0}
      .ayu-tool h2{font-size:clamp(23px,4vw,32px);margin:0;letter-spacing:.04em}
      .ayu-tool .at-main{display:grid;grid-template-columns:1fr 1.1fr;gap:24px;align-items:center}
      .ayu-tool .at-settings{display:grid;gap:15px}
      .ayu-tool .at-settings label{display:grid;gap:6px;font-size:15px;font-weight:600}
      .ayu-tool input,.ayu-tool select,.ayu-tool textarea{margin:0;font:inherit;color:inherit;accent-color:#a83e30;border:1px solid #21486766;background:#ffffff52;border-radius:2px;padding:6px;width:100%}
      .ayu-tool input[type=range]{height:26px;padding:0}
      .ayu-tool input[type=color]{height:35px;padding:2px;cursor:pointer}
      .ayu-tool input[type=text],.ayu-tool select{font-size:16px}
      .ayu-tool .at-stage{display:flex;justify-content:center;align-items:center;min-height:185px}
      .ayu-tool canvas{display:block;max-width:100%;width:auto;max-height:min(38vh,320px);height:auto;box-shadow:0 4px 9px #03244a33}
      .ayu-tool .at-grid{width:100%;height:208px;display:grid;background:#1b405b13;overflow:hidden}
      .ayu-tool .at-grid i{background:#355e79;border-bottom:3px solid #173a56}
      .ayu-tool .at-grid i:nth-child(3n+2){background:#c45c4a}
      .ayu-tool .at-grid i:nth-child(3n){background:#58a099}
      .ayu-tool textarea{font:12px/1.4 ui-monospace,monospace;resize:none;min-height:120px;overflow:auto;white-space:pre}
      .ayu-tool .at-actions{display:flex;gap:14px;flex-wrap:wrap;align-items:center}
      .ayu-tool button{cursor:pointer;border:0;white-space:normal;font-family:inherit;font-size:15px;font-weight:600;line-height:1.3;padding:10px 14px;border-radius:2px;background:#163e5e;color:#fff3dc;transition:background .25s;min-height:40px}
      .ayu-tool .at-offline{border:0;padding-inline:0;letter-spacing:.015em;background:none;color:#153b57;text-decoration:underline;text-underline-offset:5px;text-decoration-color:#a64a34}
      .ayu-tool button:hover{background:#a74637;color:white}
      .ayu-tool .at-offline:hover{background:none;color:#a74637}
      .ayu-tool .at-status{font-size:13px;min-height:1.4em}
      @media(max-width:620px){
        .ayu-tool{gap:12px}.ayu-tool .at-main{grid-template-columns:100%;gap:12px}.ayu-tool .at-settings{gap:9px}
        .ayu-tool .at-stage{order:-1;min-height:100px}.ayu-tool canvas{max-height:170px}.ayu-tool .at-grid{height:125px}
        .ayu-tool .at-actions{gap:9px}.ayu-tool button{font-size:14px;padding-inline:11px}
      }`;
    const add=(p,tag,cls,label)=>{
      const node=document.createElement(tag);
      if(cls)node.className='at-'+cls;
      if(label)node.textContent=label;
      p.append(node);return node;
    };
    root.classList.add('ayu-tool');
    add(root,'style','',css);
    add(root,'h2','',title);
    const shell=add(root,'div','main'),settings=add(shell,'div','settings'),stage=add(shell,'div','stage');
    const actions=add(root,'div','actions'),status=add(root,'div','status');
    status.setAttribute('role','status');
    const field=(labelText,type,value,min,max)=>{
      const lab=add(settings,'label');
      const caption=add(lab,'span','',labelText);
      const input=add(lab,'input');
      input.type=type;
      if(type==='range'){
        input.min=min;input.max=max;
        const update=()=>caption.textContent=labelText+'　'+input.value;
        input.addEventListener('input',update);
      }
      input.value=value;
      if(type==='range')input.dispatchEvent(new Event('input'));
      return input;
    };
    const button=(text,fn,cls)=>{
      const b=add(actions,'button',cls,text);
      b.type='button';
      b.onclick=fn;
    };
    const save=(file,blob)=>{
      if(!blob)return;
      const a=document.createElement('a');
      a.href=URL.createObjectURL(blob);a.download=file;a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    if(!mode){
      const cols=field(t('每行列数','Columns'),'range',3,1,6);
      const gap=field(t('间距 · px','Gap · px'),'range',10,0,40);
      const pad=field(t('外边留白 · px','Padding · px'),'range',14,0,48);
      const board=add(stage,'div','grid');
      const code=add(root,'textarea');
      root.insertBefore(code,actions);
      code.setAttribute('aria-label',t('布局代码','Layout CSS'));
      code.readOnly=true;
      const paint=()=>{
        const tracks='repeat('+cols.value+', minmax(0, 1fr))';
        const padding=pad.value+'px',space=gap.value+'px';
        code.value=['.layout {','  display: grid;','  grid-template-columns: '+tracks+';','  gap: '+space+';','  padding: '+padding+';','}'].join('\n');
        // Scale the preview against a 480px surface for the narrowest devices.
        const k=Math.min(1,Math.max(.1,board.clientWidth/480),Math.max(.1,board.clientHeight/240));
        Object.assign(board.style,{gridTemplateColumns:tracks,gap:gap.value*k+'px',padding:pad.value*k+'px'});
        board.replaceChildren();
        for(let i=0;i<cols.value*3;i++)add(board,'i');
        status.textContent='';
      };
      root.oninput=paint;
      paint();
      button(t('复制 CSS','Copy CSS'),async()=>{
        let ok=false;
        try{await navigator.clipboard.writeText(code.value);ok=true}catch(_){
          code.focus();code.select();
          try{ok=document.execCommand('copy')}catch(_){}
        }
        status.textContent=ok?t('已复制','Copied'):t('代码已选中，请手动复制。','The code is selected. Copy it manually.');
      });
      button(t('下载 CSS','Save CSS'),()=>save('layout.css',new Blob([code.value],{type:'text/css'})));
    }else{
      const words=field(t('标题','Title'),'text',t('7天假','Seven Days Off'));
      words.maxLength=60;
      const color=field(t('底色','Colour'),'color','#26457e');
      const lab=add(settings,'label','',t('尺寸','Size'));
      const sizes=[[1080,1440],[1080,1920],[1080,1080],[1920,1080]];
      const ratio=add(lab,'select');
      sizes.forEach(([w,h],i)=>add(ratio,'option','',w+' × '+h).value=i);
      const canvas=add(stage,'canvas'),c=canvas.getContext('2d');
      const paint=()=>{
        const [w,h]=sizes[ratio.value];
        canvas.width=w;canvas.height=h;
        c.fillStyle=color.value;c.fillRect(0,0,w,h);
        const [r,g,b]=color.value.slice(1).match(/../g).map(n=>parseInt(n,16));
        c.fillStyle=(r*299+g*587+b*114>145000)?'#081f3a':'#fff5e4';
        const text=words.value.trim();
        canvas.setAttribute('aria-label',text);
        c.textAlign='center';c.textBaseline='middle';
        let size=Math.min(w,h)*.134,lines=[];
        do{
          c.font='bold '+size+'px "Songti SC",STSong,Georgia,serif';
          lines=[''];
          for(const char of Array.from(text)){
            const j=lines.length-1;
            if(c.measureText(lines[j]+char).width>w*.82)lines.push(char.trimStart());
            else lines[j]+=char;
          }
          if(lines.length*size*1.35<=h*.76)break;
          size*=.92;
        }while(size>16);
        lines.forEach((line,i)=>c.fillText(line.trim(),w/2,h/2+(i-(lines.length-1)/2)*size*1.35));
        status.textContent='';
      };
      root.oninput=paint;ratio.onchange=paint;
      paint();
      button(t('下载封面 PNG','Save cover PNG'),()=>canvas.toBlob(blob=>save('ayu-cover.png',blob)));
    }
    if(exportable)button(t('带走离线工具 ↓','Save offline tool ↓'),()=>{
      const html='<!doctype html><html lang="'+(en?'en':'zh-CN')+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><body style="background:#fff3da;margin:5vw auto;max-width:720px;padding:18px"><main></main><script>('+runTool.toString()+')(document.querySelector("main"),'+mode+','+en+',false)<\/script></body></html>';
      save(mode?'ayu-cover.html':'ayu-layout.html',new Blob([html],{type:'text/html;charset=utf-8'}));
    },'offline');
  }

  // A jelly stamp, a fan of paint chips and a portable plotter.
  function instrument(n) {
    const jelly=`<g stroke-linejoin="round" stroke-linecap="round">
      <defs>
        <linearGradient id="cab-jelly" x1="0" y1="0" x2=".55" y2="1">
          <stop stop-color="#cff4dd"/><stop offset=".51" stop-color="#54c1ba"/><stop offset="1" stop-color="#31828c"/>
        </linearGradient>
      </defs>
      <path d="M22 91Q65 80 119 93L123 114Q124 134 70 134T17 114Z" fill="#a94736" stroke="#4d2a32" stroke-width="2.5"/>
      <ellipse cx="70" cy="106" rx="53" ry="20" fill="#f2af67" stroke="#6f3932" stroke-width="2.2"/>
      <path d="M31 122Q65 132 106 122M28 121L26 120" fill="none" stroke="#f38951" stroke-width="2"/>
      <path d="M19 100Q25 69 33 46Q36 28 51 30Q69 20 85 29Q101 28 106 45Q116 74 121 98
               Q123 111 107 111Q94 122 72 116Q50 122 34 111Q17 112 19 100Z"
            fill="url(#cab-jelly)" stroke="#163d51" stroke-width="2.5"/>
      <path d="M31 98L42 48M41 106L49 51M95 49L106 102M85 109L83 55" fill="none" stroke="#196777" stroke-width="6" opacity=".43"/>
      <path d="M34 61L29 85M50 54L45 88M39 101L39 104M95 53L102 86M65 108Q76 111 83 108" fill="none" stroke="#fff7bd" stroke-width="3" opacity=".83"/>
      <path d="M40 42Q37 35 51 34Q64 25 78 32Q95 32 97 39Q96 45 83 45Q71 51 58 45Q42 46 40 42Z"
            fill="#b0e7c7" stroke="#66c2b7" stroke-width="1.8"/>
      <path d="M45 40L52 38M57 37Q66 32 73 35" fill="none" stroke="#fffbd7" stroke-width="3.8"/>
      <path d="M80 72Q94 63 106 64L97 77L108 90Q92 91 80 84Q56 102 38 79Q55 53 80 72Z"
            fill="#ff7858" stroke="#a94736" stroke-width="2.2"/>
      <path d="M48 74Q60 64 73 74M94 79L100 84" fill="none" stroke="#ffd992" stroke-width="3"/>
      <circle cx="54" cy="78" r="3" fill="#242f4d"/>
      <circle cx="108" cy="40" r="5.5" fill="#ffca69" stroke="#8a4738" stroke-width="2"/>
      <path d="M114 16L117 24L124 26L117 29L114 36L112 29L104 26L112 24Z" fill="#ffe7a6"/>
    </g>`;
    const fan=['#2c5881','#3c978d','#de8856','#df5143'].map((colour,i)=>`<g transform="rotate(${(i-1.5)*28} 70 119)">
      <path d="M53 26L86 27L86 118Q86 132 72 133Q56 134 54 119Z" fill="#ead4aa" stroke="#452b31" stroke-width="2"/>
      <path d="M57 30H83V56H57ZM57 59H83V83H57ZM57 86H83V105H57Z" fill="${colour}"/>
      <path d="M57 59H83V83H57Z" fill="#ffffd6" opacity=".25"/>
      <path d="M57 86H83V105H57Z" fill="#fff1bd" opacity=".53"/>
      <path d="M60 34L78 33M60 36H67" stroke="#f6e8cc" opacity=".56"/>
      </g>`).join('')+'<circle cx="70" cy="119" r="6" fill="#a56a32" stroke="#492932" stroke-width="2"/><circle cx="68" cy="117" r="2" fill="#fff2b9"/>';
    const plot=`<g stroke="#222642" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M46 43L49 25H93L95 43" fill="none" stroke="#b37543" stroke-width="6"/>
      <path d="M17 38Q72 31 123 38L127 115Q122 128 108 127L25 126Q11 125 12 110Z" fill="#c65947"/>
      <path d="M17 38Q72 31 123 38L122 111Q123 120 113 120L25 117Q15 117 15 106Z" fill="#46777c"/>
      <path d="M24 50Q68 45 112 49L112 94L23 94Z" fill="#0b3444"/>
      <path d="M36 52V91M56 52V91M76 52V91M96 51V91M25 62H110M25 77H110" stroke="#becea6" stroke-width="1" opacity=".3"/>
      <path d="M27 81L36 76 42 85 58 70 69 73 76 57 83 65 90 59 96 71 107 59" fill="none" stroke="#ffdf8f" stroke-width="3.5"/>
      <path d="M29 103L68 103M29 108L68 108M24 41L95 39" stroke="#f6cb89" opacity=".66"/>
      <circle cx="86" cy="106" r="6" fill="#f5c781"/><circle cx="105" cy="106" r="6" fill="#d96a55"/>
    </g>`;
    return `<svg viewBox="0 0 140 150" aria-hidden="true">
      <defs>
        <filter id="cab-chalk-${n}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="3" seed="${n}" result="chalk"/>
          <feColorMatrix in="chalk" type="saturate" values="0" result="dust"/>
          <feDisplacementMap in="SourceGraphic" in2="chalk" scale="2.1" xChannelSelector="R" yChannelSelector="B" result="worn"/>
          <feComposite in="dust" in2="worn" operator="in" result="fibre"/>
          <feBlend in="fibre" in2="worn" mode="soft-light"/>
        </filter>
      </defs>
      <g filter="url(#cab-chalk-${n})"><path d="M69 7Q67 20 48 39M69 7Q74 23 95 38" stroke="#d4a466" stroke-width="2" fill="none"/><circle cx="69" cy="7" r="4" fill="#f8d586" stroke="#733532" stroke-width="2"/>${[jelly,fan,plot][n]}</g></svg>`;
  }

  // One frame at a time. Each tool has its own document, shortcuts and styles.
  // The child can request close or announce readiness, and nothing else.
  function openTool(ctx,api,button,id,title) {
    const {t}=api;
    const paper=ctx.open(button,'workspace',title);
    const url='assets/tools/'+id+'.html';
    const bar=div(paper,'toolbar');
    if(id==='stocks')el(bar,'small','disclaimer',t('不构成投资建议。','Not investment advice.'));
    const launch=el(bar,'a','launch',t('独立打开 ↗','New tab ↗'));
    launch.href=url;
    launch.target='_blank';
    launch.rel='noopener noreferrer';
    launch.setAttribute('aria-label',title+' · '+t('在新窗口打开','Open in a new tab'));
    const dock=div(paper,'dock');
    const status=div(dock,'loading',t('正在打开…','Opening…'));
    status.setAttribute('role','status');
    const frame=document.createElement('iframe');
    frame.title=title;
    frame.referrerPolicy='no-referrer';
    frame.setAttribute('sandbox','allow-scripts allow-downloads allow-modals'+(id==='stocks'?' allow-popups':''));
    // A failed frame can still fire 'load'. Wait for the tool's own ready event.
    const session=new AbortController();
    const slow=setTimeout(()=>{
      status.textContent=t('还没打开？试试右上角的「独立打开」。','Still waiting? Try the new tab link.');
    },9000);
    session.signal.addEventListener('abort',()=>clearTimeout(slow));
    ctx.dialog.addEventListener('close',()=>session.abort(),{once:true,signal:session.signal});
    ctx.signal.addEventListener('abort',()=>session.abort(),{once:true,signal:session.signal});
    window.addEventListener('message',event=>{
      if(!frame.isConnected||event.source!==frame.contentWindow)return;
      if(event.data?.ayuTool==='escape')ctx.dismiss();
      if(event.data?.ayuTool==='ready'&&status.isConnected){
        clearTimeout(slow);
        // An emulated isolated frame may have a different pixel scale.
        // Its pointer mapping also differs, so stretching the canvas can't
        // fix it. Keep the tool isolated and offer its full document.
        const {width,height}=event.data;
        if(width>0&&height>0&&width<dock.clientWidth*.75&&height<dock.clientHeight*.75){
          const standalone=launch.cloneNode(true);
          standalone.className='cab-full-tool';
          standalone.innerHTML=instrument(['jelly','cover','stocks'].indexOf(id));
          el(standalone,'span','',title+' ↗');
          standalone.onclick=()=>api.remember('tool');
          dock.replaceChildren(standalone);
          launch.remove();
          session.abort();
          return;
        }
        status.remove();
        frame.classList.add('is-ready');
        api.remember('tool');
      }
    },{signal:session.signal});
    frame.src=url;
    dock.append(frame);
  }

  function drawer(ctx,api) {
    const {t,en}=api;
    const title=t('小抽屉','Desk drawer');
    const options=[t('布局调节器','Layout tuner'),t('简版封面','Quick cover')];
    const handle=hotspot(ctx,ctx.art,'drawer',title,options.join(' · '),button=>{
      const paper=ctx.open(button,'tool',title);
      const tabs=div(paper,'pockets');
      const editor=div(paper,'editor');
      const buttons=options.map((label,i)=>btn(tabs,'pocket',label,()=>choose(i)));
      const pages=[];
      function choose(i) {
        if(!pages[i]){
          pages[i]=div(editor,'pocket-tool');
          runTool(pages[i],i,!!en);
        }
        buttons.forEach((b,n)=>{
          b.setAttribute('aria-pressed',n===i);
          if(pages[n])pages[n].hidden=n!==i;
        });
      }
      choose(0);
      api.remember('tool');
    });
    const pull=el(handle,'span','pull');
    pull.innerHTML=`<svg viewBox="0 0 140 38" aria-hidden="true">
      <g stroke="#422536" stroke-width="2" stroke-linejoin="round">
        <path d="M6 11Q69 9 134 11L134 22L6 22Z" fill="#9f512e"/>
        <path d="M21 16L26 27Q30 32 38 32L106 31Q114 30 118 16L109 15Q106 24 99 24L39 24Q32 24 31 15Z" fill="#c98041"/>
        <path d="M21 16L27 24Q30 28 39 28L101 27Q114 26 115 16" stroke="#ffcf72" stroke-width="3.2" fill="none"/>
        <circle cx="24" cy="15" r="8" fill="#d39343"/><circle cx="115" cy="15" r="8" fill="#c1723c"/>
        <path d="M20 15Q20 10 26 11M110 15Q111 10 116 11" stroke="#ffeea8" stroke-width="2.8" fill="none"/>
      </g></svg>`;
  }

  rooms[5]=(host,api)=>{
    const {t}=api,ctx=interior(host,api,'workshop');
    const tools=div(ctx.art,'tools');
    const board=[
      ['jelly',t('果冻 Logo 生成器','Jelly logo maker'),t('果冻 Logo','Jelly logo')],
      ['cover',t('纯色封面生成器','Solid cover maker'),t('纯色封面','Solid cover')],
      ['stocks',t('股票工具','Stock tool'),t('股票工具','Stocks')]
    ];
    const caution=t('我每天在用的股票工具。游客版不用登录。不构成投资建议。','The stock tool I use every day. Guest access requires no sign-in. This is not investment advice.');
    board.forEach(([id,title,short],i)=>{
      const b=btn(tools,'tool');
      b.dataset.tool=id;
      b.setAttribute('aria-haspopup','dialog');
      div(b,'instrument').innerHTML=instrument(i);
      el(b,'span','tag',title);
      el(b,'span','brief',short);
      ctx.use(b,title,id==='stocks'?caution:title,()=>openTool(ctx,api,b,id,title));
    });
    drawer(ctx,api);
    const stacks=scraps(t),picks=[0,0];
    [t('草稿','Drafts'),t('废稿','Scraps')].forEach((label,i)=>{
      const part=i?t('废稿里的一句','From the bin'):t('草稿里的一句','From a draft');
      const hover=i?t('过去已经作废，朝前看','The past is past. Look ahead.'):part;
      hotspot(ctx,ctx.art,i?'waste':'draft',label,hover,b=>{
        const paper=ctx.open(b,'scrap',part);
        el(paper,'small','type',part);
        const words=el(paper,'p','fragment');
        words.setAttribute('aria-live','polite');
        const from=el(paper,'small','credit');
        function next(){
          const [line,source]=stacks[i][picks[i]].split('\n');
          words.textContent=line;
          from.textContent=source;
          picks[i]=(picks[i]+1)%stacks[i].length;
        }
        btn(paper,'page',t('再翻一句  →','Another line  →'),next);
        next();
      });
    });
    const group=t('墙上的便签','Notes'),current=t('还在做','In progress'),rules=t('定下来的规矩','Ground rules');
    const notes=[
      ['',current+t(' · 深造',' · Further study'),studyPlan(t)],
      ['',current+t(' · 选股器',' · Stock picker'),t('每天在用的股票工具。游客版挂在工具板上。不构成投资建议。','A stock tool I use every day. The guest version is on the board. Not investment advice.')],
      ['',rules+t(' · 版本号',' · Version numbers'),t('苏七镇的版本号分四段，真用上了，一路写到 V1.0.1.3。','Suqi Town used a four-part version number. We got as far as V1.0.1.3.')],
      ['',rules+t(' · 怎么交活',' · Delivery'),t('「先出效果图，再出布局图。布局图是可以根据效果图改变的。」\n「拆完必须自己拼回去，和效果图对一遍才算交。」\n「这章完成」，我说了才算完成。','“Mockup first, layout second. The layout can change to match the mockup.”\n“After you take it apart, put it back together and check it against the mockup before handing it over.”\n“A chapter is done when I say it’s done.”')]
    ];
    hotspot(ctx,ctx.art,'notes',group,current+' · '+rules,b=>volume(ctx,t,b,group,notes,0));
    const wish=t('许个愿：你想要什么小工具？留个联系方式，做出来我第一个告诉你。',
      'Make a wish. What little tool would you like? Leave your contact details and you’ll be the first to know when it’s ready.');
    const sticky=hotspot(ctx,ctx.art,'wish',t('许个愿','Make a wish'),wish,b=>{
      const page=ctx.open(b,'wish',wish);
      el(page,'p','fragment',wish);
      btn(page,'page',t('写信  ↗','Write a letter  ↗'),()=>{
        ctx.dismiss();
        window.ayuLetter(api,1,'','',t('我想要的小工具：','My tool wish: '));
      });
    });
    const sketch=el(sticky,'span','wish-paper');
    sketch.innerHTML=`<svg viewBox="0 0 100 85" aria-hidden="true">
      <path d="M6 6L94 3L96 63 81 79 5 81Z" fill="#ffdc94" stroke="#8b502c" stroke-width="1.6"/>
      <path d="M81 79L79 62L96 63Z" fill="#d6874f"/>
      <path d="M14 18L84 15M12 31L86 29M12 44L87 43M11 57L84 55M11 70L74 68" stroke="#b76245" opacity=".3"/>
      <path d="M52 19L57 34 75 35 61 45 65 62 51 53 36 62 40 45 27 35 44 34Z" fill="#f69f57" stroke="#9f4238" stroke-linejoin="round" stroke-width="2.5"/>
      <path d="M21 22L27 27M72 23L76 18M24 54L17 57M74 54L80 58" stroke="#b3402a" stroke-width="2" stroke-linecap="round"/>
      <circle cx="51" cy="7" r="6" fill="#b9322e"/><circle cx="49" cy="5" r="2.5" fill="#ffc490"/>
    </svg>`;
    ctx.say(t('顺手做的小工具，如有需要，随意取用呀。','A few tools. Help yourself.'));
    return ctx.done;
  };
})();
