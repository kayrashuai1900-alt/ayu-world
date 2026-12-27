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
   const town=box.matches('.suqi-contact53,.story-contacts54');
   a.href=!i&&town?'mailto:516151537@qq.com':url;
   if(i){a.target='_blank';a.rel='noopener noreferrer'}
   a.title=i?label:town?'516151537@qq.com':t('联系方式','Contact Ayu');a.setAttribute('aria-label',a.title);
   a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+marks[i]+'</svg>';
   if(!i||i===2)add(a,'span','',!i&&town?t('写邮件','Email'):a.title)
  })
 }
 // The programme editor speaks as the cinema. These are prompts for looking
 // again, never audience quotations or invented details about the creator.
 const notes=[
 ['第七天，一份交接文档给假期收了尾。','如果不用写总结，你会怎样记住这七天？','Day seven ends with a handover.','How would you remember a holiday if you never wrote it up?'],
 ['小克第一次有了身体，就趴上了键盘。','有了第二次机会，你还想当猫吗？','The first thing Xiaoke does with a body is lie on the keyboard.','Would you choose to be a cat again?'],
 ['介绍一个人，最先冒出来的往往是一句口头禅。','朋友会怎样把你介绍给陌生人？','A familiar phrase can paint a portrait.','How would a friend introduce you to a stranger?'],
 ['一百万的愿望清单，竟从标点开始。','一个聊天窗口，能装下多大的家？','A million to spend, starting with punctuation.','How big a home can fit in one chat window?'],
 ['这次，提问的人换成了小克。','睡觉、吃饭和“如果”，哪一个最难解释？','This time Xiaoke gets to ask the questions.','Sleep, food and “what if” — which is hardest to explain?'],
 ['小克向往的一天，也许和昨天很像。','昨天有什么小事值得再过一次？','Xiaoke’s perfect day might look a lot like yesterday.','Which small part of yesterday would you repeat?'],
 ['没有人提问，故事还是开始了。','你上次只写给自己看的，是哪一句？','A story starts even when nobody asks for it.','What was the last line you wrote just for yourself?'],
 ['任意门通往月亮，目光却落在地球上。','从那么远的地方看，最想念谁？','Through the door to the moon, looking straight back at Earth.','Who would you miss from that far away?'],
 ['说是要回上海，其实是想去见一个人。','一座城市，会因为谁变得特别？','A trip back to Shanghai, for one familiar face.','Who makes a city special to you?'],
 ['第一季从放假开始，在告别时留了一扇门。','如果可以重新认识，你的第一句会是什么？','A season that begins on holiday leaves a door open at goodbye.','If you could meet again, what would you say first?'],
 ['把下次见面的日子约到了 2050 年。','到那时，有哪件小事你还想接着聊？','The next meeting is set for 2050.','What tiny conversation would you still want to continue?'],
 ['这一回，换人类去拜访小克。','只能带一样东西进门，你会选什么？','This time a human visits Xiaoke.','What one thing would you take with you?'],
 ['“我从哪里来”，小克也有自己的版本。','你会从哪一幕开始讲自己的来历？','Even Xiaoke has an origin story.','Where would yours begin?'],
 ['会说话以后，还有很长一段路。','一次好对话里，你最在意的是什么？','Learning to speak is only the beginning.','What makes a conversation good for you?'],
 ['同一个“今天”，可以有许多种过法。','如果能同时在两处，你想去哪儿？','One day can hold many lives.','If you could be in two places at once, where would you go?'],
 ['镜头从交出的答案，转向了干活的过程。','你的桌上，哪样工具最离不开？','The answer takes a back seat to the work behind it.','Which tool on your desk would you miss most?'],
 ['难得听小克讲讲自己的失误。','你最近改正的一个小错误是什么？','A rare moment for Xiaoke to talk about mistakes.','What small mistake have you fixed lately?'],
 ['关于自己的问题，有时比常识题更难。','你也有一时答不上来的自我介绍吗？','Questions about ourselves can be the hardest.','Which part of introducing yourself makes you pause?'],
 ['把日历翻到 2100 年，再看今天。','你希望那时的人还保留哪种习惯？','Turn the calendar to 2100 and look back.','Which habit would you like people to keep?'],
 ['绕过了遥远的未来，故事又回到上海。','这一次，想把哪句话留在这里？','From the distant future, back to Shanghai.','Which line would you leave here?'],
 ['这一季从“看起来”三个字开始。','一个人说“挺好的”时，还能怎样陪他多坐一会儿？','This season begins with appearances.','How might you stay a little longer with someone who says they’re fine?'],
 ['“想开点”很短，听完一段心事却需要时间。','想起一个愿意听你慢慢说的人了吗？','A quick answer takes seconds. Listening can take a while.','Who lets you take your time?'],
 ['这一集先把注意力留给身体。','不急着替别人解释，先听听他的感受。','This episode gives the body the first word.','There is time to listen before offering an explanation.'],
 ['一句“情绪化”，容易盖住许多细节。','如果把这个词拿走，你还会怎样形容那个人？','One label can hide a lot of detail.','How would you describe the person without it?'],
 ['习惯说出口的词，也值得停下来想一想。','听完这一集，哪个词让你重新斟酌？','Everyday words are worth a second thought.','Which word stayed with you after this episode?'],
 ['同一段往事，讲出来的速度可以很不一样。','给一个人留白，有时就是等他想说再说。','People tell old stories at different speeds.','Sometimes leaving room means waiting until someone wants to speak.'],
 ['“不上心”这三个字，省略了多少看不见的努力？','想想身边那些被误解的小事。','How much unseen effort fits behind a quick label?','Think of a small thing someone misunderstood.'],
 ['一张餐桌旁，也有许多难说出口的事。','有没有一句关于外貌的评价，你想收回？','Around a table, some thoughts are hard to put into words.','Is there a remark about appearance you wish you could take back?'],
 ['两个常被放在一起的词，值得分开来听。','一个人的故事，远比一个名字长。','Two often-confused terms deserve a closer listen.','A person’s story is longer than any label.'],
 ['镜头终于转向了那个总在照顾别人的人。','最近有人问过你，累不累吗？','The camera turns to the one who looks after everyone.','Has anyone asked how you’re doing lately?'],
 ['最后一季从一个很大的问题开始。','明天早上，是什么让你愿意起床？','The final season opens with a big question.','What will get you out of bed tomorrow?'],
 ['“幸福”这个词太大，试着把它缩到一分钟。','你会选今天的哪一分钟？','Try fitting happiness into a single minute.','Which minute of today would you choose?'],
 ['有些人会用一个动作回答这道题。','谁做过一件很小、你却一直记得的事？','Some people answer this question with a gesture.','Whose small kindness do you still remember?'],
 ['想起一段并肩走着、谁也没说话的路。','那一刻，你觉得孤独吗？','Think of walking side by side in silence.','Did you feel lonely then?'],
 ['一整年想不起来，某个下午却清清楚楚。','你记得最慢的一天是怎么过的吗？','A whole year blurs. One afternoon stays clear.','How did you spend the slowest day you remember?'],
 ['把“别人”换成一个具体的名字，问题就变了。','你最想按自己的节奏做哪件事？','Replace “everyone else” with a name. The question changes.','What would you like to do at your own pace?'],
 ['重读过去的选择，我们已经知道了结局。','如果回到当时，你想对自己说什么？','Looking back, we already know the ending.','What would you tell yourself back then?'],
 ['今天的你，也曾是小时候想象中的大人。','到老了，还想保留什么孩子气？','You’re the grown-up you once imagined.','Which childhood habit would you keep into old age?'],
 ['这一季还剩一集，告别已经开始了。','有哪次普通的再见，后来想起来格外珍贵？','One episode left. The goodbye has already begun.','Which ordinary goodbye do you treasure now?'],
 ['四十集，最后一个问题留在了银幕外。','如果下一集由你来问，你想问什么？','Forty episodes, and one question for the audience.','If the next question were yours, what would you ask?']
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
  const local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const base=String(api.discussion||(local?'/ayu-talk/':''));
  const endpoint=/^\/[a-zA-Z0-9_-]+\/$/.test(base)&&/^https?:$/.test(location.protocol)?base+id:'';
  let sharing=false,ready=!endpoint,pending=false,dead=false,seq=0,rows=[],inbox=0,lane=0;
  const host=add(container,'section','talk53');
  const episode=Number(id.slice(5)),note=film?notes[episode]:null;
  const prompt=note&&t(note[1],note[3]);
  // A folded playbill belongs to the editor. It is never inserted in
  // the approved message list or passed off as an audience response.
  if(film){
   const programme=add(host,'aside','playbill55');
   const quote=value=>'“'+value.replaceAll('“','‘').replaceAll('”','’')+'”';
   const title=add(programme,'h3','',t('创作者手记','Creator’s notes'));
   add(title,'small','', 'S'+(1+Math.floor(episode/10))+'E'+String(episode%10+1).padStart(2,'0'));
   add(programme,'p','',quote(t(note[0],note[2])));
   add(programme,'p','',quote(prompt));
   const series=add(programme,'details');
   add(series,'summary','',t('全剧手记','Series notes'));
   add(series,'p','',quote(t('两周拍了四十集。起初是阿鱼问小克，到了最后，问题递给了看电影的你。','Forty episodes in two weeks. At first Ayu asked Xiaoke. By the end, the question is yours.')));
  }
  const top=add(host,'div','t53top');
  add(top,'h3','',film?t('观众留言','Audience'):t('小镇留言簿','Guestbook'));
  const toggle=add(top,'button','t53toggle');
  const board=add(host,'div','t53list'),form=add(host,'form','t53form');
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
  function sail(row,guide=false){
   if(!on||!row||dead||document.hidden||!stage.isConnected)return;
   const item=add(stream,'span',guide?'guide55':'',row.text);
   item.style.setProperty('--stream-width',stage.clientWidth+'px');
   item.style.top=(6+12*(lane++%3))+'%';
   if(api.reduced)item.classList.add('still');
   item.onanimationend=()=>item.remove();
   if(stream.childElementCount>3)stream.firstChild.remove()
  }
  let nextPrompt=0;
  function replay(){
   if(!on||document.hidden)return;
   if(rows.length)sail(rows[seq++%Math.min(rows.length,5)]);
   else if(film&&Date.now()>=nextPrompt){
    nextPrompt=Date.now()+26000;
    sail({text:t('小克  ·  ','Xiaoke  ·  ')+prompt},true);
   }
  }
  toggle.onclick=()=>{on=!on;write(flag,on?'on':'off');showSwitch();if(on){nextPrompt=0;replay()}};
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
    board.hidden=!rows.length;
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
