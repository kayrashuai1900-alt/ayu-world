/* Editorial programme notes and approved audience messages are separate.
   Drafts never enter the public board or the on-screen stream. */
(() => {
 'use strict';
 const add=(to,tag,cls,words)=>{
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  if(words)el.textContent=words;
  if(tag==='button')el.type='button';
  to.append(el);return el
 };

 const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const write=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}};
 const marks=[
  '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 6l9 7 9-7"/>',
  '<path d="M4 4h4l12 16h-4zM19 4 13 11M11 14l-6 6"/>',
  '<path d="M4 5q3-2 8 1 5-3 8-1v14q-3-2-8 1-5-3-8-1zM12 6v14M7 9l2 .4M7 12l2 .4M15 9l2-.4M15 12l2-.4"/>',
  '<path d="M14 4v12a4 4 0 1 1-4-4h1M14 4q1 5 6 5v3q-4 0-6-2"/>'
 ];
 function contact(box,{t}){
  const outer=add(box,'div','meet53');
  add(outer,'p','',t('也想做个游戏吗？','Want to make a game?'));
  add(outer,'p','',t('欢迎和阿鱼交流。','Get in touch with Ayu.'));
  const links=add(outer,'div');
  (window.AyuContactLinks?.(t)||[]).forEach(([label,url],i)=>{
   const a=add(links,'a');
   a.href=url;
   if(i){a.target='_blank';a.rel='noopener noreferrer'}
   a.title=label;a.setAttribute('aria-label',a.title);
   a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+marks[i]+'</svg>';
   if(!i||i===2)add(a,'span','',!i?t('写邮件','Email'):a.title)
  })
 }
 const questionsEN=[
  "If tomorrow were a day off, who would get your first postcard?",
  "When did someone go out of their way to help you get some rest?",
  "What small thing might your friends mention first when introducing you?",
  "What would you give Xiaoke in return?",
  "How would you explain to Xiaoke why you stayed up late last night?",
  "Which small part of yesterday would you repeat?",
  "If writing a single word could make it real, what would you write?",
  "With your computer left behind, where would you open that door?",
  "Is there a city you’d go back to on someone else’s behalf?",
  "If you met again tomorrow, what would you say to Xiaoke first?",
  "If you could meet an old friend for the first time again, how would you say hello?",
  "If you could turn yourself into a line of text, what would it say?",
  "What sentence can you finish after hearing just the first few words?",
  "How can you tell someone really understood what you just said?",
  "What note would you leave Xiaoke just before the door closed?",
  "What little thing would you set aside an evening for?",
  "How would you like Xiaoke to tell you when it’s unsure?",
  "Which part of introducing yourself makes you pause?",
  "What would you add to that unfinished drawing?",
  "If Xiaoke forgot this trip, which moment would you tell it about first?",
  "When a friend says “I’m fine,” what do you usually say next?",
  "What would you say to check in on that colleague?",
  "When you felt nervous, what did someone do to put you at ease?",
  "When did you last notice a friend seemed a little different?",
  "What feels hard to let go of even when everyone else thinks it’s fine?",
  "When you don’t feel like explaining the past, what sort of company do you want?",
  "What seemingly simple thing took you more effort than anyone realized?",
  "Apart from sharing a meal, how else might you invite a friend to spend time together?",
  "Who would you like to sit quietly beside you for a while?",
  "Has anyone asked you lately if you’re tired?",
  "What will get you out of bed tomorrow?",
  "Which minute of today would you choose?",
  "The last time someone said “Look!”, what did you see together?",
  "Who makes you feel at ease, even in silence?",
  "How did you spend the slowest day you remember?",
  "What would you like to do at your own pace?",
  "What would you tell yourself back then?",
  "Which bit of childhood would you most like to keep as you grow older?",
  "If you could write a letter like that, which moment from this year would you share?",
  "If we made one more episode, what question would you explore with Xiaoke?"
];
 function visitor(){
  let id=read('ayu54.visitor');
  if(!/^[0-9a-f]{32}$/.test(id)){
   id=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
   write('ayu54.visitor',id);
  }
  return id;
 }
 function mount(container,{id,api,stage}){
  if(!/^(film-([0-9]|[1-3][0-9])|suqi(-felt|-3d)?|felt)$/.test(id))return;
  const {t}=api,film=id.startsWith('film-'),key='ayu54.draft.'+id,flag='ayu53.danmu';
  const local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&new URLSearchParams(location.search).has('localTalk');
  const base=String(api.discussion||(local?'/ayu-talk/':''));
  const endpoint=/^\/[a-zA-Z0-9_-]+\/$/.test(base)&&/^https?:$/.test(location.protocol)?base+id:'';
  let sharing=false,ready=!endpoint,pending=false,dead=false,seq=0,rows=[],inbox=0,lane=0;
  const host=add(container,'section','talk53');
  if(film){
   const index=Number(id.slice(5)),season=window.AyuFilmNotes[Math.floor(index/10)],entry=season.episodes[index%10];
   const programme=add(host,'aside','playbill55');
   const title=add(programme,'h3','',t('本集概要','Synopsis'));
   add(title,'small','',entry.code);
   const synopsis=add(programme,'p','synopsis',entry.summary);
   synopsis.lang='zh-CN';
   const series=add(programme,'details');
   add(series,'summary','',t('创作者手记','Creator’s notes'));
   const name=add(series,'strong','',season.heading);
   name.lang='zh-CN';
   add(series,'p','',season.note).lang='zh-CN';
   if(season.notice)add(programme,'p','screen-notice',season.notice).lang='zh-CN';
   const discussion=add(host,'section','film-question');
   add(discussion,'h3','',t('看完聊聊','After the film'));
   add(discussion,'p','',t(entry.question,questionsEN[index]));
  }
  const top=add(host,'div','t53top');
  add(top,'h3','',film?t('观众留言','Audience'):t('小镇留言簿','Guestbook'));
  const toggle=add(top,'button','t53toggle');
  const board=add(host,'div','t53list'),form=add(host,'form','t53form');
  let expand;
  if(film){
   expand=add(host,'button','film-comment');
   expand.textContent=t('写留言','Write a note');
   expand.setAttribute('aria-expanded','false');
   expand.onclick=()=>{
    form.hidden=!form.hidden;
    expand.setAttribute('aria-expanded',String(!form.hidden));
    expand.textContent=form.hidden?t('写留言','Write a note'):t('收起留言','Close note');
    if(!form.hidden)textbox.focus()
   }
  }
  const textbox=add(form,'textarea');textbox.rows=2;textbox.maxLength=100;textbox.value=read(key)||'';
  textbox.placeholder=film?t('看完这一集，你在想什么？','What did this episode bring to mind?'):t('给小镇留句话吧…','A note for the town…');
  textbox.setAttribute('aria-label',t('写下留言','Write a note'));
  const foot=add(form,'div','t53foot'),state=add(foot,'small'),send=add(foot,'button');
  state.setAttribute('role','status');send.type='submit';
  if(film){
   const idea=add(host,'button','idea55');
   add(idea,'span','',t('有故事想拍？','A story to film?'));
   add(idea,'strong','',t('投给阿鱼 ↗','Pitch it ↗'));
   idea.onclick=()=>{
    const video=stage.querySelector('video.pw-video');
    const playing=video&&!video.paused;
    if(playing)video.pause();
    const letter=window.ayuLetter(api,0,'','',t('我想拍一个这样的故事……','Here’s a story I’d love to see filmed…'),'film');
    letter?.addEventListener('close',()=>{
     if(playing&&video.isConnected&&video.matches('.pw-video'))video.play().catch(()=>{});
    },{once:true});
   }
  }
  const stream=add(stage,'div','stream53');stream.setAttribute('aria-hidden','true');
  let on=read(flag)!=='off'&&!api.reduced;
  function showSwitch(){
   toggle.setAttribute('aria-pressed',String(on));
   toggle.textContent=on?t('弹幕 开','Live on'):t('弹幕 关','Live off');
   toggle.title=on?t('关闭弹幕','Hide comments'):t('显示弹幕','Show comments');
   if(!on)stream.replaceChildren()
  }
  function sail(row){
   if(!on||!row||dead||document.hidden||!stage.isConnected)return;
   const item=add(stream,'span','',row.text);
   item.style.setProperty('--stream-width',stage.clientWidth+'px');
   item.style.top=(6+12*(lane++%3))+'%';
   if(api.reduced)item.classList.add('still');
   item.onanimationend=()=>item.remove();
   if(stream.childElementCount>3)stream.firstChild.remove()
  }
  function replay(){
   if(!on||document.hidden||!rows.length)return;
   sail(rows[seq++%Math.min(rows.length,5)]);
  }
  toggle.onclick=()=>{on=!on;write(flag,on?'on':'off');showSwitch();if(on)replay()};
  showSwitch();
  const timer=setInterval(replay,6500);
  function draw(data){
   rows=data.filter(r=>r&&typeof r.text==='string'&&r.text.trim()).slice(0,23);
   board.replaceChildren();
   for(const r of rows){
    const line=add(board,'article'),meta=add(line,'div');
    add(meta,'span','',r.series?t('提灯客 · 全剧留言','Visitor · Series'):t('提灯客','A visitor'));
    if(Number.isFinite(r.at))add(meta,'time','',new Date(r.at).toLocaleString(api.en?'en-GB':'zh-CN',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}));
    add(line,'p','',r.text)
   }
   if(film){
    board.hidden=top.hidden=!rows.length;
    form.hidden=!rows.length&&expand.getAttribute('aria-expanded')!=='true';
    expand.hidden=!!rows.length;
   }else if(!rows.length){
    const quiet=add(board,'div','t53quiet');
    quiet.innerHTML='<svg viewBox="0 0 200 94" aria-hidden="true"><path d="M12 82Q60 81 92 69T186 58M53 84q68-17 110-12M74 50l75-34-33 47-15-16-27 3zm27-3 48-31m-48 31-1 14 9-6"/><path d="M22 66Q69 69 60 42T33 39Q31 58 72 48" stroke-dasharray="3 6"/><path class="star" d="M69 8q0 9 8 9-8 0-8 10 0-10-9-10 9 0 9-9M163 32q0 6 6 6-6 0-6 6 0-6-6-6 6 0 6-6"/></svg>';
    add(quiet,'p','',t('把一句话留在河边','Leave a note by the river'))
   }
  }
  // Keep the raw draft keyed by topic. Closing an episode or switching
  // language should not act as a send, delete, or publish operation.
  let saved=true;
  function hint(message=''){
   const draft=textbox.value.trim().length>0;
   state.textContent=message||(!saved?t('未能保存，请先复制','Could not save. Copy first.'):
     !ready?t('正在打开…','Opening…'):pending?t('等待确认…','Sending…'):
     sharing?t('阿鱼审核后公开','Public after review'):
     draft?t('已存本机 · 尚未提交','Saved here · not sent'):t('离线 · 仅保存在本机','Offline · saved here only'));
   send.textContent=pending?t('提交中…','Posting…'):sharing?t('提交留言 ↗','Submit ↗'):t('复制留言','Copy note');
   send.disabled=!ready||pending||!draft
  }
  const stop=new AbortController();
  async function request(text){
   const ctrl=new AbortController(),cancel=()=>ctrl.abort();
   stop.signal.addEventListener('abort',cancel,{once:true});
   const expiry=setTimeout(cancel,5100);
   try{
    const res=await fetch(endpoint,{signal:ctrl.signal,cache:'no-store',credentials:'omit',redirect:'error',
     ...(text?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,deviceId:visitor()})}:{})});
    if(!res.ok)throw Error(String(res.status));
    const body=await res.json();
    if(body.moderated!==true||!Array.isArray(body.messages)||(text&&body.status!=='pending'))throw Error('format');
    return body.messages
   }finally{clearTimeout(expiry);stop.signal.removeEventListener('abort',cancel)}
  }
  async function sync(){
   if(dead||document.hidden||pending)return;
   const serial=++inbox;
   try{
    const data=await request();
    if(dead||serial!==inbox)return;
    if(!sharing||!ready){sharing=ready=true;hint()}
    if(rows.map(r=>r.id).join()!==data.map(r=>r.id).join()){
     const previous=new Set(rows.map(r=>r.id));draw(data);stream.replaceChildren();
     sail(rows.find(r=>!previous.has(r.id)))
    }
   }catch{
    if(!dead&&!ready){ready=true;hint()}
   }
  }
  textbox.oninput=()=>{saved=write(key,textbox.value);hint()};
  textbox.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();form.requestSubmit()}};
  form.onsubmit=async e=>{
   e.preventDefault();const text=textbox.value.trim().replace(/\s*[\r\n\t]+\s*/g,' ');
   if(!text||!ready||pending)return;
   if(!sharing){
    try{await navigator.clipboard.writeText(textbox.value);hint(t('已复制，未发送','Copied · not sent'))}
    catch{textbox.focus();textbox.select();hint(t('文字已选中，请复制','Selected. Copy the text.'))}
    return;
   }
   pending=true;textbox.readOnly=true;hint();inbox++;
   let message;
   try{
    await request(text);if(dead)return;
    if(read(key)===textbox.value)write(key,'');
    textbox.value='';saved=true;
    message=t('已提交，等阿鱼审核','Submitted for review');
   }catch(error){
    message=error.message==='429'?t('歇一会再发','Try again shortly'):t('未确认提交，请稍后重试','Not confirmed. Retry later.')
   }finally{
    pending=false;textbox.readOnly=false;if(!dead)hint(message)
   }
  };
  draw([]);hint();replay();
  if(endpoint){
   document.addEventListener('visibilitychange',sync,{signal:stop.signal});
   sync();
  }
  const refresh=endpoint?setInterval(sync,11000):null;
  return ()=>{dead=true;stop.abort();clearInterval(timer);clearInterval(refresh);stream.remove();host.remove()}
 }
 window.AyuTalk={mount,contact};
})();
