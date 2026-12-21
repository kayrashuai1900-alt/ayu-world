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

  window.ayuCard = function card(api, focusResearch=false) {
    const { t } = api;
    const details = [
      [t('做过','Work'),
        t('大疆、斗鱼海外直播、携程、音乐软件。现在在香港做心理健康创业。',
          'DJI, Douyu’s international live streams, Trip.com and music software. Now building a mental health startup in Hong Kong.')],
      [t('作品','Projects'),
        t('<b>2 周 40 集</b>的 AI 短片、<b>8 个月</b>的苏七镇、<b>7 天</b>的落日飞车，还有你现在看的这个站。',
          '<b>40 AI shorts in 2 weeks</b>, Suqi Town in <b>8 months</b>, Sunset Rally in <b>7 days</b> and this site.')],
      [t('在找','Looking for'),
        t('认真做研究的心理健康团队。一个能一起定方向、一起负责的位置。',
          'A research-driven mental health team where I can help set the direction and share responsibility.')],
      [t('在哪', 'Based in'), t('常在香港、悉尼、上海，支持远程。', 'Hong Kong, Sydney and Shanghai. Open to remote work.')],
      [t('深造', 'Research'),
        t('未来几年，我希望继续深造，把「怎么让人愿意留在一段心理干预里」当成研究问题来做。目标在英国和美国。',
          'I plan to study what keeps people engaged in a psychological intervention. I’m looking at the UK and the US.')],
      [t('学术', 'Academics'),
        t('专业第一 · 985 重点 · GPA 3.8 · 现任职学校 QS 33。涉及隐私，想了解可以私聊。',
          'Top of my major at a Project 985 university. GPA 3.8. My current institution ranks 33rd in QS. Please ask me privately for details.')],
      [t('联系', 'Contact'), `<div class="hr-contacts">${contacts(t)}</div>`]
    ];
    const invitations = ['parting','idea','research'].map(id=>document.getElementById(id).textContent);
    const d = openSheet(api, 'card', t('阿鱼 · 产品经理，2017 年起一直做产品', 'Ayu · Product manager since 2017'), `
      <p class="hr-quote">${t('我把没人愿意碰的功能，做成人愿意靠近的东西。', 'I turn features nobody wants to touch into things people want to come closer to.')}</p>
      <dl>${details.map(([title, text], i) => `<div${i===4||i===5?' class="hr-research"':''}><dt>${title}</dt><dd>${text}</dd></div>`).join('')}</dl>
      <div class="hr-invitations">${invitations.map((line, i) => `<button type="button" data-letter="${i}">${line} <span aria-hidden="true">↗</span></button>`).join('')}</div>`);
    d.querySelector('h2').prepend(api.figure('stand'));
    d.querySelectorAll('[data-letter]').forEach((b,i) => {
      b.onclick=() => window.ayuLetter(api,i);
    });
    if(focusResearch){
      d.classList.add('hr-study');
      d.querySelector('.hr-research').scrollIntoView({block:'nearest'});
    }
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

  window.ayuLetter = function letter(api, reason, initialText='', initialContact='', placeholder='') {
    // A specific invitation can preselect a purpose, never submit or overwrite a draft.
    if(!draft.pending){
      if(Number.isInteger(reason) && reason>=0 && reason<3) draft.reason=reason;
      if(!draft.message) draft.message=initialText;
      if(!draft.contact) draft.contact=initialContact;
    }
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
    message.placeholder=placeholder;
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
    letter.onclick = () => { quiet(); window.ayuLetter(api); };
    add(actions, 'button', 'hr-rise', t('回海面 ↑', 'Surface ↑')).onclick = () => api.surface();

    let resetCaption, lockedUntil=0, raf, last = 0, time = 0, phase = -.47, dash = 0, pause = 1.1, stretchUntil=0;
    let catState = 'sleep', changeAt = 7.2, lamp = true, season = 0, fed = false;
    function say(text, delay=6000) {
      clearTimeout(resetCaption);
      subtitle.textContent=text;
      if(delay) resetCaption=setTimeout(()=>{ subtitle.textContent=''; },delay);
    }
    const nav = add(room,'nav','hr-pan');
    nav.setAttribute('aria-label', t('看向房间一角', 'Look around'));
    const views = [t('书桌', 'Desk'),t('客厅', 'Lounge'),t('窗边', 'Window')].map((v, i) => {
      const b = add(nav, 'button', '', v);
      b.onclick = () => { quiet(); say(''); look(i); };
      return b;
    });
    let zone = 1, scale = 1, left = 0, width = 0, top = 0, pan = false;
    function look(n) {
      zone = limit(n,0,2);
      views.forEach((b,i) => b.setAttribute('aria-pressed', String(i === zone)));
      left = (scene.clientWidth - width)*(pan ? zone*.5 : .5);
      art.style.left = left + 'px';
      scene.style.setProperty('--hr-x',(left+936*scale)+'px');
      scene.style.setProperty('--hr-y',(top+515*scale)+'px');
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
      if(reduced && sceneReady)paint();
    };
    let sceneReady=false;
    const resize = new ResizeObserver(layout);
    resize.observe(scene);
    layout();
    let touch;
    scene.addEventListener('touchstart', e => {touch=e.touches[0];}, {passive:true});
    scene.addEventListener('touchend', e => {
      const end = e.changedTouches[0];
      if (pan && touch && Math.abs(end.clientX-touch.clientX)>36 && Math.abs(end.clientY-touch.clientY)<55) {
        quiet(); say(''); look(zone+Math.sign(touch.clientX-end.clientX));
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
      const lookAt = () => {
        if(id==='ayu'||research)return;
        if(!speech.hidden){
          // Examine a keepsake without interrupting an answer or losing the choices.
          if(kind!=='pin'||answers.hidden)return;
          room.classList.add('hr-looking');
        }
        say(typeof caption === 'function' ? caption() : caption, 0);
        if(kind==='pin'){
          art.style.setProperty('--focus-x',px(x));
          art.style.setProperty('--focus-y',py(y));
          art.classList.add('hr-lit');
        }
      };
      const forget = () => {
        art.classList.remove('hr-lit');
        room.classList.remove('hr-looking');
        if(research||!speech.hidden||performance.now()<lockedUntil)return;
        clearTimeout(resetCaption);
        resetCaption=setTimeout(()=>say('',0),2500);
      };
      b.onpointerenter = e => { if (e.pointerType==='mouse' && performance.now()>lockedUntil) lookAt(); };
      b.onpointerleave = e => { if (e.pointerType==='mouse') forget(); };
      b.onfocus = () => {
        if (!b.matches(':focus-visible')) return;
        if (pan) {
          scene.scrollLeft=0;
          const where = parseFloat(b.style.left);
          if(where<30 || where>70 || left+where*width/100 < 26 || left+where*width/100 > scene.clientWidth-26){
            if(!research||id!=='desk')quiet();
            look(where<30?0:where>70?2:1);
          }
        }
        lookAt();
      };
      b.onblur=forget;
      b.onclick=() => {
        window.seaMusic?.note?.(id.length%6);
        const showResearch=research;
        quiet();
        art.classList.remove('hr-lit');
        say('');
        use(showResearch);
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
    const desk = pin('desk', t('书桌','Desk'), t('桌上有一页阿鱼的名片。','Ayu’s card is on the desk.'),355,708,158,140, highlight => window.ayuCard(api,highlight));
    pin('map',t('地图','Map'),t('书桌旁的地图，记着阿鱼去过的地方。','The map by the desk shows the places Ayu has visited.'),989,218,78,67,()=>api.revisit(4));
    pin('compass', t('指南针','Compass'), t('跟着指针，回到工具间。','Follow the needle back to the workshop.'),492,704,109,114, () => api.revisit(5));
    pin('nest',t('猫窝','Cat basket'),t('求求的窝。','Qiuqiu’s basket.'),1210,751,180,122,() => {
      fed=!fed;
      say(fed?t('你给求求添了水和猫粮。','You gave Qiuqiu fresh food and water.'):t('猫粮碗已经满了。','The bowl is full.'));
    });
    const greetings = {
      film:t('你看过放映厅啦？感觉怎么样？','You saw the films! What did you think?'),
      town:t('苏七镇你去了吗？那里的故事都是真的哦！','Did you visit Suqi Town? Every story there is true!'),
      race:t('赛车开得还不错哟！','You’re pretty good behind the wheel!'),
      study:t('看过我的经历，想再聊聊别的吗？','You’ve read my stories. What else would you like to talk about?'),
      tool:t('工具间的东西，随时可以找我更新哟！还想要别的，也可以告诉我～','You can always ask me to update a tool. Let me know if you need something else, too!')
    };
    const welcome = [
      t('Hi～欢迎你来，我的朋友！我是阿鱼。','Hi, welcome, my friend! I’m Ayu.'),
      greetings[api.lastAction?.()] || t('这么快就来啦！上面藏着好多小彩蛋，都看到了吗？','Already here! Did you find all the little surprises on your way down?'),
      t('你是怎么找到这儿的？','How did you find your way here?')
    ];
    const replies = [
      [t('想找你一起做点什么','Let’s work together'),
       t('那太好了。我喜欢和人一起做事，一起变强。说说你在做什么？','That’s great! I love working and growing together. Tell me what you’re doing.')],
      [t('有个想法想做出来','I have an idea to build'),
       t('说来听听。我擅长的，是把没人愿意碰的功能，做成人愿意靠近的东西。','Tell me about it. I turn features nobody wants to touch into things people want to come closer to.')],
      [t('我是老师','I teach'),
       t('老师好。我的研究意向和一页名片在书桌上，也可以直接写信给我。','Hello! My research interests and a short profile are on the desk. You can also write to me directly.')],
      [t('就是路过','Just passing through'),
       t('随便坐。喜多不咬人，就是见了鱼就追。','Make yourself at home. Xiduo doesn’t bite. He just can’t resist chasing fish.')]
    ];
    const speech = add(scene,'button','hr-speech');
    const line = add(speech,'span','');
    line.setAttribute('aria-live','polite');
    const answers = add(room,'div','hr-answers');
    answers.setAttribute('role','group');
    answers.setAttribute('aria-label',welcome[2]);
    const owner = pin('ayu',t('阿鱼','Ayu'),welcome[0],936,603,105,138, () => greet(2), 'actor');
    owner.append(api.figure('stand'),api.figure('welcome'));
    let conversation, research=false;
    function quiet(){
      clearTimeout(conversation);
      speech.hidden=true;
      answers.hidden=true;
      room.classList.remove('hr-waving','hr-asking','hr-teacher','hr-looking');
      research=false;
    }
    function speak(text,next,delay){
      clearTimeout(conversation);
      clearTimeout(resetCaption);
      subtitle.textContent='';
      speech.hidden=false;
      speech.classList.toggle('hr-next',!!next);
      speech.onclick=next || quiet;
      line.textContent=text;
      if(delay)conversation=setTimeout(next||quiet,delay);
    }
    function greet(step){
      const keyboard=speech.matches(':focus-visible')||owner.matches(':focus-visible');
      quiet();
      if(pan && zone!==1)look(1);
      room.classList.toggle('hr-waving',step===0);
      if(step===2){
        room.classList.add('hr-asking');
        answers.hidden=false;
        speak(welcome[step],null);
        if(keyboard)answers.firstElementChild.focus({preventScroll:true});
      }else{
        speak(welcome[step],()=>greet(step+1),step===0?3400:3800);
        if(keyboard)speech.focus({preventScroll:true});
      }
    }
    function answer(index,keyboard){
      quiet();
      window.seaMusic?.note?.(index+1);
      const response=replies[index][1];
      if(index===2){
        research=true;
        look(0);
        room.classList.add('hr-teacher');
        say(response,10000);
        if(keyboard)desk.focus({preventScroll:true});
        return;
      }
      if(index===3){speak(response,null,5100);if(keyboard)owner.focus({preventScroll:true});return;}
      const write=()=>{
        quiet();
        owner.focus({preventScroll:true});
        window.ayuLetter(api,index);
      };
      speak(response,write,index===0?2400:2800);
      if(keyboard)speech.focus({preventScroll:true});
    }
    replies.forEach(([label],index)=>{
      const b=add(answers,'button','',label);
      b.onclick=e=>answer(index,e.detail===0);
    });
    greet(0);
    const actor = (b,x,y,states) => {
      const body=states[0]==='fish'?b:add(b,'span','hr-pose');
      const images = states.map(state => {
        const el = state==='fish' ? new Image() : api.figure(state);
        if (state==='fish') el.src='assets/fish.webp';
        el.alt=''; el.draggable=false;
        body.append(el);
        return el;
      });
      const a = {b,body,x,y,startX:x,startY:y,dir:1,images,hold:0,vx:0,vy:0,run:0,stride:0,sleep:1};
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
    fish.level=281;
    fish.y=fish.level+42*Math.sin(2*phase+.17);
    const fins = add(fish.b,'canvas','');
    fins.width=390;
    fins.height=224;
    const brush = reduced ? null : fins.getContext('2d');
    let painted=-1;
    // Retain the swimmer's curved spine and wave even at this much smaller size.
    function swim() {
      const image=fish.images[0];
      if(!brush || !image.naturalWidth || time-painted<.013) return;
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
    function wake(){catState='chase';changeAt=time+14.5;stretchUntil=reduced?0:time+.7;}
    // Ease the pets into a run, brake before changing direction and follow
    // the distance actually travelled, so a slow step never races the paws.
    function follow(a,x,y,speed,dt,rest){
      const dx=x-a.x,dy=y-a.y,distance=Math.hypot(dx,dy);
      const k=rest||a.hold>time?0:Math.min(4.6,speed/Math.max(distance,1));
      const response=1-Math.exp(-dt*(k?8.2:15));
      a.vx+=(dx*k-a.vx)*response;
      a.vy+=(dy*k-a.vy)*response;
      a.x+=dt*a.vx;
      a.y+=dt*a.vy;
      const pace=Math.hypot(a.vx,a.vy);
      a.stride+=dt*pace*(a===dog?.071:.053);
      // Both lateral poses turn out of the seated pose, never mid-leap.
      const dir=Math.sign(a.vx)||a.dir;
      const turning=dir!==a.dir && Math.abs(a.vx)>8;
      if(turning && a.run<.06)a.dir=dir;
      const run=turning?0:limit((pace-21)/95,0,1);
      a.run+=(run-a.run)*(1-Math.exp(-dt*(turning?28:13)));
      return distance;
    }
    function update(dt) {
      time+=dt;
      if(fish.hold<=time) {
        phase+=dt*(dash>time?2.25:.79);
        fish.x=834+260*Math.sin(phase);
        const altitude=speech.hidden?408:281;
        fish.level+=(altitude-fish.level)*(1-Math.exp(-dt*3));
        fish.y=fish.level+42*Math.sin(2*phase+.17)+9*Math.sin(2.4*time);
        if(Math.abs(Math.cos(phase))>.04)fish.dir=Math.cos(phase)<0?1:-1;
      }
      const ground=719+19*Math.sin(2*phase+.17);
      follow(dog,Math.max(610,fish.x-33),ground,dash>time?374:230,dt,time<pause);
      if(catState==='sleep' && time>changeAt) wake();
      if(catState==='chase' && time>changeAt)catState='home';
      const chase=catState==='chase';
      const distance=follow(cat,chase?fish.x+38:1212,chase?ground+76:735,chase?226:178,dt,catState==='sleep'||time<stretchUntil);
      if(catState==='home' && distance<2 && Math.hypot(cat.vx,cat.vy)<8){
        catState='sleep';
        changeAt=time+12;
      }
      cat.sleep+=((catState==='sleep'?1:0)-cat.sleep)*(1-Math.exp(-dt*9));
    }
    function place(a){
      // Keep layout coordinates fixed and move the whole hit target with the actor.
      a.b.style.transform='translate3d('+((a.x-a.startX)*scale)+'px,'+((a.y-a.startY)*scale)+'px,0) translate(-50%,-50%)';
    }
    function pose(a){
      place(a);
      const pace=reduced?0:a.run,air=.5-.5*Math.cos(a.stride);
      // Hold a solid pose at either end of each step. Align the eyes as
      // the gait opens so the two drawings share one head in the overlap.
      const run=limit((pace-.29)/.42,0,1);
      const breath=reduced?0:(1-pace)*(1+Math.sin(time*(a===dog?3.6:2.4)))*.8;
      const jump=air*pace*(a===dog?11:14);
      const extension=limit((air-.34)*3.1,0,1);
      const sleeping=reduced?Number(catState==='sleep'):cat.sleep;
      const weights=a===dog?[1-run,run*(1-extension),run*extension]:
        [sleeping,(1-sleeping)*(1-run),(1-sleeping)*run];
      const lead=a.dir*pace*(a===dog?21:18);
      a.body.style.transform='translate('+lead+'%,'+(-jump-breath)+'%) rotate('+(pace*a.dir*Math.cos(a.stride+1.4)*4.5)+'deg)';
      a.images.forEach((image,i)=>{
        image.style.opacity=weights[i].toFixed(3);
        if(!i)return;
        const shift=a===dog?(i===1?19:26):(i===1?0:20);
        image.style.transform='scaleX('+a.dir+') translateX(-'+shift+'%)';
      });
    }
    function paint() {
      pose(dog);
      pose(cat);
      place(fish);
      fish.b.style.setProperty('--hr-dir',fish.dir);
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
    sceneReady=true;paint();
    if(!reduced)raf=requestAnimationFrame(animate);
    return () => {
      clearTimeout(resetCaption);
      clearTimeout(conversation);
      cancelAnimationFrame(raf);
      resize.disconnect();
      document.querySelector('dialog.hr-paper[open]')?.close();
      room.remove();
    };
  };
})();
