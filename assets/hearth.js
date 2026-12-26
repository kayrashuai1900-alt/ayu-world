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
    const invitations = ['parting','idea','research'].map(id=>document.getElementById(id).title);
    const d = openSheet(api, 'card', t('阿鱼','Ayu'), `
      <div class="hr-id">
        <div class="hr-id-portrait"><img src="assets/welcome.webp" alt="${t('阿鱼的形象','Ayu’s character')}"></div>
        <div>
          <span class="hr-id-role">${t('产品经理 · 2017 年至今','Product manager · since 2017')}</span>
          <p class="hr-quote">${t('我把没人愿意碰的功能，做成人愿意靠近的东西。', 'I turn features nobody wants to touch into things people want to come closer to.')}</p>
          <small>${t('在香港做心理健康创业。','Building a mental health startup in Hong Kong.')}</small>
        </div>
      </div>
      <div class="hr-evidence">
        <div><strong>2 <small>${t('周','weeks')}</small></strong><span>${t('40 集 AI 短片','40 AI shorts')}</span></div>
        <div><strong>8 <small>${t('个月','months')}</small></strong><span>${t('苏七镇','Suqi Town')}</span></div>
        <div><strong>7 <small>${t('天','days')}</small></strong><span>${t('落日飞车','Sunset Rally')}</span></div>
      </div>
      <dl>${details.filter((_,i)=>i!==1).map(([title, text], i) => `<div${i===3||i===4?' class="hr-research"':''}><dt>${title}</dt><dd>${text}</dd></div>`).join('')}</dl>
      <div class="hr-invitations">${invitations.map((line, i) => `<button type="button" data-letter="${i}">${line} <span aria-hidden="true">↗</span></button>`).join('')}</div>`);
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

  // The new painting uses the same 1672 × 941 coordinate space.
  const W = 1672, H = 941;
  const px = x => (100*x/W) + '%';
  const py = y => (100*y/H) + '%';
  const limit = (a, min, max) => Math.max(min, Math.min(max, a));
  const rooms = window.AyuRooms ||= {};
  rooms[6] = function hearth(host, api) {
    const {t, reduced} = api;
    const room = add(host, 'section', 'hr-house v5-hearth');
    room.setAttribute('aria-label', t('阿鱼的房间', 'Ayu’s room'));
    const scene = add(room, 'div', 'hr-scene');
    const art = add(scene, 'div', 'hr-art');
    const weather = add(art, 'div', 'hr-weather');
    weather.setAttribute('aria-hidden','true');
    for(let i=0;i<18;i++) {
      const speck = add(weather, 'i', '');
      speck.style.cssText = `left:${(i*43)%96}%;top:${(i*69)%95}%;animation-delay:-${i*.73}s;animation-duration:${6+i%7}s`;
    }
    const screen = add(art, 'div', 'hr-glass');
    screen.setAttribute('aria-hidden','true');
    for (const [kind,rect] of [['desk',[3,28,19,39]],['wall',[17,15,18,29]],['floor',[85,18,19,52]]]) {
      const light=add(art,'div','space-light hr-glow hr-glow-'+kind);
      Object.assign(light.style,{left:rect[0]+'%',top:rect[1]+'%',width:rect[2]+'%',height:rect[3]+'%'});
      light.setAttribute('aria-hidden','true');
    }
    const subtitle = add(room, 'p', 'hr-caption');
    subtitle.setAttribute('role','status');
    const actions = add(room, 'div', 'hr-actions');
    const letter = add(actions, 'button', 'hr-write',t('✉  给阿鱼写信', '✉  Write to Ayu'));
    letter.onclick = () => { quiet(); window.ayuLetter(api); };
    add(actions, 'button', 'hr-rise', t('回海面 ↑', 'Surface ↑')).onclick = () => api.surface();

    const dialogue = add(room, 'div', 'hr-dialogue');
    dialogue.hidden=true;
    const badge=add(dialogue,'div','hr-speaker');
    badge.append(api.figure('welcome'));
    add(badge,'strong','',t('阿鱼','Ayu'));
    const speech = add(dialogue, 'button', 'hr-speech');
    const line = add(speech, 'span', '');
    line.setAttribute('aria-live','polite');
    const answers = add(dialogue, 'div', 'hr-answers');
    answers.setAttribute('role','group');

    let resetCaption, conversation, welcomeTimer, raf, last=0, time=0, phase=-.47, dash=0, pause=1.1, stretchUntil=0, lockedUntil=0;
    let catState='sleep',changeAt=7.2,lamp=true,deskLamp=true,season=0,fed=false,research=false;
    let scale=1,sceneReady=false,choiceOrigin=null,mode='idle',guestPosition=[738,812];
    const nav=add(room,'nav','space-view-nav hr-pan');
    nav.setAttribute('aria-label',t('转身看看','Look around'));
    const stops=[
      [t('书桌','Desk'),.119],[t('电视','TV'),.345],[t('书架','Books'),.61],[t('窗边','Window'),.88]
    ];
    const views=stops.map(([label,x])=>{
      const b=add(nav,'button','',label);
      b.onclick=()=>{quiet();say('');camera.look(x);guestPosition=[W*x,812];placeVisitor(camera);};
      return b;
    });
    function placeVisitor(view) {
      if(!view.width)return;
      let [x,y]=guestPosition;
      const p=view.point(x/W,y/H);
      const safe=limit(p.x,room.clientWidth*.15,room.clientWidth*.85);
      api.guest(100*safe/room.clientWidth,100*limit(p.y,0,room.clientHeight*.91)/room.clientHeight,
        'stand', Math.max(38,115*view.scale));
    }
    const camera=window.AyuView(scene,art,{
      desktop:['home-v5.webp',W,H],x:.49,
      move(view){
        scale=view.scale;
        nav.hidden=view.width<scene.clientWidth*1.045;
        const closest=stops.reduce((best,item,i)=>Math.abs(item[1]-view.x)<Math.abs(stops[best][1]-view.x)?i:best,0);
        views.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===closest)));
        placeVisitor(view);
        if(sceneReady)paint();
      }
    });
    const seasons = [
      t('春天。窗外飘过几片花瓣。', 'Spring. Petals drift past the window.'),
      t('夏天。海面上落满了光斑。', 'Summer. Flecks of light dance on the sea.'),
      t('秋天。一片叶子从窗前落下来。', 'Autumn. A leaf falls past the window.'),
      t('冬天。外面开始下雪了。', 'Winter. It’s starting to snow.')
    ];
    weather.dataset.season='0';
    function say(text,delay=4200){
      clearTimeout(resetCaption);
      subtitle.textContent=text;
      if(delay)resetCaption=setTimeout(()=>subtitle.textContent='',delay);
    }
    function pin(id,title,caption,x,y,w,h,use,kind='pin') {
      const b=add(art,'button','hr-thing hr-'+kind);
      b.dataset.item=id;
      b.setAttribute('aria-label',title);
      Object.assign(b.style,{left:px(x),top:py(y),width:px(w),height:py(h)});
      b.style.setProperty('--cue-delay', (x%13*-.31)+'s');
      add(b,'span','hr-tag',title);
      if(kind==='pin'){
        b.classList.add('space-cue');
        add(b,'span','cue-glint').setAttribute('aria-hidden','true');
      }
      const examine=()=>{
        if(mode!=='idle'||research||performance.now()<lockedUntil)return;
        say(caption,0);
      };
      b.onpointerenter=e=>{if(e.pointerType==='mouse')examine();};
      b.onpointerleave=e=>{if(e.pointerType==='mouse'&&mode==='idle')say(caption,1200);};
      b.onfocus=()=>{if(b.matches(':focus-visible'))examine();};
      b.onblur=()=>{if(mode==='idle')say('',0);};
      b.onclick=()=>{
        const wasResearch=research;
        quiet();
        say('',0);
        window.seaMusic?.note?.(id.length%6);
        use(wasResearch,b);
      };
      return b;
    }
    function local(id,title,caption,rect,use){return pin(id,t(...title),t(...caption),...rect,use);}
    function passage(id,title,caption,rect,target,prompt) {
      return local(id,title,caption,rect,(_,button)=>askTravel(target,t(...prompt),button));
    }
    passage('tv',['电视','Television'],['阿鱼和小克的 40 集短片。','40 shorts by Ayu and Xiaoke.'],
      [562,375,205,152],1,['这是我和小克一起拍的迷你剧，要去放映厅看看吗？','Xiaoke and I made these shorts together. Visit the cinema?']);
    local('vinyl',['唱片机','Turntable'],['阿鱼常听的十首歌。','Ten songs on Ayu’s playlist.'],[747,425,148,84],()=>playlist(api));
    passage('ship',['小帆船','Sailboat'],['坐上这只小船，回到苏七镇。','Sail back to Suqi Town.'],
      [1006,349,111,82],2,['要不要一起回苏七镇看看？','Shall we go back to Suqi Town?']);
    passage('books',['书架','Bookshelf'],['回书房，翻一翻书架。','Visit the study and look through the shelves.'],
      [995,434,334,231],4,['想翻翻我的书和那些回忆吗？','Want to have a look through my books and memories?']);
    local('window',['四季的窗','Window'],['点一下窗，换一个季节。','Touch the window to change the season.'],[1424,280,237,250],()=>{
      season=(season+1)%seasons.length;weather.dataset.season=season;say(seasons[season]);
    });
    local('chair',['椅子','Chair'],['坐一会儿吧。','Have a seat.'],[173,552,160,193],()=>{
      guestPosition=[221,700];placeVisitor(camera);say(t('坐一会儿吧。','Make yourself at home.'));
    });
    const lampButton=local('lamp',['落地灯','Floor lamp'],['开关落地灯。','Switch the floor lamp on or off.'],[1604,424,110,236],()=>{
      lamp=!lamp;lampButton.setAttribute('aria-pressed',String(lamp));room.classList.toggle('hr-night',!lamp);
      say(lamp?t('灯开了。','The light is on.'):t('灯关了。还看得见窗外的月亮。','The light is off. The moon is still there.'));
    });
    lampButton.setAttribute('aria-pressed','true');
    const deskLight=local('desk-lamp',['台灯','Desk lamp'],['点亮书桌上的灯。','Light the desk.'],[173,333,93,116],()=>{
      deskLamp=!deskLamp;deskLight.setAttribute('aria-pressed',String(deskLamp));
      room.classList.toggle('desk-lamp-off',!deskLamp);
      say(deskLamp?t('台灯亮了。','The desk lamp is on.'):t('台灯熄了。','The desk lamp is off.'));
    });
    deskLight.setAttribute('aria-pressed','true');
    passage('sofa',['沙发','Sofa'],['坐下，再玩一局落日飞车。','Settle in for another round of Sunset Rally.'],
      [1425,557,334,213],3,['想去游戏厅一起玩一局吗？','Want to play a game together in the arcade?']);
    local('mail',['信箱','Mailbox'],['写一封信，留给阿鱼。','Leave a letter for Ayu.'],[170,403,76,100],()=>window.ayuLetter(api));
    local('desk',['书桌上的名片','Profile on the desk'],['桌上有一页阿鱼的名片。','Ayu’s card is on the desk.'],[241,446,121,74],highlight=>window.ayuCard(api,highlight));
    passage('map',['地图','Map'],['地图记着阿鱼去过的地方。','The map shows the places Ayu has visited.'],[257,297,127,119],4,
      ['地图上还有一些回忆，要去书房看看吗？','There are more memories on the study map. Want to see them?']);
    passage('compass',['指南针','Compass'],['跟着指针，回到工具间。','Follow the needle back to the workshop.'],[314,432,68,66],5,
      ['想看看我最近做的小工具吗？','Want to see the little tools I made?']);
    local('nest',['猫窝','Cat basket'],['求求的窝。','Qiuqiu’s basket.'],[1443,687,189,107],()=>{
      fed=!fed;say(fed?t('你给求求添了水和猫粮。','You gave Qiuqiu fresh food and water.'):t('猫粮碗已经满了。','The bowl is full.'));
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
    const owner=pin('ayu',t('阿鱼','Ayu'),welcome[0],866,625,148,217,()=>greet(0),'actor');
    owner.append(api.figure('stand'),api.figure('welcome'));
    function quiet() {
      clearTimeout(welcomeTimer);
      clearTimeout(conversation);
      dialogue.hidden=true;
      answers.replaceChildren();
      speech.disabled=false;
      speech.classList.remove('hr-next');
      room.classList.remove('hr-waving','hr-teacher','hr-asking','hr-deciding');
      choiceOrigin?.classList.remove('hr-selected');
      choiceOrigin=null;
      host.dismiss=null;
      research=false;
      mode='idle';
    }
    function show(text,next,delay) {
      clearTimeout(conversation);
      clearTimeout(resetCaption);
      subtitle.textContent='';
      dialogue.hidden=false;
      answers.replaceChildren();
      speech.disabled=!next;
      speech.classList.toggle('hr-next',!!next);
      speech.onclick=next||null;
      line.textContent=text;
      if(delay)conversation=setTimeout(next||quiet,delay);
      host.dismiss=quiet;
    }
    function choose(label,action) {
      const b=add(answers,'button','',label);
      b.onclick=action;
      return b;
    }
    function greet(step) {
      quiet();
      mode='greet';
      room.classList.toggle('hr-waving',step===0);
      if(step<2){
        show(welcome[step],()=>greet(step+1),step===0?3800:4400);
        return;
      }
      room.classList.add('hr-asking');
      show(welcome[step]);
      answers.setAttribute('aria-label',welcome[step]);
      replies.forEach(([label],index)=>choose(label,()=>answer(index)));
    }
    function answer(index) {
      quiet();
      window.seaMusic?.note?.(index+1);
      const response=replies[index][1];
      if(index===2){
        research=true;
        camera.look(.12);
        room.classList.add('hr-teacher');
        say(response,10000);
        return;
      }
      mode='reply';
      if(index===3){show(response,null,5000);return;}
      const write=()=>{quiet();window.ayuLetter(api,index);};
      show(response,write,3000);
    }
    function askTravel(index,text,button) {
      mode='travel';
      choiceOrigin=button;
      button.classList.add('hr-selected');
      room.classList.add('hr-deciding');
      show(text);
      answers.setAttribute('aria-label',text);
      const yes=choose(t('好呀，去看看 →','Let’s go →'),()=>{
        const origin=choiceOrigin;
        const box=origin.getBoundingClientRect();
        quiet();
        api.guest(100*(box.left+box.width/2)/room.clientWidth,85,'walk',Math.max(40,105*scale));
        api.revisit(index);
      });
      choose(t('先坐会儿','Stay a while'),()=>{
        const origin=choiceOrigin;quiet();origin?.focus({preventScroll:true});
      });
      host.dismiss=()=>{quiet();button.focus({preventScroll:true});};
      if(button.matches(':focus-visible'))yes.focus({preventScroll:true});
    }
    welcomeTimer=setTimeout(()=>greet(0),reduced?0:780);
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
      627,772,148,105,() => {
        pause=time+2.4;
        say(t('你揉了揉喜多的头。它坐了一会儿，眼睛还盯着鱼。','You pat Xiduo’s head. The corgi sits still, eyes on the fish.'));
        if (reduced) paint();
      },'actor'),627,772,['dog','run','run2']);
    const cat = actor(pin('cat',t('求求','Qiuqiu'),
      t('求求，银虎斑美短。2016 年从成都抱回来，后来成了疆小猫的原型。','Qiuqiu, a silver tabby from Chengdu, joined Ayu in 2016 and inspired Jiang Xiaomao.'),
      1442,682,136,87,() => {
        if(catState!=='chase') {
          wake();
          say(t('求求醒了，伸了个懒腰，跳下来一起追鱼。','Qiuqiu stretches, jumps down and joins the chase.'));
        } else {
          catState='home';
          say(t('你摸了摸求求。它踱回窝里接着睡。','You stroke Qiuqiu. Back to the basket for a nap.'));
        }
        if(reduced) {
          cat.x=catState==='chase'?803:1442;
          cat.y=catState==='chase'?786:682;
          if(catState==='home')catState='sleep';
          paint();
        }
      },'actor'),1442,682,['sleep','cat','chase']);
    const fish = actor(pin('fish',t('红鱼','Red fish'),t('带你下来的红鱼也跟进了屋。','The fish that carried you here has followed you inside.'),
      650,538,154,78,() => {
        dash=time+2.1;
        say(t('红鱼一甩尾巴窜了出去，喜多追得更起劲了。','The fish darts away. Xiduo gives chase.'));
        if(reduced){fish.x=fish.x>746?633:880;fish.dir*=-1;paint();}
      },'fish'),650,538,['fish']);
    fish.level=470;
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
      const dx=305*Math.cos(phase), dy=84*Math.cos(2*phase+.17);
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
        fish.x=835+305*Math.sin(phase);
        const altitude=dialogue.hidden?525:470;
        fish.level+=(altitude-fish.level)*(1-Math.exp(-dt*3));
        fish.y=fish.level+42*Math.sin(2*phase+.17)+9*Math.sin(2.4*time);
        if(Math.abs(Math.cos(phase))>.04)fish.dir=Math.cos(phase)<0?1:-1;
      }
      const ground=772+19*Math.sin(2*phase+.17);
      follow(dog,Math.max(475,fish.x-33),ground,dash>time?374:230,dt,time<pause);
      if(catState==='sleep' && time>changeAt) wake();
      if(catState==='chase' && time>changeAt)catState='home';
      const chase=catState==='chase';
      const distance=follow(cat,chase?fish.x+38:1442,chase?ground+13:682,chase?226:178,dt,catState==='sleep'||time<stretchUntil);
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
      if(!document.querySelector('dialog[open]') && !document.hidden) {
        update(Math.min((now-(last||now))/1000,.06));
        paint();
      }
      last=now;
      raf=requestAnimationFrame(animate);
    }
    scene.addEventListener('click',event=>{
      if(event.target.closest('button')||mode!=='idle')return;
      const rect=art.getBoundingClientRect();
      const x=(event.clientX-rect.left)/rect.width,y=(event.clientY-rect.top)/rect.height;
      if(y>.69&&y<.96&&x>.23&&x<.79){
        guestPosition=[x*W,y*H];
        placeVisitor(camera);
      }
    });
    sceneReady=true;paint();
    if(!reduced)raf=requestAnimationFrame(animate);
    return () => {
      clearTimeout(welcomeTimer);
      clearTimeout(resetCaption);
      clearTimeout(conversation);
      cancelAnimationFrame(raf);
      camera.destroy();
      host.dismiss=null;
      document.querySelector('dialog.hr-paper[open]')?.close();
      room.remove();
    };
  };
})();
