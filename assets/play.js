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
  const gameURLs = ['https://sqzqy.ayu.thinkinggyro.com/', 'https://lrfc.ayu.thinkinggyro.com/'];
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
    el(intro, '', t('阿鱼和小克','Ayu & Xiaoke'), 'h2');
    el(intro, '', t('没剪过片的阿鱼，和 AI 一起做了 4 季 40 集。','Ayu had never edited a video. With AI, Ayu made 40 shorts across four seasons.'), 'p');
    el(intro, 'pw-arc-copy', t('第一集用了三天。到第四季，三天做完一整季。','Three days for episode one. By season four, three days for the entire season.'), 'p');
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
    let nextHover = performance.now()+900, pos = 0, goal = null, velocity = 0, hover = -1, drag = null, moved = 0;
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
      hover = -1;
      pos = i; goal = null; velocity = 0; dirty = true;
      const m = layer('screening', cards[i].c, title(i), t('←　回到放映厅','←　Back to cinema'), () => {
        cruiseAt = performance.now() + 2300;
        focus(headline);
        dirty = true;
      });
      const video = el(m.node, 'pw-video', '', 'video');
      video.controls = video.playsInline = true;
      named(video, id(i) + ' ' + title(i));
      if (cards[i].c.classList.contains('pw-loaded')) video.poster = url(i);
      const msg = el(m.node, 'pw-buffer', t('正在放映…','Starting the film…'));
      msg.setAttribute('role', 'status');
      video.oncanplay = () => msg.hidden = true;
      video.onplaying = () => msg.hidden = true;
      video.onwaiting = () => msg.hidden = false;
      video.onerror = () => {
        msg.classList.add('pw-recover');
        msg.hidden = false;
        msg.textContent = t('暂时无法播放。请检查网络。','Can’t play this film. Please check your connection.');
        button(msg, 'pw-go', t('再试一次','Try again'), () => {
          msg.classList.remove('pw-recover');
          msg.textContent = t('正在放映…','Starting the film…');
          video.load(); video.play().catch(() => {});
        });
      };
      video.src = url(i, true);
      video.play().catch(() => { if (!video.error) msg.hidden = true; });
      m.expand(video);
      m.dispose = () => {
        video.onerror = video.onwaiting = video.onplaying = video.oncanplay = null;
        video.pause(); video.removeAttribute('src'); video.load();
      };
    }
    function openList() {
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
      hover = -1; velocity = 0;nextHover=performance.now()+1000;
      goal = i + Math.round((pos-i)/N) * N;
      if (reduced) { pos = goal; goal = null; }
      cruiseAt = performance.now() + 4200; dirty = true;
    }
    function advance(n) { seek(Math.round(goal ?? pos) + n); }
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
    function draw(time) {
      const dt = clamp((time-previousTime)/1000, 0, .05); previousTime = time;
      frame = requestAnimationFrame(draw);
      if (active()) return;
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
      const {w,h,cw,stride,radius,focal} = dimensions();
      if (!w || !h) return;
      const near = hover !== -1 ? hover : wrap(Math.round(pos));
      show(near);
      // Single rigid transform: frame 40 joins frame 1 without a swap.
      ring.style.transform = 'translateZ(' + radius + 'px) rotateY(' + (pos*angle) + 'rad)';
      cards.forEach((card, i) => {
        const d = wrap(i-pos + N/2)-N/2, a = d * angle;
        const z = radius*(1-Math.cos(a));
        const visible = Math.abs(a)<1.34 && z < focal + stride && Math.abs(radius*Math.sin(a)) < w*.55 + stride;
        if (visible !== card.was) {card.c.hidden = !visible; card.was = visible;}
        if (!visible) return;
        const focus = Math.max(0, 1-Math.abs(d))**2;
        const hot = i === hover ? 1 : focus;
        const shade = .10+.43*Math.min(1,Math.abs(d)*.47);
        card.strip.style.setProperty('--shade',i === hover?0:shade*(1-focus));
        card.strip.style.transform = 'translateZ(' + (hot * Math.min(focal*.088,cw*.126)) + 'px)';
        card.c.classList.toggle('pw-hot', near === i);
        if (!card.cover.getAttribute('src')) {
          card.cover.fetchPriority=Math.abs(d)<.5?'high':'low';
          card.cover.src = url(i);
        }
      });
    }
    function measure(){
      const {cw, stride, radius, focal} = dimensions();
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
      drag = {x:e.clientX, id:e.pointerId}; moved = 0;
      goal = null; velocity = 0; hover = -1; dirty = true;
    };
    track.onpointermove = e => {
      if (!drag || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.x;
      drag.x = e.clientX; moved += Math.abs(dx);
      if (moved > 5 && !track.hasPointerCapture(e.pointerId)) track.setPointerCapture(e.pointerId);
      pos -= dx / dimensions().stride;
      dirty = true;
    };
    track.onlostpointercapture = track.onpointercancel = track.onpointerup = e => {
      if (!drag || drag.id !== e.pointerId) return;
      drag = null;
      if (moved > 5) seek(Math.round(pos));
    };
    base.addEventListener('wheel', e => {
      e.preventDefault();
      if (active()) return;
      goal = null; hover = -1;nextHover=performance.now()+700;
      cruiseAt = performance.now() + 1100;
      const d = (e.deltaX + e.deltaY) * (e.deltaMode ? 20 : 1);
      if (reduced) {
        pos += clamp(d / 100, -1, 1); dirty = true;
      } else velocity = clamp(velocity + .047*d, -10, 10);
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
    return () => { clean(); cancelAnimationFrame(frame); resize.disconnect(); window.removeEventListener('keydown', key); };
  }

  function qrButton(parent, t, url) {
    const wrap = el(parent, 'pw-scan');
    const qr = el(wrap, 'pw-qr');
    qr.hidden = true;
    const btn = button(wrap, '', t('手机扫码玩','Scan to play'), () => {
      if (!qr.childElementCount) {
        const code = window.qrcode(0, 'M');
        code.addData(url); code.make();
        picture(qr, '', code.createDataURL(7, 28), t('游戏二维码','Game QR code'));
        const link = el(qr, '', t('新窗口打开 ↗','Open in new tab ↗'), 'a');
        link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
        qr.onclick = () => btn.click();
      }
      qr.hidden = !qr.hidden;
      btn.setAttribute('aria-expanded', String(!qr.hidden));
      btn.textContent = qr.hidden ? t('手机扫码玩','Scan to play') : t('收起二维码','Hide QR code');
    });
    btn.setAttribute('aria-expanded','false');
  }

  function game(m, api, race) {
    const { t } = api;
    const url = gameURLs[Number(race)];
    const screen = el(m.node, 'pw-viewport');
    const top = el(m.node, 'pw-gbar');
    // The game ships with a centre-cropped splash on tall screens. Use
    // the real starting grid until focus enters the frame. Pointer events
    // pass straight through so the original game receives the first tap.
    const startingGrid = race ? el(screen, 'pw-grid') : null;
    const status = el(screen, 'pw-loading', t('正在载入…','Loading…'));
    status.setAttribute('role', 'status');
    const more = el(top, 'pw-more', '', 'details');
    el(more, '', t('选项','Options'), 'summary');
    const options = el(more, 'pw-options');
    qrButton(options, t, url);
    const external = el(options, '', t('新窗口打开 ↗','Open in new tab ↗'), 'a');
    external.target = '_blank'; external.rel = 'noopener noreferrer'; external.href = url;
    button(options, '', t('重新加载','Reload game'), () => { more.open = false; load(); });
    let hideTips, slow, frame;
    const tips = el(m.node, 'pw-tips');
    tips.hidden = true;
    function help() {
      clearTimeout(hideTips);
      more.open = false;
      tips.hidden = false;
      hideTips = setTimeout(() => tips.hidden = true, 3300);
    }
    if (race) {
      button(options, '', t('操作提示','Controls'), help);
      const coarse = matchMedia('(pointer:coarse)').matches;
      const hands = el(tips, 'pw-hands');
      hands.innerHTML = '<svg viewBox="0 0 136 87" fill="#ffd0a2" stroke="#10273b" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><defs><g id="pw-palm"><path d="M9 76Q16 52 17 40L28 15Q31 7 37 14L41 25L47 56 39 69 34 82" /><path d="M6 84L10 69 41 79 38 87" fill="#fe7961" /></g></defs><use href="#pw-palm"/><use href="#pw-palm" transform="translate(136 0) scale(-1 1)"/><path d="M28 28Q30 7 47 9L91 9Q107 8 109 30L114 55Q113 68 102 61L86 46H50L34 61Q21 69 22 53Z" fill="#164369" stroke="#f9cf86"/><path d="M37 26H51M44 19V33" stroke="#fff1cc" stroke-width="4"/><circle cx="92" cy="21" r="3.5" fill="#ff806d"/><circle cx="101" cy="29" r="3.5" fill="#ffe4af"/><path d="M16 51Q18 37 39 29Q45 28 42 35L31 49M120 51Q118 37 97 29Q91 28 94 35L105 49" /></svg>';
      el(tips, '', coarse ? t('按画面提示选择操作方式','Choose your controls on screen') : t('方向键 / WASD 驾驶　·　空格漂移','Arrow keys / WASD to drive　·　Space to drift'));
    }
    function clear() {
      clearTimeout(slow); clearTimeout(hideTips);
      tips.hidden = true;
      if (frame) {frame.onload = frame.onerror = null; frame.remove(); frame = null;}
    }
    function load() {
      clear();
      status.hidden = false;
      status.textContent = t('正在载入…','Loading…');
      if (startingGrid) startingGrid.hidden = false;
      if (!navigator.onLine) {status.textContent = t('请联网后再试','Connect to the internet and try again'); return;}
      slow = setTimeout(() => status.textContent = t('仍在加载，可从「选项」打开游戏。','Still loading. Open the game from Options.'), 9500);
      frame = el(screen, 'pw-gameframe', '', 'iframe');
      frame.referrerPolicy = 'no-referrer';
      frame.title = race ? t('落日飞车','Sunset Rally') : t('苏七镇奇缘','Suqi Town');
      frame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
      frame.tabIndex = race ? 0 : -1;
      frame.onload = () => {
        clearTimeout(slow); status.hidden = true;
        if (race) {
          help();
          if (document.activeElement !== frame) {
            startingGrid.hidden = false;
            status.hidden = false;
            status.textContent = t('点击画面，驶入赛场','Tap the screen to drive');
          }
        }
      };
      frame.onerror = () => {
        clearTimeout(slow); status.textContent = t('暂时无法连接，请从「选项」重试。','Connection failed. Retry from Options.');
      };
      frame.src = url;
    }
    const onfocus = () => requestAnimationFrame(() => {
      if (frame && startingGrid && document.activeElement === frame) {
        startingGrid.hidden = true;
        status.hidden = true;
        tips.hidden = true;
      }
    });
    if (race) window.addEventListener('blur', onfocus);
    load(); m.expand(screen);
    m.dispose = () => { clear(); window.removeEventListener('blur', onfocus); };
  }

  function town(host, api) {
    const { t, reduced, guest } = api;
    const {base, layer, clean, active} = room(host, api, 'town');
    const world = el(base,'pw-town-paint');
    const intro = el(base,'pw-intro');
    el(intro, '', t('苏七镇奇缘','Suqi Town'), 'h2');
    el(intro, '', t('我和爱人相识、相爱的故事，做成了一座能走进去的小镇。','The story of how my partner and I met and fell in love, told through a town you can walk into.'), 'p');
    let currentDoor;
    const walk = (door) => {
      currentDoor = door;
      const rect = door.getBoundingClientRect();
      const x = (rect.left + rect.width / 2) / innerWidth * 100;
      guest(x, rect.bottom / innerHeight * 100, 'stand', Math.max(44,world.clientHeight*.135));
    };
    let entering = false, arrival;
    const versions = [
      [t('2D 版','2D edition'), t('最初的版本 · 2026.5–12','Original · May–Dec 2026')],
      [t('毛毡版','Felt edition'), t('新版本 · 制作中','New · In progress')]
    ];
    versions.forEach(([name, sub], i) => {
      const door = button(world, 'pw-door pw-door-' + i, '', () => {
        if (entering || active()) return;
        entering = true; walk(door);
        arrival = setTimeout(() => {
          entering = false;
          const m = layer('detail', door, name, t('←　回到镇口','←　Back to the gates'), () => walk(door));
          const wrap = el(m.node,'pw-twirl');
          const slides = button(wrap,'pw-gallery','',null);
          const side = el(wrap, 'pw-story');
          el(side,'pw-number', t('苏七镇奇缘','Suqi Town'));
          el(side,'',name,'h2');
          el(side,'',i
            ? t('还是同一个故事。沿着 2D 版的工作流程改造，三天做完了毛毡版。现在还在收尾。','The same story, remade in felt. Adapting my 2D workflow let me make this version in three days. I’m working on the finishing touches.')
            : t('我把和爱人相识、相爱的故事做成了苏七镇。这是小镇最初的样子。2026 年 5 月到 12 月，我一个人从零开始做。','I built Suqi Town to tell the story of how my partner and I fell in love. This is its earliest form. From May to December 2026, I built it on my own, from scratch.'),'p');
          if (i) {
            slides.disabled = true;
            slides.classList.add('pw-felt');
            named(slides,t('毛毡镇口','The felt gate'));
            el(side,'pw-number',t('制作中','In progress'));
          } else {
            const frames = ['opening','harbour','letter'].map((suffix,n) =>
              picture(slides, '', 'assets/suqi-' + suffix + '.webp', t('小镇画面 ','Town still ') + (n+1)));
            const dots = el(slides,'pw-dots');
            const ticks = frames.map(() => el(dots, '', '', 'i'));
            let index = 0, timer;
            function still(n) {
              index = n % frames.length;
              frames.forEach((frame,k) => {
                frame.classList.toggle('pw-visible', k === index);
                ticks[k].classList.toggle('pw-visible', k === index);
              });
            }
            function auto() {
              clearInterval(timer);
              if (!reduced) timer = setInterval(() => still(index + 1), 3400);
            }
            named(slides,t('下一张游戏画面','Next game still'));
            slides.onclick = () => {still(index + 1); auto();};
            still(0); auto();
            const play = button(side, 'pw-go', t('开始试玩　↗','Play　↗'), () => {
              clearInterval(timer);
              const session = layer('game pw-suqi', play, name, t('←　退出试玩','←　Leave game'), auto);
              game(session, api, false);
            });
            qrButton(side, t, gameURLs[0]);
            m.dispose = () => clearInterval(timer);
          }
          m.expand(wrap);
        }, reduced ? 0 : 450);
      });
      door.onpointerenter = () => { if (!entering && !active()) walk(door); };
      door.onfocus = door.onpointerenter;
      const label = el(door,'pw-plaque');
      el(label,'',name,'strong'); el(label,'',sub,'small');
    });
    const locate = () => currentDoor ? walk(currentDoor) : guest(41, world.getBoundingClientRect().bottom / innerHeight * 100 - world.clientHeight / innerHeight * 10, 'stand', Math.max(44,world.clientHeight*.135));
    const resize = new ResizeObserver(locate);
    resize.observe(base);
    locate();
    return () => { resize.disconnect(); clearTimeout(arrival); clean(); };
  }

  function race(host, api) {
    const { t, reduced, guest } = api;
    const {base, layer, clean, active} = room(host, api, 'race');
    const world = el(base, 'pw-race-paint');
    const info = el(base, 'pw-intro');
    const dialogue = el(info, '', t('落日飞车','Sunset Rally'), 'h2');
    const intro = el(info, '', t('阿鱼在等你。沙发上还有一个空位。','Ayu is waiting for you. There’s a seat on the sofa.'), 'p');
    const tv = button(world, 'pw-tv', '', sit);
    named(tv, t('坐下玩落日飞车','Sit down to play Sunset Rally'));
    ['start','title','garage'].map((suffix, i) => {
      const img = picture(tv, '', 'assets/rally-' + suffix + '.webp');
      img.style.animationDelay = (i * 4 - .9) + 's';
      return img;
    });
    const ayu = api.figure('sit');
    ayu.classList.add('pw-ayu');
    world.append(ayu);
    const seat = button(world, 'pw-seat', '', sit);
    named(seat, t('坐在阿鱼旁边','Take the seat next to Ayu'));
    const seatedMark = el(world, 'pw-mark');
    const start = button(base, 'pw-sit pw-go', t('走过去坐下　→','Take a seat　→'), sit);
    el(base,'pw-credit', t('游戏改编自 Dustline Rally。','Game adapted from Dustline Rally.'));
    let seated = false, walking, ready;
    function toSeat(pose) {
      const rect = (pose === 'sit' ? seatedMark : seat).getBoundingClientRect();
      guest(100 * (rect.left + rect.width / 2) / innerWidth, rect.bottom / innerHeight * 100, pose, world.clientHeight * .182);
    }
    const idleTitle = dialogue.textContent, idleText = intro.textContent;
    function up() {
      seated = false;
      base.classList.remove('pw-seated');
      guest(9, (world.getBoundingClientRect().bottom - world.clientHeight*.108) / innerHeight * 100, 'stand', world.clientHeight*.178);
      dialogue.textContent = idleTitle; intro.textContent = idleText;
    }
    function sit() {
      if (seated || active()) return;
      seated = true;
      base.classList.add('pw-seated');
      toSeat('stand');
      walking = setTimeout(() => {
        toSeat('sit');
        dialogue.textContent = t('「来，这把你开。」','“Your turn to drive.”');
        intro.textContent = t('阿鱼把手柄递了过来。','Ayu hands you a controller.');
        ready = setTimeout(() => {
          const session = layer('game pw-rally', tv, idleTitle, t('←　回沙发','←　Sofa'), up);
          game(session, api, true);
        }, reduced ? 640 : 1120);
      }, reduced ? 0 : 620);
    }
    const memories = [
      [t('良鱼','Liangyu'), t('良鱼 · 100 级血精灵冰霜法师','Liangyu · Level 100 Blood Elf Frost Mage'),
        t('服务器：天空之墙\n头衔：破碎世界的守护者\n用了十多年的名字，「阿鱼」的鱼就是从这里来的。它还有一只宠物，叫「彗星来的那一夜」。','Realm — Skywall\nTitle — Defender of a Shattered World\nI’ve used this name for over a decade. The “yu” in Ayu comes from here. The character even has a pet called “The Night the Comet Came.”')],
      ['Sumida', t('Sumida · 100 级亡灵战士','Sumida · Level 100 Undead Warrior'),
        t('服务器：天空之墙\n公会：风阔雪厚一壶浪荡天涯难入喉（会长）\n第一个角色是一个绿皮兽人战士，名字就叫 Sumida，后来换成了亡灵。','Realm — Skywall\nGuild leader of 风阔雪厚一壶浪荡天涯难入喉\nMy very first character, Sumida, was a green-skinned Orc Warrior. I later switched to Undead.')],
      [t('备忘录','Memo'), t('2016 年 6 月 10 日 · 阿鱼的备忘录','10 June 2016 · A note by Ayu'),
        t('「魔兽没老，只是我们都还有更重要的事情，必须先下线了。」','“Warcraft hasn’t grown old. We all just have more important things to do, so we have to log off for now.”')]
    ];
    const shelf = el(world, 'pw-mementos');
    const index = el(base, 'pw-mementos-index');
    memories.forEach(([name, title, words], i) => {
      const card = button(shelf, '', '', () => {
        if (seated || active()) return;
        const m = layer('memory', card, title, t('←　回到游戏房','←　Back to game room'), null, true);
        const page = el(m.node, 'pw-page');
        el(page, 'pw-number', t('魔兽世界　/　阿鱼的角色卡','World of Warcraft　/　Ayu’s keepsakes'));
        el(page, '', title, 'h2');
        el(page, '', words, 'p');
        button(page, 'pw-go', t('放回架子','Put back'), m.close);
        m.expand(page);
      });
      named(card, title);
      button(index, '', i === 2 ? t('2016 备忘录','2016 memo') : name, () => card.click());
      el(card,'', ['◇','✧','2016'][i], 'span');
      el(card,'',name, 'small');
    });
    up();
    const resize = new ResizeObserver(() => { if (!seated) up(); else toSeat('sit'); });
    resize.observe(base);
    return () => { resize.disconnect(); clearTimeout(walking); clearTimeout(ready); clean(); };
  }
  const rooms = window.AyuRooms ||= {};
  rooms[1] = cinema;
  rooms[2] = town;
  rooms[3] = race;
})();
