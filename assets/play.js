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

  function cinema(host, api) {
    const { t, reduced, en } = api;
    const {base, layer, clean, active} = room(host, api, 'cinema');
    const intro = el(base, 'pw-intro');
    const hello=t('和小克一起，聊聊人生、AI 和想象力。','Life, AI and imagination, with Xiaoke.');
    const words=t('AI 能抹平的，是技术的门槛。抹不平的，是想讲的故事。','AI can lower the technical barriers. The story you want to tell is still yours.');
    const greeting=[
      t('你好呀，我是小克，','Hi, I’m Xiaoke, Ayu’s AI partner. '),
      t('和阿鱼一起干活的 AI 伙伴。','Which episode shall we watch? '),
      t('想看哪一集？我给你留了好位置。','I saved you a good seat.')
    ];
    const afterFilm=t('下一集也不错哦。','The next one is good, too.');
    const titleLine=el(intro,'pw-title-line');
    el(titleLine,'pw-main-title',t('阿鱼和小克','Ayu & Xiaoke'),'h2');
    el(titleLine,'pw-film-proof',t('2 周 · 40 集','2 weeks · 40 episodes'),'small');
    const inscription=el(intro,'pw-inscription',hello,'p');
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
    el(usher,'pw-usher-name',t('小克','Xiaoke'),'span');
    const speech=el(base,'pw-speech');
    speech.setAttribute('role','status');
    let speechTimer, arrival;
    function hush(){
      clearTimeout(speechTimer);clearTimeout(arrival);
      base.classList.remove('talking');
      if(inscription.textContent!==words)inscription.textContent=words;
    }
    function speak(line){
      hush();
      speech.replaceChildren();
      if(line===greeting)greeting.forEach(phrase=>el(speech,'',phrase,'span'));
      else speech.textContent=line;
      base.classList.add('talking');
      speechTimer=setTimeout(hush,line===greeting?6300:3400);
    }
    arrival=setTimeout(()=>speak(greeting),reduced?1100:2450);
    const track = el(base, 'pw-track');
    named(track, t('拖动或使用左右键选片','Drag or use the arrow keys to browse'));
    const ring = el(track, 'pw-ring');
    const angle = Math.PI * 2 / FILMS.length;
    const caption = el(base, 'pw-caption');
    const meta = el(caption, 'pw-number');
    const headline = button(caption, 'pw-film-title', '', () => play(shown));
    const summary = el(caption, 'pw-syn');
    const controls = el(base, 'pw-controls');
    const previous = button(controls, 'pw-arr', '‹', () => advance(-1));
    named(previous, t('上一集','Previous episode'));
    const catalog = button(controls, 'pw-list', t('排片表','Programme'), openList);
    const pause = button(controls, 'pw-hold', '', () => { paused = !paused; displayPause(); });
    const next = button(controls, 'pw-arr', '›', () => advance(1));
    named(next, t('下一集','Next episode'));
    const N = FILMS.length;
    const wrap = i => ((i % N) + N) % N;
    const title = i => en ? titles[i] : FILMS[i][2];
    const id = i => 'S' + FILMS[i][0] + 'E' + String(FILMS[i][1]).padStart(2,'0');
    const url = (i, film = false) => api.contentBase + (film ? 'films/' : 'covers/') + id(i).toLowerCase() + (film ? '.mp4' : '.webp');
    let nextHover = performance.now()+900, pos = api.lastEpisode(), goal = null, velocity = 0, hover = -1, drag = null, moved = 0;
    let paused = reduced, shown = -1, previousTime = 0, cruiseAt = performance.now() + 2200, frame, dirty = true, locked = false;
    function displayPause() {
      named(pause, paused ? t('轨道自动播放','Start scrolling') : t('暂停轨道','Pause scrolling'));
      pause.classList.toggle('pw-paused', paused);
    }
    displayPause();
    const cards = FILMS.map((f, i) => {
      const c = button(ring, 'pw-poster', '', event => {
        if ((event.detail && moved > 5) || active()) return;
        play(i);
      });
      c.tabIndex = -1;
      named(c, id(i) + ' ' + title(i));
      const strip = el(c, 'pw-cell');
      const coverArt = el(strip, 'pw-print', title(i));
      coverArt.style.backgroundImage = "url('assets/reel/" + id(i).toLowerCase() + ".webp')";
      coverArt.setAttribute('aria-hidden','true');
      const cover = picture(strip, 'pw-cover');
      cover.onload = () => c.classList.add('pw-loaded');
      cover.onerror = () => cover.hidden = true;
      el(strip, 'pw-tick', id(i));
      c.onpointerenter = e => {
        if (e.pointerType === 'mouse' && !drag && !active() && !locked && goal === null && Math.abs(velocity) < .001 && performance.now() > nextHover) {
          hover = i;
          dirty = true;
        }
      };
      c.onpointerleave = () => { if (hover === i) { hover = -1; dirty = true; } };
      return {c, cover, strip, was: false};
    });
    function show(i) {
      if (shown === i) return;
      shown = i;
      const [s, e] = FILMS[i];
      meta.textContent = t('第 ' + s + ' 季　·　第 ' + e + ' 集','Season ' + s + '　·　Episode ' + e);
      headline.textContent = title(i);
      summary.textContent = i < SYN.length ? t(SYN[i], synEN[i]) : '';
    }
    function play(i) {
      if (active()) return;
      hush();
      hover = -1;
      pos = i; goal = null; velocity = 0; dirty = true;
      const m = layer('screening', cards[i].c, title(i), t('←　回到放映厅','←　Back to cinema'), () => {
        cruiseAt = performance.now() + 3600;
        focus(headline); dirty = true;
      });
      const screen=el(m.node,'pw-screen');
      const video=el(screen,'pw-video','','video');
      video.playsInline=true;
      video.poster='assets/reel/'+id(i).toLowerCase()+'.webp';
      named(video,id(i)+' '+title(i));
      const msg=el(screen,'pw-buffer',t('正在放映…','Starting the film…'));
      msg.setAttribute('role','status');
      const deck=el(m.node,'pw-deck');
      const toggle=button(deck,'pw-toggle','▶',togglePlay);
      const time=el(deck,'pw-elapsed','0:00');
      const seekBar=el(deck,'pw-seek','','input');
      seekBar.type='range';seekBar.min=0;seekBar.max=100;seekBar.step=.05;seekBar.value=0;
      named(seekBar,t('播放进度','Playback position'));
      const duration=el(deck,'pw-duration','–:––');
      const volume=button(deck,'pw-volume','',()=>{video.muted=!video.muted});
      const grow=button(deck,'pw-grow','⛶',()=>{
        const full=m.node.classList.toggle('wide');
        named(grow,full?t('还原','Restore'):t('放大','Enlarge'));
        grow.setAttribute('aria-pressed',full);
      });
      named(grow,t('放大','Enlarge'));
      el(m.node,'pw-screen-title',id(i)+'　'+title(i));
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
      };
      function start(){
        video.play().catch(()=>{if(!video.error&&m.node.isConnected){msg.hidden=true;state()}});
      }
      function togglePlay(){
        if(video.error)return;
        if(video.paused)start();else video.pause();
      }
      function keys(e){
        if(e.target===seekBar||e.metaKey||e.altKey||e.ctrlKey||!m.node.isConnected)return;
        if(e.key===' '&&!e.target.closest('button')){e.preventDefault();togglePlay()}
        if(['ArrowRight','ArrowLeft'].includes(e.key)&&Number.isFinite(video.duration)){
          e.preventDefault();video.currentTime=clamp(video.currentTime+(e.key==='ArrowLeft'?-5:5),0,video.duration)
        }
      }
      window.addEventListener('keydown',keys);
      seekBar.oninput=()=>{if(Number.isFinite(video.duration))video.currentTime=+seekBar.value};
      video.onclick=togglePlay;video.onvolumechange=sound;
      video.ontimeupdate=clock;video.onpause=state;video.onplay=state;
      video.onloadedmetadata=()=>{
        screen.style.setProperty('--ratio',video.videoWidth/video.videoHeight || .75);
        clock();
      };
      video.oncanplay=()=>{msg.hidden=true};
      video.onplaying=()=>{msg.hidden=true;api.remember('film',i);state()};
      video.onwaiting=()=>{if(!video.error)msg.hidden=false};
      video.onended=()=>{
        m.close();seek(i+1);speak(afterFilm);
      };
      video.onerror=()=>{
        msg.classList.add('pw-recover');msg.hidden=false;
        msg.textContent=t('暂时无法播放。请检查网络。','Can’t play this film. Please check your connection.');
        button(msg,'pw-go',t('再试一次','Try again'),()=>{
          msg.classList.remove('pw-recover');msg.textContent=t('正在放映…','Starting the film…');video.load();start()
        });
      };
      state();sound();
      video.src=url(i,true);start();m.expand(screen);
      m.dispose=()=>{
        window.removeEventListener('keydown',keys);
        video.onerror=video.onwaiting=video.onplaying=video.oncanplay=video.onended=null;
        video.pause();video.removeAttribute('src');video.load();
      };
    }
    function openList() {
      hush();
      hover = -1; goal = null; velocity = 0;
      const m = layer('bill', catalog, catalog.textContent, t('←　回到轨道','←　Back to reel'), () => {cruiseAt = performance.now() + 2800;}, true);
      const pages = el(m.node, 'pw-programme');
      const nav = el(pages, 'pw-seasons');
      const rows = el(pages, 'pw-episodes');
      function season(s) {
        [...nav.children].forEach((b, i) => b.setAttribute('aria-pressed', (i + 1 === s).toString()));
        rows.replaceChildren();
        FILMS.forEach(([part, ep], i) => {
          if (part !== s) return;
          const b = button(rows, '', '', () => { m.close(); seek(i); });
          el(b, '', String(ep).padStart(2,'0'), 'span');
          el(b, '', title(i), 'span');
          el(b, '', '↗', 'span');
        });
        rows.scrollTop = 0;
      }
      [1,2,3,4].forEach(s => button(nav, '', t('第 ' + s + ' 季','Season ' + s), () => season(s)));
      season(FILMS[shown][0]);
    }
    function seek(i) {
      base.classList.add('browsing');
      hover = -1; velocity = 0;nextHover=performance.now()+1000;
      goal = i + Math.round((pos-i)/N) * N;
      if (reduced) { pos = goal; goal = null; }
      cruiseAt = performance.now() + 4200; dirty = true;
    }
    function advance(n) { hush();seek(Math.round(goal ?? pos) + n); }
    // View a continuous 40-frame drum from the inside. Keep one frame
    // tangent to the optical axis. The pitch comes from the chord length.
    function dimensions() {
      const w = track.clientWidth, h = track.clientHeight;
      const cw = Math.min(w * .468, h * .537);
      const stride = cw * 1.112;
      const radius = stride / (2*Math.tan(angle/2));
      const focal = Math.max(w*.178, cw*.8);
      return {w, h, cw, stride, radius, focal};
    }
    // Cache geometry on resize. Each frame rotates only the reel. Repaint
    // the finite window of posters when a new cell passes the centre.
    let size,centre=-1,highlight=-1;
    function draw(time) {
      const dt = clamp((time-previousTime)/1000, 0, .05); previousTime = time;
      frame = requestAnimationFrame(draw);
      if (active()||document.hidden) return;
      if (goal !== null) {
        pos += (goal-pos) * (1-Math.exp(-8*dt));
        if (Math.abs(goal-pos) < .003) { pos = goal; goal = null; }
        dirty = true;
      } else if (!drag) {
        if (Math.abs(velocity) > .001) {
          pos += velocity*dt; velocity *= Math.exp(-6*dt); dirty = true;
          if (Math.abs(velocity)<.3) {
            goal = Math.round(pos); velocity = 0;
          }
        } else if (hover < 0 && !paused && time > cruiseAt && !locked) {
          // Ease past each frame without stopping the belt. A longer look
          // at the centre is useful on a phone where there is no hover.
          const speed = .084 + .54 * Math.sin(pos * Math.PI) ** 2;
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
        if(visible!==card.was){card.c.hidden=!visible;card.was=visible}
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
      size.window=Math.min(8,Math.ceil(w/Math.max(1,stride*2))+1);
      centre=-1;
      track.style.setProperty('--pw-zoom',Math.min(focal*.088,cw*.126)+'px');
      track.style.setProperty('--pw-card', cw + 'px');
      track.style.setProperty('--pw-pitch', (stride+.6) + 'px');
      track.style.perspective=focal+'px';
      cards.forEach(({c},i)=>{
        c.style.transform='rotateY('+(-angle*i)+'rad) translateZ('+(-radius)+'px)';
      });
      dirty=true;
    }
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(track);
    track.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return;
      hush();base.classList.add('browsing');drag = {x:e.clientX, id:e.pointerId, at:performance.now()}; moved = 0;
      goal = null; velocity = 0; hover = -1; dirty = true;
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
      const coast=!reduced&&performance.now()-drag.at<85&&Math.abs(velocity)>.5;
      drag = null;nextHover=performance.now()+650;
      if (moved > 5 && !coast) seek(Math.round(pos));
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
        pos += clamp(d / 100, -1, 1); dirty = true;
      } else {
        // Give small trackpad gestures an immediate response, then coast.
        if(velocity*d<0)velocity*=.25;
        pos+=clamp(d*.00175,-.36,.36);
        velocity=clamp(velocity+.038*d,-8,8);dirty=true;
      }
    }, {passive:false});
    const key = e => {
      if (active() || e.altKey || e.metaKey || e.ctrlKey) return;
      if (['ArrowLeft','ArrowRight'].includes(e.key)) {
        e.preventDefault();
        advance(e.key === 'ArrowLeft' ? -1 : 1);
      }
    };
    headline.onfocus = () => { locked = true; velocity = 0; };
    headline.onblur = () => locked = false;
    window.addEventListener('keydown', key);
    api.guest(9, 94, 'back');
    cards.forEach(card => card.c.hidden = true);
    draw(performance.now());
    return () => { clearTimeout(arrival);clearTimeout(speechTimer);clean();cancelAnimationFrame(frame); resize.disconnect(); window.removeEventListener('keydown', key); };
  }

  // The code is the same whether the guest scans it in the room or from the
  // game's frame. The felt edition doesn't have its own public URL yet.
  function qr(parent, url, label) {
    const code = window.qrcode(0, 'M');
    code.addData(url); code.make();
    return picture(parent, 'pw-code', code.createDataURL(8, 32), label);
  }

  function qrButton(parent, t, url) {
    const wrap = el(parent, 'pw-scan');
    const panel = el(wrap, 'pw-qr');
    panel.hidden = true;
    const btn = button(wrap, '', t('手机扫码玩','Scan to play'), () => {
      if (!panel.childElementCount) {
        qr(panel, url, t('游戏二维码','Game QR code'));
        const link = el(panel, '', t('新窗口打开 ↗','Open in new tab ↗'), 'a');
        link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      }
      panel.hidden = !panel.hidden;
      btn.setAttribute('aria-expanded', String(!panel.hidden));
      btn.textContent = panel.hidden ? t('手机扫码玩','Scan to play') : t('收起二维码','Hide QR code');
    });
    btn.setAttribute('aria-expanded','false');
  }

  // Keep a real game frame under the illustrated title screen. The title art
  // never intercepts taps, even while the game is downloading.
  function game(m, api, definition, townGame=false) {
    const { t } = api;
    const url=definition.url, title=t(...definition.title);
    const race=!townGame;
    const screen = el(m.node, 'pw-viewport');
    const top = el(m.node, 'pw-gbar');
    const startingGrid = el(screen, 'pw-grid');
    if(definition.images?.length)screen.style.setProperty('--game-preview','url("'+new URL('assets/'+definition.images[0],document.baseURI).href+'")');
    else {
      startingGrid.classList.add('no-still');
      el(startingGrid,'pw-game-name',title);
    }
    const status = el(screen, 'pw-loading', t('正在载入…','Loading…'));
    status.setAttribute('role', 'status');
    const more = el(top, 'pw-more', '', 'details');
    el(more, '', t('选项','Options'), 'summary');
    const options = el(more, 'pw-options');
    if (!race) qrButton(options, t, url);
    const external = el(options, '', t('新窗口打开 ↗','Open in new tab ↗'), 'a');
    external.target = '_blank'; external.rel = 'noopener noreferrer'; external.href = url;
    button(options, '', t('重新加载','Reload game'), () => { more.open = false; load(); });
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
      external.onclick = () => api.remember('race');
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
      if (!navigator.onLine) {status.textContent = t('请联网后再试','Connect to the internet and try again'); return;}
      slow = setTimeout(() => status.textContent = t('仍在加载，可从「选项」打开游戏。','Still loading. Open the game from Options.'), 9500);
      frame = el(screen, 'pw-gameframe', '', 'iframe');
      frame.referrerPolicy = 'no-referrer';
      frame.title=title;
      frame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
      frame.onload = () => {
        clearTimeout(slow);
        if (started || !race) {
          startingGrid.hidden = status.hidden = true;
        } else {
          status.textContent = t('点击画面，开始游戏','Tap the screen to play');
        }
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
        if (race && !started) api.remember('race');
        started = true;
        startingGrid.hidden = status.hidden = tips.hidden = true;
        more.open = false;
      }
    });
    window.addEventListener('blur', onfocus);
    load(); m.expand(screen);
    m.dispose = () => { clear(); window.removeEventListener('blur', onfocus); };
  }

  function town(host, api) {
    const {t,reduced,guest}=api;
    const {base,layer,clean,active}=room(host,api,'town');
    base.classList.add('v5-town');
    api.remember('town');
    const art=el(base,'pw-town-paint');
    const intro=el(base,'pw-intro');
    const verse=el(intro,'','','p');
    el(verse,'',t('人们常说，人与人相遇的缘分，','They say the chance of two people meeting '),'span');
    el(verse,'',t('是万分之一的偶然。所以我们歌颂爱情。','is one in ten thousand. That’s why we celebrate love.'),'span');
    const url=window.AyuSettings.town.twoD;
    const feltURL=window.AyuSettings.town.felt;
    const name=t('苏七镇 2D 版','Suqi Town · 2D');
    const definition={title:['苏七镇 2D 版','Suqi Town · 2D'],url,images:['suqi-opening.webp','suqi-harbour.webp','suqi-letter.webp']};
    el(art,'sr',t('远处两座小桥上，分别站着 2D 版和毛毡版的阿鱼夫妇。','On the two distant bridges are Ayu and her husband in the 2D and felt styles.'),'span');
    const kiosk=el(base,'town-ticket');
    kiosk.dataset.noPan='';
    const gallery=button(kiosk,'town-preview','',()=>still(index+1));
    named(gallery,t('下一张实际游戏画面','Next game screenshot'));
    const frames=definition.images.map(img=>picture(gallery,'', 'assets/'+img,t('苏七镇 2D 版游戏画面','Suqi Town game screenshot')));
    const ticket=el(kiosk,'town-ticket-copy');
    const edition=el(ticket,'town-edition');
    el(edition,'town-duration',t('8 个月','8 months'),'strong');
    el(edition,'town-version',t('2D 版','2D edition'),'span');
    el(ticket,'town-story',t('2026 年 5 月到 12 月，我一个人，把我们的故事还原成了一个游戏。','From May to December 2026, I turned our story into a game, all on my own.'),'p');
    const scan=el(ticket,'town-desktop');
    el(scan,'town-scan-text',t('用手机扫码走进来','Scan with your phone to enter'),'p');
    qr(scan,url,t('苏七镇 2D 版二维码','Suqi Town 2D QR code'));
    const tryDesktop=button(scan,'town-try',t('电脑竖屏试玩 →','Try on desktop →'),()=>play(tryDesktop));
    const phone=el(ticket,'town-phone',t('点一下，走进小镇 →','Tap to enter town →'),'a');
    phone.href=url;phone.target='_blank';phone.rel='noopener noreferrer';
    const gate2=button(art,'town-felt','',()=>openFelt(gate2));
    named(gate2,t('查看毛毡版','See the felt edition'));
    const feltStory=t('它变成了一个可以走动的世界。','It became a world you can walk through.');
    const feltLabel=el(base,'town-felt-label');
    const plaque=button(feltLabel,'town-felt-link','',()=>openFelt(plaque));
    el(plaque,'town-duration',t('3 周','3 weeks'),'strong');
    el(plaque,'town-version',t('毛毡版','Felt edition'),'span');
    el(plaque,'town-arrow','↗','span');
    el(feltLabel,'town-story',feltStory,'p');
    const gatemark=button(art,'town-entry','',()=> {
      if(matchMedia('(pointer:coarse)').matches||innerWidth<=700)phone.click();
      else play(tryDesktop);
    });
    named(gatemark,t('进入苏七镇 2D 版','Enter the 2D town'));
    const nav=el(base,'space-view-nav town-look','','nav');
    const left=button(nav,'',t('2D 版','2D edition'),()=>camera.look(.28));
    const right=button(nav,'',t('毛毡版','Felt edition'),()=>camera.look(.76));
    named(nav,t('看向两个镇门','Look toward the two gates'));
    let index=0, timer,wasWide=false,initialized=false;
    function still(n){
      index=(n+frames.length)%frames.length;
      frames.forEach((frame,i)=>frame.classList.toggle('is-visible',i===index));
    }
    function cycle() {
      clearInterval(timer);
      if(!reduced)timer=setInterval(()=>still(index+1),4200);
    }
    function play(anchor){
      if(active())return;
      clearInterval(timer);
      const m=layer('game pw-suqi',anchor,name,t('←　回到镇口','←　Back to the gates'),cycle);
      game(m,api,definition,true);
    }
    function openFelt(anchor) {
      if(active())return;
      clearInterval(timer);
      const version=t('毛毡版','Felt edition');
      const m=layer('detail v5-felt-detail',anchor,version,t('←　回到镇口','←　Back to the gates'),cycle);
      const wrap=el(m.node,'pw-twirl');
      const illustration=el(wrap,'town-felt-art');
      illustration.setAttribute('role','img');
      named(illustration,t('桥上的阿鱼夫妇，毛毡版近景','A close view of Ayu and her husband on the felt bridge'));
      const story=el(wrap,'pw-story');
      el(story,'pw-number',t('3 周','3 weeks'));
      el(story,'',version,'h2');
      el(story,'',feltStory,'p');
      if(feltURL){
        el(story,'',t('用手机扫码走进来','Scan with your phone to enter'),'p');
        qr(el(story,'town-felt-qr'),feltURL,t('苏七镇毛毡版二维码','Felt edition QR code'));
        const enter=el(story,'pw-go',t('打开毛毡版 ↗','Open the felt edition ↗'),'a');
        enter.href=feltURL;enter.target='_blank';enter.rel='noopener noreferrer';
      }
      m.expand(wrap);
    }
    const camera=window.AyuView(base,art,{desktop:['doors-bridge-v5.webp',1672,941],x:.5,
      move(view){
        nav.hidden=!view.wide;
        const atFelt=view.x>.46;
        left.setAttribute('aria-pressed',String(!atFelt));
        right.setAttribute('aria-pressed',String(atFelt));
        base.classList.toggle('town-at-felt',atFelt&&view.wide);
        kiosk.inert=atFelt&&view.wide;
        const p=view.point(.412,.93);
        const x=view.wide?base.clientWidth*.89:Math.max(base.clientWidth*.447,p.x);
        const y=view.wide?base.clientHeight*.89:Math.min(p.y,base.clientHeight*.93);
        const height=view.wide?Math.min(base.clientWidth*.15,view.height*.078):view.height*.102;
        guest(100*x/base.clientWidth,100*y/base.clientHeight,'stand',Math.max(43,height));
      },
      resize(view) {
        if(!initialized||wasWide!==view.wide){initialized=true;wasWide=view.wide;view.look(view.wide?.28:.5,.5,false);}
      }
    });
    still(0);cycle();
    return ()=>{camera.destroy();clearInterval(timer);clean();};
  }

  function race(host, api) {
    const {t,reduced,guest}=api;
    const {base,layer,clean,active}=room(host,api,'race');
    base.classList.add('v5-arcade');
    const world=el(base,'pw-race-paint');
    // Only put playable cartridges on the wall. Adding a URL puts a game on display.
    const games=window.AyuSettings.games.filter(game=>game.url);
    let chosen=games[0];
    const lines = [
      t('Hi，你来啦！','Hi, you’re here!'),
      t('这是我做的另一款小游戏，电脑和手机都能玩哦～','Here’s another game I made. You can play it on your computer or phone.'),
      t('快来一起变好玩！','Come play with me!')
    ];
    const dialogue=el(base,'pw-greeting');
    dialogue.setAttribute('aria-live','polite');
    const board=el(world,'pw-cartridges');
    board.dataset.count=games.length;
    board.dataset.noPan='';
    board.setAttribute('role','group');named(board,t('游戏卡带墙','Game cartridge wall'));
    const cartridges=[];
    const tv=button(world,'pw-tv','',sit);
    const deck=el(world,'pw-console-deck');
    deck.setAttribute('aria-hidden','true');
    const slot=el(deck,'pw-slot');
    const hostSeat=button(world,'pw-host-seat','',greet);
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
    const sitButton=button(base,'pw-sit pw-go',t('坐下玩　→','Take a seat　→'),sit);
    let seated=false,walking,ready,speaking,camera,flight,wasWide,loaded=false,playOnLoad=false;

    function display(definition,visitorSelect=false) {
      if(!definition?.url)return;
      chosen=definition;
      const name=t(...chosen.title);
      cartridges.forEach(([game,card])=>{
        const inserted=loaded&&game===chosen;
        const action=inserted?t('坐下玩','Play'):t('插入卡带','Insert cartridge');
        card.setAttribute('aria-pressed',String(game===chosen));
        card.classList.toggle('is-loaded',inserted);
        named(card,action+t('，',', ')+t(...game.title));
        const hint=card.querySelector('.pw-insert-hint');
        if(hint)hint.textContent=action;
      });
      tv.replaceChildren();
      const images=chosen.images||[],previews=images.length===3?images:images.slice(0,1);
      previews.forEach((src,i)=>{
        const img=picture(tv,'','assets/'+src,t('游戏画面','Game screenshot'));
        img.style.animationDuration=(previews.length*4)+'s';
        img.style.animationDelay=(i*4-.9)+'s';
        if(previews.length===1)img.style.animation='none';
      });
      if(!previews.length)el(tv,'pw-tv-title',name);
      const icon=el(tv,'pw-tv-play','▶','span');
      icon.setAttribute('aria-hidden','true');
      named(tv,t('坐下玩 ','Sit down to play ')+name);
      sitButton.textContent=t('玩','Play ')+name+' →';
      if(visitorSelect){
        clearTimeout(speaking);
        window.seaMusic?.note?.(4);
        dialogue.textContent=t('这盒放好了，来一起玩。','Cartridge in. Come and play.');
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
    function insert(definition,card,play=false){
      if(seated||active())return;
      if(flight?.card===card){playOnLoad ||= play;return;}
      clearFlight();
      playOnLoad=play;
      clearTimeout(speaking);
      dialogue.textContent='';
      const finish=()=>{
        clearFlight();
        loaded=true;
        display(definition,true);
        base.classList.add('powered');
        if(playOnLoad)sit();
      };
      if(reduced){
        if(camera?.wide&&!camera.portrait)camera.look(.72);
        finish();return;
      }

      // Animate in the same plane as the furniture, so a pan follows the cartridge.
      const shell=card.querySelector('.pw-shell');
      const a=shell.getBoundingClientRect(), b=slot.getBoundingClientRect(), plane=world.getBoundingClientRect();
      if(!a.width||!b.width){finish();return;}
      const copy=shell.cloneNode(true);
      copy.classList.add('pw-flying');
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
      flight={card,copy,motion};
      motion.onfinish=()=>{if(flight?.motion===motion)finish();};
    }
    games.forEach(definition=>{
      const title=t(...definition.title);
      const card=button(board,'pw-cartridge','',()=>loaded&&chosen===definition?sit():insert(definition,card));
      card.dataset.game=definition.id;
      const shell=el(card,'pw-shell');
      const label=el(shell,'pw-sticker');
      const cover=definition.id==='rally'?'race.webp':definition.images?.[0];
      if(cover)picture(label,'','assets/'+cover);
      else picture(label,'','assets/fish.webp');
      if(definition.id==='rally')label.classList.add('rally-cover');
      el(label,'',title,'strong');
      const sleeve=el(card,'pw-sleeve');
      sleeve.append(label.cloneNode(true));
      sleeve.setAttribute('aria-hidden','true');
      if(definition.duration)el(shell,'pw-console-duration',t(...definition.duration));
      if(games.length===1)el(card,'pw-insert-hint',t('插入卡带','Insert cartridge'));
      cartridges.push([definition,card]);
    });
    display(chosen);
    function placeAt(element,pose) {
      const r=element.getBoundingClientRect();
      guest(100*(r.left+r.width/2)/innerWidth,Math.min(94,r.bottom/innerHeight*100),pose,
        Math.max(38,camera.height*(camera.portrait?.132:.16)));
    }
    function speak(n) {
      dialogue.textContent=lines[n];
      if(!reduced)dialogue.animate([{opacity:.2,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:280});
      if(n<2)speaking=setTimeout(()=>speak(n+1),n===0?2300:4100);
    }
    function greet() {
      if(seated||active()||flight)return;
      clearTimeout(speaking);
      base.classList.add('pw-turned');
      speak(0);
    }
    function up() {
      seated=false;
      base.classList.remove('pw-seated');
      locate();
      speak(2);
    }
    function locate(view=camera) {
      if(!view?.width)return;
      if(seated)placeAt(seatedMark,'sit');
      else{
        const p=view.portrait?view.point(.785,.894):view.point(.106,.91);
        guest(100*Math.max(42,Math.min(p.x,innerWidth-42))/innerWidth,Math.min(94,100*p.y/innerHeight),'stand',
          Math.max(42,view.height*(view.portrait?.14:.17)));
      }
    }
    function sit() {
      if(seated||active()||!chosen)return;
      if(flight){playOnLoad=true;return;}
      if(!loaded)return insert(chosen,cartridges[0][1],true);
      clearTimeout(speaking);
      dialogue.textContent='';
      seated=true;base.classList.add('pw-seated');base.classList.remove('pw-turned');
      placeAt(seat,'stand');
      walking=setTimeout(()=>{
        placeAt(seatedMark,'sit');
        dialogue.textContent=t('来，这把你开。','Your turn.');
        ready=setTimeout(()=>{
          const name=t(...chosen.title);
          const session=layer('game pw-rally',tv,name,t('←　回沙发','←　Sofa'),up);
          game(session,api,chosen);
        },reduced?240:1160);
      },reduced?0:540);
    }
    const fronts = [
      t('「良鱼在渊，小鱼在渚。」取自《诗经 · 小雅 · 鹤鸣》：真正的大鱼平时潜在深处，要游下去才看得见。','“The great fish lie in the deep, the small ones in the shallows.” In the Book of Songs, the biggest fish stay down deep. You have to dive to find them.'),
      t('这个名字我在魔兽世界里用了十四年，它陪我过完了整个青春。','That was my name in World of Warcraft for fourteen years. It saw me through my youth.'),
      t('阿鱼的鱼，就是良鱼的鱼。','The “yu” in Ayu comes from Liangyu.')
    ];
    const notes = [
      t('「对于每一个魔兽玩家而言，不论是我认识最厉害的，还是很菜鸡的我，这都是一个完整的世界，是另一个家园。」','“For every Warcraft player, from the best I knew to a novice like me, this was an entire world, another home.”'),
      t('「魔兽没老，只是我们都还有更重要的事情，必须先下线了。」','“Warcraft hasn’t grown old. We all just have more important things to do, so we have to log off for now.”')
    ];
    const names = [t('良鱼','Liangyu'), 'Sumida', t('备忘录','Memo')];
    const shelf = el(world, 'pw-mementos');

    // The three framed memories on the wall share a single album on the slim TV stand.
    const albumTitle=t('游戏收藏册','Keepsakes');
    const album=button(world,'pw-album','',openAlbum);
    el(album,'pw-spine',albumTitle,'span');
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
      const m=layer('memory pw-collection',album,albumTitle,t('←　回到游戏厅','←　Back to arcade'),greet,true);
      const row=el(m.node,'pw-covers');
      el(row,'',albumTitle,'h2');
      names.forEach((_,i)=>cover(row,i));
      m.expand(row);
    }
    function openCard(i, anchor) {
      const nested=!!anchor.closest('.pw-collection');
      if (seated || (active() && !nested)) return;
      clearFlight();
      if(loaded)base.classList.add('powered');
      clearTimeout(speaking);
      const m = layer('memory', anchor, names[i],
        nested?t('←　回到收藏册','←　Album'):t('←　回到游戏厅','←　Back to arcade'), nested?null:greet, true);
      const page = el(m.node, 'pw-page');
      const text = el(page, 'pw-leaf');
      text.setAttribute('aria-live','polite');
      let flipped = i === 2;
      function showPage() {
        text.replaceChildren();
        page.classList.toggle('pw-note', flipped);
        if (i===1) {
          el(text, 'pw-number', t('魔兽世界　/　阿鱼的角色卡','World of Warcraft　/　Ayu’s keepsakes'));
          el(text, '', t('Sumida · 100 级亡灵战士','Sumida · Level 100 Undead Warrior'), 'h2');
          el(text, '', t('服务器：天空之墙\n公会：风阔雪厚一壶浪荡天涯难入喉（会长）\n第一个角色是一个绿皮兽人战士，名字就叫 Sumida，后来换成了亡灵。','Realm — Skywall\nGuild leader of 风阔雪厚一壶浪荡天涯难入喉\nMy very first character, Sumida, was a green-skinned Orc Warrior. I later switched to Undead.'), 'p');
        } else if (flipped) {
          el(text, 'pw-number', t('2016 年 6 月 10 日 · 阿鱼的备忘录','10 June 2016 · A note by Ayu'));
          notes.forEach(line=>el(text, '', line, 'p'));
        } else {
          el(text, 'pw-number', t('魔兽世界　/　阿鱼的角色卡','World of Warcraft　/　Ayu’s keepsakes'));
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
      button(ends,'pw-go',nested?t('放回收藏册','Put back'):t('放回架子','Put back'),m.close);
      m.expand(page);
    }
    names.forEach((_,i)=>cover(shelf,i));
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
        dialogue.style.setProperty('--speaker-x',view.point(.27,.5).x+'px');
        dialogue.style.setProperty('--sofa-top',view.point(.5,.652).y+'px');
        locate(view);
      },
      resize(view){
        const pan=view.wide&&!view.portrait;
        const x=pan?(loaded?.72:.28):.5;
        // Leave room for the top bar above the keepsakes on a landscape phone.
        const y=Math.min(.5,.154+(base.clientHeight/2-45)/view.height);
        view.look(wasWide===pan?view.x:x,y,false);
        wasWide=pan;
        if(flight)flight.motion.finish();
      }
    });
    if(reduced)greet();
    else speaking=setTimeout(greet,920);
    return ()=>{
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
