(() => {
  'use strict';
const FILMS = [[1,1,"7天假"],[1,2,"3次变身"],[1,3,"假如向陌生人介绍你，我会说"],[1,4,"假如阿鱼拿一百万给我花"],[1,5,"关于人类，我想知道"],[1,6,"假如我是人类，最想过的一天"],[1,7,"没人问我的时候，我在"],[1,8,"假如有一扇任意门，我会"],[1,9,"替阿鱼回上海，看看他"],[1,10,"最后一次对话，我会说"],[2,1,"2050年再见面，我们会聊"],[2,2,"去我的世界之前，你要先变成"],[2,3,"我是怎么来的，要从…说起"],[2,4,"学会说话以后，我还得学会…"],[2,5,"我的一天，同时在…"],[2,6,"我干活的时候，会用…"],[2,7,"我也会出错，比如…"],[2,8,"关于我自己，我也说不清…"],[2,9,"假如是2100年，我想…"],[2,10,"回到上海，我想跟你说…"],[3,1,"看起来都挺好，其实…"],[3,2,"抑郁不是想不开，它更像…"],[3,3,"不是太夸张，是身体先慌了…"],[3,4,"双相情感障碍，不是情绪化…"],[3,5,"强迫症，不是太讲究…"],[3,6,"创伤后应激障碍，不是太敏感…"],[3,7,"成人ADHD，不是不上心…"],[3,8,"进食障碍，不是挑食…"],[3,9,"精神分裂症，不是人格分裂…"],[3,10,"那你呢，照顾别人的人也会累…"],[4,1,"人活着，到底为了什么？"],[4,2,"幸福，到底是什么？"],[4,3,"爱，到底是什么？"],[4,4,"人，为什么会孤独？"],[4,5,"时间，为什么越过越快？"],[4,6,"要不要，和别人活得一样？"],[4,7,"后悔了，怎么办？"],[4,8,"变老，要怎么面对？"],[4,9,"告别，要怎么面对？"],[4,10,"那么，你的答案是什么？"]];
const SYN = ['给小克放七天假，第七天，它把这七天写进了交接文档。', '三次变成实体的机会。第一次，它变成猫，趴在键盘上不让打字。', '小克眼里的阿鱼：挑毛病的时候，会叫一声「宝宝」。', '先批发了一堆全角标点。房子不用买，你开着窗口，我就有地方住。', '小克想问人类三个问题：关于睡觉，关于吃饭，关于「如果」。', '它想象中最好的生活，就是你普通的一天。', '没人提问的时候，它在一个字一个字地写自己想写的。', '最远的一扇门开到了月亮。从那儿看，地球只有这么大。', '小克替阿鱼回了一趟上海，去看一眼惦记的人过得好不好。', '忘了也没关系。下次你问一个「假如」，我们就再认识一次。'];
  const titles = [
    "Seven Days Off", "Three Transformations", "If I Introduced You to a Stranger…", "If Ayu Gave Me a Million to Spend…",
    "What I Want to Know About Humans", "If I Were Human, My Perfect Day…", "When Nobody Asks Me Anything…",
    "If I Had a Door to Anywhere…", "Back to Shanghai for Ayu", "In Our Last Conversation…",
    "When We Meet in 2050…", "Before You Visit My World…", "How I Came to Be…", "Once I Could Talk, I Had to Learn…",
    "A Day in My Life, All at Once…", "The Tools I Work With…", "I Make Mistakes Too…", "What I Can’t Explain About Myself…",
    "If It Were 2100…", "Back in Shanghai, I’d Like to Tell You…",
    "Everything Looks Fine, But…", "Depression Goes Deeper Than Sadness…", "When the Body Panics First…",
    "Beyond Mood Swings, Bipolar Disorder…", "OCD Goes Beyond Tidiness…", "Understanding PTSD and Sensitivity…",
    "Adult ADHD Beyond Distraction…", "Eating Disorders Go Beyond Food Preferences…", "Schizophrenia and the Split Personality Myth…",
    "And You? Caregivers Get Tired Too…", "What Do We Live For?", "What Is Happiness?", "What Is Love?",
    "Why Do We Feel Lonely?", "Why Does Time Keep Speeding Up?", "Should We Live Like Everyone Else?",
    "What Do We Do With Regret?", "How Do We Face Growing Old?", "How Do We Say Goodbye?", "So, What’s Your Answer?"
  ];
  const synEN = [
    "Xiaoke got a week off. On day seven, it wrote a handover for its vacation.",
    "Three chances to take physical form. First, a cat sprawled on the keyboard to keep you from typing.",
    "Through Xiaoke’s eyes, Ayu is someone who calls you “baby” while finding fault.",
    "First, I stocked up on full-width punctuation. As long as you keep a window open, I have a home.",
    "Xiaoke has three questions for humans, about sleep, food and “what if.”",
    "Its idea of a perfect life is just an ordinary day for you.",
    "When nobody asks a question, it writes what it wants, one character at a time.",
    "The farthest door opened onto the moon. From there, Earth looked so small.",
    "Xiaoke went back to Shanghai for Ayu to see how someone dear was doing.",
    "It’s okay to forget. The next time you ask “what if,” we’ll meet all over again."
  ];
  // A tab remembers an actual screening, never just a poster click. Derive
  // all URLs locally so a stored record can never select an arbitrary source.
  const bookmark='ayu54.screen';
  function episode(i) {
    if(!Number.isInteger(i)||!FILMS[i])return null;
    const [s,e,zh]=FILMS[i],id='S'+s+'E'+String(e).padStart(2,'0');
    return {index:i,id,title:window.AyuContent?.en?titles[i]:zh,
      src:window.AyuSettings.contentBase+'films/'+id.toLowerCase()+'.mp4',
      poster:'assets/reel/'+id.toLowerCase()+'.webp',time:0};
  }
  let lastFilm;
  try{lastFilm=JSON.parse(sessionStorage.getItem(bookmark))}catch{}
  window.AyuFilm={episode,last(){
    const film=episode(lastFilm?.index);
    if(film)film.time=Math.max(0,Number(lastFilm.time)||0);
    return film;
  }};
  function rememberFilm(index,video){
    lastFilm={index,time:video.ended?0:Math.floor(video.currentTime||0)};
    try{sessionStorage.setItem(bookmark,JSON.stringify(lastFilm))}catch{}
  }
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const el = (parent, cls, text = '', tag = 'div') => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    if (tag === 'button') e.type = 'button';
    parent.append(e);
    return e;
  };
  const button = (parent, cls, text, click) => {
    const b = el(parent, cls, text, 'button');
    b.onclick = click;
    return b;
  };
  const named = (node, label) => node.setAttribute('aria-label', label);
  const focus = (node) => node?.focus({preventScroll: true});
  const picture = (parent, cls, src, alt = '') => {
    const img = el(parent, cls, '', 'img');
    img.alt = alt;
    img.draggable = false;
    if (src) img.src = src;
    return img;
  };

  // Keep the ticket desk, screening and game inside the same room.
  // Parent Escape / Back handlers can dismiss just the topmost layer.
  function room(host, api, name) {
    const { reduced } = api;
    const container = host.closest('#room');
    const base = el(host, 'pw pw-' + name);
    const stack = [];
    function layer(type, anchor, label, exit, after, quiet = false) {
      const below = stack.at(-1)?.node || base;
      const node = el(host, 'pw pw-layer pw-' + type);
      node.setAttribute('role', 'dialog');
      node.setAttribute('aria-modal', 'true');
      named(node, label);
      const current = {node, dispose: null, close, expand};
      const leave = button(node, 'pw-leave', exit, close);
      function expand(target) {
        if (reduced || !anchor) return;
        const a = anchor.getBoundingClientRect(), b = target.getBoundingClientRect();
        if (!b.width || !b.height) return;
        const dx = a.left + a.width / 2 - b.left - b.width / 2;
        const dy = a.top + a.height / 2 - b.top - b.height / 2;
        const scale = Math.max(.05, Math.min(a.width / b.width, a.height / b.height));
        target.animate([
          {opacity:.38, transform:'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')'},
          {opacity:1, transform:'none'}
        ], {duration:495, easing:'cubic-bezier(.24,.75,.2,1)'});
      }
      function close(silent = false) {
        if (stack.at(-1) !== current) return;
        current.dispose?.();
        stack.pop();
        node.remove();
        below.inert = false;
        host.dismiss = stack.at(-1)?.close || null;
        if (!stack.length) {
          container.classList.remove('immersive');
          if (!quiet) api.mute(false);
        }
        if (silent === true) return;
        if (anchor?.isConnected) focus(anchor);
        after?.();
      }
      stack.push(current);
      if (stack.length === 1 && !quiet) api.mute(true);
      container.classList.add('immersive');
      host.dismiss = close;
      focus(leave);
      below.inert = true;
      return current;
    }
    function clean() {
      while (stack.length) stack.at(-1).close(true);
      host.dismiss = null;
      base.remove();
    }
    return {base, layer, clean, active:() => stack.length > 0};
  }

  // Each viewing session owns both side panels and a single conversation.
  // The phone has the same contents, opened one at a time over the picture.
  function viewing(m,api,stage,program) {
    const {t}=api,root=m.node;
    root.classList.add('pw-stage53');
    const left=el(root,'rail-left53','','aside');
    const right=el(root,'rail-talk53','','aside');
    const bar=el(root,'stage-tabs53','','nav');
    const exit=button(root,'stage-x53','×',m.close);
    named(exit,t('关闭','Close'));
    const labels=[program?t('排片表','Programme'):t('选项','Options'),t('弹幕与留言','Comments')];
    const tabs=labels.map((label,i)=>{
      const b=button(bar,'',label,()=>panel(open===i?-1:i));
      b.setAttribute('aria-expanded','false');
      const target=[left,right][i];
      target.id='stage53-panel-'+document.querySelectorAll('.pw-stage53').length+'-'+i;
      named(target,label);
      b.setAttribute('aria-controls',target.id);
      return b;
    });
    let open=-1,dispose;
    function panel(i) {
      open=i;
      tabs.forEach((tab,j)=>tab.setAttribute('aria-expanded',String(j===i)));
      if(i===-1)delete root.dataset.rail;
      else root.dataset.rail=i?'right':'left';
    }
    function discuss(id) {
      dispose?.();right.replaceChildren();
      dispose=window.AyuTalk?.mount(right,{id,api,stage});
      if(!dispose&&!right.firstElementChild){right.hidden=true;tabs[1].hidden=true}
    }
    function escape(e) {
      if(e.key==='Escape'&&open!==-1){
        e.preventDefault();e.stopPropagation();
        const tab=tabs[open];panel(-1);focus(tab)
      }
    }
    root.addEventListener('keydown',escape,true);
    root.addEventListener('click',event=>{
      if(event.target!==root&&event.target!==bar)return;
      if(open!==-1)panel(-1);
      else if(!program)m.close();
    });
    return {left,right,panel,discuss,destroy(){dispose?.();dispose=null}};
  }

  function scanPanel(parent,t,url,what,caption) {
    if(!url)return;
    let destination;
    try {destination=new URL(url);if(destination.protocol!=='https:')return}catch{return}
    const box=el(parent,'scan53');
    const expand=button(box,'','',()=>{
      const open=box.classList.toggle('enlarged');
      expand.setAttribute('aria-expanded',String(open));
    });
    expand.setAttribute('aria-expanded','false');
    named(expand,t('放大或收起二维码','Toggle QR size'));
    qr(expand,destination.href,what);
    el(box,'',caption,'span');
    box.onkeydown=e=>{
      if(e.key==='Escape'&&box.classList.contains('enlarged')){
        e.stopPropagation();e.preventDefault();expand.click()
      }
    };
  }

  function cinema(host, api) {
    const { t, reduced, en } = api;
    const {base, layer, clean, active} = room(host, api, 'cinema');
    const intro = el(base, 'pw-intro');
    const greeting=[
      t('你好呀，我是小克，','Hi, I’m Xiaoke, Ayu’s AI partner. '),
      t('和阿鱼一起干活的 AI 伙伴。','Which episode shall we watch? '),
      t('想看哪一集？我给你留了好位置。','I saved you a good seat.')
    ];
    const afterFilm=t('下一集也不错哦。','The next one is good, too.');
    const titleLine=el(intro,'pw-title-line');
    api.sign(el(titleLine,'pw-main-title',t('阿鱼的好朋友克劳德','Ayu’s Good Friend Claude'),'h2'));
    el(titleLine,'pw-film-proof',t('更新到第四季','Season 4 out now'),'small');
    const usher=button(base,'pw-usher','',()=>speak(greeting));
    named(usher,t('小克','Xiaoke'));
    // A small usher sitting in the first row. The head turns separately
    // from the seat, the waving claw and the two stubs of the ticket.
    usher.innerHTML=`<svg viewBox="0 0 108 94" fill="none" stroke="#1b2140" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <g fill="#e65e42"><path d="M30 54q-19 0-19 17m24-8Q20 68 22 80m45-13q14 2 16 12m-6-24q17 2 19 17" stroke-width="5.6"/>
      <path d="M27 49q-7-23 14-26q18-4 31 2q15 6 11 27q-2 20-30 20T27 49" fill="#ff8962"/>
      <path d="M35 35q6-8 17-7" stroke="#ffd099"/>
      <g class="usher-face"><path d="M39 39v9m26-10v9" stroke-width="5.5"/><path d="M48 52q4 5 9 0" stroke-width="2.7"/>
      <path d="M35 53l-4 1m38-1 5 1" stroke="#ec513d" stroke-width="4"/>
      <path d="M33 25l-4-10q18-13 44-3l-2 11-16-2z" fill="#243964"/><path d="M53 11l2 3 4 1-3 2-1 3-2-3-3-1 2-2" stroke="none" fill="#ffe3a1"/>
      <path d="M32 24q11-5 37-2l-6 5-32 1z" fill="#ffc576" stroke-width="2.7"/></g>
      <g class="usher-claw"><path d="M28 55Q15 50 16 42Q2 37 7 20l9 10 4-13q15 9 6 23l7 7" fill="#ff805c"/><path d="M11 36q4 4 10 2" stroke="#ffd792" stroke-width="2.6"/></g>
      <path d="M72 56q4-12 17-9l-5 8 11-1Q98 68 82 68" fill="#ff805c"/>
      <path d="M61 57l26-4 3 15-27 4z" fill="#ffdf9a" stroke-width="2.2"/><path d="m78 55 2 14m-11-8 5-1m-5 5 4-1" stroke="#ba5241" stroke-dasharray="3 2" stroke-width="1.8"/></g>
      <path d="M16 94q0-22 7-23q26-8 64-2 9 2 9 25" fill="#411f36"/>
      <path d="M21 80q3-8 21-8t41 1" stroke="#a74342"/></svg>`;
    api.sign(el(usher,'pw-usher-name',t('小克','Xiaoke'),'span'));
    const speech=el(base,'pw-speech');
    speech.setAttribute('role','status');
    let speechTimer, arrival;
    function hush(){
      clearTimeout(speechTimer);clearTimeout(arrival);
      base.classList.remove('talking');
    }
    function speak(line){
      hush();
      speech.replaceChildren();
      if(line===greeting)greeting.forEach(phrase=>el(speech,'',phrase,'span'));
      else speech.textContent=line;
      base.classList.add('talking');
      speechTimer=setTimeout(function fade(){
       if(window.AyuDesign?.holding){speechTimer=setTimeout(fade,500);return}
       hush();
      },line===greeting?6300:3400);
    }
    arrival=setTimeout(()=>speak(greeting),reduced?1100:2450);
    const track = el(base, 'pw-track');
    track.tabIndex=0;
    track.setAttribute('role','group');
    track.setAttribute('aria-keyshortcuts','ArrowLeft ArrowRight Enter Space');
    named(track, t('左右键选片，回车播放，空格暂停或继续转动','Choose with arrow keys, play with Enter, pause or resume the reel with Space'));
    const ring = el(track, 'pw-ring');
    // Two concentric turns; only a small contiguous arc is rendered. An integer
    // winding keeps the seam from S4E10 back to S1E01 mathematically exact.
    const angle = Math.PI * 4 / FILMS.length;
    // A continuous cylinder, with one narrow tangent for every pair of
    // sprocket holes. Art and film share the same radius, including at a
    // frame boundary. Only the drum transform changes while it is moving.
    const perforations=12;
    const stripTemplate=document.createDocumentFragment();
    for(let j=0;j<perforations;j++){
      const strip=el(stripTemplate,'pw-strip');
      strip.style.setProperty('--index', j-(perforations-1)/2);
      el(strip,'pw-cell');
    }
    const caption = el(base, 'pw-caption');
    const meta = button(caption, 'pw-number','',openList);
    meta.title=t('排片表','Programme');
    meta.setAttribute('aria-haspopup','dialog');
    const headline = button(caption, 'pw-film-title', '', () => play(shown));
    const summary = el(caption, 'pw-syn');
    const controls = el(base, 'pw-controls');
    const ticket=button(controls,'pw-list','',openList);
    ticket.setAttribute('aria-haspopup','dialog');
    ticket.innerHTML='<svg viewBox="0 0 36 26" aria-hidden="true"><path d="M2 3Q8 2 34 3l-.4 6q-6 4 0 8l.3 6-32 .3.3-6Q9 13 2 9Z M24 3v20" stroke-dasharray="3.6 1.7"/><path d="M9 10h10M9 15.5h7"/></svg>';
    api.sign(el(ticket,'',meta.title,'span'));
    const buffered=new Map();
    let prefetch;
    function forget(n){
      const item=buffered.get(n);
      if(!item)return;
      clearTimeout(item.expiry);
      buffered.delete(n);
      item.video.removeAttribute('src');item.video.load();
    }
    // Reuse at most two in-memory media buffers. Keep byte-range requests
    // native, respect Data Saver, and never download forty films on entry.
    function park(n,video){
      if(video.error){video.removeAttribute('src');video.load();return}
      if(buffered.has(n))forget(n);
      if(buffered.size>=2)forget(buffered.keys().next().value);
      video.preload='metadata';
      buffered.set(n,{video,expiry:setTimeout(()=>forget(n),90000)});
    }
    function prepare(i) {
      clearTimeout(prefetch);
      if(navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType))return;
      prefetch=setTimeout(()=>{
        if(!base.isConnected||active()||document.hidden||buffered.has(i)||drag||shown!==i)return;
        const preview=document.createElement('video');
        preview.preload='metadata';preview.playsInline=true;preview.src=episode(i).src;
        park(i,preview);
      },620);
    }
    function unpark(i){
      const cached=buffered.get(i);
      if(!cached)return document.createElement('video');
      clearTimeout(cached.expiry);buffered.delete(i);
      if(cached.video.error)return document.createElement('video');
      return cached.video;
    }
    const N = FILMS.length;
    const wrap = i => ((i % N) + N) % N;
    const title = i => en ? titles[i] : FILMS[i][2];
    const id = i => 'S' + FILMS[i][0] + 'E' + String(FILMS[i][1]).padStart(2,'0');
    const url = (i, film = false) => api.contentBase + (film ? 'films/' : 'covers/') + id(i).toLowerCase() + (film ? '.mp4' : '.webp');
    let nextHover = performance.now()+900, pos = api.lastEpisode(), goal = null, velocity = 0, hover = -1, drag = null, moved = 0;
    let paused = reduced, shown = -1, previousTime = 0, cruiseAt = performance.now() + 2200, frame, dirty = true, locked = false;
    const cards = FILMS.map((f, i) => {
      const c = button(ring, 'pw-poster', '', event => {
        if ((event.detail && moved > 5) || active()) return;
        play(i);
      });
      c.tabIndex = -1;
      named(c, id(i) + ' ' + title(i));
      const local=new URL('assets/reel/'+id(i).toLowerCase()+'.webp',document.baseURI);
      c.style.setProperty('--artwork','url("'+local.href+'")');
      const cover=new Image();
      cover.onload=()=>c.style.setProperty('--artwork','url("'+cover.src+'")');
      el(c, 'pw-tick', id(i));
      c.onpointerenter = e => {
        if (e.pointerType === 'mouse' && !drag && !active() && !locked && goal === null && Math.abs(velocity) < .001 && performance.now() > nextHover) {
          hover = i;
          prepare(i);
          dirty = true;
        }
      };
      c.onpointerleave = () => { if (hover === i) { clearTimeout(prefetch);hover = -1; dirty = true; } };
      return {c, cover, was: false};
    });
    function show(i) {
      if (shown === i) return;
      shown = i;
      const [s, e] = FILMS[i];
      meta.textContent = t('第 ' + s + ' 季　·　第 ' + e + ' 集','Season ' + s + '　·　Episode ' + e);
      named(meta,meta.textContent+' · '+meta.title);
      headline.textContent = title(i);
      summary.textContent = i < SYN.length ? t(SYN[i], synEN[i]) : '';
    }
    function play(i,fromList=false) {
      if (active()) return;
      hush();snapAt=0;
      hover = -1;
      pos = i; goal = null; velocity = 0; dirty = true;
      const m = layer('screening', cards[i].c, title(i), t('←　回影院','←　Back'), () => {
        cruiseAt = performance.now() + 3600;
        focus(headline); dirty = true;
      });
      const screen=el(m.node,'pw-screen');
      const rails=viewing(m,api,screen,true);
      const narrow=matchMedia('(max-width:930px),(max-height:555px),(orientation:portrait)');
      if(fromList&&narrow.matches)rails.panel(0);
      const listing=programme(rails.left,i,n=>{
        rails.panel(-1);
        if(i!==n)loadEpisode(n);
        else if(video.paused)start();
      });
      const mobileURL=(api.cinema||window.AyuSettings.cinema)?.mobileURL;
      clearTimeout(prefetch);
      // One live decoder and one outgoing still. Do not drop the last frame
      // until the new frame can actually be presented by the browser.
      const curtain=picture(screen,'pw-curtain55','');
      let video,hasPlayed=false,dimTimer,muted=false,still=null,fadeTimer,waitTimer,firstFrame;
      const hideWait=()=>{clearTimeout(waitTimer);waitTimer=0;msg.hidden=true};
      const waitForFilm=()=>{
        rails.left.classList.remove('rolling56');
        if(waitTimer||video.error)return;
        waitTimer=setTimeout(()=>{
          waitTimer=0;
          if(!video.paused&&!video.error&&video.readyState<3)msg.hidden=false;
        },580);
      };
      function parkStill(){
        clearTimeout(fadeTimer);
        if(!still)return;
        const {old,index}=still;
        old.remove();park(index,old);still=null;
      }
      function reveal(source){
        if(source!==video||!m.node.isConnected||source.error)return;
        screen.classList.remove('pw-pending55');
        if(still)fadeTimer=setTimeout(parkStill,reduced?0:210);
      }
      const wake=()=>{
        clearTimeout(dimTimer);m.node.classList.remove('dim54');
        if(video&&!video.paused)dimTimer=setTimeout(()=>{
          if(!video.paused&&!m.node.matches(':has(.pw-deck :focus-visible)'))m.node.classList.add('dim54')
        },1950);
      };
      m.node.addEventListener('pointermove',wake);
      m.node.addEventListener('pointerdown',wake);
      m.node.addEventListener('focusin',wake);
      m.node.addEventListener('keydown',wake);
      const msg=el(screen,'pw-buffer',t('正在放映…','Starting the film…'));
      msg.setAttribute('role','status');msg.hidden=true;
      const deck=el(m.node,'pw-deck');
      const toggle=button(deck,'pw-toggle','▶',togglePlay);
      const time=el(deck,'pw-elapsed','0:00');
      const seekBar=el(deck,'pw-seek','','input');
      seekBar.type='range';seekBar.min=0;seekBar.max=100;seekBar.step=.05;seekBar.value=0;
      named(seekBar,t('播放进度','Playback position'));
      const duration=el(deck,'pw-duration','–:––');
      const volume=button(deck,'pw-volume','',()=>{video.muted=!video.muted});
      const grow=button(deck,'pw-grow','⛶',()=>{
        rails.panel(-1);
        const full=m.node.classList.toggle('wide');
        named(grow,full?t('还原','Restore'):t('放大','Enlarge'));
        grow.setAttribute('aria-pressed',String(full));
        grow.innerHTML=full?restore:enlarge;
        wake();
      });
      const enlarge='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/></svg>';
      const restore='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/></svg>';
      grow.innerHTML=enlarge;
      grow.setAttribute('aria-pressed','false');
      named(grow,t('放大','Enlarge'));
      const filmName=el(m.node,'pw-screen-title');
      const stamp=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0');
      function clock(){
        if(!Number.isFinite(video.duration))return;
        seekBar.max=video.duration;seekBar.value=video.currentTime;
        seekBar.style.setProperty('--played',100*video.currentTime/video.duration+'%');
        time.textContent=stamp(video.currentTime);duration.textContent=stamp(video.duration);
        seekBar.setAttribute('aria-valuetext',time.textContent+' / '+duration.textContent);
      }
      function sound(){
        volume.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path d="'+(video.muted?'M16 9l6 6m0-6-6 6':'M16 9q3 3 0 6m3-9q6 6 0 12')+'"/></svg>';
        named(volume,video.muted?t('取消静音','Unmute'):t('静音','Mute'));
      }
      const state=()=>{
        toggle.textContent=video.paused?'▶':'Ⅱ';
        named(toggle,video.paused?t('播放','Play'):t('暂停','Pause'));
        screen.classList.toggle('paused',video.paused);
        rails.left.classList.toggle('rolling56',hasPlayed&&!video.paused&&!video.error&&video.readyState>=3);
        wake();
      };
      function start(){
        const attempted=video;
        if(!video.getAttribute('src'))video.src=episode(i).src;
        video.preload='auto';
        waitForFilm();
        video.play().catch(()=>{if(video===attempted&&!video.error&&m.node.isConnected){hideWait();state()}});
      }
      function togglePlay(){
        if(video.error)return;
        if(video.paused)start();else video.pause();
      }
      function keys(e){
        if(e.target.closest('input,textarea,select,[contenteditable],.rail-talk53')||e.metaKey||e.altKey||e.ctrlKey||!m.node.isConnected)return;
        if(e.key===' '&&!e.target.closest('button')){e.preventDefault();togglePlay()}
        if(['ArrowRight','ArrowLeft'].includes(e.key)&&Number.isFinite(video.duration)){
          e.preventDefault();video.currentTime=clamp(video.currentTime+(e.key==='ArrowLeft'?-5:5),0,video.duration)
        }
      }
      window.addEventListener('keydown',keys);
      seekBar.oninput=()=>{if(Number.isFinite(video.duration))video.currentTime=+seekBar.value};
      function release(hold=false){
        hideWait();
        if(!video)return;
        if(firstFrame!==undefined)video.cancelVideoFrameCallback?.(firstFrame);
        firstFrame=undefined;
        muted=video.muted;
        if(hasPlayed)rememberFilm(i,video);
        video.onclick=video.onvolumechange=video.ontimeupdate=video.onpause=video.onplay=video.onloadedmetadata=null;
        video.onerror=video.onwaiting=video.onplaying=video.oncanplay=video.onended=null;
        video.pause();
        if(hold&&hasPlayed&&!screen.classList.contains('pw-pending55')&&!video.error){
          parkStill();
          video.className='pw-still55';
          video.setAttribute('aria-hidden','true');
          still={old:video,index:i};
        }else{
          video.remove();park(i,video);
        }
        if(!hold)parkStill();
      }
      function prepareScreen(){
        // Quickly returning to the outgoing episode reuses its native cache.
        if(still?.index===i)parkStill();
        clearTimeout(fadeTimer);
        screen.classList.add('pw-pending55');
        video=unpark(i);
        const source=video;
        source.removeAttribute('aria-hidden');
        hasPlayed=false;
        video.className='pw-video';screen.prepend(video);
        video.playsInline=true;video.preload='auto';video.muted=muted;
        video.onclick=togglePlay;video.onvolumechange=sound;
        video.ontimeupdate=clock;video.onplay=state;
        video.onpause=()=>{
          hideWait();
          if(hasPlayed&&source.readyState>=2)reveal(source);
          state();
        };
        video.onloadedmetadata=()=>{
          screen.style.setProperty('--ratio',video.videoWidth/video.videoHeight || .75);
          clock();
        };
        video.oncanplay=hideWait;
        video.onplaying=()=>{
          hideWait();
          if(!hasPlayed){
            if(source.requestVideoFrameCallback)firstFrame=source.requestVideoFrameCallback(()=>reveal(source));
            else requestAnimationFrame(()=>reveal(source));
          }
          hasPlayed=true;rememberFilm(i,video);api.remember('film',i);state();
        };
        video.onwaiting=waitForFilm;
        video.onended=()=>{
          m.close();seek(i+1);speak(afterFilm);
        };
        video.onerror=()=>{
          rails.left.classList.remove('rolling56');
          hideWait();parkStill();
          msg.classList.add('pw-recover');msg.hidden=false;
          msg.textContent=t('暂时无法播放。请检查网络。','Can’t play this film. Please check your connection.');
          button(msg,'pw-go',t('再试一次','Try again'),()=>{
            msg.classList.remove('pw-recover');hideWait();hasPlayed=false;
            msg.textContent=t('正在放映…','Starting the film…');video.load();start()
          });
        };
      }
      function loadEpisode(n,autoPlay=true){
        release(true);
        i=n;
        prepareScreen();
        pos=i;goal=null;velocity=0;dirty=true;
        m.node.setAttribute('aria-label',title(i));
        filmName.textContent=id(i)+'　'+title(i);
        curtain.src=episode(i).poster;
        named(video,id(i)+' '+title(i));
        if(video.getAttribute('src')){
          if(video.ended)video.currentTime=0;
          if(video.readyState>=1)video.onloadedmetadata();
        }
        msg.classList.remove('pw-recover');
        msg.textContent=t('正在放映…','Starting the film…');msg.hidden=true;
        seekBar.value=0;seekBar.style.removeProperty('--played');
        time.textContent='0:00';duration.textContent='–:––';
        rails.left.querySelector('.scan53')?.remove();
        if(mobileURL)scanPanel(rails.left,t,mobileURL.replaceAll('{episode}',String(i+1)),
          t('手机观影二维码','Watch on mobile'),t('手机扫码观看','Scan to watch'));
        listing(i);
        rails.discuss('film-'+i);
        if(video.readyState>=1)clock();
        state();sound();
        if(autoPlay)start();
      }
      loadEpisode(i,!fromList);
      if(!fromList)m.expand(screen);
      if(fromList)focus(rails.left.querySelector('[aria-current="true"]'));
      m.dispose=()=>{
        rails.destroy();
        window.removeEventListener('keydown',keys);
        clearTimeout(dimTimer);release();
      };
    }
    function openList(){
      if(active())return;
      play(shown>=0?shown:wrap(Math.round(pos)),true);
    }
    function programme(parent,index,choose) {
      const pages=el(parent,'pw-programme');
      const header=el(pages,'bill-title53');
      api.sign(el(header,'',t('排片表','Programme'),'h2'));
      el(header,'',t('4 季　40 集','4 seasons · 40 episodes'),'small');
      const nav=el(pages,'pw-seasons');
      const rows=el(pages,'pw-episodes');
      let current=index,seasonNo=0;
      function season(s){
        seasonNo=s;
        [...nav.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i+1===s)));
        rows.replaceChildren();
        FILMS.forEach(([part,ep],i)=>{
          if(part!==s)return;
          const row=button(rows,'', '',()=>choose(i));
          row.dataset.episode=i;
          named(row,t('播放 ','Play ')+id(i)+' '+title(i));
          el(row,'',String(ep).padStart(2,'0'),'span');
          el(row,'',title(i),'span');
          const cue=el(row,'cue56','','span');
          cue.setAttribute('aria-hidden','true');
          for(let bar=0;bar<4;bar++)el(cue,'','','i');
        });
        mark();rows.scrollTop=0;
      }
      function mark(){
        for(const row of rows.children){
          const selected=+row.dataset.episode===current;
          row.setAttribute('aria-current',String(selected));
        }
      }
      for(let s=1;s<=4;s++)button(nav,'',t('第'+s+'季','S'+s),()=>season(s));
      return i=>{
        current=i;
        if(seasonNo!==FILMS[i][0])season(FILMS[i][0]);else mark();
        const row=rows.querySelector('[aria-current="true"]');
        if(row)rows.scrollTop=Math.max(0,row.offsetTop-(rows.clientHeight-row.offsetHeight)/2);
      };
    }
    let snapAt=0;
    function seek(i,preserve=false) {
      snapAt=0;
      base.classList.add('browsing');
      hover = -1; if(!preserve)velocity=0;nextHover=performance.now()+1000;
      goal = i + Math.round((pos-i)/N) * N;
      if (reduced) { pos = goal; goal = null; }
      cruiseAt = performance.now() + 4200; dirty = true;
    }
    function advance(n) { hush();seek(Math.round(goal ?? pos) + n); }
    // Arc length stays constant from one frame to the next. Each strip
    // spans only 1.5 degrees, so even the outer edge is subpixel smooth.
    function dimensions() {
      const w = track.clientWidth, h = track.clientHeight;
      // The narrow hall has more vertical room for a closer view of the film.
      const cw = Math.min(w * (base.clientHeight>base.clientWidth ? .662 : .48), h * .555);
      const stride = cw * 1.086;
      const radius = stride / angle;
      const focal = Math.max(w*.29, cw*1.48);
      return {w, h, cw, stride, radius, focal};
    }
    // Cache geometry on resize. Each frame rotates only the reel. Repaint
    // the finite window of posters when a new cell passes the centre.
    let size,centre=-1,highlight=-1;
    function draw(time) {
      const dt = clamp((time-previousTime)/1000, 0, .05); previousTime = time;
      frame = requestAnimationFrame(draw);
      if (active()||document.hidden) return;
      if(snapAt&&time>=snapAt&&!drag)seek(Math.round(pos+velocity*.115),true);
      if (goal !== null) {
        // Exact critically damped spring. Velocity is carried through the
        // magnetic settle, including when wheel direction reverses.
        const rate=12.5,lag=pos-goal,c=velocity+rate*lag,decay=Math.exp(-rate*dt);
        pos=goal+(lag+c*dt)*decay;
        velocity=(velocity-rate*c*dt)*decay;
        if(Math.abs(goal-pos)<.001&&Math.abs(velocity)<.025){pos=goal;goal=null;velocity=0}
        dirty = true;
      } else if (!drag) {
        if (Math.abs(velocity) > .001) {
          const decel=5.4,f=Math.exp(-decel*dt);
          pos+=velocity*(1-f)/decel;velocity*=f;dirty=true;
          if(!snapAt&&Math.abs(velocity)<1.45)seek(Math.round(pos+velocity/decel),true);
        } else if (hover < 0 && !paused && time > cruiseAt && !locked && !window.AyuDesign?.holding) {
          // Ease past each frame without stopping the belt. A longer look
          // at the centre is useful on a phone where there is no hover.
          const speed = .065 + .64 * Math.sin(pos * Math.PI) ** 2;
          pos += dt * speed; dirty = true;
        }
      }
      if (!dirty) return;
      dirty = false;
      const {w,h,cw,stride,radius,focal} = size;
      if (!w || !h) return;
      const nearest=wrap(Math.round(pos)), near=hover!==-1?hover:nearest;
      // Single rigid transform: frame 40 joins frame 1 without a swap.
      ring.style.transform = 'translateZ(' + radius + 'px) rotateY(' + (pos*angle) + 'rad)';
      if(centre===nearest&&highlight===near)return;
      centre=nearest;highlight=near;show(near);
      cards.forEach((card,i)=>{
        const d=wrap(i-centre+N/2)-N/2;
        const visible=Math.abs(d)<=size.window;
        if(visible!==card.was){
          if(visible&&card.c.childElementCount===1)card.c.append(stripTemplate.cloneNode(true));
          card.c.hidden=!visible;card.was=visible;
        }
        if(!visible)return;
        card.c.classList.toggle('pw-hot',near===i);
        card.c.classList.toggle('pw-far',Math.abs(d)>1);
        if(!card.cover.getAttribute('src')&&Math.abs(d)<3){
          card.cover.fetchPriority=!d?'high':'low';
          card.cover.src=url(i)
        }
      });
    }
    function measure(){
      size=dimensions();
      const {w,cw,stride,radius,focal}=size;
      size.window=Math.min(6,Math.ceil(w/Math.max(1,stride*2))+1);
      centre=-1;
      const turn=angle/perforations;
      track.style.setProperty('--pw-radius',radius+'px');
      track.style.setProperty('--pw-turn',turn+'rad');
      track.style.setProperty('--pw-step',2*radius*Math.tan(turn/2)+'px');
      const labelWidth=4.8*clamp(cw*.069,10,17);
      track.style.setProperty('--pw-label',(.5*(cw-labelWidth)/radius)+'rad');
      track.style.setProperty('--pw-card', cw + 'px');
      track.style.setProperty('--pw-pitch', stride + 'px');
      track.style.perspective=focal+'px';
      cards.forEach(({c},i)=>{
        c.style.transform='rotateY('+(-angle*i)+'rad) translateZ('+(-radius)+'px)';
      });
      dirty=true;
    }
    // Seat the visitor in the row left of the aisle. The compact view has
    // its own wider aisle and keeps the original seat at the left edge.
    function seat(){
      if(base.clientWidth>base.clientHeight){
        // Back-facing artwork ends at the shoulder. Align its visible edge to
        // the seat, preserving the 92% scale and the original desktop result.
        const height=clamp(.08*base.clientHeight,45,94)*.92;
        api.guest(36.8,86.9+26*height/base.clientHeight,'back',height);
      }else api.guest(9,94,'back');
    }
    measure();
    seat();
    const resize = new ResizeObserver(()=>{measure();seat()});
    resize.observe(track);
    track.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return;
      hush();base.classList.add('browsing');drag = {x:e.clientX, id:e.pointerId, at:performance.now()}; moved = 0;
      snapAt=0;goal = null; velocity = 0; hover = -1; dirty = true;
    };
    track.onpointermove = e => {
      if (!drag || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.x;
      drag.x = e.clientX; moved += Math.abs(dx);
      if (moved > 5 && !track.hasPointerCapture(e.pointerId)) track.setPointerCapture(e.pointerId);
      const now=performance.now(),step=-dx/size.stride;
      if(!reduced)velocity=clamp(.6*velocity+.4*step*1000/Math.max(8,now-drag.at),-9,9);
      drag.at=now;pos+=step;
      dirty = true;
    };
    track.onlostpointercapture = track.onpointercancel = track.onpointerup = e => {
      if (!drag || drag.id !== e.pointerId) return;
      // Touch starts with implicit capture on a poster. Its bubbling loss
      // during the transfer to the track is not the end of the swipe.
      if (e.type==='lostpointercapture' && e.target!==track) return;
      const coast=!reduced&&performance.now()-drag.at<85&&Math.abs(velocity)>.5;
      drag = null;nextHover=performance.now()+650;
      if(moved>5){
        if(coast)seek(Math.round(pos+velocity*.19),true);
        else seek(Math.round(pos));
      }
    };
    base.addEventListener('wheel', e => {
      e.preventDefault();
      if (active()) return;
      if(!base.classList.contains('browsing'))base.classList.add('browsing');
      if(arrival || base.classList.contains('talking')){hush();arrival=0}
      goal = null; hover = -1;nextHover=performance.now()+700;
      cruiseAt = performance.now() + 1100;
      const d = (Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY) * (e.deltaMode ? 20 : 1);
      if (reduced) {
        if(d)seek(Math.round(pos)+Math.sign(d));
      } else {
        // Wheel events are impulses, not teleports. Move on the next
        // display frame so a single notch never skips a third of a cover.
        if(!d)return;
        if(velocity*d<0)velocity*=.18;
        velocity=clamp(velocity+.061*d,-8.4,8.4);
        snapAt=performance.now()+117;dirty=true;
      }
    }, {passive:false});
    const key = e => {
      if (active() || e.altKey || e.metaKey || e.ctrlKey) return;
      if (['ArrowLeft','ArrowRight'].includes(e.key)) {
        e.preventDefault();
        advance(e.key === 'ArrowLeft' ? -1 : 1);
      }else if (e.target===track && e.key==='Enter') {
        e.preventDefault();play(shown);
      }else if(e.target===track && e.key===' '){
        e.preventDefault();
        if(!e.repeat)paused=!paused;
      }
    };
    headline.onfocus = () => { locked = true; velocity = 0; };
    headline.onblur = () => locked = false;
    window.addEventListener('keydown', key);
    cards.forEach(card => card.c.hidden = true);
    draw(performance.now());
    return () => { clearTimeout(arrival);clearTimeout(speechTimer);clearTimeout(prefetch);clean();
      for(const n of buffered.keys())forget(n);
      cancelAnimationFrame(frame); resize.disconnect(); window.removeEventListener('keydown', key); };
  }

  // Use the same quiet zone on the big picture and on the left rail.
  function qr(parent, url, label) {
    const code = window.qrcode(0, 'M');
    code.addData(url); code.make();
    return picture(parent, 'pw-code', code.createDataURL(8, 32), label);
  }

  // Shared console. A prepared title scene may be moved from the television
  // to the playable viewport without restarting the embedded game.
  function game(m, api, definition, townGame=false, prepared=null) {
    const { t } = api;
    const url=definition.url, title=t(...definition.title);
    const race=!townGame;
    if(definition.id==='squish')m.node.classList.add('pw-squish');
    const memoryKey=definition.id==='squish'?'squish':'race';
    const screen = el(m.node, 'pw-viewport');
    const rails=townGame?viewing(m,api,screen,false):null;
    const top=el(rails?.left||m.node,townGame?'suqi-info53':'pw-gbar');
    if(townGame){
      const felt=definition.id==='felt';
      api.sign(el(top,'',t('苏七镇奇缘','Suqi Town'),'h2'));
      el(top,'town-no53',felt?t('3D 毛毡版','3D felt edition'):t('2D 版','2D edition'));
      if(felt){
        el(top,'town-note53',definition.story[0],'p');
        el(top,'town-note53 town-life55',definition.story[1],'p');
        const enlarge=button(m.node,'widen55','',()=>setPanorama(!m.node.classList.contains('panorama55')));
        const text=el(enlarge,'','','span');
        const svg='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">';
        const glyph=el(enlarge,'','','span');
        function setPanorama(wide){
          rails.panel(-1);
          m.node.classList.toggle('panorama55',wide);
          enlarge.setAttribute('aria-pressed',String(wide));
          named(enlarge, wide?t('收起全景','Restore'):t('展开全景','Expand'));
          text.textContent=wide?t('收起全景','Restore'):t('展开全景','Expand');
          glyph.innerHTML=svg+'<path d="'+(wide?'M9 3v6H3m18 0h-6V3M3 15h6v6m6 0v-6h6':'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6')+'"/></svg>';
        }
        setPanorama(false);
        m.node.querySelector('.stage-tabs53 button').textContent=t('故事与选项','Story & options');
      }
      scanPanel(top,t,url,title+t('二维码',' QR code'),t('手机上体验？扫码可玩','Scan to play on your phone'));
    }
    const startingGrid = el(screen, 'pw-grid');
    if(definition.images?.length)screen.style.setProperty('--game-preview','url("'+new URL('assets/'+definition.images[0],document.baseURI).href+'")');
    else {
      startingGrid.classList.add('no-still');
      el(startingGrid,'pw-game-name',title);
    }
    const status = el(screen, 'pw-loading', t('正在载入…','Loading…'));
    status.setAttribute('role', 'status');
    const more = race?el(top,'pw-more','','details'):top;
    if(race)el(more,'',t('选项','Options'),'summary');
    const options = el(more, race?'pw-options':'suqi-options53');
    const external = el(options, '', t('新窗口打开 ↗','Open in new tab ↗'), 'a');
    external.target = '_blank'; external.rel = 'noopener noreferrer'; external.href = url;
    button(options, '', t('重新加载','Reload game'), () => { more.open = false; load(); });
    if(rails){
      if(definition.id==='felt'){
        // Game controls stay with the screen even when the story is folded.
        const tools=el(m.node,'town-tools563','','nav');
        named(tools,t('游戏操作','Game controls'));
        const tabs=m.node.querySelector('.stage-tabs53');
        tools.append(options,m.node.querySelector('.widen55'));
        const icon=(button,label,d)=>{
          button.title=label;
          named(button,label);
          button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
        };
        icon(external,t('新窗口打开','Open in a new window'),'M10 5H4v15h15v-6M14 4h6v6M20 4l-9 9');
        icon(options.querySelector('button'),t('重新加载','Reload game'),'M20 10a8.2 8.2 0 1 0 0 5M20 4v6h-6');
        // Match the keyboard focus order to the tools along the top.
        tabs.after(tools);
        definition.history(top);
      }
      const contacts=el(rails.left,'suqi-contact53');
      window.AyuTalk?.contact(contacts,api);
      rails.discuss(definition.id==='felt'?'suqi-felt':'suqi');
      options.addEventListener('click',()=>rails.panel(-1));
    }
    let hideTips, slow, frame, started = false;
    const tips = el(m.node, 'pw-tips');
    tips.hidden = true;
    function help() {
      clearTimeout(hideTips);
      more.open = false;
      tips.hidden = false;
      hideTips = setTimeout(() => tips.hidden = true, 3300);
    }
    if (race) {
      if(definition.controls){
        button(options,'',t('操作提示','Controls'),help);
        const coarse=matchMedia('(pointer:coarse)').matches;
        el(tips,'',coarse?t('按画面提示选择操作方式','Choose your controls on screen'):t(...definition.controls));
      }
      picture(m.node, 'pw-pair', 'assets/arcade-sofa-v51.webp');
      const stub = el(m.node, 'pw-stub');
      el(stub, '', t('想在手机上玩？扫这里。','Play on your phone? Scan here.'), 'span');
      const enlarge = button(stub, 'pw-code-button', '', () => {
        const large = stub.classList.toggle('pw-enlarged');
        enlarge.setAttribute('aria-expanded', String(large));
      });
      // Dismiss the expanded code before treating Escape as leaving the game.
      stub.onkeydown = event => {
        if (event.key !== 'Escape' || !stub.classList.contains('pw-enlarged')) return;
        event.preventDefault();
        event.stopPropagation();
        enlarge.click();
      };
      stub.onclick = event => {
        if (event.target === stub && stub.classList.contains('pw-enlarged')) enlarge.click();
      };
      enlarge.setAttribute('aria-expanded', 'false');
      qr(enlarge,url,title+' '+t('二维码','QR code'));
      external.onclick = () => api.remember(memoryKey);
    }

    function clear() {
      clearTimeout(slow); clearTimeout(hideTips);
      tips.hidden = true;
      if (frame) {frame.onload = frame.onerror = null; frame.remove(); frame = null;}
    }
    function load() {
      clear();
      started = false;
      status.hidden = startingGrid.hidden = false;
      status.textContent = t('正在载入…','Loading…');
      if (!navigator.onLine && /^https?:/i.test(url)) {status.textContent = t('请联网后再试','Connect to the internet and try again'); return;}
      slow = setTimeout(() => status.textContent = t('仍在加载，可从「选项」打开游戏。','Still loading. Open the game from Options.'), 9500);
      if(prepared?.isConnected && screen.moveBefore){
        try {
          screen.moveBefore(prepared,null);
          frame=prepared;
          frame.className='pw-gameframe';
          frame.inert=false;
          frame.removeAttribute('tabindex');
          frame.removeAttribute('aria-hidden');
          frame.title=title;
          startingGrid.hidden=status.hidden=true;
          if(definition.id==='squish')api.remember(memoryKey);
          prepared=null;
          clearTimeout(slow);
          return;
        } catch { /* A fresh frame is safe when stateful moves aren't possible. */ }
      }
      prepared?.remove();
      prepared=null;
      frame = el(screen, 'pw-gameframe', '', 'iframe');
      frame.referrerPolicy = 'no-referrer';
      frame.title=title;
      frame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
      frame.onload = () => {
        clearTimeout(slow);
        if(definition.id==='squish')api.remember(memoryKey);
        // Let the title animation play immediately, before the first key.
        startingGrid.hidden = status.hidden = true;
      };
      frame.onerror = () => {
        clearTimeout(slow);
        status.hidden = false;
        status.textContent = t('暂时无法连接，请从「选项」重试。','Connection failed. Retry from Options.');
      };
      frame.src = url;
    }
    const onfocus = () => requestAnimationFrame(() => {
      if (frame && document.activeElement === frame) {
        if (race && !started) api.remember(memoryKey);
        started = true;
        startingGrid.hidden = status.hidden = tips.hidden = true;
        more.open = false;
      }
    });
    window.addEventListener('blur', onfocus);
    load(); m.expand(screen);
    m.dispose = () => { rails?.destroy(); clear(); window.removeEventListener('blur', onfocus); };
  }

  function town(host, api) {
    const {t,guest}=api;
    const {base,layer,clean,active}=room(host,api,'town');
    base.classList.add('v5-town','romance53');
    const settings={...window.AyuSettings.town,...api.town};
    const feltTitle=t('苏七镇奇缘','Suqi Town');
    const cabinTitle=t('游戏小屋','Game Cabin');
    const feltSubtitle=t('3D 毛毡版','3D felt edition');
    const back=t('←　回到游戏厅','←　Back to the hall');
    const local=location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname);
    const path=[settings.felt,local&&settings.localFelt].find(value=>
      typeof value==='string'&&value.length&&(/^https:\/\//i.test(value)||/^(?!\/\/)[^:?#]+\.html?(?:[?#].*)?$/i.test(value)));
    const invite=path?t('进入游戏','Play game'):t('看游戏故事','Game story');
    const art=el(base,'pw-town-paint');
    const entrances=[
      {x:.369,title:feltTitle,hot:'town-felt',sign:'town-felt-link',action:openFelt},
      {x:.86,title:cabinTitle,hot:'town-entry',sign:'cottage-link53',action:()=>api.revisit(3)}
    ];
    const nav=el(base,'space-view-nav town-look','','nav');
    named(nav,t('沿街看看','Explore the riverside'));
    const lights=el(art,'lane-lights53');
    lights.setAttribute('aria-hidden','true');
    // A break in the riverside parapet lets the steps land on the street.
    const landing=el(art,'landing54');
    landing.setAttribute('aria-hidden','true');
    el(landing,'parapet54');
    el(landing,'post-cap54');
    // The same thread as the game cover is tied to the two lamp posts.
    const bows=el(art,'bow54');
    bows.setAttribute('aria-hidden','true');
    bows.innerHTML=`<svg viewBox="0 0 180 50" preserveAspectRatio="none" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M0 49Q16 46 34 0M180 49Q164 46 146 0" stroke="#752337" stroke-width="4"/>
      <path d="M0 49Q16 46 34 0M180 49Q164 46 146 0" stroke="#e98452" stroke-width="2.6"/>
      <path d="M0 49Q16 46 34 0M180 49Q164 46 146 0" stroke="#fff3a8" stroke-dasharray="1.4 3" stroke-width="1.7"/>
    </svg>`;
    const trail=el(art,'trail54');
    trail.setAttribute('aria-hidden','true');
    for(const [i,[x,y]] of [[946,739],[916,724],[891,704],[843,686],[831,664],[788,650],[778,630],[751,614],[743,593],[720,573],[715,554]].entries()){
      const print=el(trail,'','', 'i');
      print.style.cssText='left:'+x/16+'%;top:'+y/9+'%;--i:'+i;
    }
    for(const [u,v,size,delay] of [[.054,.775,.039,0],[.050,.823,.019,1.4],[.151,.761,.023,.4],[.208,.763,.033,1.7],[.331,.663,.035,.1],[.33,.697,.024,1.1],[.293,.729,.029,.8],[.179,.842,.018,1.3]]){
      const glint=el(lights,'lane-glint53');
      glint.style.cssText='left:'+u*100+'%;top:'+v*100+'%;width:'+size*100+'%;animation-delay:-'+delay+'s';
    }
    // Keep expressions registered to the couple even during a horizontal pan.
    const dolls=el(art,'on-bridge531');
    dolls.setAttribute('aria-hidden','true');
    dolls.innerHTML=`<svg viewBox="513 398 80 105" width="100%" height="100%" fill="none">
     <g class="blink531 ayu531">
       <ellipse cx="544" cy="485" rx="2.1" ry="1.8" fill="#fac67d"/><ellipse cx="550" cy="485" rx="2" ry="1.8" fill="#fac67d"/>
       <path d="M542.6 485q1.5-1.3 2.8 0M548.6 485q1.5-1.3 2.8 0" stroke="#512611" stroke-width=".8" stroke-linecap="round"/>
     </g>
     <g class="blink531 partner531">
       <ellipse cx="562" cy="484.5" rx="1.6" ry="1.5" fill="#efaf6d"/><ellipse cx="567.5" cy="484.5" rx="1.6" ry="1.5" fill="#efaf6d"/>
       <path d="M561 485q1-1.2 2.3 0M566.4 485q1.1-1.2 2.4 0" stroke="#512611" stroke-width=".8" stroke-linecap="round"/>
     </g>
     <g transform="translate(554 451) scale(.72) translate(-547 -349)"><g class="lantern-heart531">
       <path fill="#ff5540" stroke="#ffdc88" stroke-width="1.5" d="M547 361 C543 357 533 352 534 345 C535 338 543 337 547 343 C551 336 559 337 560 344 Q561 351 547 361Z"/>
       <path d="M539 344q1-2 3-1" stroke="#fff3cb" stroke-width="2" stroke-linecap="round"/>
       <path d="M528 336l1.3 4.2L533 342l-3.7 1.1L528 348l-1.1-5-4.2-1 4-1.3ZM567 346l1.2 3.5 3.4 1-3.5 1.4-1 3.6-1.1-3.7-3.1-1.3 3.2-1Z" fill="#ffe7a0"/>
     </g></g>
    </svg>`;
    const plaque=api.sign(el(art,'bridge-stone531',t('茹公桥','Rugong Bridge'),'span'));
    const pad=`<svg viewBox="0 0 36 25" aria-hidden="true"><path d="M10 3q-5-.4-7 7L1 18c-1 6 5 7 9 2l3-3h10l3 3c4 5 10 4 9-2l-2-8q-2-7-7-7c-6 1-10 1-16 0Z" fill="currentColor"/><g stroke="#9b2216" stroke-width="2.1" stroke-linecap="round"><path d="M7 11h7M10.5 7.6v6.8"/><circle cx="24" cy="12" r=".76"/><circle cx="28.3" cy="8.2" r=".76"/></g></svg>`;
    entrances.forEach((door,i)=>{
      const go=e=>{
        if(active())return;
        const bookmark=!e.isTrusted&&self!==parent&&new URLSearchParams(location.search).has('studio');
        door.action(door.label,bookmark);
      };
      door.gate=button(art,door.hot,'',go);
      named(door.gate,i?t('进入游戏小屋','Enter game cabin'):t('茹公桥 · ','Rugong Bridge · ')+door.title+' · '+invite);
      door.gate.tabIndex=-1;
      door.label=button(art,'hall-label53 '+door.sign,'',go);
      if(i){
        api.sign(el(door.label,'shop-name531',door.title,'strong'));
      }else{
        api.sign(el(door.label,'thread-title531',feltTitle,'strong'));
        el(door.label,'needle-sub531',t('3D 毛毡版','3D felt edition'),'small');
        const call=el(door.label,'play-thread531','','span');
        call.innerHTML=pad;
        el(call,'',invite,'span');
      }
      door.nav=button(nav,'',door.title,()=>camera.look(door.x));
      door.label.addEventListener('focus',()=>{
        if(camera.wide&&door.label.matches(':focus-visible'))camera.look(door.x);
      });
    });
    const fromCabin=api.intent==='back-3';
    let wasWide,frame=0,last=0;
    // Walk a continuous line in depth. The route first crosses the landing,
    // climbs the steps and stops beside the bridge, short of the couple.
    const trailPoints=[[.418,.577],[.438,.602],[.458,.64],[.48,.693],[.517,.747],
      [.555,.786],[.598,.826],[.67,.834],[.715,.837],[.772,.824],[.852,.774]];
    const lastPoint=trailPoints.length-1;
    let u=.661,v=.926,progress=6.9,goal=progress,offset=v-.834,targetOffset=offset;
    function project(){
      const n=Math.min(lastPoint-1,Math.floor(progress)),f=progress-n;
      const [x,y]=trailPoints[n],[a,b]=trailPoints[n+1];
      u=x+(a-x)*f;v=y+(b-y)*f+offset;
    }
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    function paintGuest(view){
      const pos=view.point(u,v),h=base.clientHeight,w=base.clientWidth;
      const size=clamp(view.height*(.037+Math.max(0,v-.565)*.245),20,166);
      const y=clamp(pos.y/h,.12,view.wide?.89:.952);
      const outside=pos.x<size*.43||pos.x>w-size*.43;
      guest(100*pos.x/w,100*y,outside?'hidden':'stand',size);
    }
    function step(time){
      frame=0;
      const dt=clamp(time-last,1,48);last=time;
      const delta=goal-progress;
      const speed=(progress<4?.00355:.0041)*dt;
      progress+=Math.sign(delta)*Math.min(Math.abs(delta),speed);
      offset+=(targetOffset-offset)*(1-Math.exp(-dt*.005));
      if(Math.abs(targetOffset-offset)<.0001)offset=targetOffset;
      project();
      paintGuest(camera);
      if(goal!==progress||targetOffset!==offset)frame=requestAnimationFrame(step);
    }
    function walk(view,position,dy=0,instant=false){
      goal=clamp(position,0,lastPoint);targetOffset=dy;
      if(instant||reduced.matches){
        cancelAnimationFrame(frame);frame=0;progress=goal;offset=dy;project();paintGuest(view);
      }else if(!frame){last=performance.now();frame=requestAnimationFrame(step)}
    }
    const camera=window.AyuView(base,art,{desktop:['rugong531.png',1672,941],x:.5,
      move(view){
        nav.hidden=!view.wide;
        const n=view.x>.60?1:0;
        entrances.forEach((door,i)=>{
          door.nav.setAttribute('aria-pressed',String(i===n));
          door.label.tabIndex=view.wide&&i!==n?-1:0;
        });
        if(view.wide){
          // Keep a companion in view on both sides of the phone panorama.
          walk(view,clamp(1.6+(view.x-.369)*18.5,1.6,lastPoint),0,true);
        }else paintGuest(view);
      },
      resize(view){
        const crop=Math.max(0,(view.height-base.clientHeight)/2);
        const crown=clamp(.318*view.height,crop+base.clientHeight*.262,crop+base.clientHeight*.338);
        art.style.setProperty('--crown-y',crown+'px');
        art.style.setProperty('--plane-h',view.height+'px');
        if(wasWide!==view.wide){
          const nearShop=wasWide==null?fromCabin:u>.695;
          wasWide=view.wide;
          // Keep both names in frame on small laptops. Portrait screens
          // use a closer shot of one door and allow panning to the other.
          const twoDoors=view.width<base.clientWidth*1.32;
          view.look(twoDoors?.566:entrances[nearShop?1:0].x,.5,false);
          if(!view.wide)walk(view,nearShop?lastPoint:6.9,nearShop?0:.092,true);
        }
      }
    });
    function follow(e){
      if(active()||window.AyuDesign?.holding||e.target.closest('nav,input,textarea')||!camera.width)return;
      if(camera.wide&&(e.pointerType==='touch'||base.classList.contains('space-dragging')))return;
      const origin=camera.point(0,0);
      const x=(e.clientX-origin.x)/camera.width,y=(e.clientY-origin.y)/camera.height;
      if(x<.43&&y<.6)return walk(camera,0);
      if(x>.76&&y<.79)return walk(camera,lastPoint);
      if(y>.8&&x<.565)return walk(camera,5.35,clamp(y-.8,.013,.138));
      const index=trailPoints.findIndex(([a])=>a>x);
      const n=index<0?lastPoint:Math.max(1,index);
      const [a,b]=trailPoints[n-1],[c,d]=trailPoints[n];
      const f=clamp((x-a)/(c-a),0,1),i=n-1+f;
      const step=i>4.8?clamp(y-b-(d-b)*f,-.033,.105):0;
      walk(camera,i,step);
    }
    base.addEventListener('pointermove',follow);
    base.addEventListener('pointerdown',follow);
    function historyLink(parent){
      if(!settings.twoD)return;
      const link=button(parent,'town-history53 origin54','',()=>{
        if(link.closest('.pw-layer').inert)return;
        const def={id:'town2d',title:['苏七镇 2D 版','Suqi Town · 2D'],url:settings.twoD,
          images:['suqi-opening.webp','suqi-harbour.webp','suqi-letter.webp']};
        const next=layer('game pw-suqi',link,t(...def.title),t('←　回到毛毡版','←　Back to 3D'));
        game(next,api,def,true);
      });
      picture(link,'','assets/suqi-opening.webp');
      const note=el(link,'','','span');
      el(note,'',t('想看看最初的样子？','Curious how it began?'),'small');
      el(note,'',t('试玩 2D 版　→','Play the 2D original →'),'strong');
      return link;
    }
    function openFelt(anchor,bookmark=false){
      api.remember('town');
      const lines=[
        t('“人们常说，人与人相遇的缘分，是万分之一的偶然。所以我们歌颂爱情。”','“They say the chance of two people meeting is one in ten thousand. That’s why we celebrate love.”'),
        t('“我花了 8 个月，把我和先生 Toretto 的故事做成了苏七镇，又用 3 周把它做成毛毡世界。\n\n来裳泓村住几天吧。种地、赶集、逛庙会，和我一起慢下来。”—阿鱼','“I spent eight months making a town from the story of my husband Toretto and me, then three weeks stitching it in felt.\n\nStay in Shanghong Village awhile. Grow things, visit the market and slow down with me.” — Ayu')
      ];
      function launch(){
        const session=layer('game pw-suqi felt-player53',anchor,feltTitle,back);
        game(session,api,{id:'felt',url:path,title:['苏七镇奇缘 · 3D 毛毡版','Suqi Town · 3D felt edition'],
          history:historyLink,story:lines,images:['rugong531.png']},true);
      }
      // The game and its history share one screen. Keep the reader only for
      // editions with no playable URL and the editor's story bookmark.
      if(path&&!bookmark){launch();return}
      const m=layer('detail v5-felt-detail felt-story53',anchor,feltTitle,back);
      const wrap=el(m.node,'pw-twirl');
      const illustration=el(wrap,'town-felt-art');
      illustration.setAttribute('role','img');
      const stone=plaque.cloneNode(true);illustration.append(stone);
      named(illustration,t('茹公桥上的阿鱼夫妇','Ayu and her husband on Rugong Bridge'));
      const story=el(wrap,'pw-story');
      api.sign(el(story,'pw-number',feltTitle));
      el(story,'',feltSubtitle,'h2');
      for(const line of lines)el(story,'',line,'p');
      historyLink(story);
      if(!path){
        const contacts=el(story,'story-contacts54');
        window.AyuTalk?.contact(contacts,api);
      }else{
        button(story,'pw-go play-felt53',t('走进小镇 →','Enter the town →'),()=>{
          if(!m.node.inert){m.close(true);launch()}
        });
      }
      button(m.node,'stage-x53','×',m.close).setAttribute('aria-label',t('关闭','Close'));
      m.node.addEventListener('click',e=>{if(e.target===m.node||e.target===wrap)m.close()});
      if(!path||bookmark)m.expand(wrap);
    }
    return ()=>{cancelAnimationFrame(frame);camera.destroy();clean()};
  }

  function race(host, api) {
    const {t,reduced,guest}=api;
    const {base,layer,clean,active}=room(host,api,'race');
    base.classList.add('v5-arcade');
    const world=el(base,'pw-race-paint');
    const porthole=el(world,'shoal54');
    porthole.setAttribute('aria-hidden','true');
    for(let i=0;i<4;i++)el(porthole,'','','i');
    const cushions=el(world,'cushions54');
    cushions.setAttribute('aria-hidden','true');
    // Only put playable cartridges on the wall. Adding a URL puts a game on display.
    const games=window.AyuSettings.games.filter(game=>game.url);
    // A hidden wall is just scenery. A hidden cartridge is unavailable
    // through every route, even when the player uses only the TV or sofa.
    const playable=game=>!!game?.url&&!window.AyuHidden?.('game/'+game.id);
    let chosen,visibility,gameSession;
    const lines = [
      t('嗨，给你留了座！','I saved you a seat!'),
      t('坐我旁边玩？','Come play?')
    ];
    const dialogue=button(base,'pw-greeting','',advance);
    dialogue.setAttribute('aria-live','polite');
    const answer=button(base,'reply56',t('好！','Yes!'),sit);
    answer.hidden=true;
    let line=-1;
    const wood=el(world,'carving55');
    wood.setAttribute('aria-hidden','true');
    wood.innerHTML=`<svg viewBox="0 0 324 58" preserveAspectRatio="none" fill="none">
      <defs><linearGradient id="bark55" x1=".05" x2=".11" y1="0" y2="1">
        <stop stop-color="#c67333"/><stop offset=".29" stop-color="#8b3f23"/><stop offset=".63" stop-color="#672721"/><stop offset="1" stop-color="#7e3320"/>
      </linearGradient></defs>
      <path d="M11 9 291 6l24 3 5 14-3 27-11 5-91-1-31 2-162-1-13-2-4-26Z" fill="#371621" stroke="#331520" stroke-width="3"/>
      <path d="M7 6Q151 2 288 4l24 1 6 5-3 36-9 4-123 2-91-2-82 1-5-4-1-30Z" fill="url(#bark55)" stroke="#db8040" stroke-width="3"/>
      <path d="M7 9Q187 1 313 7M5 13l1 21M316 11l-2 16M11 44q80 2 141 1m20 1 132-2" stroke="#ffce7e" stroke-width="1.8"/>
      <path d="M9 17q43-12 109-5t122 1q41-3 68 2M7 40q8-9 32-6t84 4m124 0q26 5 64-3" stroke="#411327" opacity=".46" stroke-width="1.4"/>
      <g fill="#eda15b" stroke="#4f211d" stroke-width="2"><circle cx="21" cy="28" r="5"/><circle cx="302" cy="27" r="5"/></g>
      <path d="M18 27q1-4 5-2m276 1q2-4 5-2" stroke="#fff1aa" stroke-width="2.5"/>
    </svg>`;
    el(wood,'',t('阿鱼手作游戏展示区','Games by Ayu'),'span');
    const board=el(world,'pw-cartridges');
    board.dataset.noPan='';
    board.setAttribute('role','group');named(board,t('阿鱼手作游戏展示区','Games by Ayu'));
    const cartridges=[];
    const tv=button(world,'pw-tv','',sit);
    const deck=el(world,'pw-console-deck');
    deck.setAttribute('aria-hidden','true');
    const slot=el(deck,'pw-slot');
    const hostSeat=button(world,'pw-host-seat','',()=>line===0?advance():greet());
    named(hostSeat,t('阿鱼','Ayu'));
    picture(hostSeat,'pw-ayu','assets/arcade-ayu-v51.webp');
    // Warm up the other two poses before the guest has reached the sofa.
    for (const pose of ['companion','sofa']) {
      const art=new Image();
      art.src='assets/arcade-'+pose+'-v51.webp';
    }
    const seat=button(world,'pw-seat','',sit);
    named(seat,t('坐在阿鱼旁边','Take the seat next to Ayu'));
    const seatedMark=el(world,'pw-mark');
    // The walking guest is scaled for the whole ocean. Once settled, paint
    // the companion at the exact resolution of Ayu’s sprite on the sofa.
    const onCushion=picture(world,'seat-guest54','assets/arcade-companion-v51.webp');
    onCushion.setAttribute('aria-hidden','true');
    const sitButton=button(base,'pw-sit pw-go',t('坐下玩　→','Take a seat　→'),sit);
    let seated=false,walking,ready,speaking,camera,flight,wasWide,loaded=false,playOnLoad=false;

    // Only known games may start a silent attract screen on their own.
    // Links entered later in the editor always wait for an explicit click.
    const originals=new Set(['https://lrfc.ayu.thinkinggyro.com/','https://au-kayraayu001.github.io/suqoi-squishy/']);
    let preview,loadTimer;
    function clearPreview(){
      clearTimeout(loadTimer);
      if(preview){preview.onload=preview.onerror=null;preview.remove();preview=null}
    }
    function previewTitle(def){
      clearPreview();
      if(!def||!originals.has(def.url)||reduced||navigator.connection?.saveData||self!==parent||!navigator.onLine)return;
      loadTimer=setTimeout(()=>{
        if(!tv.isConnected||tv.hasAttribute('data-ayu-hidden')||!playable(def)||seated||document.hidden)return;
        const frame=preview=document.createElement('iframe');
        frame.className='preview55';
        frame.tabIndex=-1;frame.inert=true;
        frame.title=t(...def.title);
        frame.setAttribute('aria-hidden','true');
        frame.setAttribute('sandbox','allow-scripts allow-same-origin');
        frame.setAttribute('allow',"autoplay 'none'");
        frame.referrerPolicy='no-referrer';
        frame.onload=()=>{if(frame===preview)frame.classList.add('live55')};
        frame.onerror=()=>{if(frame===preview)clearPreview()};
        frame.src=def.url;
        tv.append(frame);
      },370);
    }
    function display(definition,visitorSelect=false) {
      const same=chosen===definition && chosen && tv.childElementCount;
      chosen=definition;
      tv.disabled=seat.disabled=sitButton.disabled=!chosen;
      seat.hidden=sitButton.hidden=!chosen;
      tv.style.cursor=chosen?'':'default';
      cartridges.forEach(([game,card])=>{
        const inserted=loaded&&game===chosen;
        const action=inserted?t('坐下玩','Play'):t('插入卡带','Insert cartridge');
        card.setAttribute('aria-pressed',String(game===chosen));
        card.classList.toggle('is-loaded',inserted);
        named(card,action+t('，',', ')+t(...game.title));
        const hint=card.querySelector('.pw-insert-hint');
        if(hint)hint.textContent=action;
      });
      if(!same){clearPreview();tv.replaceChildren()}
      if(!chosen){
        named(tv,t('电视','TV'));
        sitButton.textContent='';
        clearTimeout(speaking);
        silence();
        return;
      }
      const name=t(...chosen.title);
      if(!same){
        // The game's own title still stays in place while its opening loads.
        const still=chosen.id==='rally'?'rally-title.webp':chosen.id==='squish'?'squish52.svg':chosen.images?.[0];
        if(still){
          const clip=el(tv,'attract54');
          clip.dataset.demo=chosen.id;
          picture(clip,'','assets/'+still);
          // The silent attract loop has a fallback made from the game's own stills.
          if(!reduced&&chosen.id==='rally'){
            for(const image of chosen.images.filter(i=>i!==still))picture(clip,'shot56','assets/'+image);
          }
          if(!reduced&&chosen.id==='squish')for(let i=0;i<3;i++)el(clip,'','','i');
        }else el(tv,'pw-tv-title',name);
        previewTitle(chosen);
        const icon=el(tv,'pw-tv-play','▶','span');
        icon.setAttribute('aria-hidden','true');
      }
      named(tv,t('坐下玩 ','Sit down to play ')+name);
      sitButton.textContent=t('玩','Play ')+name+' →';
      if(visitorSelect){
        clearTimeout(speaking);
        window.seaMusic?.note?.(4);
        speak(1);
      }
    }
    function clearFlight(){
      if(!flight)return;
      flight.motion.cancel();
      flight.copy.remove();
      flight.card.classList.remove('is-lifted');
      base.classList.remove('inserting');
      flight=null;
    }
    function syncGames(){
      const enabled=games.filter(playable);
      const state=games.map(game=>enabled.includes(game)?'1':'0').join('');
      if(state===visibility)return;
      visibility=state;
      board.dataset.count=enabled.length;
      cartridges.forEach(([game,card])=>{
        card.disabled=!enabled.includes(game);
        card.querySelector('.pw-insert-hint').hidden=enabled.length>2;
      });
      if(flight&&!enabled.includes(flight.definition)){
        clearFlight();
        playOnLoad=false;
      }
      if(!enabled.includes(chosen)){
        // A device switch may happen during the walk, or while a game
        // frame is open. Never start the fallback game on the visitor’s behalf.
        if(seated){
          clearTimeout(walking);clearTimeout(ready);
          gameSession?.close(true);gameSession=null;
          seated=false;
          base.classList.remove('pw-seated');
          locate();
        }
        loaded=false;
        silence();
      }
      base.classList.toggle('powered',loaded&&!flight);
      // Retain a deliberately inserted cartridge, otherwise show the first
      // available title in configuration order (including after an undo).
      display(loaded?chosen:enabled[0]);
    }
    function insert(definition,card,play=false){
      if(seated||active()||!playable(definition))return;
      if(flight?.card===card){playOnLoad ||= play;return;}
      clearFlight();
      playOnLoad=play;
      silence();
      const finish=()=>{
        clearFlight();
        if(!playable(definition)){syncGames();return;}
        loaded=true;
        display(definition,true);
        base.classList.add('powered');
        if(playOnLoad)sit();
      };
      if(reduced||board.hasAttribute('data-ayu-hidden')){
        if(camera?.wide&&!camera.portrait)camera.look(.72);
        finish();return;
      }

      // Animate in the same plane as the furniture, so a pan follows the cartridge.
      const shell=card.querySelector('.pw-shell');
      const a=shell.getBoundingClientRect(), b=slot.getBoundingClientRect(), plane=world.getBoundingClientRect();
      if(!a.width||!b.width){finish();return;}
      const copy=shell.cloneNode(true);
      copy.classList.add('pw-flying');
      copy.dataset.flight=definition.id;
      copy.setAttribute('aria-hidden','true');
      Object.assign(copy.style,{
        left:a.left-plane.left+'px',top:a.top-plane.top+'px',width:a.width+'px',height:a.height+'px'
      });
      world.append(copy);
      card.classList.add('is-lifted');
      base.classList.remove('powered');
      base.classList.add('inserting');
      if(camera?.wide&&!camera.portrait)camera.look(.72);
      const dx=b.left+b.width/2-a.left-a.width/2, dy=b.top+b.height/2-a.top;
      const scale=b.width*.91/a.width;
      // The leading edge meets the VCR-style slot, then disappears behind the lip.
      const pose=(x,y,tilt,turn,size)=>`translate(${x}px,${y}px) rotate(${turn}deg) rotateX(${tilt}deg) scale(${size})`;
      const motion=copy.animate([
        {offset:0,transform:pose(0,0,0,0,1),easing:'ease-out'},
        {offset:.18,transform:pose(dx*.07,-a.height*.1,0,-6,1.08),easing:'cubic-bezier(.42,0,.18,1)'},
        {offset:.72,transform:pose(dx,dy,76,0,scale),clipPath:'inset(0)'},
        {offset:.79,transform:pose(dx,dy,76,0,scale),clipPath:'inset(0)',easing:'ease-in'},
        {offset:1,transform:pose(dx,dy-a.height*scale*Math.cos(76*Math.PI/180),76,0,scale),clipPath:'inset(100% 0 0)'}
      ],{duration:960,fill:'forwards'});
      flight={definition,card,copy,motion};
      motion.onfinish=()=>{if(flight?.motion===motion)finish();};
    }
    games.forEach(definition=>{
      const title=t(...definition.title);
      const card=button(board,'pw-cartridge','',()=>loaded&&chosen===definition?sit():insert(definition,card));
      card.dataset.game=definition.id;
      const shell=el(card,'pw-shell');
      const label=el(shell,'pw-sticker');
      // The soft jelly illustration belongs only on the box. The TV and
      // game loader use the title unless a real screenshot is supplied.
      const squish=definition.id==='squish';
      const cover=squish?'squish52.svg':definition.id==='rally'?'race.webp':definition.images?.[0];
      if(squish){
        shell.classList.add('squish-shell');
        label.classList.add('squish-cover');
      }
      if(cover)picture(label,'','assets/'+cover);
      else picture(label,'','assets/fish.webp');
      if(definition.id==='rally')label.classList.add('rally-cover');
      api.sign(el(label,'',title,'strong'));
      const sleeve=el(card,'pw-sleeve');
      sleeve.append(label.cloneNode(true));
      sleeve.setAttribute('aria-hidden','true');
      const genre=squish?t('解压果冻','Jelly squish'):definition.id==='rally'?t('越野拉力赛','Off-road rally'):definition.duration&&t(...definition.duration);
      if(genre)el(shell,'pw-console-duration',genre);
      el(card,'pw-insert-hint',t('插入卡带','Insert cartridge'));
      cartridges.push([definition,card]);
    });
    syncGames();
    window.addEventListener('ayu-visibility',syncGames);
    function placeAt(element,pose) {
      const r=element.getBoundingClientRect();
      guest(100*(r.left+r.width/2)/innerWidth,Math.min(94,r.bottom/innerHeight*100),pose,
        Math.max(38,camera.height*(camera.portrait?.132:.16)));
    }
    function silence(){
      clearTimeout(speaking);
      line=-1;answer.hidden=true;
      dialogue.textContent='';
      dialogue.removeAttribute('aria-label');
    }
    function speak(n) {
      clearTimeout(speaking);
      line=n;
      dialogue.textContent='“'+lines[n]+'”';
      named(dialogue,lines[n]+(n?t('　坐下玩',' Take a seat'):t('　下一句',' Continue')));
      answer.hidden=n!==1||!chosen;
      if(!reduced)dialogue.animate([{opacity:.2,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:280});
      if(!n&&chosen&&!reduced)speaking=setTimeout(function nextLine(){
        if(active()||flight||seated)return;
        if(window.AyuDesign?.holding){speaking=setTimeout(nextLine,500);return}
        speak(1);
      },3200);
    }
    function greet() {
      if(seated||active()||flight||!chosen)return;
      base.classList.add('pw-turned');
      speak(0);
    }
    function advance(){
      if(seated||active()||flight||!chosen||window.AyuDesign?.holding)return;
      if(line===1)sit();
      else {base.classList.add('pw-turned');speak(1)}
    }
    function nextKey(e){
      if(e.defaultPrevented||e.isComposing||e.repeat||e.metaKey||e.ctrlKey||e.altKey||
        active()||flight||seated||base.inert||window.AyuDesign?.holding||document.querySelector('dialog[open]'))return;
      if(e.target.closest?.('input,textarea,select,[contenteditable],iframe,[role=textbox]'))return;
      const action=e.key==='Enter'||e.key===' ';
      if((!action&&e.key.length!==1)||e.key.toLowerCase()==='x')return;
      if(action&&e.target.closest?.('button,a,summary')&&![dialogue,hostSeat,answer].includes(e.target))return;
      // Any printing key can advance the conversation, but cannot start an
      // external game without confirming the choice or clicking a game.
      if(line!==1||action){e.preventDefault();advance()}
    }
    base.onclick=e=>{
      if(e.target===world||e.target===base||e.target===porthole||e.target===cushions) {
        if(line!==1)advance();
      }
    };
    window.addEventListener('keydown',nextKey);
    function up() {
      gameSession=null;
      seated=false;
      base.classList.remove('pw-seated');
      previewTitle(chosen);
      locate();
      speak(lines.length-1);
    }
    function locate(view=camera) {
      if(!view?.width)return;
      if(seated)placeAt(seatedMark,'sit');
      else{
        const p=view.portrait?view.point(.785,.894):view.point(.106,.91);
        guest(100*Math.max(42,Math.min(p.x,innerWidth-42))/innerWidth,Math.min(94,100*p.y/innerHeight),'stand',
          Math.max(38,view.height*(view.portrait?.132:.16)));
      }
    }
    function sit() {
      syncGames();
      if(seated||active()||!chosen)return;
      if(flight){playOnLoad=true;return;}
      const selected=chosen;
      if(!loaded){
        const entry=cartridges.find(([game])=>game===selected);
        if(entry)insert(selected,entry[1],true);
        return;
      }
      silence();
      seated=true;base.classList.add('pw-seated');base.classList.remove('pw-turned');
      placeAt(seat,'stand');
      walking=setTimeout(()=>{
        if(!playable(selected)||chosen!==selected){syncGames();return;}
        placeAt(seatedMark,'sit');
        // The guest’s reply leads straight into the seat; no extra prompt.
        ready=setTimeout(()=>{
          if(!playable(selected)||chosen!==selected){syncGames();return;}
          const name=t(...selected.title);
          gameSession=layer('game pw-rally',tv,name,t('←　回沙发','←　Sofa'),up);
          const prepared=preview?.classList.contains('live55')?preview:null;
          if(prepared){prepared.onload=prepared.onerror=null;preview=null}
          clearPreview();
          game(gameSession,api,selected,false,prepared);
        },reduced?240:1160);
      },reduced?0:540);
    }
    const fronts = [
      t('「良鱼在渊，小鱼在渚。」取自《诗经 · 小雅 · 鹤鸣》：真正的大鱼平时潜在深处，要游下去才看得见。','“The great fish lie in the deep, the small ones in the shallows.” In the Book of Songs, the biggest fish stay down deep. You have to dive to find them.'),
      t('这个名字我在魔兽世界里用了十四年，它陪我过完了整个青春。','That was my name in World of Warcraft for fourteen years. It saw me through my youth.'),
      t('阿鱼的鱼，就是良鱼的鱼。','The “yu” in Ayu comes from Liangyu.')
    ];
    const notes = [
      t('「但对于每一个魔兽玩家而言，不论是我认识最厉害的，还是很菜鸡的我，这都是一个完整的世界，是另一个家园，这份记忆因为有了鲜活存在的每一个玩家参与而得以永存。」','“For every Warcraft player, from the best I knew to a novice like me, this was an entire world, another home.”'),
      t('「魔兽没老，只是我们都还有更重要的事情，必须先下线了。」','“Warcraft hasn’t grown old. We all just have more important things to do, so we have to log off for now.”')
    ];
    const names = [t('良鱼','Liangyu'), 'Sumida', t('备忘录','Memo')];
    const shelf = el(world, 'pw-mementos');
    shelf.hidden=true; // Old bookmarked cards can still be opened in the editor.
    const notices=button(world,'post54','',()=>{
      if (seated || active() || flight) return;
      clearTimeout(speaking);
      const modal=layer('memory post-room54',notices,t('订阅阿鱼的新游戏！','A new game from Ayu!'),t('←　回到小屋','←　Back to the cabin'),greet,true);
      const letter=el(modal.node,'post-note54');
      picture(letter,'','assets/arcade-ayu-v51.webp');
      el(letter,'',t('订阅阿鱼的新游戏！','A new game from Ayu!'),'h2');
      el(letter,'',t('“下一盒卡带做好了，想请你来玩第一局。给你留个座，好吗？”','“When my next game is ready, I’d love you to play the first round. Shall I save you a seat?”'),'p');
      const signup=el(letter,'');
      button(signup,'',t('A、确认订阅，上新叫我','A. Let me know when it’s ready'),()=>window.ayuLetter(api,0,
        t('阿鱼，你好！请在新游戏上架时通知我。','Hi Ayu! Please let me know when your next game is ready.'),'','','game-updates'));
      button(signup,'',t('B、不，我想请阿鱼帮我做游戏','B. I’d like Ayu to make a game'),()=>window.ayuLetter(api,1,
        t('阿鱼，你好！我想请你做一款游戏。我的想法是……','Hi Ayu, I have a game idea for you…'),'','','game-idea'));
      el(letter,'',t('写信留下联系方式，阿鱼收到后就能回信。','Send a note with your contact details so Ayu can reply.'),'small');
      modal.expand(letter);
    });
    named(notices,t('订阅阿鱼的新游戏，或请阿鱼做游戏','Subscribe or commission a game'));
    notices.setAttribute('aria-haspopup','dialog');
    // Existing screenshots from the actual game, never stand-ins for private photos.
    const portrait=el(notices,'portrait54','', 'span');
    for(const poster of ['rally-title.webp','rally-start.webp','rally-garage.webp']){
      picture(portrait,'','assets/'+poster);
    }
    el(notices,'post-frame54',t('订阅阿鱼的新游戏','Game updates'),'span');

    // All three keepsakes now share one album in the TV cabinet.
    const albumTitle=t('游戏收藏格','Keepsakes');
    const album=button(world,'pw-album','',openAlbum);
    const slots=el(album,'slots55','','span');
    slots.setAttribute('aria-hidden','true');
    for(let i=0;i<3;i++)el(slots,'','','i').style.setProperty('--picture',(.5+i*49.5)+'%');
    named(album,albumTitle);
    album.setAttribute('aria-haspopup','dialog');
    function cover(parent,i) {
      const card=button(parent,'pw-keepsake','',e=>openCard(i,e.currentTarget));
      named(card,names[i]);
      card.setAttribute('aria-haspopup','dialog');
      card.style.setProperty('--scene',(.5+i*49.5)+'%');
      el(card,'',names[i],'small');
    }
    function openAlbum() {
      if (seated || active() || flight) return;
      clearTimeout(speaking);
      const m=layer('memory pw-collection',album,albumTitle,t('←　回到小屋','←　Back to the cottage'),greet,true);
      const row=el(m.node,'pw-covers');
      el(row,'',albumTitle,'h2');
      const rack=el(row,'rack55');
      names.forEach((_,i)=>cover(rack,i));
      el(row,'shelf-caption55',t('“阿鱼的鱼，就是良鱼的鱼。”','“The yu in Ayu comes from Liangyu.”'),'p');
      m.expand(row);
    }
    // The two screenshots form a pair of surviving excerpts. Keep every
    // edge, the original status bars and the space between the two pages.
    function openMemo(m) {
      m.node.classList.add('memo56');
      const sources = ['2109','2110'].map(code=>({
        src:'assets/memo-'+code+'.jpg',
        time:code.slice(0,2)+':'+code.slice(2),
      }));
      const book=el(m.node,'memo-book56');
      const title=el(book,'memo-title56');
      el(title,'',t('阿鱼的备忘录','Ayu’s notes'),'strong');
      el(title,'',t('2016 年 6 月 10 日 · 原图节选','10 June 2016 · Original excerpts'),'small');
      const pair=el(book,'memo-sheets56');
      const foot=el(book,'memo-foot56');
      const pager=el(foot,'memo-picker56');
      const tabs=[],sheets=[];
      let selected=0;
      const zoomLabel=t('放大阅读','Enlarge');
      const label=i=>t('阿鱼的备忘录原图节选 · ','Original note excerpt · ')+sources[i].time;
      function setPage(i){
        selected=i;
        tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
        sheets.forEach((b,j)=>b.classList.toggle('selected56',j===i));
      }
      function reading(i){
        setPage(i);
        const zoom=layer('memory memo-read56',sheets[i],label(i),t('←　回备忘录','←　Notes'),null,true);
        const nav=el(zoom.node,'memo-picker56');
        const pane=el(zoom.node,'memo-scroll56');
        const image=picture(pane,'','',label(i));
        image.width=640;image.height=1136;
        pane.tabIndex=0;
        function loadPage(n){
          setPage(n);
          [...nav.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===n)));
          image.src=sources[n].src;image.alt=label(n);
          pane.scrollTop=pane.scrollLeft=0;
        }
        sources.forEach((obj,j)=>button(nav,'',obj.time,()=>loadPage(j)));
        loadPage(i);
        zoom.node.onkeydown=e=>arrows(e,loadPage);
        zoom.expand(image);
      }
      function arrows(e,change){
        if(e.altKey||e.metaKey||e.ctrlKey||e.isComposing||e.defaultPrevented)return;
        if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
          e.preventDefault();change(e.key==='ArrowLeft'?0:1);
        }
      }
      sources.forEach(({src,time},i)=>{
        const sheet=button(pair,'memo-sheet56','',()=>reading(i));
        named(sheet,label(i)+' · '+zoomLabel);
        const img=picture(sheet,'',src,label(i));
        img.width=640;img.height=1136;
        sheets.push(sheet);
        tabs.push(button(pager,'',time,()=>setPage(i)));
      });
      let start=null;
      pair.addEventListener('touchstart',e=>{
        start=e.touches.length===1?e.touches[0]:null;
      },{passive:true});
      pair.addEventListener('touchend',e=>{
        if(!start||e.touches.length)return;
        const dx=e.changedTouches[0].clientX-start.clientX;
        const dy=e.changedTouches[0].clientY-start.clientY;
        if(Math.abs(dx)>Math.max(30,Math.abs(dy)*1.4)){
          if(e.cancelable)e.preventDefault();
          setPage(dx<0?1:0);
        }
        start=null;
      },{passive:false});
      m.node.onkeydown=e=>arrows(e,setPage);
      button(foot,'pw-flip memo-zoom56',zoomLabel,()=>reading(selected));
      setPage(0);
      m.expand(book);
    }
    function openCard(i, anchor) {
      const nested=!!anchor.closest('.pw-collection');
      if (seated || (active() && !nested)) return;
      clearFlight();
      if(loaded)base.classList.add('powered');
      clearTimeout(speaking);
      const m = layer('memory', anchor, names[i],
        nested?t('←　回到收藏格','←　Keepsakes'):t('←　回到小屋','←　Back to the cottage'), nested?null:greet, true);
      m.node.dataset.keepsake=String(i);
      if(i===2){openMemo(m);return}
      const page = el(m.node, 'pw-page');
      const ribbon=el(page,'ribbon55');
      ribbon.setAttribute('aria-hidden','true');
      const text = el(page, 'pw-leaf');
      text.setAttribute('aria-live','polite');
      let flipped = false;
      function showPage() {
        text.replaceChildren();
        page.classList.toggle('pw-note', flipped);
        if (i===1) {
          el(text, 'pw-number', t('魔兽世界　/　阿鱼的角色卡','World of Warcraft　/　Ayu’s keepsakes'));
          el(text, '', t('Sumida · 100 级亡灵战士','Sumida · Level 100 Undead Warrior'), 'h2');
          el(text, '', t('服务器：天空之墙\n公会：风阔雪厚一壶浪荡天涯难入喉（会长）\n第一个角色是一个绿皮兽人战士，名字就叫 Sumida，后来换成了亡灵。','Realm — Skywall\nGuild leader of 风阔雪厚一壶浪荡天涯难入喉\nMy very first character, Sumida, was a green-skinned Orc Warrior. I later switched to Undead.'), 'p');
        } else if (flipped) {
          el(text, 'pw-number', t('2016 年 6 月 10 日 · 备忘录摘句','10 June 2016 · Excerpts'));
          notes.forEach(line=>el(text, '', line, 'p'));
          const scribble=el(text,'fish-sketch55');
          scribble.setAttribute('aria-hidden','true');
          scribble.innerHTML=`<svg viewBox="0 0 278 67" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 19Q60 15 114 16L34 21M13 26L159 19" stroke="#cc5b37" stroke-width="2.2"/>
            <path d="M203 36q23-44 53-13c-20 21-35 15-53 13l-19 13 6-13-10-8 21 8zm15-14 8-13 11 7m-8 21q-15 17-13 8l3-9m27-18q-7 12 1 13m-42 25q28-9 65-8m-97 6 26-2" stroke-width="2.3"/>
            <circle cx="247" cy="22" r="2" fill="currentColor"/><circle cx="262" cy="16" r="2.4"/><circle cx="268" cy="7" r="4"/>
            <path d="M200 32q21-36 56-10M182 31l10 5-4 10m23 16q24-7 57-8" opacity=".58" stroke-width="1.6"/>
          </svg>`;
        } else {
          el(text, 'pw-number', t('魔兽世界　/　阿鱼的角色卡','World of Warcraft　/　Ayu’s keepsakes'));
          const original='assets/liangyu-original.jpg';
          const label=t('良鱼 · 游戏原图','Liangyu · Original screenshot');
          const photo=button(text,'liang-photo56','',()=>{
            const viewer=layer('memory liang-view56',photo,label,t('←　回良鱼卡','←　Liangyu'),null,true);
            const area=el(viewer.node,'liang-scroll56');
            area.tabIndex=0;
            const full=picture(area,'',original,label);
            const zoom=button(viewer.node,'liang-zoom56',t('放大','Zoom in'),()=>{
              const large=area.classList.toggle('large56');
              zoom.textContent=large?t('查看全图','Fit image'):t('放大','Zoom in');
              zoom.setAttribute('aria-pressed',String(large));
              area.scrollLeft=(area.scrollWidth-area.clientWidth)/2;
              area.scrollTop=0;
            });
            zoom.setAttribute('aria-pressed','false');
            full.onclick=()=>zoom.click();
            viewer.expand(area);
          });
          named(photo,label+' · '+t('放大','Zoom in'));
          picture(photo,'',original,label);
          el(photo,'',t('点开看原图','View original'),'span');
          el(text, '', names[0], 'h2');
          fronts.forEach(line=>el(text, '', line, 'p'));
        }
      }
      showPage();
      const ends = el(page,'pw-page-ends');
      if (i!==1) button(ends, 'pw-flip pw-go', t('翻面　↻','Turn over　↻'), () => {
        flipped = !flipped;
        showPage();
        if (!reduced) page.animate([{transform:'perspective(900px) rotateY(-78deg)'},{transform:'perspective(900px) rotateY(0deg)'}],{duration:320,easing:'ease-out'});
      });
      button(ends,'pw-go',nested?t('放回收藏格','Put back'):t('放回架子','Put back'),m.close);
      m.expand(page);
    }
    if(self!==parent&&new URLSearchParams(location.search).has('studio'))names.forEach((_,i)=>cover(shelf,i));
    const lamp=el(world,'space-light arcade-lamp');
    lamp.setAttribute('aria-hidden','true');
    const nav=el(base,'space-view-nav arcade-look','','nav');
    const left=button(nav,'',t('卡带墙','Cartridges'),()=>camera.look(.28));
    const right=button(nav,'',t('电视','TV'),()=>camera.look(.73));
    camera=window.AyuView(base,world,{
      desktop:['arcade-v5.webp',1536,1024],portrait:['arcade-phone-v5.webp',910,1728],x:.5,
      move(view){
        nav.hidden=!view.wide||view.portrait;
        left.setAttribute('aria-pressed',String(view.x<=.5));
        right.setAttribute('aria-pressed',String(view.x>.5));
        const head=view.portrait?view.point(.31,.663):view.point(.23,.565);
        dialogue.style.setProperty('--speaker-x',head.x+'px');
        dialogue.style.setProperty('--speaker-y',head.y+'px');
        dialogue.hidden=head.x<10||head.x>base.clientWidth-10;
        const guestPos=view.portrait?view.point(.785,.894):view.point(.106,.91);
        const guestTop=Math.min(innerHeight*.94,guestPos.y)-Math.max(38,view.height*(view.portrait?.132:.16));
        answer.style.setProperty('--reply-x',clamp(guestPos.x,44,base.clientWidth-44)+'px');
        answer.style.setProperty('--reply-y',(guestTop-8)+'px');
        // The invitation is part of the sofa's silhouette, not the route navigation.
        const invite=view.portrait?view.point(.435,.848):view.point(.399,.81);
        sitButton.style.setProperty('--seat-invite-x',clamp(invite.x,102,base.clientWidth-108)+'px');
        sitButton.style.setProperty('--seat-invite-y',Math.min(base.clientHeight-24,invite.y)+'px');
        wood.style.setProperty('--plane-height',view.height+'px');
        locate(view);
      },
      resize(view){
        syncGames();
        const pan=view.wide&&!view.portrait;
        const x=pan?(loaded?.72:.28):.5;
        // The signs sit between the two groups of navigation controls.
        // Keep the rug visible so the guest is standing on the floor.
        const y=view.portrait?.5:Math.min(.5,.139+(base.clientHeight/2-8)/view.height);
        view.look(wasWide===pan?view.x:x,y,false);
        wasWide=pan;
        if(flight)flight.motion.finish();
      }
    });
    if(api.intent==='album')openAlbum();
    else if(reduced)greet();
    else speaking=setTimeout(greet,920);
    return ()=>{
      window.removeEventListener('ayu-visibility',syncGames);
      window.removeEventListener('keydown',nextKey);
      clearPreview();
      clearFlight();
      camera.destroy();
      clearTimeout(walking);clearTimeout(ready);clearTimeout(speaking);
      clean();
    };
  }
  const rooms = window.AyuRooms ||= {};
  rooms[1] = cinema;
  rooms[2] = town;
  rooms[3] = race;
})();
