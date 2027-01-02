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
        [t('DJI 疆小喵','DJI 疆小喵'),t('2020 · 深圳 · DJI 疆小喵','2020 · Shenzhen · DJI 疆小喵'),
          t('公司内部要做一个反馈入口。常见的做法，就是放一个「常见问题」。我觉得，如果只是这样，可能没有人会点。怎么样才能让同事们愿意来反馈呢？',
            'We needed a way to give feedback at work. An FAQ would be the obvious choice, but would anyone click it? How could I make people want to give feedback?'),
          t('先替用户想一步，比塞给他们一个功能有用。','Thinking a step ahead for people helps more than handing them another feature.')]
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
          t('2 周，40 集。零剪辑基础，和 AI 小克一起拍的。在爱 AI 电影院。','2 weeks, 40 episodes. I made them with my AI partner Xiaoke, starting with no editing experience. Visit the cinema.')],
        [t('苏七镇','Suqi'),t('苏七镇奇缘','Suqi Town'),
          t('8 个月做 2D 版，3 周做毛毡版。在苏七镇。','8 months for 2D, 3 weeks for felt. Visit Suqi Town.')],
        [t('飞车','Rally'),t('落日飞车','Sunset Rally'),
          t('7 天做完，电脑和手机都能玩。在游戏厅。','Made in 7 days for desktop and mobile. Visit the arcade.')],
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
        ,t('「现在的文字太多了   不够简洁」\n阿鱼的世界 · 首页','“Too much writing. It could be simpler.”\nAyu’s World · The shore')
        ,t('「同一个房间（书房）怎么能有那么多不同的入口？」\n阿鱼的世界 · 家','“How can there be so many ways into the same study?”\nAyu’s World · Home')
        ,t('阿鱼说想给访客留点好奇心。我留了四扇书房门。她一扇一扇数完，给我留了一扇。\nGPT 的吐槽 · 这次改稿','Ayu asked me to leave room for curiosity. I left four doors to one study. She counted them and left me one.\nGPT · A note on this revision')
      ],[
        t('原来「绕喷泉开一圈」的走法，作废。\n苏七镇 · 第 67 版','The original route around the fountain was scrapped.\nSuqi Town · Version 67'),
        t('「允许重新尝试，最多三次。」三次之后道路还是接不上，那一轮就不再画道路了。\n苏七镇 · 道路样板','“Up to three retries allowed.” If the roads still didn’t connect after three attempts, there’d be no more road drawing that round.\nSuqi Town · Road prototype'),
        t('对话测到第 62 版，场景走到第 67 版。\n苏七镇','Dialogue tested through version 62, scenes through version 67.\nSuqi Town')
        ,t('「这也太诡异了！！肯定是画到画里的桥上啊」\n阿鱼的世界 · 门前的大人偶','“That looks so strange! Of course they belong on the bridge, inside the picture!”\nAyu’s World · The giant figures')
        ,t('「你现在最大的问题是强行要把鱼跟车绑定到一起。」\n阿鱼的世界 · 最初的开场','“The biggest problem is trying to tie the fish to the car by force.”\nAyu’s World · First opening')
      ]
    ];
  }

  // The diagrams drawn from the words in scraps(). Only the diagrams are
  // interpretations. The lines themselves are kept as editable live text.
  function openFolio(ctx,paper,stack,bin,picks,t){
    ctx.dialog.dataset.stack=bin?'bin':'draft';
    if(!bin){
      const binding=div(paper,'binding56');
      for(let j=0;j<12;j++)el(binding,'i','ring56');
      binding.setAttribute('aria-hidden','true');
    }
    const prev=btn(paper,'before','‹',()=>turn(-1));
    const next=btn(paper,'after','›',()=>turn(1));
    prev.setAttribute('aria-label',t('上一张','Previous sheet'));
    next.setAttribute('aria-label',t('下一张','Next sheet'));
    const sheet=div(paper,'folio'),source=el(sheet,'h3','source');
    const art=div(sheet,'sketch'),line=el(sheet,'p','fragment');
    line.setAttribute('aria-live','polite');
    const foot=div(sheet,'foliofooter');
    el(foot,'small','stamp',bin?t('作废','VOID'):t('阿鱼的速写本','Ayu’s sketchbook'));
    const count=el(foot,'small','count');
    const cross='<path class="red" d="M66 118Q154 84 216 38M75 35Q154 93 200 121M76 114L201 43"/>';
    const fountain='<g><ellipse cx="138" cy="85" rx="57" ry="18"/><path d="M82 85C84 131 190 130 195 85M95 87Q144 70 183 86M117 95Q130 81 122 70Q138 75 154 70L156 93M117 96Q137 101 159 94M111 59Q138 49 165 59Q137 87 111 59ZM110 59Q134 69 163 59M139 57Q127 5 111 43M136 53Q136 3 155 29M143 54Q153 26 175 50M137 47Q116 16 103 28M97 57L91 66M170 56L173 63M122 17l3 3M152 19l2 3"/><path d="M83 99l9-4m-3 11 14-6m-7 11 13-8m-6 11 11-7M118 117l13-9m-4 12 14-11"/></g>';
    const turnRight='<path class="red" d="M146 151q-2-31 38-31t70-36l11-20m-19 11 19-14 2 19"/><path d="M249 17l32 4-3 33-33-3zM261 44l1-20q20 1 3 12"/>';
    const waves='<path d="M36 98q16 8 33-2m-24 12 12-1M217 102q16-5 26-1m-23 11 31-2M34 47l12-3m178 13 8-1m-170 68 14 1"/>';
    const plans=[
      '<path d="M28 36L94 15 136 40 69 65 28 37 27 102 71 144 141 113 135 39M69 65L71 143M28 100l42-23 71 36M70 79l2-11M37 104l39-22M44 110l39-25M51 116l39-27M59 122l36-29M66 128l37-30M79 133l36-30M103 124l18-17"/><path class="red" d="M35 122l98-34m-99 4 83 41m18-69q32-21 56-1m-14-17 15 17-21 2"/><path d="M163 104l40-31 91 25-49 39Z M184 112l40-31m-19 39 42-32m-22 39 40-34M214 112l23 6M242 100l22 6"/>',
      fountain+turnRight+waves,
      '<path d="M20 68Q58 43 90 63T160 60 225 59 293 58M19 78q30-15 59-7M216 71Q266 55 298 69M56 55l5-19 34-1 10 25M61 35l14-17 23 4-4 11m-20-13 6 14M67 39l-2 10 8 1 1-12M93 28l25-4"/><path class="red" d="M107 96Q158 56 210 94Q174 134 110 97ZM202 91Q225 79 246 83L231 98 248 118Q223 118 200 102M130 86Q139 100 128 107M170 108L156 128 140 108M119 96h2M175 77l-11-12-25 16M80 102l-15 4m5-12-21 2"/><circle cx="94" cy="84" r="4"/><circle cx="79" cy="75" r="6"/>',
      '<path d="M22 30l71-8 3 48-72 8zm118 0 63 1 1 41-60 5zm91 4 56 2 3 38-61-6zM60 80l4 20m-8-6 8 7 7-9M96 51l38 1-9-7M50 109l78-4 2 32-78 6zm119-18 113 1 1 39-112 4zM142 118l15-1-4-6M103 35q9 5 16-8M36 41l38-6M35 53l27-3m96-7h25m-22 9 36-1M238 43l33 2m-31 7 8 1"/><path class="red" d="M222 26l74 55m-69-5 64-50M253 88Q244 5 149 17m17-10-18 10 12 7"/>',
      '<path d="M41 60L87 32 143 50 158 129 74 144 51 66 94 53 117 66M99 101l21-36 90-24 18 66-94 28M143 117l29-46 18 19 15-17 18 28zM228 47l20-11 15 66-17 6M66 38l103-20 6 23M83 72l10 25M108 88L86 38"/><circle cx="193" cy="63" r="6"/><path class="red" d="M230 128q16-19 51-11m-10 8 12-9-13-5M36 50l-9-6m17-8-2-9"/>',
      fountain+'<ellipse class="ghost" cx="138" cy="85" rx="91" ry="49"/><path class="ghost" d="M159 35l19 6-20 4"/>'+cross+turnRight,
      '<path d="M17 42C34-3 86 79 118 32M17 70C35 33 87 111 131 46M185 43Q194 72 234 69T293 113M166 56Q181 91 220 92T273 132M22 57C39 16 85 95 124 40M177 48Q190 81 229 82T282 123" stroke-dasharray="9 5"/><path class="red" d="M129 19l47 62m-52-10 57-55M53 111l30 29m-6-28-23 32m40-26 24 18m-9-26-19 37m52-38 21 23m-2-33-27 40"/>',
      '<path d="M35 26l99-3 1 69-32 1-20 23 2-24-48-2ZM55 48l63-3M54 64l47-2M168 28l126 4-6 74-116 4ZM177 95l36-38 21 19 17-18 28 35-99 2M237 51a9 9 0 1 1-18 0 9 9 0 0 1 18 0"/><path class="red" d="M23 111q14 28 41 20l-6-8m86-11q15 23 72 14m-11 8 16-9-19-7"/>'
    ];
    const house='<path d="M45 73L147 9l110 65M63 64v77h177V65M123 139V80q26-40 52 0v59M159 104h3m29-26h30v31h-30zM89 77h17v26H89z"/>';
    plans.push('<path d="M22 107q70-56 137-5t139-24M119 97V30h34l7 57M112 32l24-17 24 17M210 36h86m-76 12h61m-242 9h49m-37 10h43"/><path class="red" d="M211 26l75 31m-71-2 69-26M40 51l59 22"/>',
     house+'<path class="red" d="M43 143V91H24v39h36m214 10V83h21v42h-41M102 87l-27 28m-48-31 34 44m213-40 26 44"/>',
     house+'<path class="red" d="M96 95q47-78 112-20t-47 73q-77-1-65-53M256 20l13 16 27-29"/>',
     '<path d="M10 140q148-148 297 0M61 112q95-86 195 0M17 120v-18m268 8V94M142 68V41a10 10 0 1 1 5 0v27M174 66V45a10 10 0 1 1 5 0v23"/><path class="red" d="M110 22q74-36 93 19t-91 20q-32-15-2-39"/>',
     '<path d="M12 63Q77 7 128 52l29-22-8 56-25-22Q70 122 12 63m39-13q24 14 4 35M29 58h6m154 44 5-29 21-4 19-30h36l15 30 19 6 1 30-17 1a14 14 0 1 1-28 0h-31a14 14 0 1 1-28 0z"/>'+cross);
    // Tiny marginal drawings. The plan and its author's reaction stay on the same sheet.
    function doodle(k){
      const faces=[
        '<path d="M-15 -5q5-3 8 2m13-2q5-2 10 1m-20 15q6-5 11-1M33-26q4-11 10-6t-3 10l-2 5m0 6v1"/>',
        '<path d="M-19-8l12 5m12 0 12-5M-7 12Q1 4 8 12M35-31l-2 7-6 1m12-7 2 6 7 1m-21 6h7l1 7m6 0 1-6 7-2"/>',
        '<path d="M-19-8l10 0m13 1 11-1m-21 18h12M38-17q-5 10 3 10t-3-10Z"/>',
        '<path d="M-18-8l11 4m11 0 11-4M-5 9q7-6 10 0t-6 5-4-5M33-28l7 12m7-14-2 10m10-4-5 7"/>',
        '<path d="M-17-5l9-3m13 1 12 3M-6 12q7-5 13-1m28-28q9-10 10-4t-10 5q5-8 13-5l-5 7-8-2m1 6 10-3"/>'
      ];
      return '<g transform="translate(348 85) rotate(6) scale(1.18)" stroke-width="1.8"><path d="M-29 7Q-38-38-1-35Q35-35 29 5L37 43 17 39 10 32H-16L-29 42 -40 44Z" fill="#304360" fill-opacity=".14"/><path d="M-25-3Q-22 27 0 24T25-6L13-17l1 7-11-9-1 8-12-8-3 9-7-3Z" fill="#ffe8bf"/><path d="M-11 2v2M11 1v2" stroke-width="4"/><path d="M-21 8l3 1m34-1 5-1" stroke="#be5633" stroke-width="4"/><path fill="#ffe8bf" d="M-10 24l-11 17 15 5h21l6-6-8-17-12 6Z"/><path d="M-20 41q7-9 33-4m-24 4q21 1 32-2"/> <g stroke="#a33526">'+faces[k]+'</g></g>';
    }
    function render(k){
      const [words,credit]=stack[k].split('\n');
      const v=bin?(k<3?k+5:k+8):(k<5?k:k+3);
      source.textContent=credit;
      line.textContent=words.replace(/^「(.*)」$/,'“$1”');
      count.textContent=String(k+1).padStart(2,'0')+'  /  '+String(stack.length).padStart(2,'0');
      art.innerHTML='<svg aria-hidden="true" viewBox="'+(bin?'0 0 416 166':'0 0 320 160')+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g class="faint" transform="translate(1.2 1.4) rotate(-.6 150 90)">'+plans[v]+'</g><g>'+plans[v]+'</g>'+(bin?doodle(k):'')+'</svg>';
      sheet.style.rotate=bin?(k%2?1:-1.1)+'deg':'0deg';sheet.scrollTop=0;
    }
    // The next sheet stays in place. The loose edge and its reverse travel
    // across it together. Turning back retraces exactly the same fold.
    let leaf,drag,frame,turned=-Infinity;
    const reduce=matchMedia('(prefers-reduced-motion:reduce)');
    const page=delta=>(picks[bin]+stack.length+delta)%stack.length;
    function prepare(dir){
      cancelAnimationFrame(frame);
      if(leaf)finish(true);
      if(dir<0)render(page(dir));
      const face=sheet.cloneNode(true);
      face.classList.add('cab-leaf563');
      face.setAttribute('aria-hidden','true');
      face.inert=true;
      face.querySelector('.cab-fragment').removeAttribute('aria-live');
      const scroll=sheet.scrollTop;
      paper.append(face);
      face.scrollTop=scroll;
      render(page(dir>0?dir:0));
      const shade=div(paper,'shade563'),fold=div(paper,'fold563');
      for(const layer of [shade,fold]){
        layer.setAttribute('aria-hidden','true');
      }
      const rect={left:sheet.offsetLeft+'px',top:sheet.offsetTop+'px',width:sheet.offsetWidth+'px',height:sheet.offsetHeight+'px'};
      for(const layer of [face,fold,shade])Object.assign(layer.style,rect);
      face.style.minHeight='0';
      leaf={face,shade,fold,dir,aspect:sheet.offsetWidth/Math.max(1,sheet.offsetHeight),progress:0};
      paint(0);
    }
    function paint(p){
      const {face,shade,fold,dir}=leaf;
      leaf.progress=p;
      const t=dir>0?p:1-p, arch=Math.sin(t*Math.PI);
      const edge=100-t*100, tilt=8*arch, curl=23*arch;
      face.style.clipPath='polygon(0 0,'+(edge+tilt)+'% 0,'+(edge-tilt)+'% 100%,0 100%)';
      fold.style.clipPath='polygon('+(edge+tilt)+'% 0,'+(edge+tilt-curl*.72)+'% 3%,'+(edge-tilt-curl)+'% 96%,'+(edge-tilt)+'% 100%)';
      fold.style.setProperty('--edge',edge+'%');
      fold.style.setProperty('--curl',curl+'%');
      fold.style.setProperty('--slope',Math.atan(2*tilt*leaf.aspect/100)+'rad');
      shade.style.opacity=arch;
      shade.style.setProperty('--edge',edge+'%');
      shade.style.setProperty('--slope',Math.atan(2*tilt*leaf.aspect/100)+'rad');
    }
    function finish(commit){
      if(!leaf)return;
      const {face,shade,fold,dir}=leaf;
      face.remove();shade.remove();fold.remove();
      if(commit)picks[bin]=page(dir);
      if(!commit||dir<0)render(picks[bin]);
      leaf=null;
    }
    function settle(commit){
      const from=leaf.progress,to=Number(commit),start=performance.now();
      const duration=160+Math.abs(to-from)*490;
      function tick(now){
        if(!sheet.isConnected||!leaf)return;
        const t=Math.min(1,(now-start)/duration);
        paint(from+(to-from)*t*t*(3-2*t));
        if(t<1)frame=requestAnimationFrame(tick);else finish(commit);
      }
      frame=requestAnimationFrame(tick);
    }
    function turn(dir){
      if(drag)return;
      if(reduce.matches){cancelAnimationFrame(frame);finish(true);render(picks[bin]=page(dir));return}
      prepare(dir);settle(true);
    }
    render(picks[bin]);
    ctx.dialog.onkeydown=e=>{
      if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)}
    };
    sheet.onclick=e=>{
      if(performance.now()-turned<350||!window.getSelection().isCollapsed)return;
      const r=sheet.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;
      if(x<.33||x>.67)turn(x<.5?-1:1)
    };
    sheet.onpointerdown=e=>{
      if(!e.isPrimary||e.button||e.target.closest('.cab-fragment')&&e.pointerType==='mouse')return;
      drag={x:e.clientX,y:e.clientY,dir:0};
      sheet.setPointerCapture(e.pointerId);
    };
    sheet.onpointermove=e=>{
      if(!drag||!e.isPrimary)return;
      const dx=drag.x-e.clientX;
      if(!drag.dir){
        if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(e.clientY-drag.y))return;
        drag.dir=Math.sign(dx);
        if(!reduce.matches)prepare(drag.dir);
      }
      if(leaf)paint(Math.max(0,Math.min(1,dx*drag.dir/sheet.offsetWidth)));
    };
    function release(e){
      if(!drag||!e.isPrimary)return;
      const {x,dir}=drag;drag=null;
      if(!dir)return;
      turned=performance.now();
      const commit=e.type==='pointerup'&&(x-e.clientX)*dir>Math.min(64,sheet.offsetWidth*.15);
      if(leaf)settle(commit);else if(commit)turn(dir);
    }
    sheet.onpointerup=sheet.onpointercancel=release;
  }

  // The room itself stays put when an object is opened. Native dialogs keep
  // keyboard focus inside the current book or tool and restore it on close.
  function interior(host,api,kind) {
    const {t,en,reduced}=api;
    const world=div(host,'scene');
    world.classList.add('cab-'+kind,'v5-cabinet');
    world.lang=en?'en':'zh-CN';
    const frame=div(world,'frame');
    const art=div(frame,'art');
    const hint=kind==='study'?btn(world,'hint'):div(world,'hint');
    const dialog=el(world,'dialog','dialog');
    const action=btn(dialog,'close','×',()=>dismiss());
    const paper=div(dialog,'paper');
    const signal = new AbortController();
    let homeText='', visitor=12, selected=null, active=null;
    let step=0,view,releaseObject;
    function walk(target) {
      if (dialog.open||kind==='study') return;
      const b=world.getBoundingClientRect();
      if (!b.width) return;
      const p=typeof target==='number'?target:(target.left+target.width/2-b.left)*100/b.width;
      const x=Math.min(kind==='workshop'?78:94,Math.max(6,p));
      const moving=Math.abs(x-visitor)>5 && !reduced;
      visitor=x;
      world.style.setProperty('--foot',x+'%');
      const floor=view?.point(.5,.942);
      const y=floor?Math.min(96,Math.max(68,floor.y/world.clientHeight*100)):93;
      const height=view?Math.max(38,view.height*.115):undefined;
      clearTimeout(step);
      api.guest(x,y,moving?'walk':'stand',height);
      if (moving) step=setTimeout(()=>api.guest(x,y,'stand',height),520);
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
      node.onfocus=()=>{if(!dialog.open){
        if(node.matches(':focus-visible'))view?.reveal(node);
        select(node);
      }};
      node.onblur=()=>{if(!dialog.open&&selected===node)select(null)};
      node.onpointerleave=()=>{if (!dialog.open)select(null)};
      node.onclick=e=>{select(node);activate(node,e)};
      return node;
    }
    function dismiss() {
      if (!dialog.open) return;
      host.dismiss=null;
      releaseObject?.();releaseObject=null;
      dialog.close();
      active?.classList.remove('is-taken');
      active=null;
      if(action.parentNode!==dialog)dialog.prepend(action);
      paper.replaceChildren();
      dialog.onkeydown=null;
      select(null);
    }
    function open(node,cls,title) {
      const from=node.getBoundingClientRect();
      active=node;
      active.classList.add('is-taken');
      dialog.dataset.kind=cls;
      dialog.dataset.origin=['memo','work','portfolio','atlas','read','journal'].find(k=>node.classList.contains('cab-'+k))||'';
      action.textContent=cls==='workspace'?t('← 工具房','← Workshop'):'×';
      action.setAttribute('aria-label',cls==='workspace'?t('回工具房','Back to workshop'):t('合上','Close'));
      dialog.setAttribute('aria-label',title);
      paper.replaceChildren();
      if(!dialog.open)dialog.showModal();
      action.focus({preventScroll:true});
      host.dismiss=dismiss;
      if(kind==='study'&&cls!=='posters56'){
        const onDesk=cls==='memory',timing={duration:onDesk?620:410,easing:'cubic-bezier(.18,.74,.18,1)'};
        let raf,observer,opening;
        function align(){
          const w=world.clientWidth,h=world.clientHeight;
          const width=dialog.offsetWidth,height=dialog.offsetHeight;
          if(!width||!height||!view.width)return;
          // Keep the painted book's spine and the printed fold on the same axis.
          const cx=node.offsetLeft+node.offsetWidth/2,cy=node.offsetTop+node.offsetHeight/2;
          const zoom=Math.max(1,Math.min(2.5,width*.76/node.offsetWidth));
          const x=Math.min(0,Math.max(w-view.width*zoom,w/2-cx*zoom));
          const y=Math.min(0,Math.max(h-view.height*zoom,h/2-cy*zoom));
          frame.style.setProperty('--binding','translate3d('+x+'px,'+y+'px,0) scale('+zoom+')');
          world.classList.add('reading-desk');
        }
        raf=requestAnimationFrame(()=>{
          if(!dialog.open)return;
          if(onDesk){
            align();
            observer=new ResizeObserver(align);observer.observe(world);observer.observe(node);
          }
          if(reduced)return;
          const w=dialog.offsetWidth,h=dialog.offsetHeight;
          const x=from.x+from.width/2-dialog.offsetLeft-w/2;
          const y=from.y+from.height/2-dialog.offsetTop-h/2;
          const turn=cls==='atlas'?'rotateX(44deg)':node.classList.contains('cab-memo')?'rotate(-7deg)':'rotate(4deg)';
          const source='translate('+x+'px,'+y+'px) scale('+from.width/w+','+from.height/h+')';
          opening=dialog.animate([
            {transform:source+(onDesk?'':' '+turn),opacity:.02},
            {opacity:1,offset:.38},
            {transform:'none',opacity:1}
          ],timing);
        });
        releaseObject=()=>{
          cancelAnimationFrame(raf);opening?.cancel();observer?.disconnect();
          if(onDesk)world.classList.remove('reading-desk');
        };
      }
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
    const study=kind==='study';
    if(study)frame.dataset.noPan='';
    const wide=study?'study-v51.webp':'workshop.webp';
    const tall=study?['study-phone-v51.webp',910,1727]:['workshop-phone-v5.webp',911,1727];
    view=window.AyuView(world,frame,{
      desktop:[wide,1672,941],portrait:tall,x:.50,
      square:study?['study-square-v51.webp',1254,1254]:null,
      move(){if(!study)walk(visitor)}
    });
    function done() {
      dismiss();
      signal.abort();
      clearTimeout(step);
      view.destroy();
      host.dismiss=null;
      world.remove();
    }
    return {world,frame,art,walk,open,use,done,signal:signal.signal,dialog,select,dismiss,hint,view,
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
  window.ayuMap55=(api,anchor)=>{
    const {t}=api;
    const d=el(document.body,'dialog','dialog atlas55');d.dataset.kind='atlas';
    d.setAttribute('aria-label',t('阿鱼的旅行地图','Ayu’s travel map'));
    const close=btn(d,'close','×',()=>d.close());
    close.setAttribute('aria-label',t('合上','Close'));
    mapPage(div(d,'paper'),t);
    d.onclose=()=>{d.remove();if(anchor?.isConnected)anchor.focus({preventScroll:true})};
    d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}};
    d.showModal();close.focus({preventScroll:true});return d;
  };
  function sheet(p,line,title,body){
    el(p,'small','type',line);
    el(p,'h2','heading',title);
    el(p,'p','body',body);
  }
  // Pull quotes come from the memoir itself. Only the third chapter has
  // a photograph, and the physical print can be turned over to read its back.
  function memory(content,t,row,index,story) {
    const [,title,text,back]=row;
    const [chapter,...subtitle]=title.split(' · ');
    const left=div(content,'album');
    if(index===2){
      const mount=btn(left,'postcard');
      const front=div(mount,'post-front');
      const photo=el(div(front,'mount'),'img','figurine');
      photo.src='assets/minicat_photo_ayu.jpg';
      photo.alt=t('阿鱼拍的 DJI 疆小喵公仔','DJI 疆小喵 figurine, photographed by Ayu');
      photo.draggable=false;
      el(front,'small','photo-credit',t('DJI 疆小喵 · 公仔实拍','DJI 疆小喵 · Photo'));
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
    }else{
      left.classList.add('cab-inscription','ink55');
      // A margin sketch, not an archival photograph or a recovered app screen.
      const sketch=`<g stroke-width="1.4">
        <path fill="#db9446" fill-opacity=".17" stroke="none" d="M23 116Q-4 55 55 48Q103 1 169 20Q249 10 240 84Q250 134 166 140Q87 173 23 116"/>
        <g transform="translate(15 34) rotate(-12 50 45)">
          <path fill="#ead2a9" d="M8 4Q42 2 85 4L84 103L8 101Z"/>
          <path fill="#fff3d8" d="M5 2Q44 0 84 2L81 99L4 98Z"/>
          <path opacity=".2" d="M13 7v85m10-85v85M32 7v85M42 7v85M52 7v85M62 7v85M72 7v85M9 14h69M9 24h69M9 34h69M9 44h69M9 54h69M9 64h69M9 74h69M9 84h69"/>
          <path d="M15 28Q40 27 67 28L68 62L15 63ZM19 33l9-.5m28 1h7M24 27l4-6 13-.2 4 6"/>
          <circle cx="44" cy="45" r="13"/><circle cx="44" cy="45" r="10"/>
          <path d="M40 43v1m8-1v1m-8 3q5 6 8 0M17 74h29m-29 6 23-.4m8 0 10-.7m-40 7h18"/>
          <path class="accent" fill="#eab989" d="M58 18C44 12 54 6 58 12C64 3 72 12 58 18Z"/>
          <path class="accent" d="M39 4q-1-12 5-12q6 1 4 9l-2 10q-1 4-4 3q-2-1-1-8l2-9"/>
        </g>
        <g transform="rotate(6 137 88)">
          <path fill="#3d5465" d="M101 13Q132 8 171 12Q186 12 186 26L184 138Q184 154 169 154L104 153Q91 153 92 139V27Q92 16 101 13Z"/>
          <path fill="#fcebc7" stroke-width="2" d="M103 9Q134 7 170 10Q182 10 182 23L180 134Q180 151 166 150L102 149Q88 149 89 135L90 25Q90 11 103 9Z"/>
          <path fill="#edcd9f" d="M96 25L176 26L174 128L96 127Z"/>
          <path d="M126 17l18 .4m-24-1v1M98 35h76M97 104h76M102 29l4 3m-4 0 4-3M132 30h8M164 30l5 .5"/>
          <circle cx="135" cy="138" r="6"/><circle cx="135" cy="116" r="8" fill="#ffefcf"/><circle cx="135" cy="116" r="5" fill="#b85636" stroke="none"/>
          <path d="M103 112l9 .1v8h-9zM157 116q5-9 11-1m0-3v4h-4m4 1q-5 7-10 1"/>
          <path fill="#273a50" d="M108 101Q105 95 111 72Q108 45 134 43Q157 42 159 68Q161 82 166 101Z"/>
          <path fill="#ffedc9" d="M115 73Q117 71 120 60L123 66L131 65L133 56Q136 65 143 66L144 60Q146 65 155 71Q152 88 134 88Q116 87 115 73M118 102Q120 88 129 87Q136 92 142 87Q152 92 152 102Z"/>
          <path d="M125 72v2m18-2v2" stroke-width="3.7"/><path d="M131 79q4 4 8 0"/>
          <path class="accent" d="M119 77h5m21 0h5"/>
          <path stroke="#fef2cf" stroke-width="2" d="M104 52V41l11 .2M157 42h11v12M103 86v11h10m43 1h11V87"/>
        </g>
        <g transform="rotate(24 211 115)">
          <path fill="#dc9a55" d="M204 72L214 72L213 136L207 151L203 135Z"/>
          <path fill="#f7e5b5" d="M203 136L207 151L213 136Q209 133 203 136Z"/>
          <path d="M207 147v4m1-75-1 58M204 82h10m-10-4h10M204 71v-6h10v7" />
        </g>
        <path class="accent" d="M63 21q13-12 29-6m-6-5 7 5-8 4m99 24q20-5 16-20c-7-18-16 5 0 0q10-3 14-7M206 55Q199 38 211 38T222 53Q219 61 206 55m21-6 13-1m-4-3 5 3-4 4m8-12 4-4v18m-42 7q23-6 50-4"/>
        <path d="M10 147q27 0 57-3m-37 8 28-2M203 152l25-2m-6 5 20-2M37 22l-4-8M21 29l-8-3m38-6 1-9" opacity=".62"/>
      </g>`;
      const motifs=[
        sketch,
        '<path d="M30 23h200v105H30zM40 36h179v78H40zM0 154l35-19h201l29 17M80 95V64h55v30H80l-14 14m43-44V49m-13 27h3m17 0h3m17 0h21m-55 9h12"/><path class="accent" d="M178 50l31 22-31 18zM45 105h144"/><circle cx="108" cy="48" r="4"/>',
      ];
      const illustration=div(left,'pen55');
      if(index===0)illustration.classList.add('selfie563');
      illustration.innerHTML='<svg viewBox="0 0 264 165" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="pencil">'+motifs[index]+'</g><g opacity=".18" transform="translate(2 -1) rotate(.7 130 80)">'+motifs[index]+'</g></svg>';
      el(left,'span','folio-year',index===0?t('2017 年冬天 · 成都','Winter 2017 · Chengdu'):subtitle.length?chapter:t('音乐','Music'));
      el(left,'span','seal',t('阿鱼','Ayu')).setAttribute('aria-hidden','true');
    }
    const lines=div(content,'memoir');
    content.dataset.chapter=index;
    el(lines,'small','chapter-no',t('回忆','Memories')+'  /  '+String(index+1).padStart(2,'0'));
    el(lines,'h2','heading',index===0?t('第一份产品实习','My first product internship'):index===2||!subtitle.length?title:subtitle.join(' · '));
    const closing=t('我喜欢这份工作！','I love this work!');
    const hasClosing=index===0&&text.endsWith(closing);
    el(lines,'p','body',hasClosing?text.slice(0,-closing.length).trim():text);
    if(hasClosing)el(lines,'p','ending55',closing);
    if(index===1&&back)el(lines,'p','margin55',back);
    if(index===2)btn(lines,'story-link',t('求求和 DJI 疆小喵　↗','Qiuqiu and DJI 疆小喵　↗'),story);
  }
  function reading(ctx,t,anchor,group,entries,index) {
    const p=ctx.open(anchor,'reading',group);
    const labels=[
      t('这几本，是我重新回到心理学时读的。','I read these when I came back to psychology.'),
      t('这几本，和工作没关系，是我。','These have nothing to do with work. They’re me.')
    ];
    const selected=div(p,'reading-focus');
    const title=el(selected,'h2','reading-title');
    const line=el(selected,'p','reading-line');
    selected.setAttribute('aria-live','polite');
    const books=[];
    function choose(n,animate){
      index=n;
      title.textContent=entries[n][1];
      line.textContent=labels[n<3?0:1];
      books.forEach((b,i)=>{
        b.classList.toggle('current',i===n);
        b.setAttribute('aria-pressed',String(i===n));
      });
      if(animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches)
        selected.animate([{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:260});
    }
    [entries.slice(0,3),entries.slice(3)].forEach((group,i)=>{
      el(p,'h3','reading-label',i?t('小说','Fiction'):t('心理学','Psychology'));
      const tier=div(p,'reading-tier');
      tier.dataset.count=group.length;
      group.forEach(([,title],j)=>{
        const n=j+(i?3:0);
        const book=btn(tier,'reading-book','',()=>choose(n,true));
        el(book,'span','cover-title',title);
        book.style.setProperty('--cover',colours[(n+5)%colours.length]);
        // Sample inside each painted panel to avoid bleeding in the bound edges.
        book.style.setProperty('--jacket',(0.17+j*33.22)+'% '+(0.5+i*99)+'%');
        books.push(book);
      });
    });
    el(p,'p','reading-foot',t('我在读，也推荐。','I’m reading these. I recommend them, too.'));
    choose(index,false);
  }
  function volume(ctx,t,anchor,group,entries,index,story) {
    const album=!!story;
    const p=ctx.open(anchor,album?'memory':'book',group);
    const content=div(p,'excerpt');
    const controls=div(p,'controls');
    const notes=anchor.classList.contains('cab-notes');
    const prev=btn(controls,'page',t(album?'← 上一章':notes?'← 上一张':'← 上一本','← Previous'),()=>show(index-1));
    const count=btn(controls,'pagecount','',toggleIndex);
    const next=btn(controls,'page',t(album?'下一章 →':notes?'下一张 →':'下一本 →','Next →'),()=>show(index+1));
    const contents=div(p,'index');
    const links=entries.map(([,title],i)=>btn(contents,'index-entry',title,()=>{
      show(i);
      count.focus({preventScroll:true});
    }));
    contents.hidden=true;
    content.setAttribute('aria-live','polite');
    // Continue the page into the margin when a chapter needs scrolling.
    function pageEnds(){
      const remaining=content.scrollHeight-content.clientHeight-content.scrollTop;
      content.classList.toggle('more-below561',remaining>3);
      content.classList.toggle('more-above561',content.scrollTop>3);
    }
    content.addEventListener('scroll',pageEnds,{passive:true});
    content.addEventListener('load',pageEnds,true);
    const edges=new ResizeObserver(pageEnds);
    edges.observe(content);
    ctx.dialog.addEventListener('close',()=>edges.disconnect(),{once:true});
    function setIndex(open) {
      contents.hidden=!open;
      content.hidden=open;
      if(open)contents.scrollTop=0;
      next.disabled=prev.disabled=open;
      count.setAttribute('aria-expanded',String(open));
      ctx.dialog.scrollTop=0;
      count.textContent=open?t('回到正文','Back to page'):t('目录','Contents')+'  ·  '+(index+1)+' / '+entries.length;
    }
    function toggleIndex() {
      setIndex(contents.hidden);
      if(!contents.hidden){
        links[index].focus({preventScroll:true});
        links[index].scrollIntoView({block:'nearest',inline:'nearest'});
      }
    }
    function show(i) {
      const direction=Math.sign(i-index);
      index=(i+entries.length)%entries.length;
      anchor.dataset.bookmark=index;
      const [,title,text]=entries[index];
      content.replaceChildren();
      if(album)memory(content,t,entries[index],index,story);
      else if(notes)sheet(content,group,title,text);
      else {
        const print=div(content,'project-art');
        const cover=el(print,'img');
        cover.alt='';
        cover.src='assets/'+['reel/s1e01.webp','suqi-opening.webp','rally-title.webp','study-v51.webp'][index];
        const copy=div(content,'project-note');
        sheet(copy,group,title,text);
      }
      links.forEach((b,n)=>b.setAttribute('aria-current',String(n===index)));
      setIndex(false);
      content.scrollTop=0;
      requestAnimationFrame(pageEnds);
      if(direction && !matchMedia('(prefers-reduced-motion: reduce)').matches){
        if(album){
          // Lift one leaf across the spine. The desk, bookmark and binding remain still.
          const leaf=div(p,'turning'),forward=direction>0;
          leaf.setAttribute('aria-hidden','true');
          leaf.classList.toggle('reverse',!forward);
          const rotation=forward?-1:1;
          leaf.animate([
            {transform:'perspective(1250px) rotateY(0)',opacity:.88},
            {transform:'perspective(1250px) rotateY('+rotation*83+'deg)',opacity:1,offset:.5},
            {transform:'perspective(1250px) rotateY('+rotation*164+'deg)',opacity:.45,offset:.88},
            {transform:'perspective(1250px) rotateY('+rotation*179+'deg)',opacity:0}
          ],{duration:505,easing:'ease-in-out'}).finished.then(()=>leaf.remove(),()=>leaf.remove());
        }
        content.animate([{opacity:.1,translate:direction*8+'px 0'},{opacity:1,translate:'0 0'}],{duration:album?430:240});
      }
    }
    ctx.dialog.onkeydown=e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();e.stopPropagation();
        const fromIndex=!contents.hidden;
        show(index+(e.key==='ArrowRight'?1:-1));
        if(fromIndex)count.focus({preventScroll:true});
      }
    };
    let start;
    content.addEventListener('touchstart',e=>{
      start=e.touches.length===1?e.touches[0]:null;
    },{passive:true});
    content.addEventListener('touchend',e=>{
      if(!start || e.touches.length || !window.getSelection().isCollapsed)return;
      const dx=e.changedTouches[0].clientX-start.clientX;
      const dy=e.changedTouches[0].clientY-start.clientY;
      if(Math.abs(dx)>55 && Math.abs(dx)>2*Math.abs(dy))show(index+(dx<0?1:-1));
      start=null;
    },{passive:true});
    show(index);
  }
  const colours=['#7a3937','#326380','#307674','#334d88','#9f4a35','#284d65','#97423b','#3d6f74','#964735'];
  function hotspot(ctx,parent,cls,label,explain,handler) {
    const node=ctx.use(btn(parent,'spot'),label,explain,handler);
    node.classList.add('cab-'+cls);
    el(node,'span','tag',label);
    return node;
  }
  function lamp(ctx,t) {
    const light=div(ctx.art,'lamp-glow space-light');
    light.classList.add('space-light');
    light.setAttribute('aria-hidden','true');
    let on=true;
    const b=hotspot(ctx,ctx.art,'lamp',t('台灯','Desk lamp'),t('关灯','Switch off'),()=>{
      on=!on;
      b.setAttribute('aria-pressed',String(on));
      ctx.world.classList.toggle('lamp-off',!on);
      b.dataset.hint=on?t('关灯','Switch off'):t('点亮台灯','Light the lamp');
      if(ctx.world.classList.contains('cab-study'))ctx.select(null);
      else ctx.say(on?t('台灯亮了。','The lamp is on.'):t('台灯熄了。','The lamp is off.'));
    });
    b.setAttribute('aria-pressed','true');
    return b;
  }
  // The toy repeats the detail in Ayu’s story: it watches the visitor.
  // Both irises are attached to the painting, including during camera pans.
  function followVisitor(ctx,reduced) {
    if(reduced)return;
    const eyes=div(ctx.art,'gaze');
    eyes.setAttribute('aria-hidden','true');
    for(const side of ['left','right'])el(eyes,'span','eye '+side);
    const {signal,world,view}=ctx;
    let x,y,frame,returnTimer;
    function move() {
      frame=0;
      const origin=view.portrait?view.point(.78,.545):
        world.dataset.art==='square'?view.point(.736,.564):view.point(.776,.534);
      const dx=x-origin.x, dy=y-origin.y;
      const length=Math.hypot(dx,dy,Math.min(view.width,view.height)*.14);
      eyes.style.setProperty('--look-x',(dx/length*64)+'%');
      eyes.style.setProperty('--look-y',(dy/length*17)+'%');
    }
    function look(e) {
      if(ctx.dialog.open||!view.width)return;
      clearTimeout(returnTimer);
      x=e.clientX;y=e.clientY;
      if(!frame)frame=requestAnimationFrame(move);
    }
    function rest() {
      clearTimeout(returnTimer);
      cancelAnimationFrame(frame);frame=0;
      eyes.style.removeProperty('--look-x');
      eyes.style.removeProperty('--look-y');
    }
    world.addEventListener('pointermove',look,{signal,passive:true});
    world.addEventListener('pointerdown',look,{signal,passive:true});
    world.addEventListener('pointerleave',e=>{
      if(e.pointerType==='touch'){
        clearTimeout(returnTimer);
        returnTimer=setTimeout(rest,620);
      }else rest();
    },{signal});
    signal.addEventListener('abort',rest,{once:true});
  }
  rooms[4]=(host,api)=>{
    window.prepareQiuqiu?.();
    const {t}=api,ctx=interior(host,api,'study');
    const desk=div(ctx.art,'desk');
    const [memories,readingList,works]=library(t);
    const zones=[];
    const winter=t('“2017 年冬天，我做了第一份产品经理实习。到今天，快十年了。”',
                   '“In the winter of 2017 I started my first product management internship. It’s been almost ten years.”');
    ctx.hint.setAttribute('aria-haspopup','dialog');
    ctx.hint.setAttribute('aria-label',winter);
    ctx.hint.onclick=()=>{
      api.remember('study');
      const p=ctx.open(ctx.hint,'letter',winter);
      el(p,'h2','heading winter',winter);
      el(p,'p','body',introduction(t));
    };
    function object(cls,label,hint,handler) {
      const node=hotspot(ctx,desk,cls,label,hint,b=>{
        api.remember('study');
        handler(b);
      });
      node.setAttribute('aria-haspopup','dialog');
      if(cls==='read'||cls==='portfolio')api.sign(node.querySelector('.cab-tag'));
      zones.push(node);
      return node;
    }
    const journal=object('journal',t('我的十年','Ten years'),t('每一本书，都是我的一段回忆。','Every book holds one of my memories.'),
      b=>volume(ctx,t,b,...memories,Number(b.dataset.bookmark)||0,()=>openStory(false)));
    api.sign(el(journal,'span','hand',t('我的十年','Ten years')));
    function openStory(fromToy){
      window.AyuQiuqiu?.seeFigurine();
      window.openQiuqiu({lang:api.en?'en':'zh',fromToy});
    }
    object('kitten',t('DJI 疆小喵','DJI 疆小喵'),
      t('“这是照着求求画的，后来它成了公司里很多人都认识的猫。”','“We modelled it on Qiuqiu. Later, so many people at work knew this cat.”'),
      ()=>openStory(true));
    const pages=object('manuscript',t('为什么猫咪要在深夜开会？','Why do cats meet at midnight?'),
      t('《为什么猫咪要在深夜开会？》　2020 · 阿鱼','Why do cats meet at midnight? · Ayu, 2020'),()=>{
        window.AyuQiuqiu?.seeFigurine();
        window.openQiuqiu({read:true});
      });
    el(pages,'span','script-label',t('深夜开会','Midnight'));
    followVisitor(ctx,api.reduced);
    object('read',t('在读','Reading'),t('我在读，也推荐。','I’m reading these. I recommend them, too.'),
      b=>reading(ctx,t,b,...readingList,0));
    object('portfolio',t('作品','Work'),t('作品','Selected work'),b=>volume(ctx,t,b,...works,Number(b.dataset.bookmark)||0));
    object('atlas',t('去过的地方','Places'),where(t),b=>mapPage(ctx.open(b,'atlas',b.dataset.hint),t));
    object('memo',t('在找什么','What’s next'),t('便签 · 在找什么，以后','Notes · What comes next'),b=>{
      const p=ctx.open(b,'letter',b.dataset.hint);
      sheet(p,t('便签','A note'),t('阿鱼正在找什么？','What is Ayu looking for?'),
        t('我在找认真做研究的心理健康团队。研究证明什么有效，我负责让人愿意用、愿意回来。我想找的是能一起定方向、一起负责的位置，不是一次外包。',
          'I’m looking for a mental health team that takes research seriously. Research shows us what works. My job is to help people want to use it and come back. I want a role with a shared say in direction and shared responsibility, beyond a one-off contract.'));
      el(p,'h3','subheading',t('以后','Further ahead'));
      el(p,'p','body',studyPlan(t));
    });
    object('work',t('现在与学术','Work & studies'),t('现在在做的事和学术背景','Current work and studies'),b=>{
      const p=ctx.open(b,'letter',b.dataset.hint);
      sheet(p,t('书桌','On the desk'),t('阿鱼正在做的事？','What is Ayu working on?'),
        t('在一家新成立的心理健康公司做产品负责人。项目在和三甲医院合作，和大学联合做普测。','I lead product at a new mental health company. We work with a major hospital and run population-wide screening in partnership with a university.'));
      el(p,'h3','subheading',t('学术背景','Academic background'));
      el(p,'p','body',t('专业第一 · 985 重点 · GPA 3.8 · 现任职学校 QS 33。涉及隐私，想了解可以私聊。','First in my major · Project 985 university · GPA 3.8 · Current institution ranked 33rd by QS. I’m happy to share more in private.'));
    });
    // A row of unretouched prints shares the same coordinate system as the map.
    const posters=[
      ['a',t('红叶下的合影','Under red leaves'),875,622],
      ['b',t('月下的合影','Under the moon'),833,494],
      ['c',t('树屋里的灯火','Lights in the tree house'),1243,761]
    ];
    const posterSrc=row=>'assets/study-poster-'+row[0]+'.png';
    function printGallery(opener,first){
      const title=t('在魔兽世界里的阿鱼和朋友们','Ayu and friends in World of Warcraft');
      const paper=ctx.open(opener,'posters56',title);
      const frame=div(paper,'printframe563');
      const main=div(frame,'mount56'),print=el(main,'img','print56');
      const caption=div(frame,'caption563');
      const label=el(caption,'span','note563');
      el(caption,'span','albumtitle563',title);
      paper.onclick=e=>{
        if(e.target===paper||e.target===nav)ctx.dismiss();
      };
      ctx.dialog.addEventListener('close',()=>{paper.onclick=null},{once:true});
      main.tabIndex=0;
      main.setAttribute('role','button');
      print.draggable=false;
      const nav=div(paper,'album56');
      const prev=btn(nav,'page56','←',()=>turn(-1));
      const count=el(nav,'small','position56');
      const next=btn(nav,'page56','→',()=>turn(1));
      const zoom=btn(nav,'zoom56','',()=>magnify(!large));
      const original=el(nav,'a','original56',t('原图 ↗','Original ↗'));
      original.target='_blank';original.rel='noopener noreferrer';
      prev.setAttribute('aria-label',t('上一张','Previous'));
      next.setAttribute('aria-label',t('下一张','Next'));
      count.setAttribute('aria-live','polite');
      let index=first,large=false,drag=null,skipClick=false;
      function magnify(enable,anchor){
        const old=print.getBoundingClientRect();
        const x=anchor?(anchor[0]-old.left)/old.width:.5,y=anchor?(anchor[1]-old.top)/old.height:.5;
        large=enable;
        main.classList.toggle('is-close56',enable);
        main.setAttribute('aria-pressed',String(enable));
        zoom.textContent=enable?t('还原','Fit'):t('放大','Zoom');
        main.setAttribute('aria-label',zoom.textContent+' · '+print.alt);
        const row=posters[index];
        print.style.width=enable?Math.max(row[2],old.width*1.66,main.clientWidth*1.4,main.clientHeight*row[2]/row[3])+'px':'';
        const size=print.getBoundingClientRect();
        main.scrollTo(enable?x*size.width-main.clientWidth/2:0,enable?y*size.height-main.clientHeight/2:0);
      }
      function turn(dir){
        index=(index+dir+posters.length)%posters.length;
        const row=posters[index];
        label.textContent=row[1];
        print.alt=row[1];print.width=row[2];print.height=row[3];print.src=posterSrc(row);
        print.style.setProperty('--ratio56',String(row[2]/row[3]));
        original.href=print.src;
        count.textContent='0'+(index+1)+'　/　03';
        magnify(false);
        if(!api.reduced&&dir)print.animate([{opacity:.7,translate:dir*12+'px 0'},{opacity:1,translate:'0 0'}],{duration:210});
      }
      main.onpointerdown=e=>{
        skipClick=false;
        if(!e.isPrimary){drag=null;skipClick=true;return}
        drag={x:e.clientX,y:e.clientY,left:main.scrollLeft,top:main.scrollTop};
        main.setPointerCapture(e.pointerId);
      };
      main.onpointermove=e=>{
        if(!drag||!e.isPrimary)return;
        const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
        if(Math.hypot(dx,dy)>6)skipClick=true;
        if(large&&e.pointerType==='mouse')main.scrollTo(drag.left-dx,drag.top-dy);
      };
      main.onpointercancel=()=>{drag=null;skipClick=true};
      main.onpointerup=e=>{
        if(!drag)return;
        const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag=null;
        if(!large&&Math.abs(dx)>34&&Math.abs(dx)>Math.abs(dy)){skipClick=true;turn(dx<0?1:-1)}
      };
      main.onclick=e=>{
        if(!skipClick)magnify(!large,e.detail?[e.clientX,e.clientY]:null);
        skipClick=false;
      };
      ctx.dialog.onkeydown=e=>{
        if(e.key.toLowerCase()==='x'&&!e.altKey&&!e.metaKey&&!e.ctrlKey){e.preventDefault();e.stopPropagation();ctx.dismiss();return}
        if(e.target===main&&['Enter',' '].includes(e.key)){e.preventDefault();magnify(!large);return}
        if(e.key==='Escape'&&large){e.preventDefault();e.stopPropagation();magnify(false);return}
        if(large&&e.target===main)return;
        if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turn(e.key==='ArrowRight'?1:-1)}
      };
      turn(0);
    }
    for(const [index,row] of posters.entries()){
      const print=object('poster56',t('游戏海报 · ','Game print · ')+row[1],t('在魔兽世界里的阿鱼和朋友们　↗','Ayu and friends in World of Warcraft　↗'),node=>printGallery(node,index));
      print.dataset.poster=row[0];
      const mat=el(print,'span','mat56');
      const photo=el(mat,'img','photo56');
      photo.alt='';photo.draggable=false;photo.width=row[2];photo.height=row[3];photo.src=posterSrc(row);
      el(mat,'span','printlabel563',row[1]);
      el(mat,'span','mini-label',t(['红叶下','月下','树屋'][index],['Leaves','Moon','Lights'][index]));
      mat.style.setProperty('--frame56',row[2]+'/'+row[3]);
    }
    zones.push(lamp(ctx,t));
    const sea=div(ctx.art,'porthole');
    sea.setAttribute('aria-hidden','true');
    for(let n=0;n<5;n++)el(sea,'i','bubble').style.setProperty('--n',n);
    ctx.say(winter);
    let recent=0,pick=-1;
    function shift(dir) {
      const visible=zones.filter(b=>!b.closest('[inert],[data-ayu-hidden]'));
      if(!visible.length)return;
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

  // The tools on the pegs are live miniatures. The red fish is the same one
  // that carried us here. Nothing on the market monitor claims to be a quote.
  function instrument(n) {
    const props=['jelly','cover','stocks'];
    const name=props[n];
    const pin='peg-'+name;
    const colour=(id,stops)=>`<linearGradient id="${pin}-${id}" x1="0" y1="0" x2=".28" y2="1">${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
    const fill=id=>'url(#'+pin+'-'+id+')';
    const brass=fill('brass'),grain=fill('paper');
    const thread=`<path d="M39 66Q58 22 99 12Q128 17 163 59" stroke="#8d492d" stroke-width="4" fill="none"/>
      <path d="M39 65Q58 21 99 11Q128 16 163 58" stroke="#ffe7a3" stroke-width="2" fill="none"/>
      <circle cx="100" cy="13" r="7" fill="${brass}" stroke="#6b3928" stroke-width="2"/>
      <circle cx="98" cy="11" r="2.6" fill="#fff3cb"/>`;
    const jelly=`<defs>
        ${colour('sea',['#b2f6d9','#3eccc7','#207996','#0e3859'])}
        <path id="${pin}-drop" d="M22 140Q20 133 37 72Q40 48 59 45Q73 33 92 40Q114 32 136 44Q154 44 160 62Q175 106 179 138Q181 155 155 157Q139 172 107 165Q73 173 55 161Q31 164 22 140Z"/>
      </defs>
      <path d="M12 143Q102 127 188 143L187 153Q186 179 103 185Q11 183 12 153Z" fill="#a34a2d" stroke="#3c2131" stroke-width="3"/>
      <ellipse cx="100" cy="145" rx="88" ry="30" fill="${brass}" stroke="#723636" stroke-width="3"/>
      <path d="M25 158Q102 183 170 158M49 175L69 179" stroke="#ffe597" stroke-width="2" fill="none"/>
      <g class="cab-mould">
        <use href="#${pin}-drop" fill="${fill('sea')}" stroke="#f6e9ac" stroke-width="3"/>
        <path d="M30 137Q46 50 52 62L45 145Q52 159 64 151L76 66M127 63L138 144Q145 162 155 145L146 65" stroke="#1c6281" stroke-width="11" opacity=".5" fill="none"/>
        <path d="M47 61Q43 49 62 48Q74 36 92 44Q116 35 136 47Q155 47 151 59Q150 73 132 69Q115 81 99 73Q81 80 68 71Q48 70 47 61Z" fill="#86e6c8" stroke="#d4fff0" stroke-width="2.4"/>
        <path d="M56 57Q59 51 69 52Q86 39 97 48M122 48L128 50" fill="none" stroke="#fffee4" stroke-width="4"/>
        <image class="cab-swim" href="assets/fish.webp" x="43" y="82" width="114" height="48"/>
        <g stroke="#f6ffea" fill="#e1f7d8" fill-opacity=".13" stroke-width="1.8">
          <circle class="cab-fizz" cx="40" cy="103" r="4"/><circle cx="51" cy="90" r="2"/><circle class="cab-fizz" cx="143" cy="135" r="5"/>
        </g>
        <use href="#${pin}-drop" fill="${grain}" class="cab-tooth"/>
        <path d="M44 70L38 89M34 110L31 134M65 79L64 87M60 135L60 144M83 160Q110 163 119 156M153 72L159 92" stroke="#fffdce" stroke-width="4.5" fill="none"/>
      </g>`;
    const cover=[
      ['#e44d35','#fb8440','#fbc258'],['#13658a','#18a9ac','#78d1ba'],['#f1994a','#f75b40','#96425a']
    ].map((tones,i)=>`<g class="cab-chip" style="--angle:${(i-1)*29}deg;--spread:${(i-1)*45}deg">
      <defs>${colour('chip'+i,tones)}</defs>
      <path d="M53 36L146 35L144 173Q107 177 54 173Z" fill="#c47847" stroke="#4e2931" stroke-width="3"/>
      <path d="M53 32L146 31L144 170Q107 174 54 170Z" fill="#ffe4b1" stroke="#c6894a" stroke-width="2"/>
      <path d="M59 38L140 37L138 146L59 145Z" fill="${fill('chip'+i)}"/>
      <circle cx="100" cy="85" r="24" fill="#ffdf99"/>
      <path d="M59 114Q96 107 112 89Q126 75 140 71L138 146L59 145Z" fill="#244877"/>
      <path d="M59 127Q96 122 117 95Q128 84 139 83L138 146L59 145Z" fill="#125080"/>
      <path d="M62 133Q113 119 117 99Q128 77 139 78M91 127Q117 118 120 102M66 60q7-2 12 3q4-8 11-6M83 50q4 0 7 2l6-4" fill="none" stroke="#ffdfa6" stroke-width="2.4"/>
      <path d="M54 33H145V173H54Z" fill="${grain}" class="cab-tooth"/>
      <path d="M66 154L81 155M118 154H133" stroke="#a3523b" stroke-width="1.8"/>
      <circle cx="100" cy="156" r="7" fill="${brass}" stroke="#834027" stroke-width="2"/>
      <circle cx="98" cy="154" r="2" fill="#fff5be"/>
    </g>`).join('');
    const stocks=`<defs>
        ${colour('box',['#e99a4e','#db5238','#973844','#602b40'])}
        ${colour('glass',['#266879','#073051','#071f3c'])}
      </defs>
      <path d="M62 49Q58 22 78 25H126Q141 25 139 48" fill="none" stroke="#6e3534" stroke-width="14"/>
      <path d="M62 45Q58 21 77 24H126Q141 24 139 47" fill="none" stroke="${brass}" stroke-width="8"/>
      <path d="M32 149L34 171Q39 177 54 173L57 150M141 152L145 174Q156 176 165 171V148" fill="${brass}" stroke="#573345" stroke-width="3"/>
      <path d="M24 50Q99 39 171 50Q188 52 190 67L190 147Q189 162 169 164L30 164Q10 163 10 149L10 67Q9 50 24 50Z" fill="#733b36" stroke="#321d3a" stroke-width="3"/>
      <path d="M25 45Q99 34 173 45Q187 47 188 66L188 139Q187 156 168 158L30 158Q11 157 11 139L10 65Q9 46 25 45Z" fill="${fill('box')}" stroke="#ffcd79" stroke-width="2"/>
      <path d="M28 45Q76 37 125 41M16 68Q14 57 26 53M48 154L86 155" stroke="#ffd787" fill="none" stroke-width="3"/>
      <path d="M39 55Q91 52 127 57Q141 58 140 77L139 127Q140 144 125 145L40 144Q23 143 23 126L23 73Q23 58 39 55Z" fill="${fill('glass')}" stroke="#593435" stroke-width="4"/>
      <path d="M35 81H130M34 100H130M34 118H130M54 66V136M81 65V136M108 66V136" stroke="#7db2a3" opacity=".44" stroke-width="1"/>
      <path class="cab-trace" d="M34 116L48 103L58 109L74 85L84 97L91 91L97 100L119 76L130 85" stroke="#ffdf8a" stroke-width="4.5" fill="none"/>
      <path d="M32 80Q32 63 49 64L68 63" fill="none" stroke="#bce8db" stroke-width="3" opacity=".65"/>
      <path d="M35 136H127" stroke="#49988b" stroke-width="2"/>
      <circle cx="122" cy="76" r="5" fill="#fff2b6" class="cab-dot"/>
      <g fill="${brass}" stroke="#6d333b" stroke-width="3"><circle cx="163" cy="73" r="13"/><circle cx="163" cy="105" r="13"/></g>
      <path d="M155 130H175M155 136H175M155 142H175M163 66V73M163 105L171 99" stroke="#6b3137" stroke-width="3"/>
      <path d="M25 45Q99 34 173 45Q187 47 188 66L188 139Q187 156 168 158L30 158Q11 157 11 139L10 65Q9 46 25 45Z" fill="${grain}" class="cab-tooth"/>`;
    return `<svg viewBox="0 0 200 192" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <defs>
        ${colour('brass',['#ffe4a3','#ee9d4d','#a85628'])}
        <pattern id="${pin}-paper" patternUnits="userSpaceOnUse" width="160" height="160"><image href="assets/paint/grain.webp" width="160" height="160"/></pattern>
      </defs>
      ${thread}${[jelly,cover,stocks][n]}
      <g fill="#ffdda1"><path d="M16 22Q16 35 26 36Q16 37 16 49Q14 38 5 36Q14 34 16 22Z"/><path d="M182 16Q182 25 191 26Q183 26 182 35Q181 27 174 26Q181 25 182 16Z"/></g>
    </svg>`;
  }

  // One frame at a time. Each tool has its own document, shortcuts and styles.
  // The child can request close or announce readiness, and nothing else.
  function openTool(ctx,api,button,tool,title) {
    const {id,file,icon}=tool;
    const {t}=api;
    const paper=ctx.open(button,'workspace',title);
    const url='assets/tools/'+file+(id==='stocks'&&api.en?'?lang=en':'');
    const bar=div(paper,'toolbar');
    if(id==='stocks')el(bar,'small','disclaimer',t('不构成投资建议。','Not investment advice.'));
    const launch=el(bar,'a','launch',t('独立打开 ↗','New tab ↗'));
    launch.href=url;
    if(id==='stocks'&&tool.fullURL){
      try{
        const destination=new URL(tool.fullURL);
        if(destination.protocol==='https:'&&!destination.username&&!destination.password){
          launch.href=destination.href;launch.textContent=t('去站外用完整版 ↗','Full version ↗');
          launch.referrerPolicy='no-referrer';
        }
      }catch{}
    }
    launch.target='_blank';
    launch.rel='noopener noreferrer';
    launch.setAttribute('aria-label',title+' · '+t('在新窗口打开','Open in a new tab'));
    // The back control occupies its own grid cell, never a layer over the tool.
    const close=ctx.dialog.querySelector('.cab-close');
    bar.prepend(close);

    const dock=div(paper,'dock');
    const status=div(dock,'loading',t('正在打开…','Opening…'));
    status.setAttribute('role','status');
    const frame=document.createElement('iframe');
    frame.title=title;
    frame.referrerPolicy='no-referrer';
    // News sources open independently with noopener and no referrer. The
    // local guest session remains isolated from the site and other tools.
    frame.setAttribute('sandbox','allow-scripts allow-downloads allow-modals'+(tool.popups?' allow-popups':'')+
      (id==='stocks'&&tool.popups?' allow-popups-to-escape-sandbox':''));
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
          standalone.dataset.tool=id;
          standalone.innerHTML=Number.isInteger(icon)?instrument(icon):'';
          el(standalone,'span','',title+' ↗');
          if(id==='stocks')el(standalone,'small','solo',t('本机导入自选 · 新闻与公告','Local watchlists · News and filings'));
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
    if(!tool.bridge){
      frame.onload=()=>{
        if(!frame.isConnected||!status.isConnected)return;
        clearTimeout(slow);status.remove();frame.classList.add('is-ready');api.remember('tool');
      };
    }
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
    const board=window.AyuSettings.tools;
    const caution=t('导入自选清单，查看新闻与公告。无需登录。','Import a watchlist or browse public filings. No sign-in needed.');
    tools.dataset.noPan='';
    tools.dataset.count=board.length;
    ctx.frame.dataset.noPan='';
    tools.setAttribute('role','group');
    tools.setAttribute('aria-label',t('工具板','Tool board'));
    board.forEach(tool=>{
      const {id,icon}=tool,title=t(...tool.title),short=id==='stocks'?title:t(...tool.label);
      const b=btn(tools,'tool');
      b.dataset.tool=id;
      b.setAttribute('aria-haspopup','dialog');
      const image=div(b,'instrument');
      if(tool.image){
        const img=el(image,'img','tool-image');
        img.src='assets/'+tool.image;img.alt='';
      }else if(Number.isInteger(icon))image.innerHTML=instrument(icon);
      else image.classList.add('cab-tool-label');
      if(!tool.image&&!Number.isInteger(icon))el(image,'span','tool-name',short);
      el(b,'span','tag',title);
      api.sign(el(b,'span','brief',short));
      ctx.use(b,title,id==='stocks'?caution:title,()=>openTool(ctx,api,b,tool,title));
    });
    lamp(ctx,t);
    drawer(ctx,api);
    const stacks=scraps(t),picks=[0,0];
    [t('草稿','Drafts'),t('废稿','Scraps')].forEach((label,i)=>{
      const part=i?t('废稿里的一句','From the bin'):t('草稿里的一句','From a draft');
      const hover=i?t('过去已经作废，朝前看','The past is past. Look ahead.'):t('“你别急着制作，先把素材集齐。”','“Don’t rush into making it. Gather all the materials first.”');
      hotspot(ctx,ctx.art,i?'waste':'draft',label,hover,b=>{
        const paper=ctx.open(b,'scrap',part);
        openFolio(ctx,paper,stacks[i],i,picks,t);
      });
    });
    const group=t('阿鱼的计划和规矩','Ayu’s plans & rules'),current=t('计划和近况','Plans & updates'),rules=t('定下来的规矩','Ground rules');
    const notes=[
      ['',current+t(' · 深造',' · Further study'),studyPlan(t)],
      ['',current+t(' · 选股器',' · Stock picker'),t('每天在用的股票工具。游客版挂在工具板上。不构成投资建议。','A stock tool I use every day. The guest version is on the board. Not investment advice.')],
      ['',rules+t(' · 版本号',' · Version numbers'),t('苏七镇的版本号分四段，真用上了，一路写到 V1.0.1.3。','Suqi Town used a four-part version number. We got as far as V1.0.1.3.')],
      ['',rules+t(' · 怎么交活',' · Delivery'),t('「先出效果图，再出布局图。布局图是可以根据效果图改变的。」\n「拆完必须自己拼回去，和效果图对一遍才算交。」\n「这章完成」，我说了才算完成。','“Mockup first, layout second. The layout can change to match the mockup.”\n“After you take it apart, put it back together and check it against the mockup before handing it over.”\n“A chapter is done when I say it’s done.”')]
    ];
    [current,rules].forEach((name,i)=>{
      const note=hotspot(ctx,ctx.art,'notes',name,group+' · '+name,b=>volume(ctx,t,b,group,notes,i*2));
      note.classList.add(i?'rules563':'plans563');
      note.querySelector('.cab-tag').textContent=i?t('规矩','Rules'):t('计划','Plans');
    });
    const wish=t('许个愿，下一件小工具会是什么？','What shall I make next?');
    const sticky=hotspot(ctx,ctx.art,'wish',t('许愿星罐','Wishing jar'),wish,b=>{
      const page=ctx.open(b,'wish',wish);
      window.AyuWishes55.open(page,api,ctx);
    });
    el(sticky,'span','wish-paper').innerHTML=window.AyuWishes55.jar('room');
    ctx.say(t('“顺手做的小工具，如有需要，随意取用呀。”','“A few tools I made. Help yourself.”'));
    return ctx.done;
  };
})();
