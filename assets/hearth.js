(() => {
  'use strict';
  const email = 'kayra.ayu001@gmail.com';
  window.AyuContactLinks = (t=window.AyuContent.t) => [
    [email, 'mailto:' + email],
    ['X', 'https://x.com/Kayra_1900'],
    [t('小红书', 'Xiaohongshu'), 'https://xhslink.com/o/ATJCzf7nywZ'],
    [t('抖音', 'Douyin'), 'https://v.douyin.com/iybzX3PJy3k/']
  ];
  const contacts = t => window.AyuContactLinks(t).map(([label, url], i) =>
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
    // Follow one deliberate tap through the dimmed room. Never forward a
    // form action or a drag that started inside the sheet.
    let down;
    d.onpointerdown = e => { down=e.target===d?[e.clientX,e.clientY]:null };
    d.onclick = e => {
      if (e.target!==d||!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>8)return;
      const box=d.getBoundingClientRect();
      if (e.clientX>=box.left&&e.clientX<=box.right&&e.clientY>=box.top&&e.clientY<=box.bottom)return;
      d.close();
      if(kind.startsWith('letter')||kind==='write'||!document.querySelector('.v5-hearth'))return;
      const other=document.elementFromPoint(e.clientX,e.clientY)?.closest('.v5-hearth :is(button[data-item],.hr-pan button,.hr-actions button)');
      if(other&&!other.disabled&&!other.closest('[inert]'))other.click();
    };
    d.addEventListener('close', () => d.remove(), {once:true});
    d.showModal();
    return d;
  }

  // One page of verifiable experience, with a real object from the archive.
  window.ayuCard = function card(api, focusResearch=false) {
    const {t}=api;
    const career=[
      [t('现在 · 香港','Now · HK'),t('心理健康创业','Mental health'),t('回到心理学，和医院、大学合作，做心理健康与咨询方向的产品。','Back to my field of psychology, building mental health and counselling products with hospitals and universities.')],
      [t('音乐','Music'),t('音乐软件','Music product'),t('担任产品经理，主导了一次音乐 App 改版。','Led a music app redesign as product manager.')],
      [t('上海','Shanghai'),t('携程 · 国际出行','Trip.com'),t('负责国际站车票业务和海外景点拓展。','Worked on international train tickets and expanded overseas attractions.')],
      [t('日本','Japan'),t('斗鱼 · 海外直播','Douyu'),t('带团队为日本和中东用户设计直播互动体验。','Led a team building interactive streaming for Japan and the Middle East.')],
      [t('2019 · 深圳','2019 · Shenzhen'),t('大疆 · 产品管培生','DJI · Management trainee'),t('从 0 到 1 做 RoboMaster 赛事直播小程序、H5 和互动玩法。赛期曾在 7 天内迭代 30 多个版本。','Built the RoboMaster live mini program, mobile site and interactions from scratch. Shipped over 30 iterations in seven days.')],
      [t('2017 · 成都','2017 · Chengdu'),t('第一份产品实习','Product internship'),t('与导师合作，从 0 到 1 做了一款面向美国用户的自拍 App。','Built a selfie app for US users from scratch with my mentor.')]
    ];
    const panels=[t('工作经历','Experience'),t('作品手记','Projects'),t('研究意向','Research')];
    const projects=[
      ['minicat_photo_ayu.jpg',t('2020 · 大疆','2020 · DJI'),'DJI 疆小喵',t('阿鱼以家里的求求为原型，为公司内部的反馈入口写了人设和故事，设计同事负责绘制。后来，它变成了红包和公仔，走进了大疆展厅。','Inspired by her cat Qiuqiu, Ayu created the characters and their story for an internal feedback tool. A designer drew them. The character later appeared on red envelopes and as a figurine in a DJI showroom.')],
      ['film.webp',t('2 周 · 40 集','2 weeks · 40 films'),t('阿鱼的好朋友克劳德','Ayu and Claude'),t('第一次接触剪辑，和 AI 小克拍了四季迷你剧。','My first attempt at editing turned into four seasons of shorts made with Xiaoke, my AI partner.')],
      ['couple-felt-v5.webp',t('8 个月 ＋ 3 周','8 months + 3 weeks'),t('苏七镇奇缘','Suqi Town'),t('把两个人的故事做成 2D 小镇，再用 3 周做成可以走动的毛毡世界。','Built a 2D town around our love story, then spent three more weeks making a walkable felt version.')],
      ['race.webp',t('7 天','7 days'),t('落日飞车','Sunset Rally'),t('一款在电脑和手机上都能玩的赛车游戏。','A racing game for desktop and mobile.')]
    ];
    const name=t('阿鱼的简历','Ayu’s résumé');
    const d=openSheet(api,'card cv54',name,`
      <aside class="cv-side54">
        <div class="cv-sign54"><img src="assets/stand-v52.webp" alt=""></div>
        <div class="cv-identity54"><strong>${t('阿鱼','Ayu')}</strong><span>${t('产品经理 · 2017 年至今','Product manager since 2017')}</span>
        <small>${t('香港 · 悉尼 · 上海 · 可远程','Hong Kong · Sydney · Shanghai · Remote')}</small></div>
        <blockquote>${t('“我把没人愿意碰的功能，做成人愿意靠近的东西。”','“I turn features nobody wants to touch into things people want to come closer to.”')}</blockquote>
        <div class="cv-contact54">${contacts(t)}</div>
      </aside>
      <div class="cv-main54">
       <nav class="cv-tabs54" aria-label="${name}">${panels.map((label,i)=>`<button type="button" aria-controls="cv-sheet54-${i}">${label}</button>`).join('')}</nav>
       <section id="cv-sheet54-0" class="cv-body54" aria-label="${panels[0]}">
        ${career.map(([date,role,note])=>`<article><small>${date}</small><div><strong>${role}</strong><p>${note}</p></div></article>`).join('')}
       </section>
       <section id="cv-sheet54-1" class="cv-body54 cv-projects54" aria-label="${panels[1]}" hidden>
        ${projects.map(([src,date,title,note])=>`<article><img src="assets/${src}" alt="${title}"><div><small>${date}</small><strong>${title}</strong><p>${note}</p></div></article>`).join('')}
       </section>
       <section id="cv-sheet54-2" class="cv-body54 cv-research54" aria-label="${panels[2]}" hidden>
        <blockquote>${t('“怎么让人愿意留在一段心理干预里？”','“What helps people stay engaged in a psychological intervention?”')}</blockquote>
        <strong>${t('现在 · 香港','Now · Hong Kong')}</strong>
        <p>${t('大学专业是心理学。现在从事心理健康和咨询方向的创业，与医院、大学合作。','I studied psychology. I now work with hospitals and universities on a mental health and counselling startup.')}</p>
        <strong>${t('研究与深造','Further study')}</strong>
        <p>${t('希望在英国或美国继续深造，研究心理干预中的持续参与。也在寻找认真做研究的心理健康团队，一起定方向、一起负责。','I hope to study sustained engagement in psychological interventions in the UK or US. I’m looking for a mental health team where I can share responsibility for the direction of the research.')}</p>
        <strong>${t('学术背景','Academic background')}</strong>
        <p>${t('专业第一 · 985 重点 · GPA 3.8 · 现任职学校 QS 33。涉及隐私，想了解可以私聊。','Top of my major at a Project 985 university. GPA 3.8. My current institution ranks 33rd in QS. Further details in confidence.')}</p>
       </section>
      </div>
      <footer class="cv-footer54">${['parting','idea','research'].map((id,i)=>`<button type="button" data-letter="${i}" aria-label="${document.getElementById(id).title}">${document.getElementById(id).textContent} ↗</button>`).join('')}</footer>`);
    const tabs=[...d.querySelectorAll('.cv-tabs54 button')],sheets=d.querySelectorAll('.cv-body54');
    const select=i=>{
      tabs.forEach((btn,n)=>{btn.setAttribute('aria-pressed',String(n===i));sheets[n].hidden=i!==n});
      sheets[i].scrollTop=0;
      d.querySelector('.hr-page').scrollTop=0;
    };
    tabs.forEach((btn,i)=>{
      btn.onclick=()=>select(i);
      btn.onkeydown=e=>{
        if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
        e.preventDefault();
        const other=(i+(e.key==='ArrowRight'?1:2))%3;
        select(other);tabs[other].focus({preventScroll:true})
      }
    });
    d.querySelectorAll('[data-letter]').forEach((b,i)=>b.onclick=()=>window.ayuLetter(api,i));
    select(focusResearch?2:0);
    return d;
  };

  function playlist(api) {
    const { t } = api;
    const sides=[
      [t('窗边慢拍','By the Window'),t('钢琴 · 即兴','Piano · Live')],
      [t('潮汐来信','Tidal Letters'),t('吉他 · 0:56','Guitar · 0:56')],
      [t('月亮落在书桌上','Moonlit Desk'),t('夜曲 · 0:57','Nocturne · 0:57')]
    ];
    const d=openSheet(api, 'vinyl', t('阿鱼的唱片机', 'Ayu’s turntable'), `
      <div class="deck54">
        <button class="life-track" type="button">
          <span class="plinth54" aria-hidden="true">
            <span class="life-lp"></span>
            <span class="tonearm54"></span>
          </span>
          <span class="track54" aria-live="polite"></span>
          <span class="life-play"></span>
        </button>
        <button class="heart54" data-heart="0" type="button"></button>
      </div>
      <div class="sides563" role="group" aria-label="${t('房间里的原创配乐','Original music for the room')}">
        ${sides.map(([name],i)=>`<button type="button" data-side="${i}"><i aria-hidden="true"></i>${name}</button>`).join('')}
      </div>
      <details class="sleeve55">
        <summary><span>${t('阿鱼常听的歌','Ayu’s favourites')}</span><small>${t('收藏 · 10 首','Collection · 10 songs')}</small></summary>
        <ol>${songs.map(([name,artist,count],i)=>`
          <li>
            <details class="cut55">
              <summary><small>${String(i+1).padStart(2,'0')}</small><strong>${name}</strong><span>${artist}</span></summary>
              <div>${count?'<small>'+t('听过 '+count+' 次',count+' plays')+'</small>':''}
              <a href="https://music.163.com/#/search/m/?s=${encodeURIComponent(name+' '+artist)}&amp;type=1" target="_blank" rel="noopener noreferrer">${t('去网易云音乐搜索','Search NetEase Music')} ↗</a></div>
            </details>
            <button type="button" class="heart54" data-heart="${i+1}"></button>
          </li>`).join('')}
        </ol>
      </details>`);
    const sleeve=d.querySelector('.sleeve55');
    for (const track of sleeve.querySelectorAll('.cut55')) track.ontoggle=()=>{
      if(!track.open)return;
      for(const other of sleeve.querySelectorAll('.cut55[open]'))if(other!==track)other.open=false;
    };
    const hearts='ayu.home.likes.v1';
    let likes=new Set();
    try{likes=new Set(JSON.parse(localStorage.getItem(hearts))||[])}catch{}
    const music=window.seaMusic;
    const deckLike=d.querySelector('.deck54 .heart54');
    const wireHeart=b=>{
      const n=Number(b.dataset.heart),i=n||-(music?.side||0),song=n?songs[n-1][0]:sides[-i][0];
      const update=()=>{
        b.setAttribute('aria-pressed',String(likes.has(i)));
        b.title=likes.has(i)?t('已收藏 · '+song,'Saved · '+song):t('我也喜欢 · '+song,'I like it too · '+song);
        b.setAttribute('aria-label',b.title);
        b.innerHTML='<svg viewBox="0 0 36 34" aria-hidden="true"><path d="M18 30Q1 19 3 10C4 3 13 1 17 9 21 1 31 1 32 10Q34 18 18 30Z" fill="'+(likes.has(i)?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" /></svg>';
      };
      update();
      b.onclick=()=>{
        if(likes.has(i))likes.delete(i);else likes.add(i);
        try{localStorage.setItem(hearts,JSON.stringify([...likes]))}catch{}
        update();
      };
    };
    sleeve.querySelectorAll('.heart54').forEach(wireHeart);
    const toggle=d.querySelector('.life-track');
    const choices=d.querySelectorAll('.sides563 button');
    const refresh=(failed=false)=>{
      const enabled=!!music?.homeTune?.()&&music.enabled;
      const i=music?.side||0;
      d.dataset.side=i;
      for(const b of choices)b.setAttribute('aria-pressed',String(+b.dataset.side===i));
      toggle.querySelector('.track54').innerHTML=sides[i][0]+'<small>'+(failed?t('未能播放，点一下重试','Tap to retry'):sides[i][1])+'</small>';
      wireHeart(deckLike);
      toggle.setAttribute('aria-pressed',String(enabled));
      toggle.querySelector('.life-play').textContent=enabled?t('暂停','Pause'):t('播放','Play');
      room?.classList.toggle('life-music',enabled);
    };
    const room=document.querySelector('.v5-hearth');
    toggle.hidden=!music?.homeTune;
    for(const b of choices)b.onclick=()=>{
      if(!music.enabled)document.getElementById('music')?.click();
      music.putOn(+b.dataset.side);refresh();
    };
    const error=()=>refresh(true);
    window.addEventListener('ayu-disc-error',error);
    d.addEventListener('close',()=>window.removeEventListener('ayu-disc-error',error),{once:true});
    toggle.onclick=()=>{
      const play=!(music.homeTune()&&music.enabled);
      if(play&&!music.enabled)document.getElementById('music')?.click();
      music.homeTune(play);refresh();
    };
    refresh();
    return d;
  }

  // Draft lives only in this document. A pending request survives closing the paper.
  const letters55=new Map();
  async function deliver(url, body, draft, simulation) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    draft.pending = true;
    draft.status = 'sending';
    draft.refresh?.();
    try {
      // Preview states exercise this same receipt and retry UI without any request.
      if(simulation){
        await new Promise(resolve=>setTimeout(resolve,simulation==='timeout'?1400:380));
        draft.status=({success:'sent',failure:'failed',timeout:'timeout'})[simulation];
        return;
      }
      const response = await fetch(url, {
        method:'POST', credentials:'omit', redirect:'error', referrerPolicy:'no-referrer',
        headers:{'Content-Type':'application/json'}, signal:controller.signal, body:JSON.stringify(body)
      });
      if (response.status === 429) draft.status = 'rate';
      else if (response.status === 200 && (await response.json())?.ok === true) {
        Object.assign(draft, {message:'', contact:'', reason:-1, status:'sent'});
      } else draft.status = 'failed';
    } catch {
      draft.status = controller.signal.aborted?'timeout':'failed';
    } finally {
      clearTimeout(timer);
      draft.pending = false;
      draft.refresh?.();
    }
  }

  window.ayuLetter = function letter(api, reason, initialText='', initialContact='', placeholder='',topic='letter') {
    const {t}=api;
    // The configured cloud function only accepts the official origin.
    // Sender and recipient are controlled by that service, never by a visitor.
    const query=new URLSearchParams(location.search);
    const test=query.get('mailPreview');
    const simulation=['success','failure','timeout'].includes(test)?test:'';
    const canSend=!query.has('mailPreview')&&location.origin==='https://ayu.thinkinggyro.com'&&!!api.messageURL;
    const themes=[
      t('想一起做点什么','Work together'),t('有个想法想做出来','Build an idea'),
      t('想了解研究意向','Research interests'),t('给电影投稿','Pitch a film'),
      t('许个工具愿望','Suggest a tool'),t('订阅新游戏','Game updates'),
      t('请阿鱼做游戏','Commission a game'),t('打个招呼','Just saying hello'),t('其他','Other')
    ];
    const roles=[t('高校老师','Faculty'),t('同行','Peer'),t('AI 爱好者','AI fan'),t('需求方','Client'),t('其他','Other')];
    const preset=topic==='film'?3:/^wish|^stars?\./.test(topic)?4:topic==='game-updates'?5:topic==='game-idea'?6:Number.isInteger(reason)&&reason>=0&&reason<3?reason:-1;
    // Only the live page remembers a letter. No contact information goes into edit exports.
    const empty=()=>({reason:preset,message:initialText,contact:initialContact,writer:-1,sign:'',customRole:'',subject:'',pending:false,status:''});
    let draft=letters55.get(topic);
    if(!draft||draft.status==='sent')draft=empty();
    else if(!draft.pending&&preset!==-1&&!draft.message.trim())draft.reason=preset;
    if(!draft.pending)draft.status='';
    letters55.set(topic,draft);
    const symbols=[
      '<path fill="#efb75d" d="M8 34q13-3 24 4 11-7 24-4v16q-14-2-24 4-11-6-24-4z"/><path d="M32 38v15M16 21v10q16 6 31-1V19"/><path fill="#ebc876" d="M4 18 32 8l27 10-27 10z"/><path d="M54 21v9l-2 4m3-4 1 4M12 40l12 2m16 0 11-3"/>',
      '<circle cx="32" cy="34" r="22"/><circle cx="32" cy="34" r="18" opacity=".6"/><path d="M28 11q-2-10 5-8 6 2 3 8m-4 5v4m0 28v4M14 34h4m28 0h4"/><path d="m44 21-8 17-16 9 8-17z" fill="#e68857"/><path d="m28 30 8 8-16 9z" fill="#fff2cc"/>',
      '<path d="M32 20V9m-21 20h-4v10h4m42-10h4v10h-4M20 50h24"/><circle cx="32" cy="9" r="4" fill="#ffbb60"/><rect x="12" y="19" width="40" height="29" rx="11" fill="#f3dca7"/><rect x="17" y="25" width="30" height="16" rx="8" fill="#19314b"/><path d="M25 31v3m14-3v3M8 10v9m-4-4h8m39-4h6m-3-3v6"/>',
      '<path fill="#ffcf60" d="M25 44c0-8-9-9-9-20a16 16 0 1 1 32 0c0 10-10 12-10 20z"/><path d="M25 49h13m-10 5h8M31 43l-4-18 5 5 5-5-4 18" /><path d="M10 24H5m8-13L8 7m4 29-6 3m48-15h5M51 11l5-4m-4 29 6 3"/>',
      '<path d="M6 31 56 9 42 52 28 40 17 49 18 37z" fill="#ffdaa0"/><path d="M18 37 56 9 28 40 18 49z" fill="#d57959"/><path d="m13 19 5-5m3-2 6-5M7 50l4-4m19 7 3-4" stroke-dasharray="2 4"/>'
    ];
    const stamp=i=>`<span aria-hidden="true" class="stamp56 stamp${i}"><span><svg viewBox="0 0 64 62" fill="none" stroke="#fff0c8" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${symbols[i]}</svg></span></span>`;
    const title=t('给阿鱼写信','A letter to Ayu');

    const moreTitle=t('复制信件和其他联系方式','Copy letter and contact links');
    const d=openSheet(api,'letter post55 letter56',title,`
      <form autocomplete="off" novalidate>
        <div class="write55">
          <div class="mark56" aria-hidden="true"></div>
          <label class="theme56 line56"><span>${t('主题','Subject')}</span>
            <select required name="theme"><option value="" disabled>${t('选择主题','Choose a subject')}</option>${themes.map((v,i)=>`<option value="${i}">${v}</option>`).join('')}</select>
          </label>
          <input class="other56" type="text" name="subject" aria-label="${t('自定义主题','Custom subject')}" placeholder="${t('写下这封信的主题','Enter the subject')}" maxlength="80" hidden>
          <textarea rows="6" name="message" aria-label="${t('正文','Message')}" spellcheck="true" required></textarea>
          <div class="sign56 line56">
            <span id="writerTitle56">${t('寄信人','Sender')}</span>
            <div class="pick56">
              <button type="button" class="role56" id="role56" aria-labelledby="writerTitle56 role56" aria-controls="stamps56" aria-expanded="false"></button>
              <div class="stamps56 fold56" id="stamps56" role="radiogroup" aria-labelledby="writerTitle56" hidden>
                ${roles.map((v,i)=>`<label><input type="radio" name="writer" required value="${i}">${stamp(i)}<span>${v}</span></label>`).join('')}
              </div>
            </div>
            <input name="sign" type="text" maxlength="36" aria-label="${t('署名','Name')}" placeholder="${t('署名（选填）','Name (opt.)')}">
          </div>
          <input class="other56" name="customRole" maxlength="36" aria-label="${t('其他身份','Other role')}" placeholder="${t('自填身份（选填）','Your role (optional)')}" hidden>
          <label class="return56 line56"><span>${t('回信方式','Reply to')}</span>
            <input name="contact" type="text" maxlength="120" aria-describedby="replyNote56" placeholder="${t('邮箱或微信（选填）','Contact (optional)')}">
          </label>
          <small id="replyNote56">${t('不填的话，阿鱼无法回信。','Ayu needs a contact to reply.')}</small>
          <input type="text" name="website" hidden tabindex="-1" autocomplete="off" aria-hidden="true">
          <div class="submit56">
            <button type="button" class="more56" title="${moreTitle}" aria-label="${moreTitle}" aria-controls="ways56" aria-expanded="false"><svg width="24" height="8" viewBox="0 0 24 8" aria-hidden="true" fill="currentColor"><circle cx="3" cy="4" r="2"/><circle cx="12" cy="4" r="2"/><circle cx="21" cy="4" r="2"/></svg></button>
            <div class="ways56 fold56" id="ways56" hidden>
              <button type="button" class="hr-copy">${t('复制信件','Copy letter')}</button>
              <div class="hr-contacts">${contacts(t)}</div>
            </div>
            <button type="submit" class="hr-ink"><svg width="21" height="18" viewBox="0 0 26 20" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" aria-hidden="true"><path d="M1 2 Q11 1 25 2 L24.6 18 Q14 19 1.3 18Z"/><path d="M2 2 13 11 24 2 M2 17l8-8m6 0 8 8"/></svg><span>${t('提交','Submit')}</span></button>
          </div>
        </div>
        <div class="inspect56" hidden>
          <h3></h3><div class="letterBody56"></div>
          <div><small>${t('这是信件预览，尚未寄出。','Preview only. Nothing was sent.')}</small>
          <button type="button">${t('继续写','Keep writing')}</button></div>
        </div>
        <div class="receipt56" hidden></div>
        <p role="status" tabindex="-1"></p>
        <textarea class="hr-manual" aria-label="${t('完整信件','Full letter')}" readonly hidden></textarea>
      </form>`);
    const form=d.querySelector('form'), {theme,subject,message,customRole,sign,contact,website}=form.elements;
    if(matchMedia('(max-width:365px)').matches){
      sign.placeholder=t('署名 可空','Name');

    }
    const send=form.querySelector('[type=submit]'),copy=form.querySelector('.hr-copy'),manual=form.querySelector('.hr-manual');
    const writers=Array.from(form.querySelectorAll('[name=writer]')),status=form.querySelector('[role=status]'),receipt=form.querySelector('.receipt56');
    const fields={subject,message,sign,customRole,contact};
    const inspect=form.querySelector('.inspect56'),back=inspect.querySelector('button');
    const preview=letter=>{
      if(letter){
        inspect.querySelector('h3').textContent=letter.heading;
        inspect.querySelector('.letterBody56').textContent=letter.full;
      }
      inspect.hidden=!letter;
      form.querySelector('.write55').hidden=!!letter;
      (letter?back:send).focus({preventScroll:true});
      d.querySelector('.hr-page').scrollTop=0;
    };
    back.onclick=()=>preview(null);
    const feedback={
      sending:t('正在寄信…','Sending…'),sent:t('信已寄出。谢谢你来海底看我。','Sent. Thank you for visiting.'),
      timeout:t('等候回执超时。信还在，请稍后重试或复制。','Delivery timed out. Your draft is safe. Retry later or copy it.'),
      failed:t('还没收到寄信回执。信已保留，可以重试或复制。','Delivery not confirmed. Keep this draft or try again.'),
      rate:t('请稍后再寄，也可以从「···」去小红书或抖音私信我。','Please try later, or use the contact links under “···”.'),
      copied:t('已复制信件。','Letter copied.'),select:t('可以复制下面的内容。','Copy the text below.'),

    };

    if(simulation)Object.assign(feedback,{
      sending:t('正在模拟投递…','Simulating delivery…'),
      sent:t('预览 · 投递成功。没有实际寄出。','Preview · Successful delivery. Nothing was sent.'),
      failed:t('预览 · 投递失败。信已保留，可以重试或复制。','Preview · Delivery failed. Retry or copy your draft.'),
      timeout:t('预览 · 等候回执超时。信已保留，可以重试或复制。','Preview · Timed out. Retry or copy your draft.')
    });
    const role=form.querySelector('.role56'),more=form.querySelector('.more56'),mark=form.querySelector('.mark56');
    const stamps=form.querySelector('.stamps56'),ways=form.querySelector('.ways56');
    const panels=[[role,stamps],[more,ways]];
    function reveal(trigger=null){
      for(const [btn,panel] of panels){
        panel.hidden=btn!==trigger;
        btn.setAttribute('aria-expanded',String(!panel.hidden));
      }
      if(trigger){
        const panel=trigger===role?stamps:ways;
        panel.scrollIntoView({block:'nearest'});
      }
    }
    for(const [btn,panel] of panels)btn.onclick=()=>reveal(panel.hidden?btn:null);
    function dismiss(e){
      for(const [btn,panel] of panels){
        if(!panel.hidden&&!btn.contains(e.target)&&!panel.contains(e.target))reveal();
      }
    }
    d.addEventListener('pointerdown',dismiss);
    d.addEventListener('focusin',dismiss);
    d.addEventListener('keydown',e=>{
      const open=panels.find(([,panel])=>!panel.hidden);
      if(!inspect.hidden&&e.key==='Escape'){e.preventDefault();e.stopPropagation();preview(null);return}
      if(open&&writers.includes(e.target)&&e.key.startsWith('Arrow')){
        e.preventDefault();
        const delta=e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:1;
        const next=writers[(writers.indexOf(e.target)+delta+writers.length)%writers.length];
        next.checked=true;next.focus();read();return;
      }
      if(open&&e.key==='Escape'){e.preventDefault();e.stopPropagation();reveal();open[0].focus()}
      else if(e.target===role&&['ArrowDown','ArrowUp'].includes(e.key)){
        e.preventDefault();reveal(role);writers[Math.max(0,draft.writer)].focus();
      }else if(open&&writers.includes(e.target)&&e.key==='Enter'){
        e.preventDefault();e.target.click();
      }
    });
    // Pointer selections close the tray. Arrow keys may explore all stamps first.
    stamps.addEventListener('click',e=>{
      if(writers.includes(e.target)){
        reveal();role.focus({preventScroll:true});
      }
    });
    stamps.addEventListener('keyup',e=>{if([' ','Enter'].includes(e.key)){reveal();role.focus({preventScroll:true})}});
    let lastRole=null;
    function sync(){
      const sent=draft.status==='sent';
      form.querySelector('.write55').hidden=sent;
      receipt.hidden=!sent;
      if(sent){receipt.innerHTML=stamp(draft.writer);status.focus()}
      for(const control of form.elements)control.disabled=draft.pending||sent;
      send.querySelector('span').textContent=draft.pending?t('提交中…','Sending…'):['failed','timeout','rate'].includes(draft.status)?t('重试','Retry'):simulation?t('模拟寄信','Simulate'):canSend?t('提交','Submit'):t('预览','Preview');
      if(lastRole!==draft.writer){
        lastRole=draft.writer;
        role.textContent=roles[lastRole]||t('选择身份','Role');
        role.classList.toggle('chosen',lastRole>=0);
        mark.innerHTML=lastRole<0?'':stamp(lastRole);
      }
      subject.hidden=draft.reason!==8;subject.required=!subject.hidden;
      customRole.hidden=draft.writer!==4;
      status.textContent=feedback[draft.status]||'';
      manual.hidden=draft.status!=='select';
    }
    theme.value=draft.reason===-1?'':String(draft.reason);
    writers.forEach((e,i)=>e.checked=draft.writer===i);
    for(const [key,field] of Object.entries(fields))field.value=draft[key];
    message.placeholder=placeholder||t('阿鱼，你好……','Hi Ayu…');
    draft.refresh=sync;sync();
    d.addEventListener('close',()=>{if(draft.refresh===sync)draft.refresh=null},{once:true});
    function read(){
      if(draft.pending||draft.status==='sent')return;
      draft.reason=theme.value===''?-1:Number(theme.value);
      draft.writer=writers.findIndex(e=>e.checked);
      for(const [key,field] of Object.entries(fields))draft[key]=field.value;
      draft.status='';message.setCustomValidity('');subject.setCustomValidity('');sync();
    }
    form.oninput=form.onchange=read;
    const build=()=>{
      if(website.value||draft.pending||draft.status==='sent')return;
      read();
      if(!message.value.trim())message.setCustomValidity(t('请写下正文。','Write your message.'));
      if(!subject.hidden&&!subject.value.trim())subject.setCustomValidity(t('请写下主题。','Enter a subject.'));
      for(const field of [theme,subject,message])if(!field.reportValidity())return;
      if(draft.writer<0){reveal(role);writers[0].reportValidity();return}
      if(!form.reportValidity())return;
      reveal();
      const heading=draft.reason===8?draft.subject.trim():themes[draft.reason];
      const identity=draft.writer===4&&draft.customRole.trim()?draft.customRole.trim():roles[draft.writer];
      const from=[draft.sign.trim(),identity].filter(Boolean).join(' · ');
      const body=message.value.trim()+'\n\n'+t('寄信人　','From　')+from;
      const reply=contact.value.trim();
      const full=body+(reply?'\n'+t('回信方式　','Reply to　')+reply:'');
      return {heading,full,payload:{message:'【'+heading+'】\n'+body,contact:reply,lang:api.en?'en':'zh',elapsed:Math.round(performance.now()),website:''}};
    };
    copy.onclick=async()=>{
      reveal();const letter=build();if(!letter)return;
      const text=letter.heading+'\n\n'+letter.full;
      try{await navigator.clipboard.writeText(text);draft.status='copied';sync()}
      catch{if(d.open){draft.status='select';manual.value=text;sync();manual.select()}}
    };
    form.onsubmit=e=>{
      e.preventDefault();
      const out=build();if(!out)return;
      if(canSend||simulation){deliver(canSend?api.messageURL:'',out.payload,draft,simulation);return}
      preview(out);
    };
    return d;
  };

  // The new painting uses the same 1672 × 941 coordinate space.
  const W = 1672, H = 941;
  const px = x => (100*x/W) + '%';
  const py = y => (100*y/H) + '%';
  const limit = (a, min, max) => Math.max(min, Math.min(max, a));
  const rooms = window.AyuRooms ||= {};
  // Keep the small things as the visitor left them while they explore a side room.
  let returnVisit;
  // Only this visit remembers which of Qiuqiu's keepsakes we have found.
  let qiuStage=0;
  try{qiuStage=Math.max(0,Math.min(3,Number(sessionStorage.getItem('ayu:qiuqiu:57'))||0))}catch{}
  function rememberQiu(stage){
    qiuStage=Math.max(stage,qiuStage);
    try{sessionStorage.setItem('ayu:qiuqiu:57',String(qiuStage))}catch{}
    const home=document.querySelector('.v5-hearth');
    if(home)home.dataset.qiu=qiuStage;
  }
  window.AyuQiuqiu={seeFigurine:()=>rememberQiu(2)};
  rooms[6] = function hearth(host, api) {
    const previous=/^back-[1-5]$/.test(api.intent)?returnVisit:null;
    returnVisit=null;
    const {t, reduced} = api;
    const room = add(host, 'section', 'hr-house v5-hearth');
    room.setAttribute('aria-label', t('阿鱼的家', 'Ayu’s room'));
    const scene = add(room, 'div', 'hr-scene');
    const art = add(scene, 'div', 'hr-art');
    room.dataset.qiu=qiuStage;
    const toDrawer=qiuStage===2&&api.intent==='back-4';
    for(const cls of ['qiu-lantern','desk-shade57'])add(art,'span',cls).setAttribute('aria-hidden','true');
    let memory=null,napTimer;
    // The shared traveller is positioned in screen coordinates, even when
    // the painting is panned. A transparent plane lets feet order the scene.
    const walker=add(art,'div','walker54');
    // Local file previews block image masks. The warm light and cast shadows remain.
    room.classList.toggle('grain57',location.protocol!=='file:');
    const grain=add(document.getElementById('guest'),'span','guest-grain57');
    const rim=add(art,'div','basket-rim54');
    rim.setAttribute('aria-hidden','true');
    // Trace the inner wicker lip on the 1672 × 941 painting. This reuses
    // the original brushwork for the part of the basket in front of Qiuqiu.
    const lip=[[1338,664],[1353,676],[1373,686],[1401,696],[1414,696],
      [1421,691],[1435,692],[1452,694],[1467,693],[1488,690],[1496,685],
      [1514,684],[1530,678],[1546,663],[1546,745],[1338,745]];
    rim.style.clipPath='polygon('+lip.map(([x,y])=>px(x)+' '+py(y)).join(',')+')';
    const syncTune=()=>room.classList.toggle('life-music',!!window.seaMusic?.enabled&&!!window.seaMusic?.homeTune?.());
    const audioLabel=document.getElementById('music');
    const volumeWatch=new MutationObserver(syncTune);
    if(audioLabel)volumeWatch.observe(audioLabel,{attributes:true,attributeFilter:['aria-pressed']});
    syncTune();
    const weather = add(art, 'div', 'hr-weather');
    // The scene is visible through the panes, never over the mullions,
    // the lamp or the little lantern painted on the sill.
    weather.innerHTML=`<svg width="0" height="0" style="position:absolute"><defs>
      <clipPath id="ayu-window-glass" clipPathUnits="objectBoundingBox">
       <path transform="scale(.00413223 .0033557)" d="M91 23Q138-5 196 15L197 278 94 273ZM207 20L213 24 231 103 206 107ZM207 114L232 111 242 154 231 169 224 198 207 201ZM207 209L222 207 221 253 239 261 238 279 207 279ZM25 130L42 79 44 81 47 126ZM51 124L50 74 82 33 83 123ZM53 132L83 129 83 205 66 207 64 195 54 192ZM17 141L45 136 45 181 16 180Z"/>
      </clipPath></defs></svg>`;
    weather.setAttribute('aria-hidden','true');
    const depths=add(weather,'div','depths54');
    // Four glass paintings. The original sill, flowers and lantern mask the water.
    depths.innerHTML=`<svg viewBox="0 0 242 298" preserveAspectRatio="none">
      <defs>
        <g id="sprig54" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <path d="M0 4Q-21-39-11-62C-2-82-18-93-17-122" stroke-width="8"/>
          <path d="M-11-46Q-45-63-36-105M-29-69Q-56-76-52-108M-10-62Q19-75 13-112M14-91Q33-95 30-123M-11-88Q-30-96-31-110M-12-80Q4-101 0-133" stroke-width="5"/>
          <path d="M-41-77Q-49-76-56-87M-30-89Q-36-96-28-108M16-75Q33-80 38-92M-35-60Q-47-59-53-66M-10-119L-12-130M-4-107L4-117M-5-49Q16-60 19-68M-11-73Q-26-77-24-91M19-111Q10-124 18-130" stroke-width="2.8"/>
          <path d="M-13-36Q-21-49-12-69M-37-67Q-49-73-50-94M-4-69Q14-77 12-106M-13-81Q0-109-2-130" stroke="#ffe6c2" opacity=".52" stroke-width="1.5"/>
        </g>
        <path id="minnow54" d="M0 0Q16-16 33-4L44-10Q40-1 44 10L32 3Q12 14 0 0Z" fill="currentColor"/>
        <g id="jelly54" fill="#ffd99d" stroke="#ffcc84" stroke-linecap="round">
          <path d="M-27 1Q-19-44 9-28 27-19 26 2L12-3 2 4-10-2-21 5Z" fill="#ff9363" stroke-width="2"/>
          <path d="M-18 2C-18 25 9 24-2 52M-8 2Q12 18 6 34T24 61M6 4Q24 20 16 35T35 53M19 0Q39 19 27 27T41 41" fill="none" stroke-width="2"/>
          <path d="M-14-14Q-4-30 8-19" stroke="#fff5c8" stroke-width="4" fill="none"/>
        </g>
      </defs>
      <path fill="#fffac1" opacity=".17" d="M121 0 2 252 173 0ZM181 0 43 301 128 256 201 0ZM216 0 199 139 221 9"/>
      <path fill="#071e51" opacity=".44" d="M0 106Q42 158 54 193T129 206 199 146 242 94V300H0"/>
      <g class="spring54">
        <use href="#sprig54" transform="translate(194 240) rotate(11) scale(1.27)" color="#952d60"/>
        <use href="#sprig54" transform="translate(98 270) rotate(-6) scale(1.18)" color="#fa7591"/>
        <use href="#sprig54" transform="translate(166 243) rotate(-12) scale(.71)" color="#ffb69d"/>
        <g class="fishes54" color="#ffffca">
          <use href="#minnow54" transform="translate(74 106) scale(.58)"/><use href="#minnow54" transform="translate(100 81) scale(.82)"/><use href="#minnow54" transform="translate(137 114) scale(.6)"/>
        </g>
      </g>
      <g class="summer54" color="#ffed85">
        <g class="fishes54">${Array.from({length:19},(_,i)=>`<use href="#minnow54" transform="translate(${31+i*9+8*Math.sin(i)} ${83+(i*63)%111-i*1.6}) rotate(-13) scale(${.4+(i%6)*.063})" />`).join('')}</g>
        <path fill="#53b78d" d="M22 300Q71 246 96 133 110 153 88 229 109 181 124 188L107 270Q151 235 179 116 204 149 165 222 206 188 228 143L202 300Z"/>
        <use href="#sprig54" transform="translate(163 292) scale(.85)" color="#f8652e"/>
      </g>
      <g class="autumn54">
        <use class="lamp54" href="#jelly54" transform="translate(142 104) rotate(-18) scale(1.21)"/>
        <use href="#jelly54" transform="translate(66 164) rotate(-16) scale(.61)"/>
        <use href="#jelly54" transform="translate(173 201) scale(.63)"/>
        <use href="#sprig54" transform="translate(125 300) rotate(-8) scale(.73)" color="#ac413f"/>
      </g>
      <g class="winter54">
        <g class="whale54">
          <path d="M32 76Q56 102 75 98 86 76 116 70L111 100Q101 108 83 108 109 135 153 124C217 105 220 166 190 173Q112 193 73 109 37 114 32 76Z" fill="#113566"/>
          <path d="M92 124Q123 160 181 159L204 154Q193 180 148 173Q112 165 92 124Z" fill="#ace3de"/>
          <path d="M150 145Q126 199 115 193L128 145" fill="#153d71"/><circle cx="179" cy="146" r="2.5" fill="#fff0a7"/>
        </g>
        <use href="#sprig54" transform="translate(190 301) scale(.92)" color="#73c0db"/>
        <use href="#sprig54" transform="translate(101 306) rotate(20) scale(.8)" color="#b0eaf4"/>
      </g>
      <path fill="#08254d" d="M0 207Q47 204 76 242T156 250 244 189V300H0Z"/>
      <path d="M87 248Q127 270 167 242M33 216L46 222M130 266L157 256" fill="none" stroke="#d9fff7" opacity=".7" stroke-width="2"/>
    </svg>`;
    add(art,'div','refraction54').setAttribute('aria-hidden','true');
    for(let i=0;i<18;i++) {
      const speck = add(weather, 'i', '');
      speck.style.cssText = `left:${(i*43)%96}%;top:${(i*69)%95}%;animation-delay:-${i*.73}s;animation-duration:${6+i%7}s`;
    }
    const screen = add(art, 'div', 'hr-glass');
    screen.setAttribute('aria-hidden','true');
    // The television belongs to the game corner. The film plays on a
    // portrait floor screen, resuming the visitor's last episode.
    const tabletScreen=add(art,'span','tablet-screen55');
    tabletScreen.setAttribute('aria-hidden','true');
    const lastFilm=window.AyuFilm?.last?.(), showing=lastFilm||window.AyuFilm?.episode?.(0);
    const television=add(tabletScreen,'video','tube54');
    television.muted=television.defaultMuted=true;
    television.setAttribute('playsinline','');
    television.setAttribute('aria-hidden','true');
    television.loop=television.playsInline=true;
    television.preload='none';
    television.poster=showing?.poster||'assets/reel/s1e01.webp';
    tabletScreen.style.backgroundImage='url("'+television.getAttribute('poster')+'")';
    let inView=false,canWatch=true;
    const updateTV=()=>{
      if(!inView||document.hidden||!room.isConnected||!companions.hidden||document.querySelector('dialog[open]')){television.pause();return}
      if(!canWatch||reduced||!showing?.src||navigator.connection?.saveData||!television.paused)return;
      if(!television.hasAttribute('src'))television.src=showing.src;
      television.play().catch(()=>{});
    };
    television.onloadedmetadata=()=>{
      if(lastFilm?.time>1&&lastFilm.time<television.duration-1)television.currentTime=lastFilm.time;
    };
    television.onerror=()=>{
      canWatch=false;television.hidden=true;
      if(showing?.poster)tabletScreen.style.backgroundImage='url("'+showing.poster+'")';
    };
    const onScreen=new IntersectionObserver(([entry])=>{inView=entry.intersectionRatio>=.5;updateTV()},{threshold:[0,.5]});
    onScreen.observe(tabletScreen);
    const modalWatch=new MutationObserver(updateTV);
    document.addEventListener('visibilitychange',updateTV);
    for (const [kind,rect] of [['desk',[3,28,19,39]],['wall',[17,15,18,29]],['floor',[85,18,19,52]]]) {
      const light=add(art,'div','space-light hr-glow hr-glow-'+kind);
      Object.assign(light.style,{left:rect[0]+'%',top:rect[1]+'%',width:rect[2]+'%',height:rect[3]+'%'});
      light.setAttribute('aria-hidden','true');
    }
    const subtitle = add(room, 'p', 'hr-caption');
    // The small jar is actually painted into the upper shelf. Light from the
    // visitor’s lantern travels to that same point, even during a camera pan.
    const starlight=add(art,'div','hr-starshine');
    starlight.setAttribute('aria-hidden','true');
    const lightCount=limit(api.lights?.()||0,0,5);
    let welcomeGlow;
    const glowFlights=new Set();
    const jar=[1024,267];
    const spot=[936,687], friend=[739,706], hostHeight=172;
    const centre=850/W;
    const atHome=[...spot];
    let leaving=false,byeTimer,walkTarget=null,stepDistance=0,walkToDoor=0,departureX=0;
    const arrowSteps={ArrowLeft:[-76,0],ArrowRight:[76,0],ArrowUp:[0,-45],ArrowDown:[0,45]};
    function bringLight(replay=false){
      if(!replay && !lightCount)return;
      if(reduced){room.classList.add('hr-starlit');return;}
      for(const flight of glowFlights)flight.cancel();
      glowFlights.clear();
      const count=lightCount||1;
      const start=[guestPosition[0]+48,guestPosition[1]-44];
      for(let i=0;i<count;i++){
        const mote=add(starlight,'i','');
        function at(p,dx,dy,opacity,offset){
          const x=(1-p)*(start[0]-jar[0])+dx,y=(1-p)*(start[1]-jar[1])+dy;
          return {transform:'translate('+x*scale+'px,'+y*scale+'px) scale('+(opacity+.28)+')',opacity,offset};
        }
        const arc=82+i*22;
        const flight=mote.animate([
          at(0,0,0,0,0),at(.035,9,-12,1,.13),
          at(.22,-arc,-20,1,.35),at(.55,-arc*1.35,-59,1,.6),
          at(.86,-arc*.31,-60,1,.82),at(1,0,0,.95,.96),at(1,0,0,0,1)
        ],{duration:2070,delay:i*175,fill:'both',easing:'ease-in-out'});
        glowFlights.add(flight);
        flight.onfinish=flight.oncancel=()=>{
          if(flight.playState==='finished' && room.isConnected){
            room.classList.add('hr-starlit');
            starlight.animate([{opacity:.95,scale:'1'},{opacity:1,scale:'1.46'},{opacity:.88,scale:'1'}],{duration:750});
          }
          glowFlights.delete(flight);
          mote.remove();
        };
      }
    }
    subtitle.setAttribute('role','status');
    const dialogue = add(room, 'div', 'hr-dialogue');
    dialogue.hidden=true;
    const badge=add(dialogue,'div','hr-speaker');
    badge.append(api.figure('welcome'));
    badge.setAttribute('aria-hidden','true');
    const speech = add(dialogue, 'button', 'hr-speech');
    const line = add(speech, 'span', '');
    line.setAttribute('aria-live','polite');
    line.setAttribute('aria-atomic','true');
    const answers = add(dialogue, 'div', 'hr-answers');
    answers.setAttribute('role','group');

    let resetCaption, conversation, welcomeTimer, raf, last=0, time=0, phase=-.2, dash=0, pause=1.1, stretchUntil=0, lockedUntil=0;
    let catState='sleep',changeAt=Infinity,lamp=previous?.lamp??true,deskLamp=previous?.deskLamp??true;
    let season=previous?.season??0,fed=previous?.fed??false,research=false,idle=0;
    const companions=add(room,'aside','life-pet');
    companions.hidden=true;
    modalWatch.observe(document.body,{childList:true});
    modalWatch.observe(companions,{attributes:true,attributeFilter:['hidden']});
    companions.innerHTML='<svg aria-hidden="true" viewBox="0 0 80 40"><path d="M38 33C12 10 4 27 8 34S26 21 22 17 1 18 4 10M41 23C34 4 60 4 51 18S24 22 42 35Q64 42 70 23" fill="none" stroke="#945330" stroke-width="1.5" stroke-linecap="round"/><path d="M63 17C50 5 66 2 67 9 77 1 79 11 63 17" fill="#bb4a35"/></svg>';
    companions.setAttribute('role','status');
    const album=add(companions,'div','album56');
    const prints=Array.from({length:2},()=>{
      const b=add(album,'button','print55');
      b.type='button';b.setAttribute('aria-haspopup','dialog');
      const image=add(b,'img','');
      image.draggable=false;
      const caption=add(b,'span','caption56');
      b.onclick=()=>{
        const view=add(document.body,'dialog','photoView56');
        view.setAttribute('aria-label',image.alt);
        const close=add(view,'button','fold56','×');
        close.setAttribute('aria-label',t('收起照片','Close photo'));
        const full=add(view,'img','');
        full.alt=image.alt;full.src=image.src;
        add(view,'p','',image.alt);
        view.addEventListener('close',()=>view.remove(),{once:true});
        view.onclick=e=>{if(e.target===view||e.target===close)view.close()};
        view.showModal();
      };
      return (asset,label)=>{
        image.src='assets/'+asset;image.alt=caption.textContent=label;
        b.setAttribute('aria-label',t('放大照片 · ','Enlarge photo · ')+label);
      };
    });
    const description=add(companions,'div','story55');
    const petName=add(description,'strong','');
    const petDate=add(description,'small','');
    const petStory=add(description,'p','');
    const petAction=add(description,'p','memory56');
    const turn=add(description,'button','turn55');
    const fold=add(companions,'button','life-fold','×');
    fold.setAttribute('aria-label',t('合上','Close'));
    fold.onclick=()=>{quiet();};
    function introduceDog(){
      companions.dataset.pet='dog';
      prints[0]('xiduo-puppy.jpg',t('小时候的喜多','Xiduo as a puppy'));
      prints[1]('xiduo-birthday.jpg',t('喜多过生日','Birthday'));
      petName.textContent=t('喜多','Xiduo');
      petDate.textContent='2020 — 2026';
      petStory.textContent=t('“喜多是我的柯基。从深圳、到广州、到成都，到乐山，它一路陪着我。','“Xiduo is my corgi. From Shenzhen to Guangzhou, Chengdu and Leshan, Xiduo has come with me every step of the way.');
      petAction.textContent=t('聪明活泼的喜多很招爸妈喜欢，最喜欢踢足球，一年能玩烂 4 个足球。从 2020 年到 2026 年，它始终是我们家重要的一员。”','My parents love that bright, lively little dog. Football is the favourite game, and four balls can wear out in a year! From 2020 to 2026, Xiduo has been part of our family.”');
      turn.textContent=t('带喜多去追鱼 →','Chase the fish →');
      turn.onclick=()=>{
        quiet();pause=0;dash=time+3.2;
        camera.look(centre);
        if(reduced){fish.x=735;dog.x=681;dog.y=717;paint()}
        say(t('喜多追着鱼跑了起来。','Xiduo chases after the fish.'));
      };
      companions.hidden=false;
      companions.scrollTop=0;
      host.dismiss=quiet;
      mode='pet';
    }
    let scale=1,sceneReady=false,choiceOrigin=null,mode='idle',guestPosition=previous?.guest||friend;
    const nav=add(room,'nav','space-view-nav hr-pan');
    nav.setAttribute('aria-label',t('转身看看','Look around'));
    const stops=[
      [t('书桌','Desk'),.119],[t('电视','TV'),.345],[t('阿鱼','Ayu'),centre],[t('书架','Books'),.61],[t('窗边','Window'),.803]
    ];
    // Clear the chair, cat basket and both edges of the rug as we pan.
    const marks=[[342,719],[487,718],friend,[1124,713],[1287,820]];
    if(toDrawer)guestPosition=marks[0];
    let picked=-1,focusLight=null;
    const markStop=i=>views.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    function releaseStop(){
      picked=-1;
      focusLight?.classList.remove('found563');
      focusLight=null;
    }
    const views=stops.map(([label,x],index)=>{
      const b=add(nav,'button','',label);
      b.onclick=()=>{
        quiet();say('',0);releaseStop();
        picked=index;
        focusLight=art.querySelector('[data-item='+[qiuStage===2?'desk':'profile','tv','ayu','books',qiuStage?'window':'cat'][index]+']');
        focusLight?.classList.add('found563');
        // Several stops share the same camera limit on a wide screen.
        // Keep the chosen focus and walk to the object even at the limit.
        if(reduced||camera.width>room.clientWidth*2)guestPosition=marks[index];
        else walkTarget=marks[index];
        camera.look(index===4?Math.min(x,(1122+room.clientWidth/(2*scale))/W):x);
      };
      return b;
    });
    function placeVisitor(view) {
      if(!view.width)return;
      const [x,y,seated]=guestPosition;
      walker.style.zIndex=String(Math.round(y));
      const width=room.clientWidth,height=room.clientHeight;
      const p=view.point(x/W,y/H);
      if(seated&&p.x>60*view.scale&&p.x<width-60*view.scale){
        api.guest(100*p.x/width,100*p.y/height,'sit',143*view.scale);
        return;
      }
      const h=Math.max(45,limit(hostHeight*(y/friend[1]),160,183)*view.scale);
      const inset=Math.min(width*.24,h*.48);
      const ownerX=view.point(atHome[0]/W,0).x;
      const guestX=limit(p.x,inset,width-inset);
      room.classList.toggle('life-side',guestX>ownerX&&ownerX>0);
      const feet=seated?view.point(0,719/H).y:p.y;
      api.guest(100*guestX/width,100*limit(feet,0,height*.94)/height,'stand',h);
    }
    const camera=window.AyuView(scene,art,{
      desktop:['home-v5.webp',W,H],x:toDrawer?stops[0][1]:(previous?.viewX??centre),
      move(view){
        scale=view.scale;
        nav.hidden=view.width<scene.clientWidth*1.12;
        if(scene.classList.contains('space-dragging')||nav.hidden)releaseStop();
        const closest=stops.reduce((best,item,i)=>Math.abs(item[1]-view.x)<Math.abs(stops[best][1]-view.x)?i:best,0);
        markStop(picked<0?closest:picked);
        placeVisitor(view);
        if(sceneReady){
          if(scene.classList.contains('space-dragging')&&!leaving&&mode!=='idle')quiet();
          placeOwner();
          if((mode==='greet'||mode==='reply') && Math.abs(view.x-centre)*view.width>room.clientWidth*.3)quiet();
          speechPosition(view);
          paint();
        }
      }
    });
    const seasons = [
      t('春天，珊瑚长出了粉色的新枝。', 'Spring. New pink tips on the coral.'),
      t('夏天，鱼群从阳光里穿过去。', 'Summer. The shoal slips through sunlight.'),
      t('秋天，水母点起一盏盏灯。', 'Autumn. Jellyfish light their lanterns.'),
      t('冬天，鲸从海雪里游过。', 'Winter. A whale drifts through marine snow.')
    ];
    function paintSeason(){
      weather.dataset.season=room.dataset.season=String(season);
    }
    paintSeason();
    const sun=add(art,'div','life-sun');
    sun.setAttribute('aria-hidden','true');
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
      b.onpointerleave=e=>{if(e.pointerType==='mouse'&&mode==='idle'&&!research&&subtitle.textContent===caption&&performance.now()>=lockedUntil)say('',0);};
      b.onfocus=()=>{if(b.matches(':focus-visible'))examine();};
      b.onblur=()=>{if(mode==='idle')say('',0);};
      b.onclick=()=>{
        const wasResearch=research;
        quiet();
        say('',0);
        if(id!=='desk')window.seaMusic?.note?.(id.length%6);
        use(wasResearch,b);
      };
      return b;
    }
    function local(id,title,caption,rect,use){return pin(id,t(...title),t(...caption),...rect,use);}
    function passage(id,title,caption,rect,target,prompt) {
      const button=local(id,title,caption,rect,(_,origin)=>askTravel(target,t(...prompt),origin));
      button.setAttribute('aria-expanded','false');
      return button;
    }
    const gameInvite=['想去游戏小屋一起玩一局吗？','Want to play a game together in the arcade?'];
    const tv=passage('tv',['电视 · 落日飞车','TV · Sunset Rally'],['落日飞车，坐下来玩一局。','Sit down for a round of Sunset Rally.'],[562,375,205,152],3,gameInvite);
    tv.append(screen);
    const tablet=passage('tablet',['闺蜜机 · 爱 AI 电影院','Standing screen · Cinema'],lastFilm?['接着看《'+lastFilm.title+'》','Continue watching “'+lastFilm.title+'”']:['阿鱼和小克的 40 集短片。','40 shorts by Ayu and Xiaoke.'],
      [1288,403,108,166],1,['这是我和小克一起拍的迷你剧，要去爱 AI 电影院看看吗？','Xiaoke and I made these shorts together. Visit the cinema?']);
    // The painted sofa hides the stand. Only the visible head accepts clicks.
    const furniture=add(tablet,'span','standing561');
    furniture.setAttribute('aria-hidden','true');
    furniture.append(tabletScreen);
    const vinyl=local('vinyl',['唱片机','Turntable'],['《窗边慢拍》和阿鱼的歌单。','By the Window and Ayu’s playlist.'],[747,425,148,84],()=>playlist(api));
    add(vinyl,'span','life-disc').setAttribute('aria-hidden','true');
    add(vinyl,'span','life-sound').setAttribute('aria-hidden','true');
    passage('ship',['小帆船','Sailboat'],['坐上这只小船，回到苏七镇。','Sail back to Suqi Town.'],
      [1006,349,111,82],2,['要不要一起回苏七镇看看？','Shall we go back to Suqi Town?']);
    passage('books',['书架 · 去书房','Bookshelf · Study'],['去书房，翻一翻书架。','Visit the study and look through the shelves.'],
      [996,401,333,314],4,['我的书房就在这边。想翻翻我的书和那些回忆吗？','The study is just here. Shall we leaf through my books and memories?']);
    const windowButton=local('window',['四季的窗','Window'],['点一下窗，换一个季节。','Touch the window to change the season.'],[1424,280,237,250],()=>{
      season=(season+1)%seasons.length;paintSeason();say(seasons[season]);labelSeason();
      if(!reduced)weather.animate([{opacity:.24},{opacity:1}],{duration:680,easing:'ease-out'});
    });
    const seasonLabel=add(windowButton,'span','life-rotate');
    function labelSeason(){
      const name=t(['春','夏','秋','冬'],['Spring','Summer','Autumn','Winter'])[season];
      seasonLabel.textContent=name;
      windowButton.setAttribute('aria-label',t('现在是'+name+'天，点窗户换季',name+'. Change season'));
    }
    labelSeason();
    local('chair',['椅子','Chair'],['坐一会儿吧。','Have a seat.'],[173,552,160,193],()=>{
      guestPosition=guestPosition[2]?marks[0]:[166,595,true];placeVisitor(camera);say(t('坐一会儿吧。','Make yourself at home.'));
    });
    const lampButton=local('lamp',['落地灯','Floor lamp'],['开关落地灯。','Switch the floor lamp on or off.'],[1604,424,110,236],()=>{
      lamp=!lamp;lampButton.setAttribute('aria-pressed',String(lamp));room.classList.toggle('hr-night',!lamp);
      say(lamp?t('灯开了。','The light is on.'):season===1||season===2?
        t('灯关了，海面还有光。','The sea is still bright with the light off.'):
        t('灯关了。还看得见海里的光。','The light is off. The sea is still glowing.'));
    });
    lampButton.setAttribute('aria-pressed',String(lamp));
    room.classList.toggle('hr-night',!lamp);
    const deskLight=local('desk-lamp',['台灯','Desk lamp'],['点亮书桌上的灯。','Light the desk.'],[173,333,93,116],()=>{
      deskLamp=!deskLamp;deskLight.setAttribute('aria-pressed',String(deskLamp));
      room.classList.toggle('desk-lamp-off',!deskLamp);
      say(deskLamp?t('台灯亮了。','The desk lamp is on.'):t('台灯熄了。','The desk lamp is off.'));
    });
    deskLight.setAttribute('aria-pressed',String(deskLamp));
    room.classList.toggle('desk-lamp-off',!deskLamp);

    function playProp(prop,frames,duration){
      if(reduced)return;
      prop.animate(frames,{duration,easing:'ease-in-out'});
    }
    const controller=local('controller',['游戏手柄','Controller'],['游戏手柄','Controller'],
      [1324,534,102,74],()=>playProp(pad,[{rotate:'0deg'},{rotate:'-7deg'},{rotate:'4deg'},{rotate:'0deg'}],510));
    const pad=add(controller,'img','life-pad');
    pad.src='assets/controller53.svg';pad.alt='';
    const model=local('model',['赛车模型 · 落日飞车','Model car · Sunset Rally'],['小车沿着地毯开到了这儿。','The tiny car drove all the way across the rug.'],[1188,731,92,68],
      ()=>playProp(car,[{translate:'0 0'},{translate:'-114% -12%'},{translate:'0 0'}],1460));
    const car=add(model,'span','model54');
    car.innerHTML=`<svg viewBox="0 0 174 100" fill="none" stroke-linejoin="round" stroke-linecap="round">
      <defs><linearGradient id="cherry54" x2="0" y2="1"><stop stop-color="#ffbf62"/><stop offset=".24" stop-color="#ed5d32"/><stop offset=".62" stop-color="#c73327"/><stop offset="1" stop-color="#7a1e28"/></linearGradient></defs>
      <path d="M12 68L93 49l70 13-78 29-68-13Z" fill="#200e21" opacity=".55"/>
      <g id="tire54"><ellipse cx="37" cy="64" rx="15" ry="17" fill="#23172a"/><ellipse cx="32" cy="65" rx="7" ry="10" fill="#f6b365"/><path d="M31 59l1 11m-4-3 8-4" stroke="#71372b" stroke-width="3"/></g>
      <use href="#tire54" x="68" y="8"/><use href="#tire54" x="99" y="-6"/>
      <path d="M9 54Q9 42 25 40L45 37 67 14Q82 9 121 16L140 33 159 39 162 59 136 70 122 73Q111 44 92 68L53 63Q40 36 22 59L8 55Z" fill="url(#cherry54)" stroke="#531e28" stroke-width="3"/>
      <path d="M56 36l16-18 11 1-2 19Zm31 2 2-18 16 2 8 19Zm36 1L112 21l7-1 15 16Z" fill="#20324d" stroke="#ffac58" stroke-width="2.5"/>
      <path d="M16 46l69 8m45-8 23-6M60 31l9-9m20-6 26 2" stroke="#ffda88" stroke-width="3.5"/>
      <path d="M129 56l26-7" stroke="#301934" stroke-width="7"/><path d="M130 63l27-7" stroke="#ebcd8b" stroke-width="2"/>
      <path d="M123 57l4-1m29-7 4-1" stroke="#fff0a4" stroke-width="8"/><circle cx="71" cy="50" r="9" fill="#fcd799"/><path d="M68 46l7 1-5 8" stroke="#7a2e23" stroke-width="2.5"/>
    </svg>`;
    if(api.lastAction?.()==='race')model.classList.add('race54');
    const cartridge=local('cartridge',['捏捏乐卡带','Squeeze & play cartridge'],['沙发边落下一盒卡带。','A cartridge left next to the couch.'],[1258,694,72,60],()=>playProp(cartridge,[{rotate:'0deg'},{rotate:'11deg'},{rotate:'0deg'}],510));
    add(cartridge,'span','cart54');
    local('mail',['信箱','Mailbox'],['写一封信，留给阿鱼。','Leave a letter for Ayu.'],[170,403,76,100],()=>window.ayuLetter(api));
    const drawer=local('desk',['书桌抽屉','Desk drawer'],['拉开抽屉。','Open the drawer.'],[246,496,99,51],openMemory);
    drawer.setAttribute('aria-haspopup','dialog');
    function openMemory(){
      if(memory)return;
      clearTimeout(napTimer);
      const dialog=memory=add(document.body,'dialog','qiu-memory');
      dialog.setAttribute('aria-label',t('求求的照片','A photograph of Qiuqiu'));
      const paper=add(dialog,'figure','');
      const photo=add(paper,'img','');
      photo.src='assets/qiuqiu-original.jpg';
      photo.alt=t('戴着小熊帽子的求求','Qiuqiu wearing a little bear hat');
      add(paper,'figcaption','',t('求求','Qiuqiu')+'　2016 — 2026');
      const close=add(dialog,'button','', '×');
      close.setAttribute('aria-label',t('合上抽屉','Close drawer'));
      room.classList.add('qiu-still');
      api.mute?.(true);
      dialog.onclick=()=>dialog.close();
      dialog.onclose=()=>{
        dialog.remove();
        if(memory!==dialog)return;
        memory=null;
        api.mute?.(false);
        room.classList.remove('qiu-still');
        say('',0);lockedUntil=performance.now()+750;
        rememberQiu(3);
        sleepQiuqiu();
        releaseStop();
        if(!nav.hidden){
          drawer.blur();
          guestPosition=marks[4];walkTarget=null;
          camera.look(.848,.5,!reduced);
        }
      };
      dialog.showModal();
    }
    const deskCard=local('profile',['阿鱼的简历','Ayu’s CV'],['打开信封，看看阿鱼的简历。','Open the envelope for Ayu’s CV.'],
      [241,443,82,42],highlight=>window.ayuCard(api,highlight));
    deskCard.classList.add('envelope54');
    local('map',['地图','Map'],['地图记着阿鱼去过的地方。','The map shows the places Ayu has visited.'],[257,297,127,119],(_,anchor)=>window.ayuMap55(api,anchor));
    passage('compass',['指南针','Compass'],['跟着指针，回到工具房。','Follow the needle back to the workshop.'],[314,432,68,66],5,
      ['想看看我最近做的小工具吗？','Want to see the little tools I made?']);
    local('nest',['猫窝','Cat basket'],['求求的窝。','Qiuqiu’s basket.'],[1443,687,189,107],()=>{
      fed=!fed;say(fed?t('你给求求添了水和猫粮。','You gave Qiuqiu fresh food and water.'):t('猫粮碗已经满了。','The bowl is full.'));
    });
    const starButton=pin('star',t('星星罐','Starlight jar'),t('书架上收着一颗海里的星星。','A star from the sea, safe on the shelf.'),
      ...jar,69,81,()=>{
        clearTimeout(welcomeGlow);
        bringLight(true);
        mode='reply';
        show(t('你带来的光，把这颗星星也点亮了。','Look, your lantern lit up this star too.'),null,4800);
      },'star');
    starButton.classList.add('space-cue');
    const greetings = {
      film:t('你看过爱 AI 电影院啦？感觉怎么样？','You saw the films! What did you think?'),
      town:t('苏七镇你去了吗？那里的故事都是真的哦！','Did you visit Suqi Town? Every story there is true!'),
      race:t('赛车开得还不错哟！','You’re pretty good behind the wheel!'),
      squish:t('刚才玩了捏捏乐呀，好玩吗？','You tried Squeeze & play! Did you like it?'),
      study:t('看过我的经历，想再聊聊别的吗？','You’ve read my stories. What else would you like to talk about?'),
      tool:t('工具房的东西，随时可以找我更新哟！还想要别的，也可以告诉我～','You can always ask me to update a tool. Let me know if you need something else, too!')
    };
    const welcome = [
      t('Hi～欢迎你来，我的朋友！我是阿鱼。','Hi, welcome, my friend! I’m Ayu.'),
      greetings[api.lastAction?.()] || t('这么快就来啦！上面藏着好多小彩蛋，都看到了吗？','Already here! Did you find all the little surprises on your way down?'),
      t('今天想和我聊点什么？','What would you like to talk about today?')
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
    const owner=pin('ayu',t('阿鱼','Ayu'),welcome[0],spot[0],spot[1]-hostHeight/2,122,hostHeight,()=>{
      guestPosition=friend;
      camera.look(centre);
      greet(0);
    },'actor');
    owner.classList.add('hr-ayu');
    owner.style.zIndex=String(spot[1]);
    owner.append(api.figure('stand'),api.figure('welcome'));
    const journal=add(owner,'span','life-reading');
    journal.setAttribute('aria-hidden','true');
    // Keep the original painted pose and layer the page, pen, record or
    // turned hair inside its own coordinate system. All are part of Ayu.
    const props=add(owner,'span','routine563');
    props.setAttribute('aria-hidden','true');
    props.innerHTML=`<svg viewBox="0 0 340 490" stroke="#15172d" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">
      <defs>
        <linearGradient id="hair563" x2=".95" y2=".21"><stop stop-color="#583044"/><stop offset=".15" stop-color="#2c2135"/><stop offset=".63" stop-color="#17182d"/><stop offset="1" stop-color="#2c2941"/></linearGradient>
        <linearGradient id="page563"><stop stop-color="#db945c"/><stop offset=".38" stop-color="#ffd68a"/><stop offset="1" stop-color="#ffedbd"/></linearGradient>
      </defs>
      <g class="turn563" fill="url(#hair563)">
        <path d="M52 158Q29 37 149 19Q265 4 291 102L303 198Q316 324 276 344Q264 365 243 348Q195 370 164 347Q119 372 85 347Q40 357 40 302Z"/>
        <path d="M55 166Q54 44 169 29M68 231Q69 273 54 307" stroke="#c37a49" stroke-width="5" opacity=".6"/>
        <path d="M121 75Q94 140 99 201T90 325M173 208Q174 318 148 338M235 83Q258 130 251 221T265 326M188 265Q184 333 200 341" fill="none" stroke="#473148" stroke-width="6" opacity=".72"/>
        <path d="M231 45Q292 81 288 166" fill="none" stroke="#6599c3" stroke-width="7" opacity=".7"/>
      </g>
      <g class="turnPage563">
        <path d="M183 247 Q206 233 252 230L264 309Q222 311 184 320Z" fill="url(#page563)" stroke="#ad6740" stroke-width="3"/>
        <path d="M199 265l40-8m-40 18 41-8m-41 19 27-5" stroke="#ca9565" stroke-width="4"/>
      </g>
      <g class="pen563">
        <path fill="#b33e2e" d="M193 293l52-93 15 8-54 92-18 11Z"/>
        <path d="M194 295l10 6-16 10Z" fill="#fff0be" stroke="#5c2b28" stroke-width="3"/>
        <path d="M247 212l-18 34" stroke="#ffd589" stroke-width="5"/>
        <path d="M257 332Q232 326 216 302Q201 294 211 277Q224 266 239 285L272 302Z" fill="#ffd7a5"/>
        <path d="M240 315l16-16" stroke="#cf522c" stroke-width="12" stroke-dasharray="1 10"/>
      </g>
      <g class="disc563">
        <circle cx="160" cy="292" r="66" fill="#1f2233"/>
        <circle cx="160" cy="292" r="52" stroke="#4e4251" stroke-width="17" fill="none" stroke-dasharray="45 118"/>
        <circle cx="160" cy="292" r="22" fill="#d4613d" stroke="#ffb862" stroke-width="3"/>
        <circle cx="160" cy="292" r="5" fill="#ffecc3" stroke="none"/>
        <path d="M109 284Q128 304 108 323Q89 340 76 320Q71 306 92 275ZM246 282Q277 306 252 326Q221 329 212 308Q216 282 246 282Z" fill="#ffd6a6"/>
      </g>
    </svg>`;
    // A planted sole moves backwards at exactly the speed of the room.
    // The other ankle lifts, the knee bends, then that foot takes the weight.
    // Distances use the original 340 × 490 character sheet.
    const walking=add(owner,'span','steps55');
    walking.setAttribute('aria-hidden','true');
    walking.innerHTML=`<svg viewBox="0 0 340 490" fill="none" stroke="#14162e" stroke-linecap="round" stroke-linejoin="round">
      <defs>
        <linearGradient id="denim55" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#3d3040"/><stop offset="1" stop-color="#242136"/></linearGradient>
        <g id="shoe55" stroke-width="11">
          <path d="M-33 -25 C-30 -34 8 -37 20 -25 Q55 -19 55 5 C50 27 -28 25 -36 13 Q-41 5 -33 -25Z" fill="#1a1b32"/>
          <path d="M-33 2 Q13 12 51 -3 Q60 26 -31 16Z" fill="#ffe3bd" stroke-width="3"/>
          <path d="M4 -21l21 -1 11 8 -28 2Z" fill="#ffe8cc" stroke="none"/>
        </g>
      </defs>
      <g fill="#221e32" stroke-width="10"><path/><use href="#shoe55"/></g>
      <g fill="url(#denim55)" stroke-width="10"><path/><use href="#shoe55"/></g>
      <path d="M128 310H231L241 342Q171 356 125 346Z" fill="#302637" stroke="none"/>
    </svg><span class="bodice55"></span>`;
    const feet=Array.from(walking.querySelectorAll('svg>g'),node=>[node.firstElementChild,node.lastElementChild]);
    let speed55=0,face55=-1;
    function step55(dx,dy,d,travel){
      const q=Math.min(1,stepDistance/.31,d/21);
      if(Math.abs(dx)>2)face55=Math.sign(dx);
      walking.style.scale=face55+' 1';
      const length=leaving?51:35;
      stepDistance+=travel/length;
      const sway=Math.cos(Math.PI*stepDistance)*q;
      const settle=(1-Math.cos(2*Math.PI*stepDistance))*2.7*q;
      walking.lastElementChild.style.transform='translate('+(sway*.9)+'%,'+(settle*.204)+'%) rotate('+(sway*1.45+1.5*q)+'deg)';
      const step=length*490/hostHeight*q;
      for(let j=0;j<2;j++){
        const [jeans,shoe]=feet[j];
        const phase=(stepDistance+j)%2;
        const swing=Math.max(0,phase-1);
        const lift=Math.sin(Math.PI*swing);
        const reach=(phase<1?.5-phase:swing*swing*(3-2*swing)-.5)*step;
        const hip=(j?158:213)+sway*2.7;
        const x=hip+Math.round(reach*Math.abs(dx/d));
        const y=(j?455:447)-Math.round(30*lift*q+reach*dy/d);
        const kx=(x+hip)*.5+lift*24*q;
        const ky=(y+310)*.5;
        jeans.setAttribute('d','M'+(hip-33)+' 311 Q'+(kx-29)+' '+ky+' '+(x-39)+' '+(y-30)+
          ' Q'+x+' '+(y-21)+' '+(x+35)+' '+(y-30)+' Q'+(kx+44)+' '+ky+' '+(hip+32)+' 315Z');
        shoe.setAttribute('transform','translate('+x+' '+y+') rotate('+(lift*15*q)+')');
      }
    }
    function placeOwner(){
      owner.style.zIndex=String(Math.round(atHome[1]));
      owner.style.transform='translate3d('+((atHome[0]-spot[0])*scale)+'px,'+
        ((atHome[1]-spot[1])*scale)+'px,0) translate(-50%,-50%)';
    }
    // Dwell times begin on arrival, so a long crossing or a visitor in the
    // way never eats up a whole activity. Never touch playback or the camera.
    const errands=[
      ['',...spot,2.6],['read',1024,622,5.8],['pat',1052,693,3.2],
      ['listen',815,595,5.4],['watch',630,631,5.3],['write',365,611,6.2],
      ['',...spot,2.1]
    ];
    let stop=0;
    function poseOwner(action){
      if((room.dataset.routine||'')===action)return;
      if(action)room.dataset.routine=action;
      else delete room.dataset.routine;
      room.classList.toggle('life-reading-now',action==='read'||action==='write');
      room.classList.toggle('stoop54',action==='pat');
    }
    function moveOwner(dt,resting){
      const x=atHome[0],y=atHome[1];
      const [task,ax,ay,hold]=errands[stop];
      let [tx,ty]=leaving?[310,750]:resting?[ax,ay]:mode==='greet'?spot:atHome;
      const [gx,gy]=walkTarget||guestPosition;
      if(resting&&Math.abs(gx-tx)<120&&Math.abs(gy-ty)<148)
        tx=gx+(gx>tx?-126:126);
      const dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy);
      const speed=leaving?395:mode==='idle'?117:180;
      speed55=Math.min(speed,speed55+dt*(leaving?1650:582),Math.sqrt(2*d*(leaving?1700:655)));
      const travel=Math.min(d,dt*speed55);
      const moving=d>1.2;
      owner.classList.toggle('moving55',moving);
      if(moving){
        atHome[0]+=dx*travel/d;atHome[1]+=dy*travel/d;
        step55(dx,dy,d,travel);
        placeOwner();
        if(!dialogue.hidden)speechPosition();
      }else{
        speed55=0;stepDistance=0;
        room.classList.toggle('life-side',guestPosition[0]>atHome[0]);
      }
      if(!resting||moving){poseOwner('');return;}
      idle+=dt;
      poseOwner(idle>.25&&idle<hold-.28?task:'');
      if(idle>=hold){idle=0;stop=(stop+1)%errands.length;}
    }
    function weekday(dt){
      const resting=mode==='idle'&&!research&&!leaving;
      if(!resting||!owner.matches(':hover,:focus-visible'))moveOwner(dt,resting);
      if(leaving&&walkToDoor<1){
        walkToDoor=Math.min(1,walkToDoor+dt/1.66);
        const progress=walkToDoor**2*(3-2*walkToDoor);
        camera.look(departureX+(0.11-departureX)*progress,.5,false);
      }
      if(walkTarget){
        const dx=walkTarget[0]-guestPosition[0],dy=walkTarget[1]-guestPosition[1],d=Math.hypot(dx,dy);
        const f=Math.min(1,dt*(leaving?750:348)/Math.max(d,1));
        guestPosition=[guestPosition[0]+dx*f,guestPosition[1]+dy*f];
        if(f===1)walkTarget=leaving&&walkTarget[0]!==137?[137,805]:null;
        placeVisitor(camera);
      }
    }
    // Keep the pointer attached to Ayu's head rather than the viewport.
    // When a different wall fills the frame, show a little speaker portrait.
    function speechPosition(view=camera){
      if(dialogue.hidden||!view.width)return;
      const visitor=dialogue.classList.contains('visitor56');
      const speaker=visitor?guestPosition:atHome;
      const anchor=view.point(speaker[0]/W,(speaker[1]-hostHeight)/H);
      const w=room.clientWidth,h=room.clientHeight;
      const away=anchor.x<44||anchor.x>w-44||
        (choiceOrigin?.dataset.item==='tablet'&&view.width>w*1.15);
      dialogue.classList.toggle('hr-away',away);
      const half=dialogue.offsetWidth/2;
      let x=limit(away?w/2:anchor.x+(visitor?1:-1)*Math.min(half*.35,72),half+10,w-half-10);
      let y=anchor.y-Math.max(12,18*view.scale);
      if(away){
        const top=choiceOrigin?choiceOrigin.offsetTop-choiceOrigin.offsetHeight/2:0;
        const byScreen=choiceOrigin===tablet||(!choiceOrigin&&view.point(tablet.offsetLeft/view.width,0).x<w);
        const screenTop=view.point(0,(tablet.offsetTop-tablet.offsetHeight/2)/view.height).y;
        const target=choiceOrigin?view.point(0,top/view.height).y-14:byScreen?screenTop-14:h*.365;
        const compact=byScreen&&choiceOrigin===tablet&&h<720&&w<h;
        const minY=dialogue.offsetHeight+(compact?56:nav.hidden?61:94);
        y=limit(target,Math.min(h*.54,minY),h*.54);
      }
      // On short, wide windows, slide the invitation along its tail to clear the chosen glass.
      if(!away&&choiceOrigin&&['tablet','tv','controller'].includes(choiceOrigin.dataset.item)){
        const edge=view.point(choiceOrigin.offsetLeft/view.width,0).x;
        const halfObject=choiceOrigin.offsetWidth/2;
        const offset=half+halfObject+12;
        if(edge>x&&edge-offset>=half+10)x=Math.min(x,edge-offset);
        else if(edge<x&&edge+offset<=w-half-10)x=Math.max(x,edge+offset);
      }
      dialogue.style.setProperty('--bubble-x',x+'px');
      dialogue.style.setProperty('--bubble-y',Math.round(y)+'px');
      dialogue.style.setProperty('--tail-x',limit(half+anchor.x-x,21,2*half-22)+'px');
    }
    const measureBubble=new ResizeObserver(()=>speechPosition());
    measureBubble.observe(dialogue);
    function quiet() {
      idle=0;stop=0;walkTarget=null;
      poseOwner('');
      releaseStop();
      say('',0);
      room.classList.remove('life-reaching','life-reading-now','stoop54');
      companions.hidden=true;
      clearTimeout(welcomeTimer);
      clearTimeout(conversation);
      dialogue.hidden=true;
      answers.replaceChildren();
      speech.disabled=false;
      speech.classList.remove('hr-next');
      room.classList.remove('hr-waving','hr-teacher','hr-asking','hr-deciding');
      choiceOrigin?.classList.remove('hr-selected');
      choiceOrigin?.setAttribute('aria-expanded','false');
      choiceOrigin=null;
      host.dismiss=null;
      research=false;
      mode='idle';
    }
    function show(text,next,delay,visitor=false) {
      dialogue.classList.toggle('visitor56',visitor);
      speech.setAttribute('aria-label',t(visitor?'访客':'阿鱼',visitor?'Visitor':'Ayu')+' · '+text);
      clearTimeout(conversation);
      clearTimeout(resetCaption);
      subtitle.textContent='';
      dialogue.hidden=false;
      answers.replaceChildren();
      speech.disabled=!next;
      speech.classList.toggle('hr-next',!!next);
      speech.onclick=next||null;
      const spoken=visitor?text:'“'+text+'”';
      // Prefer the natural pause in short Chinese greetings, without forcing a line break on desktop.
      const pauseAt=spoken.search(/[，。]/);
      if(!visitor&&(mode==='travel'||mode==='greet')&&pauseAt>5&&spoken.length-pauseAt<=17){
        line.textContent=spoken.slice(0,pauseAt+1);
        add(line,'span','clause561',spoken.slice(pauseAt+1));
      }else line.textContent=spoken;
      if(delay)conversation=setTimeout(function resume(){
        if(window.AyuDesign?.holding){conversation=setTimeout(resume,500);return}
        (next||quiet)();
      },delay);
      host.dismiss=quiet;
      speechPosition();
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
      if(step===.5){
        show(t('阿鱼，你好呀！我跟着小红鱼游下来的。','Hi, Ayu! I followed the little red fish down here.'),()=>greet(1),2850,true);
        return;
      }
      if(step<2){
        show(welcome[step],()=>greet(step===0 ? .5 : 2),step===0?3180:4400);
        return;
      }
      room.classList.add('hr-asking');
      show(welcome[step],null,reduced?0:14000);
      answers.setAttribute('aria-label',welcome[step]);
      replies.forEach(([label],index)=>choose(label,()=>answer(index)));
      speechPosition();
    }
    function answer(index) {
      quiet();
      window.seaMusic?.note?.(index+1);
      mode='reply';
      const respond=()=>replyToGuest(index);
      show(replies[index][0],respond,1320,true);
    }
    function replyToGuest(index){
      quiet();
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
      button.setAttribute('aria-expanded','true');
      room.classList.add('hr-deciding');
      show(text);
      answers.setAttribute('aria-label',text);
      const doors=['','爱 AI 电影院','苏七镇','游戏小屋','书房','工具房'];
      const yes=choose(t('去'+doors[index]+' →','Let’s go →'),()=>{
        const origin=choiceOrigin;
        const box=origin.getBoundingClientRect();
        quiet();
        api.guest(100*(box.left+box.width/2)/room.clientWidth,85,'walk',Math.max(40,105*scale));
        returnVisit={lamp,deskLamp,season,fed,viewX:camera.x,guest:guestPosition.slice()};
        api.revisit(index);
      });
      choose(t('先坐会儿','Stay a while'),()=>{
        const origin=choiceOrigin;quiet();origin?.focus({preventScroll:true});
      });
      speechPosition();
      host.dismiss=()=>{quiet();button.focus({preventScroll:true});};
      if(button.matches(':focus-visible'))yes.focus({preventScroll:true});
    }
    welcomeTimer=setTimeout(()=>{
      if(toDrawer)return;
      if(!previous){greet(0);return}
      const action=api.lastAction?.(),from=Number(api.intent.slice(5));
      const matches=[[],['film'],['town'],['race','squish'],['study'],['tool']];
      mode='reply';
      room.classList.add('hr-waving');
      show(matches[from]?.includes(action)?greetings[action]:t('回来啦，坐一会儿吧。','Welcome back. Make yourself at home.'),null,5100);
    },reduced?0:780);
    if(previous&&lightCount)room.classList.add('hr-starlit');
    else welcomeGlow=setTimeout(()=>bringLight(),reduced?0:1190);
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
      b.onpointerenter=e=>{if(e.pointerType==='mouse')a.hold=time+2.2;hover(e);};
      b.onpointerleave=e=>{a.hold=0;leave(e);};
      // Keep the greeting legible when a pet runs out from under the cursor.
      b.onclick=()=>{lockedUntil=performance.now()+2100;a.hold=0;use();};
      return a;
    };
    const dog = actor(pin('dog',t('喜多','Xiduo'),
      t('喜多，柯基。2020 年在深圳来到阿鱼家。','Xiduo, a corgi, joined Ayu in Shenzhen in 2020.'),
      838,705,112,79,() => {
        pause=time+4.2;
        introduceDog();
        if(!reduced)dog.body.parentElement.animate([{rotate:'0deg'},{rotate:'-6deg'},{rotate:'4deg'},{rotate:'0deg'}],{duration:630});
        if (reduced) paint();
      },'actor'),838,705,['dog','run','run2']);
    const cat = actor(pin('cat',t('求求','Qiuqiu'),t('求求','Qiuqiu'),
      1440,668,96,63,petQiuqiu,'actor'),1440,668,['sleep','cat','chase']);
    const fish = actor(pin('fish',t('红鱼','Red fish'),t('带你下来的红鱼也跟进了屋。','The fish that carried you here has followed you inside.'),
      773,207,154,78,() => {
        dash=time+2.1;
        say(t('红鱼一甩尾巴窜了出去，喜多追得更起劲了。','The fish darts away. Xiduo gives chase.'));
        if(reduced){fish.x=fish.x>746?633:880;fish.dir*=-1;paint();}
      },'fish'),773,207,['fish']);
    fish.level=207;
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
    function sleepQiuqiu(){
      room.classList.remove('qiu-rub');
      catState='sleep';changeAt=Infinity;
      Object.assign(cat,{x:1440,y:668,vx:0,vy:0,hold:0,run:0,sleep:1,dir:1});
      pose(cat);
    }
    function petTarget(){
      const left=-camera.point(0,0).x/scale;
      const gx=limit(guestPosition[0],left+88,left+room.clientWidth/scale-88);
      const x=gx+(gx>1380?-47:47);
      return [x,limit(guestPosition[1]-19,699,832)];
    }
    function petQiuqiu(){
      rememberQiu(1);
      room.classList.add('qiu-rub');
      lockedUntil=performance.now()+2800;
      say(t('求求','Qiuqiu'),3200);
      catState='rub';changeAt=Infinity;stretchUntil=time+.47;
      if(reduced){
        [cat.x,cat.y]=petTarget();paint();
        clearTimeout(napTimer);napTimer=setTimeout(sleepQiuqiu,3200);
      }
    }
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
      weekday(dt);
      if(fish.hold<=time) {
        phase+=dt*(dash>time?2.25:.79);
        fish.x=835+305*Math.sin(phase);
        const altitude=dialogue.hidden?453:207;
        fish.level+=(altitude-fish.level)*(1-Math.exp(-dt*3));
        fish.y=fish.level+42*Math.sin(2*phase+.17)+9*Math.sin(2.4*time);
        if(Math.abs(Math.cos(phase))>.04)fish.dir=Math.cos(phase)<0?1:-1;
      }
      const ground=740+9*Math.sin(2*phase+.17);
      const coming=time<4.4,pat=room.dataset.routine==='pat';
      const dogX=leaving?(camera.wide?367:452):pat?atHome[0]+67:coming?limit(guestPosition[0]+99,135,1285):Math.max(475,fish.x-48);
      follow(dog,dogX,pat?693:coming?705:ground-8,dash>time||leaving||pat?355:230,dt,time<pause&&!leaving);
      const near=catState==='rub';
      const [cx,cy]=near?petTarget():[1440,668];
      const distance=follow(cat,cx,cy,near?335:228,dt,catState==='sleep'||time<stretchUntil);
      if(near&&distance<8&&changeAt===Infinity)changeAt=time+2.85;
      if(near&&time>changeAt){catState='home';room.classList.remove('qiu-rub')}
      if(catState==='home'&&distance<2&&Math.hypot(cat.vx,cat.vy)<8)catState='sleep';
      cat.sleep+=((catState==='sleep'?1:0)-cat.sleep)*(1-Math.exp(-dt*9));
    }
    function place(a){
      // Keep layout coordinates fixed and move the whole hit target with the actor.
      a.b.style.transform='translate3d('+((a.x-a.startX)*scale)+'px,'+((a.y-a.startY)*scale)+'px,0) translate(-50%,-50%)';
    }
    function pose(a){
      place(a);
      const tucked=a===cat && a.x>1350 && a.y<707;
      const depth=tucked?701:Math.round(a.y+(a===dog?39:32));
      if(a.depth!==depth){
        a.depth=depth;
        a.b.style.zIndex=String(depth);
      }
      if(a===cat)a.b.classList.toggle('in-nest54',tucked);
      const pace=reduced?0:a.run,air=.5-.5*Math.cos(a.stride);
      // Hold a solid pose at either end of each step. Align the eyes as
      // the gait opens so the two drawings share one head in the overlap.
      const run=limit((pace-.29)/.42,0,1);
      const breath=reduced?0:(1-pace)*(1+Math.sin(time*(a===dog?3.6:2.4)))*.8;
      // A single arc carries the cat across the near edge of the basket.
      const leap=a===cat&&!reduced?Math.sin(Math.PI*limit(Math.hypot(a.x-1440,a.y-668)/159,0,1))*37:0;
      const jump=air*pace*(a===dog?11:14)+leap*100/63;
      const extension=limit((air-.34)*3.1,0,1);
      const sleeping=reduced?Number(catState==='sleep'):cat.sleep;
      const weights=a===dog?[1-run,run*(1-extension),run*extension]:
        [sleeping,(1-sleeping)*(1-run),(1-sleeping)*run];
      const lead=a.dir*pace*(a===dog?21:18);
      a.body.style.transform='translate('+lead+'%,'+(-jump-breath)+'%) rotate('+(pace*a.dir*Math.cos(a.stride+1.4)*4.5)+'deg)';
      if(a===cat){
        const nuzzle=catState==='rub'&&changeAt!==Infinity&&!reduced?
          Math.sin(Math.PI*2*limit((changeAt-time)/2.85,0,1))**2:0;
        const side=cat.x>guestPosition[0]?-1:1;
        a.body.style.rotate=(9*side*nuzzle)+'deg';
        a.body.style.translate=15*side*nuzzle+'% '+(-5*nuzzle)+'%';
      }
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
      if(!document.querySelector('dialog[open]') && !document.hidden && !window.AyuDesign?.holding) {
        update(Math.min((now-(last||now))/1000,.06));
        paint();
      }
      last=now;
      raf=requestAnimationFrame(animate);
    }
    const footprint=add(art,'span','step54');
    footprint.setAttribute('aria-hidden','true');
    function go(x,y,dragging=false){
      if(leaving)return;
      const tx=limit(x,88,W-88);
      const far=tx<304?749:tx>1327?784:tx>1158?705:630;
      const ty=limit(y,far,859);
      quiet();say('',0);
      walkTarget=[tx,ty];
      // A swipe can move the room far past the actor. Start their next step
      // from the same edge of the frame where they were still visible.
      const edge=Math.min(92,room.clientWidth/scale*.24);
      const left=-camera.point(0,0).x/scale;
      guestPosition=[limit(guestPosition[0],left+edge,left+room.clientWidth/scale-edge),guestPosition[1]];
      if(reduced){guestPosition=walkTarget;walkTarget=null;placeVisitor(camera)}
      else if(!dragging){
        footprint.style.left=px(tx);footprint.style.top=py(ty);
        footprint.getAnimations().forEach(a=>a.cancel());
        footprint.animate([{opacity:.86,scale:'.4'},{opacity:0,scale:'1.35'}],{duration:780,easing:'ease-out'});
      }
    }
    // A drag started on the visitor steers their feet. The rest of the
    // painting remains a camera, as do drags across interactive props.
    let steering=null, blockTap=false, tapClock=0;
    const capture={capture:true};
    scene.addEventListener('pointerdown',event=>{
      if(leaving||event.button!==0||!event.isPrimary||window.AyuDesign?.holding||mode==='pet')return;
      const guest=walker.querySelector('#guest');
      const r=guest?.getBoundingClientRect();
      if(!r||event.target.closest('button')||event.clientX<r.left-7||event.clientX>r.right+7||
        event.clientY<r.top||event.clientY>r.bottom+4)return;
      steering={id:event.pointerId,x:event.clientX,y:event.clientY,offset:r.bottom-event.clientY,drag:false};
      event.stopImmediatePropagation();
    },capture);
    scene.addEventListener('pointermove',event=>{
      if(!steering||event.pointerId!==steering.id||leaving)return;
      if(!steering.drag){
        if(Math.hypot(event.clientX-steering.x,event.clientY-steering.y)<6)return;
        steering.drag=true;
        scene.setPointerCapture(event.pointerId);
        scene.classList.add('guiding56');
      }
      const b=scene.getBoundingClientRect();
      const u=event.clientX-b.left;
      const edge=Math.min(66,b.width*.18);
      if(camera.wide&&(u<edge||u>b.width-edge)){
        const delta=u<edge?u-edge:u-b.width+edge;
        camera.look(camera.x+delta*.25/camera.width,.5,false);
      }
      const origin=camera.point(0,0);
      go((u-origin.x)/scale,(event.clientY+steering.offset-b.top-origin.y)/scale,true);
      event.stopImmediatePropagation();
    },capture);
    const endSteer=event=>{
      // Touch starts with implicit capture on a child such as the artwork.
      // Its loss on hand-off to the scene must not end the active gesture.
      if(event.type==='lostpointercapture'&&event.target!==scene){event.stopPropagation();return}
      if(!steering||event.pointerId!==steering.id)return;
      if(steering.drag){
        scene.classList.remove('guiding56');
        blockTap=true;clearTimeout(tapClock);
        tapClock=setTimeout(()=>blockTap=false,220);
      }
      steering=null;
    };
    for(const type of ['pointerup','pointercancel','lostpointercapture'])scene.addEventListener(type,endSteer,capture);
    scene.addEventListener('click',event=>{
      if(!blockTap||!event.detail)return;
      blockTap=false;event.preventDefault();event.stopImmediatePropagation();
    },capture);
    function keys(e){
      const step=arrowSteps[e.key];
      if(!step||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||leaving||
         document.querySelector('dialog[open]')||window.AyuDesign?.holding||e.target.closest?.('input,textarea,[contenteditable=true]'))return;
      e.preventDefault();
      const [x,y]=walkTarget||guestPosition;
      go(x+step[0],y+step[1]);
      const xx=camera.point((x+step[0])/W,0).x;
      if(xx<64||xx>room.clientWidth-64)camera.look((x+step[0])/W);
    }
    window.addEventListener('keydown',keys);
    scene.addEventListener('click',event=>{
      if(event.target.closest('button')||leaving)return;
      const rect=art.getBoundingClientRect();
      const x=(event.clientX-rect.left)/rect.width,y=(event.clientY-rect.top)/rect.height;
      if(y>.585)go(x*W,y*H);
      else quiet();
    });
    function farewell(done){
      if(leaving)return;
      quiet();
      say('',0);leaving=true;
      room.classList.add('leaving54','hr-waving');
      mode='bye';
      departureX=camera.x;
      if(!reduced){
        // If the guest starts by the window, pass in front of Ayu on the
        // near side of the carpet rather than walking through her silhouette.
        walkTarget=guestPosition[0]>atHome[0]?[Math.max(220,guestPosition[0]-185),843]:[137,805];
      }else{
        // The quiet exit has its own standing marks, even when returning from a side room.
        guestPosition=friend;
        camera.look(centre,.5,false);
      }
      if(!deskLamp){
        deskLamp=true;deskLight.setAttribute('aria-pressed','true');
        room.classList.remove('desk-lamp-off');
      }
      show(t('下次来，灯还给你留着。','I’ll leave the light on for next time.'));
      host.dismiss=null;
      window.seaMusic?.note?.(4);
      byeTimer=setTimeout(done,reduced?950:2970);
    }
    window.ayuFarewell54=farewell;
    sceneReady=true;paint();
    if(!reduced)raf=requestAnimationFrame(animate);
    return () => {
      clearTimeout(welcomeTimer);
      clearTimeout(resetCaption);
      clearTimeout(conversation);
      clearTimeout(welcomeGlow);
      for(const flight of glowFlights)flight.cancel();
      clearTimeout(byeTimer);clearTimeout(tapClock);clearTimeout(napTimer);
      if(memory){memory.close();memory=null;api.mute?.(false)}
      if(window.ayuFarewell54===farewell)delete window.ayuFarewell54;
      document.removeEventListener('visibilitychange',updateTV);
      window.removeEventListener('keydown',keys);
      modalWatch.disconnect();volumeWatch.disconnect();
      onScreen.disconnect();
      television.pause();television.removeAttribute('src');television.load();
      measureBubble.disconnect();
      cancelAnimationFrame(raf);
      grain.remove();
      camera.destroy();
      host.dismiss=null;
      document.querySelector('dialog.hr-paper[open]')?.close();
      room.remove();
    };
  };
})();
