(() => {
  'use strict';
  const email = 'kayra.ayu001@gmail.com';
  const contacts = t => [
    [email, 'mailto:' + email],
    ['X', 'https://x.com/kayra_au'],
    [t('小红书', 'Xiaohongshu'), 'https://xhslink.com/o/2OR4x47KvOW'],
    [t('抖音', 'Douyin'), 'https://v.douyin.com/_5AbQEBVcCA/']
  ].map(([label, url], i) =>
    `<a href="${url}" ${i ? 'target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`
  ).join('');
  const songs = [
    ['我是一只鱼', '落日飞车', 176], ['Silent Day', '便利商店', 231],
    ['水星记', '郭顶', 179], ['吴哥窟', '吴雨霏', 177], ['My Jinji', '落日飞车', 153],
    ['爱人错过', '告五人', 152], ['唯一', '告五人', 143], ['你在终点等我', '王菲', 137],
    ['鱼', '怕胖团'], ['Sunny', 'Boney M.']
  ];
  const add = (parent, tag, cls, text) => {
    const node = document.createElement(tag);
    node.className = cls;
    if (tag === 'button') node.type = 'button';
    if (text) node.textContent = text;
    parent.append(node);
    return node;
  };

  // Each sheet owns its focus, scrolling and close action, including in the shore scene.
  function openSheet({ t }, kind, title, content) {
    const previous = document.querySelector('dialog.hr-paper[open]');
    previous?.close();
    const d = add(document.body, 'dialog', 'hr-paper hr-' + kind);
    d.setAttribute('aria-label', title);
    d.innerHTML = `
      <button class="hr-close" type="button" aria-label="${t('合上', 'Close')}" autofocus>
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2Q10 10 16 16M15.5 2Q6 11 2 16" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round"/></svg>
      </button>
      <div class="hr-page">
        <h2>${title}</h2>
        ${content}
      </div>`;
    d.querySelector('.hr-close').onclick = () => d.close();
    d.onpointerdown = e => {
      if (e.target !== d) return;
      const box = d.getBoundingClientRect();
      if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) d.close();
    };
    d.addEventListener('close', () => d.remove(), {once:true});
    d.showModal();
    return d;
  }

  window.ayuCard = function card(api) {
    const { t } = api;
    const details = [
      [t('做过', 'Work'),
        t('大疆（RoboMaster 直播、疆小猫）、日本和中东的海外直播、Trip.com 国际车票、音乐软件。现在在一家新成立的心理健康公司做产品负责人，项目在和三甲医院合作，和大学联合做普测。',
          'I worked on RoboMaster live streams and Jiang Xiaomao at DJI, live streaming in Japan and the Middle East, international rail tickets at Trip.com, and music software. I now lead product at a mental health startup. We work with a top-tier hospital and run screenings with a university.')],
      [t('作品', 'Projects'),
        t('阿鱼和小克（40 集 AI 短片）、苏七镇奇缘（游戏）、落日飞车（网页赛车）。',
          'Ayu & Xiaoke (40 AI shorts), Suqi Town (a game) and Sunset Rally (browser racing).')],
      [t('在找', 'Looking for'),
        t('我在找认真做研究的心理健康团队。研究证明什么有效，我负责让人愿意用、愿意回来。我想找的是能一起定方向、一起负责的位置，不是一次外包。',
          'I want to join a mental health team that takes research seriously. Once the evidence shows what works, my job is to make it something people want to use and return to. I want to share the decisions and responsibility beyond a single contract.')],
      [t('深造', 'Research'),
        t('未来几年，我希望继续深造，把「怎么让人愿意留在一段心理干预里」当成研究问题来做。目标在英国和美国（院校待填）。',
          'I plan to study what keeps people engaged in a psychological intervention. I’m looking at the UK and the US. Universities to be confirmed.')],
      [t('学术', 'Academics'),
        t('专业第一 · 985 重点 · GPA 3.8 · 现任职学校 QS 33。涉及隐私，想了解可以私聊。',
          'Top of my major at a Project 985 university. GPA 3.8. My current institution ranks 33rd in QS. Please ask me privately for details.')],
      [t('在哪', 'Based in'), t('常在香港、悉尼、上海，支持远程。', 'Hong Kong, Sydney and Shanghai. Open to remote work.')],
      [t('联系', 'Contact'), `<div class="hr-contacts">${contacts(t)}</div>`]
    ];
    const d = openSheet(api, 'card', t('阿鱼', 'Ayu'), `
      <p class="hr-role">${t('产品经理，2017 年起一直做产品', 'Product manager since 2017')}</p>
      <p class="hr-quote">${t('「我把没人愿意碰的功能，做成人愿意靠近的东西。」', '“I turn features nobody wants to touch into things people want to come closer to.”')}</p>
      <dl>${details.map(([title, text]) => `<dt>${title}</dt><dd>${text}</dd>`).join('')}</dl>
      <div class="hr-signoff"><i>Make the world just a little better.</i>
        <button type="button" class="hr-ink">${t('给阿鱼写信', 'Write to Ayu')} ↗</button></div>`);
    d.querySelector('.hr-ink').onclick = () => window.ayuLetter(api);
    d.querySelector('h2').prepend(api.figure('stand'));
    return d;
  };

  function playlist(api) {
    const { t } = api;
    return openSheet(api, 'vinyl', t('阿鱼常听的歌', 'On Ayu’s turntable'), `
      <p class="hr-sub">${t('右边是我听过的次数。点歌名，去网易云音乐听。', 'Plays are on the right. Open a song in NetEase Cloud Music.')}</p>
      <ol>${songs.map(([name, artist, count], i) => `
        <li><a href="https://music.163.com/#/search/m/?s=${encodeURIComponent(name+' '+artist)}&amp;type=1"
          target="_blank" rel="noopener noreferrer">
          <small>${String(i + 1).padStart(2, '0')}</small>
          <strong>${name}</strong><span>${artist}</span>
          <small>${count ? count + t(' 次', '') : ''}</small>
          <span aria-hidden="true">↗</span>
        </a></li>`).join('')}
      </ol>`);
  }

  // Draft lives only in this document. A pending request survives closing the paper.
  const draft = {message:'', contact:'', reason:-1, pending:false, status:''};
  let renderDraft;
  async function deliver(url, body) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    draft.pending = true;
    draft.status = 'sending';
    renderDraft?.();
    try {
      const response = await fetch(url, {
        method:'POST', credentials:'omit', redirect:'error', referrerPolicy:'no-referrer',
        headers:{'Content-Type':'application/json'}, signal:controller.signal, body:JSON.stringify(body)
      });
      if (response.status === 429) draft.status = 'rate';
      else if (response.ok && (await response.json())?.ok === true) {
        Object.assign(draft, {message:'', contact:'', reason:-1, status:'sent'});
      } else draft.status = 'failed';
    } catch {
      draft.status = 'failed';
    } finally {
      clearTimeout(timer);
      draft.pending = false;
      renderDraft?.();
    }
  }

  window.ayuLetter = function letter(api) {
    const { t } = api;
    const canSend = location.origin === 'https://ayu.thinkinggyro.com' && !!api.messageURL;
    const choices = [
      t('想一起做点什么', 'Let’s work together'),
      t('有个想法想做出来', 'I have an idea to build'),
      t('我是老师，想了解研究意向', 'I teach and would like to discuss research')
    ];
    const feedback = {
      sending:t('正在寄信…', 'Sending…'),
      sent:t('信已寄出。谢谢你来海底看我。', 'Sent. Thanks for visiting me under the sea.'),
      rate:t('寄得太频繁了，信还在这里。请到小红书或抖音私信我。', 'Too many letters. Your draft is safe. Please message me on Xiaohongshu or Douyin.'),
      failed:t('未能确认寄达，已保留草稿。可以稍后再试，或复制后发私信。', 'Delivery unconfirmed. Your draft is safe. Try again later or send a copy by direct message.'),
      copied:t('已复制，粘贴到邮件或私信里就能发给我。', 'Copied. Paste into an email or a direct message.'),
      select:t('请复制选中的信件，粘贴到邮件或私信里发送。', 'Copy this selection into your email or direct message.')
    };
    if (!draft.pending && ['sent', 'copied', 'select'].includes(draft.status)) draft.status = '';
    const d = openSheet(api, 'letter', t('给阿鱼写信', 'A letter to Ayu'), `
      <form autocomplete="off">
        <fieldset><legend>${t('想聊些什么？', 'What’s on your mind?')}</legend>
          ${choices.map(s => `<button type="button" aria-pressed="false">${s}</button>`).join('')}
        </fieldset>
        <label>${t('想说的话', 'Your message')}<textarea name="message" rows="4" required></textarea></label>
        <label class="hr-reply">${t('回信方式（选填）', 'Reply to (optional)')}<input name="contact" type="text"></label>
        <input type="text" name="website" hidden tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="hr-send">
          <button type="submit" class="hr-ink">${canSend ? t('寄出', 'Send') : t('复制这封信', 'Copy letter')} ↗</button>
          <button type="button" class="hr-copy" hidden>${t('复制这封信', 'Copy letter')}</button>
          ${canSend ? '' : `<small>${t('本地预览无法寄信，可以复制后发给我。', 'Preview only. Please copy the letter and message me directly.')}</small>`}
        </div>
        <p role="status" tabindex="-1"></p>
        <textarea class="hr-manual" aria-label="${t('完整信件', 'Full letter')}" readonly hidden></textarea>
      </form>
      <div class="hr-contacts">${contacts(t)}</div>`);
    const form = d.querySelector('form');
    const {message, contact, website} = form.elements;
    const purposes = [...form.querySelectorAll('fieldset button')];
    const submit = form.querySelector('[type="submit"]');
    const copy = form.querySelector('.hr-copy');
    const manual = form.querySelector('.hr-manual');
    const sync = () => {
      message.value = draft.message;
      contact.value = draft.contact;
      message.readOnly = contact.readOnly = submit.disabled = draft.pending;
      copy.hidden = !canSend || draft.pending || draft.status === 'sent';
      manual.hidden = draft.status !== 'select';
      purposes.forEach((b, i) => {
        b.disabled = draft.pending;
        b.setAttribute('aria-pressed', String(i === draft.reason));
      });
      const status = form.querySelector('[role="status"]');
      status.textContent = feedback[draft.status] || '';
      if (draft.status === 'sent') status.focus();
    };
    renderDraft = sync;
    sync();
    d.addEventListener('close', () => { if (renderDraft === sync) renderDraft = null; }, {once:true});
    form.oninput = () => {
      draft.message = message.value;
      draft.contact = contact.value;
      draft.status = '';
      message.setCustomValidity('');
      manual.hidden = true;
      copy.hidden = !canSend;
      form.querySelector('[role="status"]').textContent = '';
    };
    purposes.forEach((b, i) => {
      b.onclick = () => {
        draft.reason = draft.reason === i ? -1 : i;
        draft.status = '';
        sync();
      };
    });
    const build = () => {
      if (website.value || draft.pending) return;
      message.setCustomValidity(message.value.trim() ? '' : t('请写下想说的话。', 'Please write a message.'));
      if (!form.reportValidity()) return;
      const prefix = draft.reason < 0 ? '' : choices[draft.reason] + '\n\n';
      return {
        message:prefix + message.value.trim(), contact:contact.value.trim(),
        lang:api.en ? 'en' : 'zh', elapsed:Math.round(performance.now()), website:''
      };
    };
    copy.onclick = async () => {
      const payload = build();
      if (!payload) return;
      const text = payload.message + (payload.contact ? '\n\n' + payload.contact : '');
      try {
        await navigator.clipboard.writeText(text);
        draft.status = 'copied';
        sync();
      } catch {
        if (!d.open) return;
        draft.status = 'select';
        manual.value = text;
        sync();
        manual.focus();
        manual.select();
      }
    };
    form.onsubmit = e => {
      e.preventDefault();
      if (!canSend) return copy.onclick();
      const payload = build();
      if (payload) deliver(api.messageURL, payload);
    };
    return d;
  };

  // Coordinates are in the illustration's native 1672 x 941 space.
  const W = 1672, H = 941;
  const px = x => (100*x/W) + '%';
  const py = y => (100*y/H) + '%';
  const limit = (a, min, max) => Math.max(min, Math.min(max, a));
  const rooms = window.AyuRooms ||= {};
  rooms[6] = function hearth(host, api) {
    const {t, reduced} = api;
    const room = add(host, 'section', 'hr-house');
    room.setAttribute('aria-label', t('阿鱼的房间', 'Ayu’s room'));
    const scene = add(room, 'div', 'hr-scene');
    const art = add(scene, 'div', 'hr-art');
    const bg = add(art, 'img', 'hr-room');
    bg.src = 'assets/room.webp';
    bg.alt = t('月光照进屋里，窗边的椅子上搭着一条毯子。', 'Moonlight streams into the room. A blanket hangs over a chair by the window.');
    bg.draggable = false;
    const weather = add(art, 'div', 'hr-weather');
    weather.setAttribute('aria-hidden','true');
    for(let i=0;i<18;i++) {
      const speck = add(weather, 'i', '');
      speck.style.cssText = `left:${(i*43)%96}%;top:${(i*69)%95}%;animation-delay:-${i*.73}s;animation-duration:${6+i%7}s`;
    }
    const screen = add(art, 'div', 'hr-glass');
    screen.setAttribute('aria-hidden','true');
    const light = add(art, 'div', 'hr-beam');
    light.setAttribute('aria-hidden', 'true');
    const subtitle = add(room, 'p', 'hr-caption');
    subtitle.setAttribute('role','status');
    const actions = add(room, 'div', 'hr-actions');
    const letter = add(actions, 'button', 'hr-write');
    letter.innerHTML = `<svg width="26" height="19" viewBox="0 0 26 19" aria-hidden="true"><path d="M1 2L24.5 1.25 25 16.5 1.4 17ZM2 3Q7 7 13 10L24 2.5M1.8 16L10 9M24 16L15 9" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/></svg>${t('给阿鱼写信', 'Write to Ayu')}`;
    letter.onclick = () => window.ayuLetter(api);
    add(actions, 'button', 'hr-rise', t('回海面 ↑', 'Surface ↑')).onclick = () => api.surface();

    let resetCaption, lockedUntil=0, raf, last = 0, time = 0, phase = -.47, dash = 0, pause = 0;
    let catState = 'sleep', changeAt = 7.2, lamp = true, season = 0, greetings = 0, fed = false;
    const intro = t('「你来啦。随便看，想听的歌都在唱片机旁边。」', '“Come on in. My favourite songs are by the turntable.”');
    function say(text, delay=6000) {
      clearTimeout(resetCaption);
      subtitle.textContent = text;
      if (delay) resetCaption = setTimeout(() => say(intro,0), delay);
    }
    say(intro, 0);
    const nav = add(room,'nav','hr-pan');
    nav.setAttribute('aria-label', t('看向房间一角', 'Look around'));
    const views = [t('书桌', 'Desk'),t('客厅', 'Lounge'),t('窗边', 'Window')].map((v, i) => {
      const b = add(nav, 'button', '', v);
      b.onclick = () => look(i);
      return b;
    });
    let zone = 1, scale = 1, left = 0, width = 0, top = 0, pan = false;
    function look(n) {
      zone = limit(n,0,2);
      views.forEach((b,i) => b.setAttribute('aria-pressed', String(i === zone)));
      left = (scene.clientWidth - width)*(pan ? zone*.5 : .5);
      art.style.left = left + 'px';
      const [x,y]=pan ? [[599,617],[694,623],[1088,617]][zone] : [694,623];
      api.guest(100*(left+x*scale)/host.clientWidth,100*(scene.offsetTop+top+y*scale)/host.clientHeight, 'stand', Math.max(26,119*scale));
    }
    const layout = () => {
      const w=scene.clientWidth, h=scene.clientHeight;
      if (!w || !h) return;
      pan = h/w > .85;
      nav.hidden = !pan;
      width = Math.min(pan ? w*1.95 : w, h*W/H);
      scale = width/W;
      top = (h - H*scale) * .5;
      art.style.width = width+'px';
      art.style.top = top+'px';
      look(zone);
    };
    const resize = new ResizeObserver(layout);
    resize.observe(scene);
    layout();
    let touch;
    scene.addEventListener('touchstart', e => {touch=e.touches[0];}, {passive:true});
    scene.addEventListener('touchend', e => {
      const end = e.changedTouches[0];
      if (pan && touch && Math.abs(end.clientX-touch.clientX)>36 && Math.abs(end.clientY-touch.clientY)<55) {
        look(zone+Math.sign(touch.clientX-end.clientX));
      }
      touch=null;
    }, {passive:true});

    const seasons = [
      t('春天。窗外飘过几片花瓣。', 'Spring. Petals drift past the window.'),
      t('夏天。海面上落满了光斑。', 'Summer. Flecks of light dance on the sea.'),
      t('秋天。一片叶子从窗前落下来。', 'Autumn. A leaf falls past the window.'),
      t('冬天。外面开始下雪了。', 'Winter. It’s starting to snow.')
    ];
    weather.dataset.season='0';
    const pin = (id, title, caption, x,y,w,h, use, kind='pin') => {
      const b = add(art, 'button', 'hr-thing hr-'+kind);
      b.dataset.item=id;
      b.setAttribute('aria-label',title);
      Object.assign(b.style,{left:px(x),top:py(y),width:px(w),height:py(h)});
      b.style.setProperty('--hr-seed', (x%13*-.38)+'s');
      add(b,'span','hr-tag',title);
      const lookAt = () => say(typeof caption === 'function' ? caption() : caption, 0);
      const forget = () => {
        clearTimeout(resetCaption);
        resetCaption = setTimeout(() => say(intro,0), 2500);
      };
      b.onpointerenter = e => { if (e.pointerType==='mouse' && performance.now()>lockedUntil) lookAt(); };
      b.onpointerleave = e => { if (e.pointerType==='mouse') forget(); };
      b.onfocus = () => {
        if (!b.matches(':focus-visible')) return;
        if (pan) {
          scene.scrollLeft=0;
          const where = parseFloat(b.style.left);
          if (where<30 || where>70 || left+where*width/100 < 26 || left+where*width/100 > scene.clientWidth-26) look(where<30?0:where>70?2:1);
        }
        lookAt();
      };
      b.onblur=forget;
      b.onclick=() => {
        window.seaMusic?.note?.(id.length%6);
        use();
      };
      return b;
    };
    pin('tv', t('电视', 'Television'), t('电视里放着阿鱼和小克的 40 集短片。', 'Watch the 40 Ayu and Xiaoke shorts.'),391,344,176,147, () => api.revisit(1));
    pin('vinyl', t('唱片机', 'Turntable'), t('阿鱼常听的十首歌。', 'Ten songs on Ayu’s playlist.'),554,339,152,110, () => playlist(api));
    pin('ship', t('小帆船', 'Sailboat'), t('坐上这只小船，回到苏七镇。', 'Sail back to Suqi Town.'),807,101,129,90, () => api.revisit(2));
    pin('books', t('书架', 'Bookshelf'), t('回书房，翻一翻书架上的经历、作品和在读的书。', 'Revisit the study for stories, work and books.'),818,263,258,230, () => api.revisit(4));
    pin('window', t('窗', 'Window'), t('点一下窗，换一个季节。', 'Touch the window to change the season.'),1294,191,245,240, () => {
      season = (season+1)%seasons.length;
      weather.dataset.season=season;
      say(seasons[season]);
    });
    pin('chair', t('窗边的椅子', 'Window seat'), t('窗边的椅子空着。', 'The seat by the window is free.'),1093,389,139,148, () => say(seasons[season]));
    const lampButton = pin('lamp', t('落地灯','Floor lamp'), t('开关落地灯。', 'Switch the lamp on or off.'),1530,377,130,160, () => {
      lamp=!lamp;
      lampButton.setAttribute('aria-pressed',String(lamp));
      room.classList.toggle('hr-night',!lamp);
      say(lamp?t('灯开了。','The light is on.'):t('灯关了。还看得见窗外的月亮。','The light is off. The moon is still there.'));
    });
    lampButton.setAttribute('aria-pressed','true');
    pin('sofa', t('沙发','Sofa'), t('坐下，再玩一局落日飞车。','Settle in for another round of Sunset Rally.'),1348,545,259,223, () => api.revisit(3));
    pin('mail', t('信箱','Mailbox'), t('写一封信，留给阿鱼。','Leave a letter for Ayu.'),257,608,94,139, () => window.ayuLetter(api));
    pin('desk', t('书桌','Desk'), t('桌上有一页阿鱼的名片。','Ayu’s card is on the desk.'),355,708,158,140, () => window.ayuCard(api));
    pin('map',t('地图','Map'),t('书桌旁的地图，记着我去过的地方。','A map of places I’ve visited.'),989,218,78,67,()=>api.revisit(4));
    pin('compass', t('指南针','Compass'), t('跟着指针，回到工具间。','Follow the needle back to the workshop.'),492,704,109,114, () => api.revisit(5));
    pin('nest',t('猫窝','Cat basket'),t('求求的窝。','Qiuqiu’s basket.'),1210,751,180,122,() => {
      fed=!fed;
      say(fed?t('你给求求添了水和猫粮。','You gave Qiuqiu fresh food and water.'):t('猫粮碗已经满了。','The bowl is full.'));
    });
    const hello = [
      t('「你好，我是阿鱼。谢谢你一路游下来。」','“I’m Ayu. Thank you for swimming all the way down.”'),
      t('「想聊的话，门边有信箱。」','“If you’d like to talk, there’s a mailbox by the door.”'),
      t('「柯基不咬人，就是见了鱼就追。」','“The corgi doesn’t bite. Just likes to chase fish.”')
    ];
    const owner = pin('ayu',t('阿鱼','Ayu'),t('「随便看，这里是我的书房，也是客厅。」','“Make yourself at home. This is my study and my living room.”'),936,603,105,138, () => say(hello[greetings++%hello.length]), 'actor');
    owner.append(api.figure('stand'));
    const actor = (b,x,y,states) => {
      const images = states.map(state => {
        const el = state==='fish' ? new Image() : api.figure(state);
        if (state==='fish') el.src='assets/fish.webp';
        el.alt=''; el.draggable=false;
        b.append(el);
        return el;
      });
      const a = {b,x,y,dir:1,images,frame:-1,hold:0};
      const hover = b.onpointerenter;
      const leave = b.onpointerleave;
      const use = b.onclick;
      b.onpointerenter=e=>{if(e.pointerType==='mouse')a.hold=time+.82;hover(e);};
      b.onpointerleave=e=>{a.hold=0;leave(e);};
      // Keep the greeting legible when a pet runs out from under the cursor.
      b.onclick=()=>{lockedUntil=performance.now()+2100;a.hold=0;use();};
      return a;
    };
    const dog = actor(pin('dog',t('喜多','Xiduo'),
      t('喜多，柯基。2020 年在深圳来到阿鱼家。','Xiduo, a corgi, joined Ayu in Shenzhen in 2020.'),
      618,672,137,95,() => {
        pause=time+2.4;
        say(t('你揉了揉喜多的头。它坐了一会儿，眼睛还盯着鱼。','You pat Xiduo’s head. The corgi sits still, eyes on the fish.'));
        if (reduced) paint();
      },'actor'),618,672,['dog','run','run2']);
    const cat = actor(pin('cat',t('求求','Qiuqiu'),
      t('求求，银虎斑美短。2016 年从成都抱回来，后来成了疆小猫的原型。','Qiuqiu, a silver tabby from Chengdu, joined Ayu in 2016 and inspired Jiang Xiaomao.'),
      1212,735,125,81,() => {
        if(catState!=='chase') {
          wake();
          say(t('求求醒了，伸了个懒腰，跳下来一起追鱼。','Qiuqiu stretches, jumps down and joins the chase.'));
        } else {
          catState='home';
          say(t('你摸了摸求求。它踱回窝里接着睡。','You stroke Qiuqiu. Back to the basket for a nap.'));
        }
        if(reduced) {
          cat.x=catState==='chase'?803:1212;
          cat.y=catState==='chase'?742:735;
          if(catState==='home')catState='sleep';
          paint();
        }
      },'actor'),1212,735,['sleep','cat','chase']);
    const fish = actor(pin('fish',t('红鱼','Red fish'),t('带你下来的红鱼也跟进了屋。','The fish that carried you here has followed you inside.'),
      692,423,171,81,() => {
        dash=time+2.1;
        say(t('红鱼一甩尾巴窜了出去，喜多追得更起劲了。','The fish darts away. Xiduo gives chase.'));
        if(reduced){fish.x=fish.x>746?633:880;fish.dir*=-1;paint();}
      },'fish'),692,423,['fish']);
    const fins = add(fish.b,'canvas','');
    fins.width=390;
    fins.height=224;
    const brush = reduced ? null : fins.getContext('2d');
    let painted=-1;
    // Retain the swimmer's curved spine and wave even at this much smaller size.
    function swim() {
      const image=fish.images[0];
      if(!brush || !image.naturalWidth || time-painted<.024) return;
      painted=time;
      image.hidden=true;
      const dx=260*Math.cos(phase), dy=84*Math.cos(2*phase+.17);
      const turn=Math.atan2(-dy,-dx);
      fins.style.transform='rotate('+turn+'rad)';
      const n=30, w=image.naturalWidth/n, side=dx>0?-1:1;
      let x=15,y=112;
      brush.resetTransform();
      brush.clearRect(0,0,fins.width,fins.height);
      for(let i=0;i<n;i++) {
        const u=i/n;
        const a=Math.max(0,u-.24)*.5*Math.sin(time*5+phase*1.2-6*u);
        const co=Math.cos(a), si=Math.sin(a);
        brush.setTransform(co,si,0,side,x,y);
        brush.drawImage(image,i*w,0,w,image.naturalHeight,0,-76,12.6,152);
        x+=12*co;
        y+=12*si;
      }
    }
    function wake(){catState='chase';changeAt=time+14.5;}
    function chase(a,x,y,speed,dt) {
      const dx=x-a.x,dy=y-a.y, distance=Math.hypot(dx,dy);
      const step=Math.min(distance*(1-Math.exp(-4*dt)),dt*speed);
      if(a.hold<=time && distance>1) {
        a.x+=dx/distance*step;
        a.y+=dy/distance*step;
        if(Math.abs(dx)>16) a.dir=Math.sign(dx);
      }
      return distance;
    }
    function update(dt) {
      time+=dt;
      if(fish.hold<=time) {
        phase+=dt*(dash>time?2.25:.79);
        const d=phase;
        const x=834+260*Math.sin(d);
        fish.x=x;
        fish.y=408+42*Math.sin(2*d+.17)+9*Math.sin(2.4*time);
        if(Math.abs(Math.cos(d))>.04)fish.dir=Math.cos(d)<0?1:-1;
      }
      dog.running = time>pause && chase(dog,fish.x,fish.y*.66+461,dash>time?374:230,dt)>17;
      if(catState==='sleep' && time>changeAt) wake();
      if(catState==='chase' && time>changeAt)catState='home';
      if(catState==='chase') cat.running = chase(cat,fish.x+35,fish.y*.66+526,226,dt)>22;
      if(catState==='home') {
        const distance = chase(cat,1212,735,178,dt);
        cat.running=distance>32;
        if(distance<3) {
          catState='sleep';
          changeAt=time+12;
        }
      }
    }
    function put(a,frame,hop=0) {
      if(a.frame!==frame) {
        a.images.forEach((image,i)=>image.hidden=i!==frame);
        a.frame=frame;
      }
      a.b.style.left=px(a.x);
      a.b.style.top=py(a.y-hop);
      a.b.style.setProperty('--hr-dir',a.dir);
    }
    function paint() {
      const dr=dog.running && dog.hold<=time;
      const cr=cat.running && cat.hold<=time && catState!=='sleep';
      put(dog,dr?1+Math.floor(time*8)%2:0,dr?Math.abs(Math.sin(time*13))*10:0);
      put(cat,catState==='sleep'?0:cr?2:1,cr?Math.abs(Math.sin(time*11))*12:0);
      put(fish,0);
      swim();
    }
    function animate(now) {
      if(!document.querySelector('dialog[open]')) {
        update(Math.min((now-(last||now))/1000,.06));
        paint();
      }
      last=now;
      raf=requestAnimationFrame(animate);
    }
    paint();
    if(!reduced)raf=requestAnimationFrame(animate);
    return () => {
      clearTimeout(resetCaption);
      cancelAnimationFrame(raf);
      resize.disconnect();
      document.querySelector('dialog.hr-paper[open]')?.close();
      room.remove();
    };
  };
})();
