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
 ['放映厅','Cinema','看四季短片','Watch the films','2 周，40 集。零剪辑基础的我，和 AI 小克拍了一部迷你剧。来看看？','2 weeks, 40 episodes. I’d never edited a film. Then my AI partner Xiaoke and I made a miniseries. Want a look?','film'],
 ['苏七镇奇缘','Suqi Town','走进小镇','Explore the town','8 个月。我把我们的爱情，做成了一座可以走进去的小镇。欢迎你来。','8 months. I turned our love story into a town you can walk through. Come on in.','town'],
 ['游戏厅','Arcade','挑一盒游戏','Pick a game','7 天。我做的另一款赛车游戏，陪我开一局？','7 days. Another racing game I made. Want to take it for a spin?','race'],
 ['书房','Study','翻一翻书架','Browse the shelves','每一本书，都是我的一段回忆。','Each book holds a memory of mine.','studio'],
 ['工具间','Workshop','试试工具','Try the tools','顺手做的小工具，如有需要，随意取用呀。','A few tools I made along the way. Take whatever you need.','flask'],
 ['阿鱼的房间','Ayu’s room','上台阶，敲敲门。','Climb the steps and knock.','到阿鱼家了，进去坐坐。','You’ve made it to my home. Come in and sit awhile.','gate']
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
  $('#plank span').textContent=t('认识阿鱼','Meet Ayu');
  $('#plank').setAttribute('aria-label',t('认识阿鱼，打开阿鱼的名片','Meet Ayu, open her profile'));
 $('#motto').innerHTML=t('不想用 AI 写游戏的产品经理，<span>不是好学生。</span>','Make the world just a little better.');
 $('#drive span').textContent=t('提灯入海','EXPLORE');
 $('#descent').textContent=t('阿鱼住在海底。','Ayu lives on the seabed.');
 $('#thank').textContent=t('谢谢你来看我，下次见！','Thanks for visiting. See you next time!');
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
 const api=window.AyuContent={
  ...settings, t, remember, lastAction:()=>recent, lastEpisode:()=>Number.isInteger(episode)&&episode>=0&&episode<40?episode:0, get en(){return en},get reduced(){return matchMedia('(prefers-reduced-motion:reduce)').matches},
  data:{stops:populate()},asset:path=>'assets/'+path,
  figure(pose){let im=new Image(); im.src='assets/'+pose+'.webp';im.alt='';im.draggable=false;return im},
  switch(){en=!en;try{localStorage.setItem('ayu-world-locale',en?'en':'zh')}catch{}api.data.stops=populate()},
 };
 const hatch=$('#hatch'),mast=$('.mast');
 const menu=open=>{
  mast.classList.toggle('unfold',open);
  hatch.setAttribute('aria-expanded',String(open))
 };
 // Open on crossing the waterline, then respect a manual collapse.
 api.navigation=menu;
 hatch.onclick=()=>menu(!mast.classList.contains('unfold'));
 document.addEventListener('pointerdown',e=>{if(!$('#stage').classList.contains('deep')&&!mast.contains(e.target))menu(false)});
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('#stage').classList.contains('inside')&&!document.querySelector('dialog[open]')&&mast.classList.contains('unfold')){menu(false);hatch.focus({preventScroll:true})}
 });
 mast.addEventListener('focusout',e=>{if(!$('#stage').classList.contains('deep')&&!mast.contains(e.relatedTarget))menu(false)});
 $('#plank').onclick=()=>window.ayuCard(api);
 $('#parting').onclick=()=>window.ayuLetter(api,0);
 $('#idea').onclick=()=>window.ayuLetter(api,1);
 $('#research').onclick=()=>window.ayuCard(api,true);
})();
