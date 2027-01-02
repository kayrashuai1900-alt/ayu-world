/* Edits are simple data. No user input is evaluated or rendered as HTML. */
(() => {
 'use strict';
 const query=new URLSearchParams(location.search), studio=self!==parent&&query.has('studio');
 const raw=JSON.parse(document.getElementById('ayu-edits').textContent);
 const local=location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname);
 const savedKey='ayu563.local.design';
 const embedded=raw.format==='ayu52';
 let data=raw;
 if(!embedded&&local&&!studio&&query.get('draft')!=='0')try{data=JSON.parse(localStorage.getItem(savedKey))||raw}catch{}
 const sq=window.AyuSettings.games.find(g=>g.id==='squish'),baseURL=sq.url;
 const radar=window.AyuSettings.tools.find(x=>x.id==='stocks'),radarBase=radar.fullURL;
 const {cinema,town}=window.AyuSettings,defaults=[cinema.mobileURL,town.felt];
 function link(value,fallback){
  if(value==='')return '';
  if(typeof value==='string'&&value.length<1400)try{
   const u=new URL(value);
   if(u.protocol==='https:'&&!u.username&&!u.password)return value;
  }catch{}
  return fallback
 }
 function setGame(){
  cinema.mobileURL=link(data.filmUrl,defaults[0]);
  radar.fullURL=link(data.stockUrl,radarBase);
  town.felt=link(data.feltUrl,defaults[1]);
  sq.url=baseURL;
  if(data.squish==='')sq.url='';
  if(typeof data.squish==='string'&&data.squish)try{
   const u=new URL(data.squish);
   if(u.protocol==='https:'&&!u.username&&!u.password)sq.url=u.href
  }catch{}
 }
 setGame();
 if(!studio&&![data.copy,data.desktop,data.mobile,data.hidden].some(v=>v&&Object.keys(v).length))return;

 const media=matchMedia('(max-aspect-ratio:4/5), (max-width:670px) and (orientation:portrait)');
 const layout=()=>media.matches?'mobile':'desktop';
 const origins=new WeakMap(),moved=new Map(),groups=new WeakMap();
 const skip='script,style,svg,option,textarea,input,select,noscript,.sr,ayu-feedback,[data-studio-ui],#time-note,#discovery,#soundtext,.environment,.stones,.talk53,.stream53,.meet53,.pw-options,.pw-loading';
 const areas={
  '.opening h1':'站名','#motto':'首页短句','#drive':'提灯入口','#shore-profile':'阿鱼头像 · 简历','#nav-profile':'导航头像 · 简历','.badge53':'站点标签','#descent':'下潜提示',
  '#guest':'提灯访客','.landmark':'海岛与入口','.threshold img':'门口的阿鱼',
  '.copy':'站点介绍','.travel':'上下站导航','.room-top':'房间导航',
  '#ashore':'上岸','#leave':'返回','#onward':'下一站','#room-title':'房间名',
  '.pw-host-seat':'沙发上的阿鱼','.pw-usher':'小克','.pw-cartridges':'卡带墙','.pw-cartridge':'游戏卡带',
  '.pw-track':'整条胶片','.pw-title-line':'放映厅标题区','.pw-tv':'游戏屏幕','.pw-greeting':'阿鱼的对话','.pw-caption':'影片信息','.pw-speech':'小克的对话',
  '.hr-ayu':'阿鱼','.hr-actions':'房间操作','.hr-pin':'房间物件','.cab-spot':'书房物件',
  '.cab-tools':'整块工具板','.cab-tool':'工具','.cab-tag':'标签','.cab-portfolio':'作品集','.cab-read':'推荐阅读','.cab-book':'书本','.cab-kitten':'DJI 疆小喵',
  '#thank':'道别','#again':'再走一遍',
  '.opening':'首页站名与短句','.mast':'顶部导航','.last-words nav':'告别页联系入口',
  '.pw-intro':'进门文字','.pw-controls':'排片操作区','.pw-mementos':'游戏纪念卡架',
  '.pw-album':'游戏收藏册','.pw-sit':'开始游戏按钮','.pw-stub':'手机试玩二维码',
  '.town-felt-link':'苏七镇奇缘 · 游戏入口','.cottage-link53':'游戏小屋 · 入口','.town-history53':'2D 历史版链接',
  '.cab-hint':'房间介绍','.hr-dialogue':'阿鱼的对话框','.space-view-nav':'房间视角导航',
  '.cab-reading-book':'推荐书封面','.pw-keepsake':'游戏纪念卡','#hatch':'导航与回顶部'
 };
 const names=Object.entries(areas);
 const limit=(a,min,max,other)=>Number.isFinite(a)?Math.max(min,Math.min(a,max)):other;
 // Visibility is a reversible layer over the artwork, independent of layout
 // and copy. Never change the hidden/inert state owned by a room itself.
 const protectedControls='#leave,.hr-close,.cab-close,.pw-leave,.hr-rise,#ashore,#again';
 const hiddenRule=id=>{
  const entry=data.hidden?.[id],scope=typeof entry==='string'?entry:entry?.scope;
  return scope==='both'||scope===layout()
 };
 window.AyuHidden=hiddenRule;
 const style=document.createElement('style');
 style.textContent=`
  html body [data-ayu-hidden]:not(:is(#guest,.landmark,.pw-track,.pw-cartridges,.cab-tool,.hr-ayu,.hr-thing,.cab-spot,.pw-tv,.pw-host-seat,.hr-dialogue,.pw-seat,.pw-usher)),
  html body .pw-usher[data-ayu-hidden] ~ .pw-speech,
  html body .pw-race:has(.pw-host-seat[data-ayu-hidden]) .pw-greeting,
  html body .hr-house:not(.hr-deciding):has(.hr-ayu[data-ayu-hidden]) .hr-dialogue {display:none!important}
  /* Measured layers retain their natural size. */
  html body [data-ayu-hidden],html body [data-ayu-hidden] *{
   visibility:hidden!important;pointer-events:none!important;opacity:0!important
  }
 `;
 document.head.append(style);
 function visibilityKey(el,id){
  if(el.matches('.pw-cartridge[data-game]'))return 'game/'+el.dataset.game;
  if(el.matches('.pw-sticker strong')){
   const card=el.closest('[data-game],.pw-flying');
   const game=card?.dataset.game||card?.dataset.flight;
   if(game)return 'cartridge-label/'+game
  }
  // The book reader reuses the same DOM nodes as the visitor turns pages.
  // Keep its chrome shared, but scope the content to the actual open page.
  const dialog=el.closest('.cab-dialog');
  if(dialog){
   let panel=dialog.dataset.kind||'';
   const book=el.closest('.cab-reading-book');
   if(book){
    const index=Array.from(dialog.querySelectorAll('.cab-reading-book')).indexOf(book);
    return 'reading/'+index+(book===el?'/cover':'/title')
   }else if(el.closest('.cab-excerpt')){
    const rows=Array.from(dialog.querySelectorAll('.cab-index-entry'));
    panel+='/'+rows.findIndex(row=>row.getAttribute('aria-current')==='true')
   }else if(panel==='letter'||panel==='scrap'){
    const anchor=dialog.parentElement.querySelector('.is-taken');
    if(anchor)panel+="/"+areaKey(anchor);if(dialog.dataset.kind==="scrap")panel+="/"+(dialog.querySelector(".cab-count")?.textContent||"").slice(0,2);
   }
   return panel+'|'+id
  }
  if(id==='guest/ocean'){
   const stage=document.getElementById('stage');
   return 'guest/'+(stage.classList.contains('surfacing')?'return':stage.classList.contains('deep')?'sea':'shore')
  }
  // Keep one entry per view, even as a room opens, talks or changes lighting.
  if(el.closest('.pw-layer')){
   const layer=el.closest('.pw-layer');
   const type=Array.from(layer.classList).filter(c=>c.startsWith('pw-')&&c!=='pw-layer').join('.');
   return type+(layer.dataset.keepsake||'')+'|'+id;
  }
  if(el.closest('.hr-dialogue'))return 'home/greeting';
  return id
 }
 function canHide(e){
  return !e.matches('.room-top,.hr-actions')&&!e.closest(protectedControls)&&!e.closest('.hr-deciding .hr-dialogue')
 }
 function visibility(e,id){
  const off=!!id&&hiddenRule(id);
  if(off!==e.hasAttribute('data-ayu-hidden'))e.toggleAttribute('data-ayu-hidden',off)
 }
 function refreshVisibility(){
  apply();window.dispatchEvent(new Event('ayu-visibility'))
 }
 function group(e){
  if(e.id==='motto'&&!e.childNodes.length)return;
  if(e.id==='motto'||e.matches('.opening h1')){
   const label=e.matches('h1');
   let g=groups.get(e);
   if(!g){
    const children=Array.from(e.childNodes);
    const output=document.createElement('span');
    if(label)output.setAttribute('data-reletter','');
    output.style.cssText='display:inline!important;font:inherit;letter-spacing:inherit';
    const zh=label?e.querySelector('img').alt:e.textContent;
    g={output,children,value:label&&document.documentElement.lang==='en'?'THINKING GYRO':zh};
    groups.set(e,g);
   }
   // A locale change rebuilds the motto.
   if(e.id==='motto'&&!e.contains(g.output)&&!e.contains(g.children[0])){
    groups.delete(e);return group(e)
   }
   if(label){
    g.value=document.documentElement.lang==='en'?'THINKING GYRO':g.children[0].alt;
   }
   return g;
  }
 }
 function areaKey(e){
  let key='',n=e;
  const room=document.getElementById('room');
  while(n&&n!==document.body){
   if(n.id){
    if(n.id==='guest')return 'guest/'+(room.hidden?'ocean':room.dataset.place);
    const scoped=['room','experience','room-title','onward'].includes(n.id);
    return n.id+(scoped?'/'+room.dataset.place:'')+key
   }
   const cls=Array.from(n.classList).filter(c=>!c.startsWith('is-')&&!['active','visible','selected','show','open','in','out','ayu-lines','talking','browsing','near','present','lit','raised'].includes(c)).slice(0,2);
   let token=n.dataset.game||n.dataset.item||n.dataset.tool||cls.join('.')||n.tagName;
   if(!n.dataset.game&&!n.dataset.item&&!n.dataset.tool){
    let i=0;
    for(let s=n.previousElementSibling;s;s=s.previousElementSibling)if(s.tagName===n.tagName&&cls.every(c=>s.classList.contains(c)))i++;
    token+=':'+i;
   }
   key='/'+token+key;n=n.parentElement;
  }
  return key
 }
 function original(node){
  let r=origins.get(node);
  if(!r||node.data!==r.rendered){r={raw:node.data,rendered:node.data};origins.set(node,r)}
  return r
 }
 function describe(e){
  if(e.matches('#drive span,#onward span'))return;
  if(!(e instanceof HTMLElement)||e.closest(skip)||e.closest('h1,#motto')&&!e.matches('h1,#motto'))return;
  const g=group(e),parts=[];
  if(g)parts.push({raw:g.value,g});
  else for(const node of (e.matches('#drive,#onward')?e.querySelector('span'):e).childNodes)if(node.nodeType===3&&/[\p{L}\p{N}]/u.test(original(node).raw)){
   const r=original(node);parts.push({raw:r.raw,node,r})
  }
  let name=names.find(([s])=>e.matches(s))?.[1];
  if(e.matches('.cab-spot,.hr-pin,.cab-tool,.pw-cartridge'))name=e.getAttribute('aria-label')||e.querySelector('.cab-tag,.hr-tag')?.textContent||name;
  if(e.matches('.cab-reading-book,.pw-keepsake'))name=(e.getAttribute('aria-label')||e.textContent.trim()||name)+(e.matches('.pw-keepsake')?' · 纪念卡':' · 书封');
  if(e.matches('.cab-spot,.hr-pin'))name+=' · 点击区';
  if(!name&&!parts.length&&!e.matches('button[aria-label],.pw-stub,.hr-object,.cab-hotspot'))return;
  if(e.matches('[data-locale],#clock,#music,#sound,#shortcut,.pw-frame,.pw-reel,.pw-frame *'))return;
  const id=areaKey(e);
  for(const p of parts){
   p.value=p.raw.trim();p.key=document.documentElement.lang+'|'+id+'|'+p.value;
   p.text=typeof data.copy?.[p.key]==='string'?data.copy[p.key]:p.value;
  }
  return {id,e,name:name||parts[0]?.value.slice(0,28)||e.getAttribute('aria-label')||'位置',parts,
    hideId:canHide(e)?visibilityKey(e,id):''}
 }
 function restore(e){
  const b=moved.get(e);if(!b)return;
  for(const [prop,[v,p]] of Object.entries(b.styles))v?e.style.setProperty(prop,v,p):e.style.removeProperty(prop);
  moved.delete(e)
 }
 function position(e,v){
  if(!Array.isArray(v)){restore(e);return}
  const x=limit(v[0],-150,150,0),y=limit(v[1],-150,150,0),s=limit(v[2],.3,3,1);
  let b=moved.get(e);
  if(!b){
   const style=getComputedStyle(e);
   const tr=style.translate==='none'?['0px','0px']:style.translate.split(' ');
   const sc=style.scale==='none'?[1]:style.scale.split(' ').map(Number);
   const styles={};for(const k of ['translate','scale','display'])styles[k]=[e.style.getPropertyValue(k),e.style.getPropertyPriority(k)];
   b={tr,sc,styles};moved.set(e,b);
   if(style.display==='inline')e.style.setProperty('display','inline-block','important')
  }
  const [a,c='0px']=b.tr,[sx,sy=sx]=b.sc;
  e.style.setProperty('translate','calc('+a+' + '+x+'vw) calc('+c+' + '+y+'vh)','important');
  e.style.setProperty('scale',sx*s+' '+sy*s,'important');
 }
 function render(m){
  visibility(m.e,m.hideId);
  for(const p of m.parts){
   if(p.g){
    const g=p.g;
    if(p.value===p.text){if(m.e.contains(g.output))m.e.replaceChildren(...g.children)}
    else{
     if(g.output.textContent!==p.text)g.output.textContent=p.text;
     if(!m.e.contains(g.output))m.e.replaceChildren(g.output);
    }
   }else{
    const word=p.raw.replace(p.value,()=>p.text);
    if(p.node.data!==word)p.node.data=word;
    p.r.rendered=word
   }
  }
  if(m.e.hasAttribute('data-lettering'))window.AyuContent.sign(m.e);
  if(m.parts.length)m.e.classList.toggle('ayu-lines',m.parts.some(p=>p.text!==p.value&&p.text.includes('\n')));
  position(m.e,data[layout()]?.[m.id]);
 }
 function scan(root,collect){
  const list=[];
  if(!root||root.closest?.(skip))return list;
  const walk=e=>{
   if(e.matches(skip))return;
   const m=describe(e);
   if(m){render(m);if(collect)list.push(m)}
   for(const child of e.children)if(child instanceof HTMLElement)walk(child);
  };
  walk(root);return list
 }
 function apply(){
  for(const el of moved.keys())restore(el);
  for(const el of document.querySelectorAll('[data-ayu-hidden]')){
   const m=describe(el);if(!m||!m.hideId||!hiddenRule(m.hideId))el.removeAttribute('data-ayu-hidden')
  }
  scan(document.body)
 }
 const watch=new MutationObserver(changes=>{
  const roots=new Set();
  for(const c of changes){
   if(c.type==='attributes'){
    if(c.attributeName==='lang')roots.add(document.querySelector('.opening h1'));
    if(c.attributeName==='data-place')roots.add(document.querySelector('.room-top'));
    if(c.attributeName==='class')roots.add(document.getElementById('guest'));
    continue
   }
   if(c.type==='characterData')roots.add(c.target.parentElement);
   else{
    for(const n of c.addedNodes)roots.add(n.nodeType===1?n:n.parentElement);
    if(c.target.id==='motto')roots.add(c.target);
    const dialogue=c.target.closest?.('.hr-dialogue');if(dialogue)roots.add(dialogue);
    if(c.target.matches?.('#drive span,#onward span'))roots.add(c.target.parentElement)
   }
  }
  for(const root of roots)if(root instanceof HTMLElement&&root.isConnected)scan(root);
  for(const e of moved.keys())if(!e.isConnected)moved.delete(e)
 });
 watch.observe(document.body,{childList:true,characterData:true,subtree:true});
 watch.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 watch.observe(document.getElementById('room'),{attributes:true,attributeFilter:['data-place']});
 watch.observe(document.getElementById('stage'),{attributes:true,attributeFilter:['class']});
 media.addEventListener('change',refreshVisibility);
 let resizeId;
 addEventListener('resize',()=>{clearTimeout(resizeId);resizeId=setTimeout(apply,100)});
 if(studio){
  window.AyuDesign={layout,scan,position,render,areaKey,holding:false,
   update(d){
    const prev=[cinema.mobileURL,town.felt,sq.url],old=data.hidden;
    data=d;setGame();
    if(JSON.stringify(old)!==JSON.stringify(data.hidden))refreshVisibility();else apply();
    return [cinema.mobileURL,town.felt,sq.url].flatMap((s,i)=>prev[i]===s?[]:['r'+(i+1)])
   },
   save(d){try{localStorage.setItem(savedKey,JSON.stringify(d));return true}catch{return false}}
  }
 }
 apply();
})();
