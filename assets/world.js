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
 ['放映厅','Cinema','看四季短片','Watch the films','从第一集用三天，到第四季整季用三天。','Three days for episode one. Three days for all of season four.','film'],
 ['苏七镇奇缘','Suqi Town','走进小镇','Explore the town','我和爱人相识、相爱的故事。','How my partner and I met and fell in love.','town'],
 ['游戏房','Game room','玩落日飞车','Play Sunset Rally','阿鱼在沙发上给你留了个位置。','There’s a seat for you on the sofa.','race'],
 ['书房','Study','翻一翻书架','Browse the shelves','七段经历，七本在读的书。','Seven chapters of work and seven books on my shelf.','studio'],
 ['工具间','Workshop','试试工具','Try the tools','挂在墙上的都能用。','Each tool on the wall is yours to try.','flask'],
 ['阿鱼的房间','Ayu’s room','敲敲门','Knock','上台阶，敲敲门。','Climb the steps and knock.','gate']
 ];
 function populate(){
  document.documentElement.lang=en?'en':'zh-CN';
  document.title=t('阿鱼的世界 · 提灯入海','Ayu’s World · Into the Sea');
  $('#stage').setAttribute('aria-label',t('阿鱼的世界，滚动下潜','Ayu’s World. Scroll to dive.'));
  $('#clock').setAttribute('aria-label',t('切换海面光线','Change the light'));
  $('.links').setAttribute('aria-label',t('主导航','Navigation'));
  $('.stones').setAttribute('aria-label',t('旅程站点','Dive stops'));
  $('.travel').setAttribute('aria-label',t('沿途移动','Along the way'));
  $('h1 img').alt=t('阿鱼的世界','Ayu’s World');
  $('.links [data-direct]').textContent=t('写信','Write');
  $('#leave').textContent=t('←　回到海里','←  Back to sea');
  $('#plank span').innerHTML=t('赶时间？<small>看名片</small>','In a hurry?<small>About Ayu</small>');
  $('#motto').textContent=t('良鱼在渊，小鱼在渚。','In the depths, a fine fish. In the shallows, a little one.');
  $('#poem').textContent=t('化自《诗经 · 小雅 · 鹤鸣》','Adapted from the Book of Songs · Crane Calls');
  const s=$('#origin');
  s.querySelector('h2').textContent=$('#motto').textContent;
  s.querySelector('p').textContent=t('《诗经 · 小雅 · 鹤鸣》里写，「鱼潜在渊，或在于渚。」','In the Book of Songs, the fish dive deep, or linger in the shallows.');
  s.querySelector('p+p').textContent=t('阿鱼的鱼，是魔兽世界里用了十多年的名字「良鱼」。鱼平时潜在深处，游下去才看得见。','I’ve used the name Liangyu in World of Warcraft for over a decade. That’s where the “yu” in Ayu comes from. Fish hide in deep water. Dive in and you’ll find them.');
  s.querySelector('button').textContent=t('合上','Close');
  $('#thank').textContent=t('谢谢你来看我。','Thank you for coming to see me.');
  $('#again').textContent=t('再走一遍　↻','Dive again  ↻');
  $('#parting').textContent=t('写一封信　↗','Write a letter  ↗');
  document.querySelectorAll('[data-locale]').forEach(b=>{b.textContent=t('EN','中文');b.setAttribute('aria-label',t('Switch to English','切换至中文'))});
  document.querySelectorAll('[data-ver]').forEach(b=>b.textContent='V'+settings.version);
  return labels.map(([z,e,act,action,desc,summary,img])=>({name:t(z,e),action:t(act,action),summary:t(desc,summary),art:img+'.webp'}))
 }
 const api=window.AyuContent={
  ...settings, t, get en(){return en},get reduced(){return matchMedia('(prefers-reduced-motion:reduce)').matches},
  data:{stops:populate()},asset:path=>'assets/'+path,
  figure(pose){let im=new Image(); im.src='assets/'+pose+'.webp';im.alt='';im.draggable=false;return im},
  switch(){en=!en;try{localStorage.setItem('ayu-world-locale',en?'en':'zh')}catch{}api.data.stops=populate()},
 };
 $('#origin button').onclick=()=>$('#origin').close();
 $('#poem').onclick=()=>$('#origin').showModal();
 $('#plank').onclick=()=>window.ayuCard(api);
 $('#parting').onclick=()=>window.ayuLetter(api);
})();
