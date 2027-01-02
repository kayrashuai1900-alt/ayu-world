'use strict';
(() => {
 const settings=window.AyuSettings;
 let lang=new URLSearchParams(location.search).get('lang');
 if(!lang)try{lang=localStorage.getItem('ayu-world-locale')}catch{}
 let en=lang?lang==='en':!/^zh/i.test(navigator.language);
 const t=(zh,english)=>en?english:zh;
 const $=s=>document.querySelector(s);
 const labels=[
 ['海边','The shore'],
 ['爱 AI 电影院','Love AI Cinema','看四季短片','Watch the films','“2 周，40 集。零剪辑基础的我，和 AI 小克拍了一部迷你剧。来看看？”','“40 episodes in two weeks. I’d never edited a film before I made this series with Xiaoke, my AI partner.”','film'],
 ['浪漫游戏厅','Romantic Arcade','沿河街走走','Explore the riverfront','“8 个月。我把我们的爱情，做成了一座可以走进去的小镇。欢迎你来。”','“In eight months I turned our love story into a town you can walk through. Welcome!”','town'],
 ['游戏小屋','Game Cabin','挑一盒游戏','Pick a game','“赛车和捏捏乐都在这儿。陪我玩一局？”','“A little racing, a little squishing. Want to play?”','race'],
 ['书房','Study','翻一翻书架','Browse the shelves','每一本书，都是我的一段回忆。','Each book holds a memory of mine.','studio'],
 ['奇思妙想工具房','Wonder Workshop','试试工具','Try the tools','“做完赛车和捏捏乐，我又做了封面生成器、股票雷达……好多想法，我都想试试。”','“After the racing and squishy games, I made a cover maker and a stock radar. I love trying things out.”','flask'],
 ['阿鱼的家','Ayu’s home','上台阶，敲敲门。','Climb the steps and knock.','“到我家啦，进来坐坐？”','You’ve made it to my home. Come in and sit awhile.','gate']
 ];
 // A visit remembers only the last interaction and episode in this tab.
 // Drafts and personal information never enter this small record.
 const visitKey='ayu-visit-43';
 let recent='',episode=0;
 try{
  const visit=JSON.parse(sessionStorage.getItem(visitKey));
  if(visit){recent=visit.action;episode=visit.episode}
 }catch{}
 function remember(action,index){
  recent=action;
  if(action==='film')episode=index;
  try{sessionStorage.setItem(visitKey,JSON.stringify({action,episode}))}catch{}
 }
 function populate(){
  document.documentElement.lang=en?'en':'zh-CN';
  document.title=t('阿鱼的世界 · 提灯入海','THINKING GYRO');
  $('#stage').setAttribute('aria-label',t('阿鱼的世界，滚动下潜','Ayu’s World. Scroll to dive.'));
  $('#clock').setAttribute('aria-label',t('切换海面光线','Change the light'));
  $('.links').setAttribute('aria-label',t('主导航','Navigation'));
  $('.stones').setAttribute('aria-label',t('旅程站点','Dive stops'));
  $('.travel').setAttribute('aria-label',t('沿途移动','Along the way'));
  $('#hatch').setAttribute('aria-label',t('导航','Navigation'));
  $('.links [data-direct] span').textContent=t('写信','Write');
  $('.links [data-direct]').title=t('写信','Write');
  $('#leave').textContent=t('←　回到海里','←  Back to sea');
  document.querySelectorAll('.portrait53').forEach(b=>{
   b.title=t('阿鱼的简历','Ayu’s profile');b.setAttribute('aria-label',b.title)
  });

 $('#motto').innerHTML=t('“不想用 AI 写游戏的产品经理，<span>不是好学生。”</span><span class="by-ayu">—阿鱼</span>','Make the world just a little better.');
 $('#drive span').textContent=t('提灯入海','EXPLORE');
 $('#descent').textContent=t('跟着红鱼走，阿鱼住在海底。','Follow the red fish to Ayu’s home.');
 $('#thank').innerHTML=t('谢谢你来看我，<span>下次见！</span>','Thanks for visiting. <span>See you next time!</span>');
 $('#ashore').textContent=t('上岸','Step ashore');
 $('#again').textContent=t('再走一遍','Dive again');
 const invites=[
  ['#parting',t('一起做点什么','Work together'),t('找阿鱼一起做点什么？','Shall we work together?')],
  ['#idea',t('聊聊想法','Share an idea'),t('有个想法，请阿鱼帮忙做出来','I’d like your help bringing an idea to life')],
  ['#research',t('研究意向','Research'),t('我是老师，想了解研究意向','I teach and would like to hear about your research')]
 ];
 for(const [selector,short,long] of invites){
  const button=$(selector);
  button.textContent=short;button.title=long;button.setAttribute('aria-label',long)
 }
 document.querySelectorAll('[data-locale]').forEach(b=>{b.textContent=t('EN','中文');b.setAttribute('aria-label',t('Switch to English','切换至中文'))});
  document.querySelectorAll('[data-ver]').forEach(b=>b.textContent='V'+settings.version);
  return labels.map(([z,e,act,action,desc,summary,img])=>({name:t(z,e),action:t(act,action),summary:t(desc,summary),art:img+'.webp'}))
 }
 // Keep the actual wording accessible and editable, including offline.
 // A sign without an exact match, or a failed image, stays ordinary live text.
 const lettering=new Map([
  ['阿鱼的好朋友克劳德','film'],['爱 AI 电影院','cinema'],['浪漫游戏厅','arcade'],
  ['奇思妙想工具房','tools'],['阿鱼的家','home'],['苏七镇奇缘','town'],
  ['游戏小屋','cabin'],['茹公桥','bridge'],['书房','study'],
  ['热映中','mini-on'],['小克','mini-claw'],['排片表','mini-bill'],
  ['进书房','mini-open'],['简历','mini-cv'],['我的十年','mini-ten'],
  ['在读','mini-books'],['作品','mini-work'],['股票雷达','mini-radar'],
  ['果冻 Logo','mini-jelly'],['纯色封面','mini-cover'],['落日飞车','mini-car'],
  ['捏捏乐','mini-squish']
 ]);
 // The title on shore is already painted. Fetch underwater lettering on the
 // first dive and small plaques only when an interior is within reach.
 const sheets=new Map();
 function prepareInk(small=false){
  if(en||sheets.has(small))return;
  const sheet=new Image();
  sheets.set(small,sheet);
  sheet.onload=()=>document.documentElement.classList.add(small?'has-small-ink':'has-ink');
  sheet.onerror=()=>sheets.delete(small);
  sheet.fetchPriority='low';
  sheet.src=small?'assets/little531.webp':'assets/ink531.webp';
 }
 const api=window.AyuContent={
  prepareInk,
  sign(el,text=el.textContent){
   if(el.textContent!==text)el.textContent=text;
   el.dataset.lettering=lettering.get(text.trim())||'';
   if(el.dataset.lettering&&!el.classList.contains('entry'))prepareInk(el.dataset.lettering.startsWith('mini-'));
   return el
  },
  ...settings, t, remember, lastAction:()=>recent, lastEpisode:()=>Number.isInteger(episode)&&episode>=0&&episode<40?episode:0, get en(){return en},get reduced(){return matchMedia('(prefers-reduced-motion:reduce)').matches},
  data:{stops:populate()},asset:path=>'assets/'+path,
  figure(pose){let im=new Image(); im.src='assets/'+pose+(['stand','welcome'].includes(pose)?'-v52':'')+'.webp';im.alt='';im.draggable=false;return im},
  switch(){en=!en;try{localStorage.setItem('ayu-world-locale',en?'en':'zh')}catch{}api.data.stops=populate()},
 };
 const hatch=$('#hatch'),mast=$('.mast');
 const menu=(open,deep=$('#stage').classList.contains('deep'))=>{
  mast.classList.toggle('unfold',open);
  hatch.title=t(deep?'回到海边':open?'收起导航':'展开导航',deep?'Back to the shore':open?'Close navigation':'Open navigation');
  hatch.setAttribute('aria-label',hatch.title);
  hatch.setAttribute('aria-expanded',String(open))
 };
 // Open on crossing the waterline, then respect a manual collapse.
 api.navigation=menu;
 hatch.onclick=()=>{
  if($('#stage').classList.contains('deep')){api.toShore();return}
  menu(!mast.classList.contains('unfold'));
  if(!mast.classList.contains('unfold'))hatch.setAttribute('aria-expanded','false')
 };
 menu(false);
 document.addEventListener('pointerdown',e=>{if(!$('#stage').classList.contains('deep')&&!mast.contains(e.target))menu(false)});
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('#stage').classList.contains('inside')&&!document.querySelector('dialog[open]')&&!$('#stage').classList.contains('deep')&&mast.classList.contains('unfold')){menu(false);hatch.focus({preventScroll:true})}
 });
 mast.addEventListener('focusout',e=>{if(!$('#stage').classList.contains('deep')&&!mast.contains(e.relatedTarget))menu(false)});
 document.querySelectorAll('.portrait53').forEach(b=>b.onclick=()=>window.ayuCard(api));
 $('#parting').onclick=()=>window.ayuLetter(api,0);
 $('#idea').onclick=()=>window.ayuLetter(api,1);
 $('#research').onclick=()=>window.ayuCard(api,true);
})();
