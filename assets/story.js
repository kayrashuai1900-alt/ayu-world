'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const {chapterTitle,images:I,labels:L,cover,body:defaultBody,original,paras}=JSON.parse($('#data').textContent);
const icons={close:'M5 5L19 19M19 5L5 19',prev:'M20 12H4M11 5L4 12L11 19',next:'M4 12H20M13 5L20 12L13 19',up:'M5 19L19 5M6 5H19V18',save:'M12 3v12M7 10l5 5 5-5M4 16v5h16v-5',edit:'M4 16l12-12q1-1 2 0l2 2q1 1 0 2L8 20l-5 1 1-5M14 6l4 4',menu:'M3 5h18M3 12h18M3 19h18',book:'M12 7Q7 3 2 5V19Q7 17 12 21Q17 17 22 19V5Q17 3 12 7V21'};
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[n]+'"/></svg>';
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const dimensions={"cat": [1080, 1080], "box": [1279, 1706], "toy": [1279, 1706], "p3": [1685, 1192], "p4": [1685, 1194], "p8": [1685, 1192], "p9": [1685, 1191], "p10": [1684, 1191], "p1": [1400, 990]};
const pic=(k,alt='')=>{
 const [w,h]=dimensions[k];
 return '<img width="'+w+'" height="'+h+'" decoding="async" src="'+I[k]+'" alt="'+esc(alt)+'">'
};
const showP=t=>t.split(/\n+/).filter(Boolean).map(v=>'<p>'+esc(v)+'</p>').join('');
const pad=n=>('0'+n).slice(-2);
let album=0,mode="story";
const direct=location.hash==="#manuscript";
function exit(){parent.postMessage('ayu-story-close','*')}
$('#exit').onclick=exit;
function manuscript(){return {title:chapterTitle,body:defaultBody,...cover}}
$$('[data-act="close"][aria-label]').forEach(b=>b.innerHTML=icon('close'));
const tiny=(n=0)=>'<span class="miniCat"><svg aria-hidden="true" viewBox="'+['1327 778 304 342','980 778 304 342','1320 386 304 342'][n]+'"><image width="1685" height="1192" href="'+I.p8+'"/></svg></span>';
const clipPin='<span class="clipPin" aria-hidden="true"><svg viewBox="0 0 30 94"><path d="M6 26V13C6-2 26-2 26 13V78C26 94 3 94 3 78V30C3 18 18 18 18 30V73C18 80 11 80 11 73V32"/></svg></span>';
function keepsake(key,extra=''){
 return '<button class="print '+extra+'" aria-label="放大查看'+esc(L[key])+'" data-art="'+key+'">'+pic(key,L[key])+'</button>';
}
function catAtEdge(){
 const eye=(x,flip)=>'<g class="pupil"><ellipse cx="'+x+'" cy="365" rx="8.1" ry="15.3" fill="#0d5494"/><circle cx="'+(x+flip*5.1)+'" cy="364.2" r="4.4" fill="white"/></g>';
 return '<button type="button" class="watchCat original" data-act="glance" aria-label="DJI 疆小喵">'+
 '<svg aria-hidden="true" viewBox="195 249 264 190"><defs><clipPath id="silhouette"><path d="M211 373L222 370L218 362L229 361L240 315Q237 257 246 258Q254 254 283 279Q325 267 371 279Q402 252 409 258Q418 259 414 319L425 361L436 363L432 370L444 373Q428 409 390 425L259 425Q226 403 211 373Z"/></clipPath><clipPath id="eyewhites"><path d="M258 354Q264 338 286 346Q304 352 306 376Q283 395 264 375Q257 366 258 354Z M342 376Q344 347 369 344Q390 341 391 358Q391 380 365 386Q348 386 342 376Z"/></clipPath></defs>'+
 '<image clip-path="url(#silhouette)" width="1684" height="1191" href="'+I.p10+'"/><g clip-path="url(#eyewhites)"><rect x="257" y="343" width="136" height="48" fill="white"/>'+eye(281,1)+eye(367,-1)+'</g>'+
 '<g stroke="#271f1f" stroke-width="3.3" stroke-linejoin="round" fill="white"><path d="M223 431C222 398 270 397 271 430Q266 438 257 434Q250 439 241 434Q232 439 223 431Z M381 431C383 398 428 398 429 431Q423 439 414 434Q408 439 399 434Q388 439 381 431Z"/><path d="M241 434v-8M257 434v-8M399 434v-8M414 434v-8"/></g></svg></button>'
}
function visual(i){
 if(i===0)return '<div class="report">'+keepsake('p1','cover')+clipPin+'</div>';
 if(i===1)return '<div class="realCat">'+keepsake('cat','snap')+'</div>';
 if(i===2)return '<div class="designSet"><div class="personas">'+keepsake('p3')+keepsake('p4')+'</div></div>';
 if(i===3)return '<div class="demo">'+catAtEdge()+keepsake('p10','motion')+'</div>';
 if(i===4)return '<button class="letterLeaf" data-act="read">'+icon('book')+'<span class="letterTitle">为什么猫咪要在深夜开会？</span>'+icon('next')+'</button>';
 if(i===5)return '<div class="keepsakes">'+keepsake('box','snap')+keepsake('toy','snap')+'</div>';
 return keepsake('cat','snap');
}
function reportCover(m){
 // Typeset the public cover from plain text. No copy of the original signature layer.
 const line=(t,y,size,fill,weight=400)=>{
  const advance=Array.from(t).reduce((w,c)=>w+(c.charCodeAt(0)<128 ? .58 : 1),0);
  return '<text x="700" y="'+y+'" font-weight="'+weight+'" font-size="'+Math.min(size,1190/advance)+'" fill="'+fill+'">'+esc(t)+'</text>';
 };
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 990" width="1400" height="990"><rect width="100%" height="100%" fill="white"/><g font-family="PingFang SC,Microsoft YaHei,sans-serif" text-anchor="middle">'+line(m.coverTitle,404,90,'#13181f',500)+line(m.author,589,59,'#222831')+line(m.date,674,47,'#454b53')+'</g></svg>';
 I.p1='data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(svg);
 L.p1=m.coverTitle+' · '+m.author+' · '+m.date;
}
function prose(t){
 const words=/离开大疆|最后一个项目|公司内部|反馈入口|「常见问题」|怎么样|同事们|美短|2016 年|成都|700 块|灵机一动|瑞星小狮子|两只|心理学|无人机|《星球大战》|那时候|桌面宠物|朋友圈|旗舰产品|产品经理|那一瞬间|用户心里|是我就行/g;
 return esc(t).replace(words,'<span class="phrase">$&</span>').replace(/✎([^\n。！？”]*[。！？]?)/g,'<span class="asideInk">$1</span>');
}
function book(){
 const m=manuscript();
 reportCover(m);
 const rows=Array.from(m.body.matchAll(/[^\n]+/g),r=>({line:r[0],at:r.index})).filter(r=>r.line.trim());
 // Preserve an editable closing dedication when present. No extra lines are inserted.
 const end=rows.findIndex((r,i)=>i>=rows.length-3 && /^求求\s*[0-9]{4}/.test(r.line.trim()));
 const closing=end<0?[]:rows.splice(end);
 const anchor=(re,fallback)=>{
  const i=rows.findIndex(r=>re.test(r.line));return i<0?Math.round(rows.length*fallback):i;
 };
 const forms=anchor(/Momo|Mavic|写了人设/,.32);
 const demo=Math.max(forms,anchor(/桌面宠物|AI Agent|它会动/,.50));
 const toys=Math.max(demo,anchor(/离职之后|公仔|展厅/,.73));
 const storyAt=rows.findIndex(r=>r.line.includes('写给它的故事'));
 const letterAfter=storyAt<0?Math.max(0,toys-1):storyAt;
 const opening='<figure class="opening">'+visual(0)+visual(1)+'</figure>';
 const photos='<aside class="pictures" aria-label="求求和 DJI 疆小喵的原件">'+opening+visual(2)+visual(3)+visual(5)+'</aside>';
 const line=(r,i)=>'<p data-offset="'+r.at+'" style="order:'+(10*i+5)+'">'+prose(r.line)+'</p>';
 const flow=rows.map((r,i)=>line(r,i)+(i===letterAfter?visual(4):'')).join('')+(rows.length?'':visual(4));
 const sign=closing.length?'<div class="dedication">'+visual(6)+closing.map(line).join('')+'</div>':'';
 return '<article class="folio album'+(m.body.length<240?' brief':'')+'" aria-labelledby="storyTitle">'+
 '<div class="flow" style="--forms:'+(forms*10+1)+';--demo:'+(demo*10+2)+';--toys:'+(toys*10+3)+';--insert:'+(letterAfter*10+6)+'">'+photos+
 '<div class="prose"><h1 id="storyTitle" data-offset="title">'+esc(m.title)+'</h1>'+flow+'</div></div>'+sign+'</article>';
}
function openDialog(id){const d=$(id);d.showModal();d.scrollTop=0;return d}
function dl(name,txt){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([txt],{type:'text/markdown;charset=utf-8'}));a.download=name+'.md';a.href=url;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2500);
}
function drawReader(){
 const r=$('#reading');
 r.innerHTML='<h2>为什么猫咪要在深夜开会？</h2>'+paras.map((v,i)=>'<p>'+esc(v)+'</p>'+(i===8?'<div aria-hidden="true" class="meeting">'+tiny(1)+tiny()+tiny(2)+'</div>':'')).join('');
 r.scrollTop=0;
 r.focus({preventScroll:true});
}
let collection=[],zoomed=false;
function applyZoom(z){
 zoomed=z;const view=$('.viewport');view.classList.toggle('big',z);
 $('#viewer [data-act="zoom"]').textContent=z?'适屏':'放大';
 view.scrollLeft=z?(view.scrollWidth-view.clientWidth)/2:0;view.scrollTop=0;
}
function drawArt(){
 const k=collection[album],label=L[k]||'';
 const i=$('#image');i.src=I[k];i.alt=label;
 if(k==='p1')$('#imgname').textContent='汇报封面';
 else $('#imgname').textContent=(/^p\d+$/.test(k)?'第 '+k.slice(1)+' 页 · ':'')+label;
 $('#imgindex').textContent=pad(album+1)+' / '+pad(collection.length);
 applyZoom(false);
}
function gallery(k){
 collection=L[k]?(['box','toy'].includes(k)?['box','toy']:k==='cat'?['cat']:['p1','p3','p4','p8','p9','p10']):[k];
 album=collection.indexOf(k);$('#viewer .bar:last-child').hidden=collection.length===1;openDialog('#viewer');drawArt();
}
function moveGallery(delta){album=(album+delta+collection.length)%collection.length;drawArt()}
let g=0;
function gaze(x,y){
 const o=$('.watchCat svg');if(!o)return;const r=o.getBoundingClientRect();
 let vx=(x-r.left-r.width*.5)/r.width,vy=(y-r.top-r.height*.6)/r.height;
 let tx=Math.tanh(vx*1.6)*10,ty=Math.tanh(vy*1.6)*6;
 $$('.pupil').forEach(n=>n.setAttribute('transform','translate('+tx+' '+ty+')'));
}
document.addEventListener('pointerdown',e=>{if(mode==='story'&&!$('dialog[open]'))gaze(e.clientX,e.clientY)});
document.addEventListener('pointermove',e=>{if(mode==='story'&&!$('dialog[open]')&&!matchMedia('(prefers-reduced-motion:reduce)').matches)gaze(e.clientX,e.clientY)});

$('#wrap').innerHTML=book();
if(location.hash==='#figurine'){
 const message=document.createElement('p');message.className='from-cat';
 message.textContent='“这是照着求求画的，后来它成了公司里很多人都认识的猫。”';
 $('#wrap').before(message)
}
function read(){openDialog('#reader');drawReader()}
const act={read,glance:()=>gaze(++g%2?0:innerWidth,innerHeight*.5),gallerynext:()=>moveGallery(1),galleryprev:()=>moveGallery(-1),zoom:()=>applyZoom(!zoomed),manuscript:()=>dl('为什么猫咪要在深夜开会',original),close:()=>$('dialog[open]')?.close()}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act],[data-art]');
 if(b?.dataset.art)gallery(b.dataset.art);else if(b?.dataset.act)act[b.dataset.act]?.();
 if(e.target.matches('dialog[open]'))e.target.close()
})
document.addEventListener('keydown',e=>{
 if($('#viewer').open && !zoomed && e.key.startsWith('Arrow'))moveGallery(e.key==='ArrowLeft'?-1:1)
 if((e.key==='Escape'||e.key.toLowerCase()==='x')&&!e.repeat){
  e.preventDefault();const d=$('dialog[open]');if(d)d.close();else exit()
 }
});
function dir(j){if($('#viewer').open&&!zoomed)moveGallery(j)}
let start;
document.addEventListener('touchstart',e=>{start=e.touches.length===1&&!e.target.closest('textarea')?e.touches[0]:null},{passive:true});
document.addEventListener('touchend',e=>{
 if(!start||window.visualViewport?.scale>1.05)return;
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
 if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))dir(dx<0?1:-1);
 start=null
},{passive:true});
const shade=()=>document.body.classList.toggle('underway',window.scrollY>15);
window.addEventListener('scroll',shade,{passive:true});shade();

if(direct){$('#reader').addEventListener('close',exit);read()}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const observer=new IntersectionObserver(([e])=>{if(e.isIntersecting){$('.demo').classList.add('fresh');observer.disconnect()}});
 observer.observe($('.demo'));
}

// The manuscript can be read while the original photographs decode.
if(parent!==window)parent.postMessage('ayu-story-ready','*');
