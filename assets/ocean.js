'use strict';
(() => {
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const lib=window.AyuContent,{t:L}=lib;
const stops=lib.data.stops.map(s=>s.name);
const room=$('#room'),host=$('#experience'),guest=$('#guest'),camera=$('#camera'),jetty=$('#jetty');
let current=0,cleanup,focusBefore,roomMotion,cameraMotion,guestMotion;
const seen=new Set(),lands=[],notice=$('#discovery'), lureButton=$('#tiny-light');
const glow=$('#glow'),gold=glow.getContext('2d');
let lure=null,mark=null,noticeTimer=0,aim=null,leap=0,landedAt=-10,stepTime=0;
const count=stops.length-1;
for(let i=1;i<=count;i++){
 const s=lib.data.stops[i],ch=document.createElement('section');
 ch.className='chapter exhibit'+(i%2?'':' flip')+(i===6?' final':'');
 ch.id=['','cinema','town','race','studio','tools','house'][i];
 ch.dataset.station=i;
 ch.setAttribute('aria-label',s.name);ch.inert=true;
 ch.innerHTML='<button class="flask" data-enter="'+i+'"><img alt=""></button>'+
   '<div class="copy"><h2></h2><p></p></div>';
 ch.querySelector('.flask').setAttribute('aria-label','进入'+s.name);
 ch.querySelector('img').src=lib.asset(s.art);
 const nameButton=document.createElement('button');
 nameButton.dataset.enter=i;nameButton.className='entry';nameButton.textContent=s.name;
 ch.querySelector('h2').append(nameButton);
 const land=document.createElement('div'),b=ch.querySelector('.flask'),info=ch.querySelector('.copy');
 land.className='landmark';
 // The island itself is a generous hit area; the original bottle stays the keyboard entry.
 const approach=document.createElement('button');
 approach.className='land-approach';
 approach.dataset.enter=i;
 approach.tabIndex=-1;
 approach.setAttribute('aria-hidden','true');
 land.append(window.AyuReef(i),approach,b);ch.prepend(land);
 lands[i]={land,b,info,x:0,y:0,span:0};
 // Keep the description available to screen readers and on pointer pause.
 b.setAttribute('aria-describedby','intro-'+i);info.querySelector('p').id='intro-'+i;
 if(i===6){
  const gate=document.createElement('span');
  gate.className='threshold';gate.append(lib.figure('welcome'));b.append(gate);
 }
 $('.journey').append(ch)
}
const stage=$('#stage'), chapters=$$('.chapter'), reduce=matchMedia('(prefers-reduced-motion:reduce)');
const layer=$('#surface'),kelp=$('#kelp'),abyss=$('#abyss'),swim=$('#swimmer'),fish=$('#carp'),canvas=$('#animal'),dust=$('#silt'),depthNav=$('.stones');
const clamp=(a,b=0,c=1)=>Math.max(b,Math.min(c,a)), mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t), tau=Math.PI*2;
let W,H,FW,FH,port,range,at=-1,section=-1,goal=-1,dpr,phase=0,anim=0,clockState=-1,light=0,clockTimer;
const periods=()=>L(['清晨','白天','黄昏','夜晚'],['Dawn','Day','Dusk','Night']);
const ptr={x:0,y:0,tx:0,ty:0};
depthNav.innerHTML=stops.map((n,i)=>'<button data-go="'+i+'" aria-label="'+n+'"><span>'+n+'</span></button>').join('');
const dots=[...depthNav.children],diveHint=$('.dive'),descent=$('#descent'),sign=$('#plank');
const ctx=dust.getContext('2d'),fc=canvas.getContext('2d');
const specks=Array.from({length:118},(_,i)=>({x:Math.random(),y:Math.random(),z:.22+.78*Math.random(),r:.5+Math.random()*1.5,a:Math.random()*tau,ring:i%12===0}));
const drifts=[];
for(const [v,pos,s,side] of [[1.18,.24,21,1],[2.16,.71,17,-1],[3.38,.21,31,1],[4.3,.69,23,-1],[5.14,.26,22,1],[6.2,.7,28,-1]]){
 const el=document.createElement('div');el.style.width=s+'vw';el.innerHTML='<img alt="">';el.firstChild.src=lib.asset('shoal.webp');$('#drift').append(el);
 drifts.push({v,pos,s,side,el})
}
const weeds=[];
for(const [v,s,side] of [[1.11,19,-1],[1.55,12,1],[2.47,17,1],[3.32,15,-1],[4.15,16,1],[4.8,13,-1],[5.85,19,-1],[6.05,20,1]]){
 const el=document.createElement('div');el.innerHTML='<img class="sway" alt="">';el.firstChild.src=lib.asset('grass.webp');el.firstChild.style.animationDelay=(-v*4.32)+'s';el.style.width=s+'vw';
 $('#fronds').append(el);weeds.push({v,s,side,el})
}

function applyContent(){
 const d=lib.data;
 d.stops.forEach((s,i)=>{
  stops[i]=s.name;dots[i].firstElementChild.textContent=s.name;
  dots[i].setAttribute('aria-label',s.name+(seen.has(i)?L('，已点亮',', visited'):''));
  chapters[i].setAttribute('aria-label',s.name);
  if(!i)return;
  const ch=chapters[i],b=ch.querySelector('.flask');
  ch.querySelector('h2 button').textContent=s.name;
  const description=ch.querySelector('.copy p');
  const index=i<4?s.summary.indexOf(lib.en?'.':'。')+1:0;
  // The number comes into view just before the invitation.
  description.replaceChildren();
  if(index){
   const proof=document.createElement('strong');
   proof.textContent=s.summary.slice(0,index-1).replace(/，|, /,' · ');description.append(proof)
  }
  const invitation=document.createElement('span');
  invitation.textContent=s.summary.slice(index);description.append(invitation);
  b.setAttribute('aria-label',L('进入','Enter ')+s.name);
  ch.querySelector('.entry').setAttribute('aria-label',s.name+' · '+s.action)
 });
}
applyContent();
let road,personH,personW,drive=null;
function resize(){
 aim=mark=null;
 const previous=range,oldW=W,oldH=H;
 W=stage.clientWidth;H=stage.clientHeight;port=W/H<.801||(W<=670&&W<H);
 road=jetty.offsetTop;personH=guest.offsetHeight;personW=guest.offsetWidth;
 for(const o of lands.slice(1)){
  o.span=port?Math.min(W*1.16,H*.60):Math.min(W*.60,H*.886);
  o.land.style.width=o.span+'px'
 }
 FW=swim.clientWidth;FH=swim.clientHeight;range=Math.max(document.documentElement.scrollHeight-innerHeight,1);
 if(previous&&Math.abs(previous-range)>4)scrollTo({top:offsetAt(goal),behavior:'instant'});
 dpr=Math.min(1.7,devicePixelRatio||1);
 glow.width=W*dpr;glow.height=H*dpr;gold.setTransform(dpr,0,0,dpr,0,0);
 dust.width=W*dpr;dust.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 if(oldW&&oldH){bodyX*=W/oldW;bodyY*=H/oldH}
 canvas.style.height='234%';canvas.style.top='-67%';
 canvas.width=Math.round(Math.min(1050,FW*1.12*dpr));canvas.height=Math.round(canvas.width*.423*2.34/1.12);
 measure();at=goal;
 if(drive)drive.y=scrollY
}

const prologue=.82,lengths=[1.47,1.31,1.54,1.28,1.39,1.94],anchors=[prologue];
for(const length of lengths)anchors.push(anchors[anchors.length-1]+length);
const lastAnchor=anchors[6];
$('#distance').style.height=(100*(1+lastAnchor))+(window.CSS?.supports('height:1svh')?'svh':'vh');
function offsetAt(p){
 if(p<=0)return (p+1)*prologue/lastAnchor*range;
 const i=clamp(Math.floor(p),0,5);
 return (anchors[i]+(p-i)*lengths[i])/lastAnchor*range
}
function guideAt(y){
 const distance=clamp(y/range)*lastAnchor;
 if(distance<=prologue)return distance/prologue-1;
 let i=0;
 while(i<5&&distance>anchors[i+1])i++;
 return i+(distance-anchors[i])/lengths[i]
}
function measure(){goal=guideAt(scrollY)}
// A physical gesture travels to one doorway. Inertia from a trackpad is
// part of that gesture, not another trip. Inside a room the input belongs
// to the current scene, including its scrollable sheets and embedded apps.
function onScroll(){
 measure();
 aim=null;
 if(drive&&Math.abs(scrollY-drive.y)>1)interrupt()
}
function interrupt(){drive=null}
function canTravel(){
 return !current&&!rising&&!document.querySelector('dialog[open]')&&
  (!window.visualViewport||visualViewport.scale<=1.01)
}
function step(direction,fromWheel=false){
 const moving=drive;
 // Guide positions run -1 (shore), 0 (boarding), 1 ... 6 (doorways).
 const start=moving?Math.max(0,moving.target):
  direction>0?Math.max(0,Math.floor(goal+.025)):Math.max(1,Math.ceil(goal-.025));
 const next=clamp(start+direction,0,count);
 if(moving&&Math.sign(moving.target-moving.start)===direction){
  // Touch and keys have a definite release. A wheel can keep reporting
  // inertia across a main-thread pause, so it never queues a second door.
  if(!fromWheel&&next!==start&&moving.nextStop===undefined){
   moving.nextStop=next;
   const now=performance.now(),left=moving.duration-(now-moving.time);
   if(left>460){
    moving.duration*=460/left;
    moving.time=now+460-moving.duration
   }
  }
  return
 }
 const target=next||-1;
 if(Math.abs(goal-target)<.002){interrupt();return}
 if(reduce.matches)return jump(next,true);
 interrupt();aim=mark=null;tell('');
 if(target===1&&goal<0)window.seaMusic.note(0);
 const duration=target===-1?1.42:goal<0?1.96:target===6?1.39:1.08;
 goTo(target,duration*clamp(Math.abs(target-goal)/(target===-1||goal<0?2:1),.32,1))
}
let lastWheel=-Infinity,wheelDirection=0,wheelSum=0,wheelUsed=false,prevDelta=0;
camera.addEventListener('wheel',e=>{
 if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||!e.deltaY||
    Math.abs(e.deltaX)>Math.abs(e.deltaY)||!canTravel())return;
 if(e.cancelable)e.preventDefault();
 const now=e.timeStamp,gap=now-lastWheel,direction=Math.sign(e.deltaY);
 const distance=Math.abs(e.deltaY)*(e.deltaMode===1?18:e.deltaMode===2?H:1);
 // Some trackpads produce tiny signed or delayed echoes at release.
 if(gap<150&&direction!==wheelDirection&&distance<3)return;
 const decaying=gap<480&&distance<prevDelta&&distance<16;
 if((gap>190&&!decaying)||direction!==wheelDirection){
  wheelSum=0;wheelUsed=false;wheelDirection=direction
 }
 lastWheel=now;prevDelta=distance;
 wheelSum+=distance;
 if(!wheelUsed&&wheelSum>=4){wheelUsed=true;step(direction,true)}
},{passive:false});

let swipe=null;
camera.addEventListener('touchstart',e=>{
 const touch=e.touches[0];
 swipe=e.touches.length===1&&canTravel()?{x:touch.clientX,y:touch.clientY}:null
},{passive:true});
function readSwipe(e){
 if(!swipe)return;
 if(e.touches.length>1||!canTravel()){swipe=null;return}
 const t=e.changedTouches[0];
 if(!t)return;
 const dy=swipe.y-t.clientY,dx=swipe.x-t.clientX;
 if(Math.abs(dx)>18&&Math.abs(dx)>Math.abs(dy)){swipe=null;return}
 if(Math.abs(dy)<22||Math.abs(dy)<Math.abs(dx)*1.15)return;
 if(e.cancelable)e.preventDefault();
 swipe=null;step(Math.sign(dy))
}
camera.addEventListener('touchmove',readSwipe,{passive:false});
camera.addEventListener('touchend',e=>{readSwipe(e);swipe=null},{passive:false});
camera.addEventListener('touchcancel',()=>{swipe=null},{passive:true});
function coastHeight(p){
 // Ease away from the surface without outrunning the rider.
 return p<1?p*p*(2-p):p
}
function crossing(p){
 const quiet=ease(clamp((p-5.06)/.29))*ease(clamp((5.96-p)/.28));
 $('#drift').style.opacity=$('#fronds').style.opacity=1-quiet;
 dust.style.opacity=1-quiet*.49
}
function goTo(target,seconds){
 drive={start:goal,target,y:scrollY,time:performance.now(),duration:seconds*1000};
}
function jump(n,instant=false){
 interrupt();aim=null;mark=null;
 const target=n<1?-1:clamp(n,1,count);
 if(instant||reduce.matches||Math.abs(target-goal)>1.63){
  if(target===-1)tell('');
  swimmerState.ready=false;
  scrollTo({top:offsetAt(target),behavior:'instant'});measure();at=goal;oldP=-2;
  leap=at>=0?1:0;
  if(!reduce.matches&&!instant)camera.animate([{opacity:.48},{opacity:1}],{duration:470})
 }else goTo(target,1.42*Math.max(.46,Math.abs(target-goal)))
}
function startJourney(){
 if(reduce.matches)return jump(1,true);
 if(drive?.target===1)return;
 interrupt();
 window.seaMusic.note(0);goTo(1,Math.max(.6,(1-goal)*1.55));
}
function advance(time){
 if(!drive)return;
 const k=clamp((time-drive.time)/drive.duration),fraction=mix(k,ease(k),.50);
 drive.y=Math.round(offsetAt(mix(drive.start,drive.target,fraction)));
 scrollTo({top:drive.y,behavior:'instant'});measure();
 if(k>=1){
  const next=drive.nextStop;
  drive=null;
  if(next!==undefined)step(next>goal?1:-1)
 }
}
function timeMode(){
 const d=new Date(),hr=d.getHours(),mi=d.getMinutes(),current=hr<5?3:hr<9?0:hr<17?1:hr<19?2:3;
 const idx=clockState===-1?current:clockState,caption=clockState===-1?[hr,mi].map(x=>String(x).padStart(2,'0')).join(':'):periods()[idx];
 $('#clock span').textContent=caption;$('#clock').title=(clockState===-1?L('本地时间 · ','Local time · '):L('手动光线 · ','Light · '))+periods()[idx];
 light=idx;
 $('#tint').dataset.period=stage.dataset.light=idx;
 const pt=(a,r)=>[12+Math.sin(a)*r,12-Math.cos(a)*r].join(' ');
 $('#hands').setAttribute('d','M'+pt(tau*mi/60,7.4)+'L12 12L'+pt(tau*(hr+mi/60)/12,5.4));
 return current
}
$('#clock').onclick=()=>{
 const current=timeMode();
 if(clockState===-1)clockState=(current+1)%4;else {clockState=(clockState+1)%4;if(clockState===current)clockState=-1}
 timeMode();const note=$('#time-note');note.textContent=clockState===-1?L('已跟随本地时间','Using local time'):L('海面 · ','Surface · ')+periods()[clockState];note.classList.add('on');clearTimeout(clockTimer);clockTimer=setTimeout(()=>note.classList.remove('on'),1600)
};
timeMode();setInterval(timeMode,20000);
let soundOn=window.seaMusic.enabled,muted=false;
$('#music').replaceChildren($('#sound .meter').cloneNode(true));
function soundLabel(){
 for(const b of [$('#sound'),$('#music')]){
  b.setAttribute('aria-pressed',soundOn);
  b.setAttribute('aria-label',soundOn?L('静音','Mute'):L('听海','Sound on'));
  b.title=b.getAttribute('aria-label');
  if(b.id==='sound')$('#soundtext').textContent=b.title
 }
}
function toggleOcean(){if(!muted)soundOn=window.seaMusic.toggle();soundLabel()}
$('#sound').onclick=$('#music').onclick=toggleOcean;soundLabel();
lib.mute=off=>{
 if(muted===off)return;
 muted=off;window.seaMusic.mute(off)
};
function setLabel(el,value){
 if(el.textContent!==value)el.textContent=value
}
function renderPanels(p){
 const a=Math.round(p),previous=section;
 if(a!==section){
  section=a;
  chapters.forEach((s,i)=>{if(i===a)dots[i].setAttribute('aria-current','location');else dots[i].removeAttribute('aria-current')});
 }
 const surfaceY=coastHeight(p);
 const deep=surfaceY>.51;
 if(stage.classList.contains('deep')!==deep)lib.navigation(deep);
 setLabel($('#shortcut'),deep?L('回海面','Surface'):L('跳过序章','Skip intro'));
 const travel=$('.travel');
 if(travel.hidden===deep)travel.hidden=!deep;
 if(deep){
  const up=Math.max(0,Math.ceil(p-.34)-1),down=Math.min(count,Math.floor(p+.34)+1);
  const prev=$('#prev'),next=$('#next');
  if(+prev.dataset.go!==up)prev.dataset.go=up;
  if(+next.dataset.go!==down)next.dataset.go=down;
  setLabel(prev.querySelector('span'),up?stops[up]:L('海面','Shore'));
  setLabel(next.querySelector('span'),p>5.77?L('进屋看看','Come in'):stops[down]);
  next.classList.toggle('last',p>5.77)
 }
 if(previous!==a)$('#scene-description').textContent=stops[a];
 stage.classList.toggle('changing',surfaceY>.10&&surfaceY<.51);stage.classList.toggle('deep',deep);

 layer.style.transform='translate3d(0,'+(-surfaceY*H)+'px,0)';layer.style.visibility=p>1.09?'hidden':'visible';
 kelp.style.transform='translate3d(0,'+((.6-p*.83)*H)+'px,0)';kelp.style.visibility=p>4.36?'hidden':'visible';
 abyss.style.transform='translate3d(0,'+((2.49-p*.82+ease(clamp(p-5))*.135)*H)+'px,0)';abyss.style.visibility=p<1.77?'hidden':'visible';

 const cover=chapters[0],show=p<.30;
 cover.classList.toggle('present',show);
 if(cover.inert===show){cover.inert=!show;cover.setAttribute('aria-hidden',!show)}
 cover.style.setProperty('--drift',(-p*.39*H)+'px');
 crossing(p);
 window.seaMusic.depth(clamp(p/6))
}
// Each shore has a fixed position in the same vertical world. The camera
// passes it, so no image is removed while any part could still be visible.
const coasts=[0,.31,.689,.285,.669,.324,.64];
const shelves=[0,.633,.61,.644,.60,.64,.654];
function islands(p,t){
 const distance=offsetAt(p);
 let active=null;
 for(let i=1;i<=count;i++){
  const s=chapters[i],o=lands[i],dy=offsetAt(i)-distance,travel=dy/H;
  const visible=p>.14&&Math.abs(travel)<1.21;
  if(!visible){
   if(s.classList.contains('present')){s.classList.remove('present');s.inert=true;s.setAttribute('aria-hidden','true')}
   continue
  }
  const dir=i%2?1:-1;
  const Y=port?(i===6?.55:.527):shelves[i],X=port?.5:coasts[i];
  const drift=reduce.matches?0:1;
  const x=W*X-Math.round(ptr.x*W*.012*drift)+Math.sin(travel*2.35)*.072*W*dir;
  const y=Y*H+dy-Math.round(ptr.y*H*.009*drift);
  const size=o.span;
  o.x=x;o.y=y;
  const fadeOut=port&&travel<0?.14:travel<0?.29:.365;
  const fade=1-ease(clamp((Math.abs(travel)/fadeOut-.17)/.83));
  if(!s.classList.contains('present'))s.classList.add('present');
  if(o.fade!==fade){o.info.style.setProperty('--words',fade);o.fade=fade}
  s.classList.toggle('near',Math.abs(travel)<.23);
  o.land.style.transform='translate3d('+(x-size*.50)+'px,'+(y-size*.385)+'px,0)';
  const tx=port?x:x+dir*size*(i===6?.322:i===5?.361:.289);
  // Reserve room above the cork on a phone. Keep a complete inscription
  // readable throughout the approach, even when the thumb comes to rest.
  const ty=port?Math.max(H*.265,y-size*(i===6?.424:.393)-H*.009):y-size*.305;
  o.info.style.transform='translate3d('+tx+'px,'+ty+'px,0) translate('+(port?'-50%,-100%':dir>0?'0%,-50%':'-100%,-50%')+')';
  const enabled=Math.abs(travel)<.35;
  if(o.info.inert!==(fade<.18))o.info.inert=fade<.18;
  if(s.inert===enabled){s.inert=!enabled;s.setAttribute('aria-hidden',!enabled)}
  if(i<6&&Math.abs(travel)<.26&&!seen.has(i)){
   const lx=port?W*(i%2?.27:.73):x+dir*size*.39;
   const ly=port?y+size*.236:y+size*.071;
   if(ly>.13*H&&ly<.84*H)active={i,x:lx,y:ly}
  }
 }
 lure=active;
 if(lureButton.hidden!==(lure===null))lureButton.hidden=lure===null;
 if(lure){
  lureButton.style.left=lure.x+'px';lureButton.style.top=lure.y+'px';
  const label=L('唤来'+stops[lure.i]+'的小灯鱼','Befriend the lanternfish at '+stops[lure.i]);
  if(lureButton.getAttribute('aria-label')!==label)lureButton.setAttribute('aria-label',label)
 }
}
function seaLife(t,p){
 for(const o of drifts){
  const y=(.32+(o.v-p)*.82)*H;
  const hidden=y<-H*.18||y>H||p<.4;
  if(o.el.hidden!==hidden)o.el.hidden=hidden;
  if(o.el.hidden)continue;
  const x=W*(o.pos-o.s*.005+Math.sin(t*.074+o.v)*.114);
  o.el.style.transform='translate3d('+x+'px,'+(y+Math.sin(t*.6+o.v)*7)+'px,0) scaleX('+o.side+')';o.el.style.opacity=(port?.16:.36)*clamp((p-.42)*3)*(light===1?1.45:1)
 }
 for(const o of weeds){
  const y=(.63+(o.v-p)*1.18)*H;
  const hidden=y<-W*o.s*.016||y>H;
  if(o.el.hidden!==hidden)o.el.hidden=hidden;
  if(hidden)continue;
  const x=o.side===1?W*(1-o.s*.006):W*(-o.s*.004);
  o.el.style.transform='translate3d('+(x+ptr.x*11)+'px,'+(y+ptr.y*14)+'px,0) scaleX('+(-o.side)+')'
 }
}

const pi=Math.PI;
const swimmerState={ready:false,speed:0,turn:0,bend:0,side:1,roll:1};
let bodyX=0,bodyY=0,bodyScale=1,bodyAngle=-.14,oldP=-2,lastFish=-1;
// Natural resting points are in the open water across from each reef.
// A pointer signal overrides the current, and scroll takes the helm again.
const paths=[
 [[.68,.67],[.724,.635],[.272,.62],[.712,.64],[.25,.61],[.719,.647],[.24,.612]],
 [[.72,.742],[.643,.763],[.33,.765],[.657,.758],[.341,.76],[.658,.765],[.344,.778]]
];
const bends=[[[.605,.885],[.825,.56]],[[.80,.28],[.48,.86]],[[.11,.34],[.77,.27]],[[.53,.91],[.26,.91]],[[.18,.44],[.61,.25]],[[.45,.18],[.74,.71]]];
function course(p,t){
 const route=paths[+port],i=Math.min(5,Math.floor(p)),u=p-i,v=1-u;
 const a=route[i],b=route[i+1],[c,d]=bends[i];
 const point=k=>v*v*v*a[k]+3*v*u*(v*c[k]+u*d[k])+u*u*u*b[k];
 const start=1-ease(clamp(p/.82)),rest=1-ease(clamp(Math.abs(p-Math.round(p))/.35));
 const floor=port?.675:.61;
 const wait=1-ease(clamp((at+.98)/.50));
 let x=point(0)+wait*(port?.028:.074)+ptr.x*(.044-.029*start);
 let y=point(1)+wait*.043+ptr.y*(.043-.028*start);
 if(!reduce.matches){
  x+=Math.sin(t*.79)*(.012+.006*rest);
  y+=Math.sin(t*1.52)*.011*rest
 }
 const scale=floor+(1-floor)*start+.046*Math.sin(u*pi)**2;
 if(aim&&p>.30){
  x=aim.x/W;y=aim.y/H
 }
 const margin=FW*scale*.435;
 return {x:clamp(x*W,margin,W-margin),y:clamp(y*H,.175*H+margin*.22,H-Math.min(.21*H,margin*.73)),scale}
}
function wrapAngle(a){return Math.atan2(Math.sin(a),Math.cos(a))}
function pursue(target,dt,p){
 const s=swimmerState,L=port?Math.min(H*.65,W*1.1):Math.min(W,H*1.90);
 const dx=target.x-bodyX,dy=target.y-bodyY,dist=Math.hypot(dx,dy);
 // Follow the water with damped velocity. Near a landing the local
 // current carries the fish the last few centimetres while it turns in.
 const max=L*(aim?.80:.67),engage=ease(clamp((dist/L-.012)/.13));
 const dock=clamp(Math.round(p),1,count);
 // Swim towards the moving target in open water. Close to a bottle,
 // face the shore instead of turning for each tiny change of scroll.
 const docking=!aim&&(p<.98||Math.abs(p-dock)<.22);
 if(docking)s.look=dock%2?1:-1;
 else if(Math.abs(dx)>L*.082&&Math.abs(s.turn)<2.6)s.look=dx<0?1:-1;
 const pitch=clamp(Math.atan2(-dy*s.look,Math.abs(dx)+L*.056)*engage,-1.04,1.04);
 const shore=1-ease(clamp(p/.35));
 const bank=.053*Math.sin(anim*1.32)+.014;
 const desired=(s.look<0?pi:0)+mix(pitch+bank,-.135+bank,shore);
 let error=wrapAngle(desired-bodyAngle);
 if(Math.abs(error)>2.60){
  const winding=Math.abs(s.turn)>.98?Math.sign(s.turn):Math.cos(bodyAngle)>0?-1:1;
  error=winding*Math.abs(error)
 }
 const brake=ease(clamp((Math.abs(error)-.38)/1.69));
 const limit=5.45-1.18*clamp(s.speed/max);
 const steer=clamp(error*7.8,-limit,limit);
 s.bend=mix(s.bend,steer/limit,1-Math.exp(-dt*9));
 s.turn=mix(s.turn,steer,1-Math.exp(-dt*13));
 bodyAngle+=s.turn*dt;
 // Reversals describe an arc. Brake before turning, put the thrust back
 // through the spine and only accelerate to cruising speed on the way out.
 const gain=Math.min(6.8,max/Math.max(1,dist))*(1-.67*brake);
 const arc=L*clamp(Math.abs(s.turn)/limit)*.16;
 const vx=gain*dx-arc*Math.cos(bodyAngle),vy=gain*dy-arc*Math.sin(bodyAngle);
 const response=1-Math.exp(-dt*(brake>.5?12:8));
 s.vx=mix(s.vx,vx,response);s.vy=mix(s.vy,vy,response);
 const speed=Math.hypot(s.vx,s.vy);
 s.speed=Math.min(speed,max);
 const u=dt*Math.min(1,max/Math.max(speed,1));
 bodyX+=s.vx*u;bodyY+=s.vy*u;
 const space=FW*bodyScale*(.16+.295*Math.abs(Math.sin(bodyAngle)));
 bodyY=clamp(bodyY,space+personH*.74,H-space-H*.017);
 bodyX=clamp(bodyX,FW*bodyScale*.448,W-FW*bodyScale*.448);
 bodyScale=mix(bodyScale,target.scale,1-Math.exp(-dt*5.2));
 phase+=dt*(3.38+5.8*s.speed/max+Math.abs(s.turn)*.43)
}
function swimTo(t,p,dt){
 const target=course(p,t),s=swimmerState;
 if(!s.ready||reduce.matches){
  bodyX=target.x;bodyY=target.y;bodyScale=target.scale;bodyAngle=p<.1?-.16:Math.round(p)%2?0:pi;
  s.vx=s.vy=s.speed=s.turn=s.bend=0;s.look=Math.cos(bodyAngle)>0?1:-1;s.ready=true;lastFish=-1
 }else{
  const steps=Math.ceil(dt*90);
  for(let n=0;n<steps;n++)pursue(target,dt/steps,p)
 }
 const since=t-landedAt;
 const heave=since<.68&&!reduce.matches?Math.sin(since*11)*Math.exp(-since*5)*FW*.052:0;
 swim.style.transform='translate3d('+(bodyX-FW*.5)+'px,'+(bodyY+heave-FH*.5)+'px,0) rotate('+bodyAngle+'rad) scale('+bodyScale+')';
 const elapsed=t-lastFish;
 if(elapsed<.015&&!reduce.matches)return;lastFish=t;
 paintSwimmer(phase,s.bend,bodyAngle,elapsed)
}
// Blend the whole painting before bending the overlapping strips. Adding
// opacity per strip would brighten the seams for a few frames on each turn.
let rollCanvas;
function rolledTexture(roll){
 if(Math.abs(roll)===1)return fish;
 const w=fish.naturalWidth,h=fish.naturalHeight;
 if(!rollCanvas){
  rollCanvas=document.createElement('canvas');
  rollCanvas.width=w;rollCanvas.height=h
 }
 const c=rollCanvas.getContext('2d');
 c.setTransform(1,0,0,1,0,0);
 c.globalCompositeOperation='copy';c.globalAlpha=(1+roll)*.5;
 c.drawImage(fish,0,0);
 c.setTransform(1,0,0,-1,0,h);
 c.globalCompositeOperation='lighter';c.globalAlpha=(1-roll)*.5;
 c.drawImage(fish,0,0);
 return rollCanvas
}
function paintSwimmer(wavePhase,bend,angle,dt){
 // Keep the swimming direction continuous. As the nose passes vertical,
 // crossfade two full-thickness sides along the same curved spine.
 const s=swimmerState,facing=Math.cos(angle);
 if(Math.abs(facing)>.06)s.side=Math.sign(facing);
 if(reduce.matches||Math.abs(facing)>=.26)s.roll=s.side;
 else s.roll+=clamp(s.side-s.roll,-20*dt,20*dt);
 if(!fish.complete||!fish.naturalWidth||!fc||reduce.matches){
  fish.style.transform='scaleY('+s.side+')';swim.classList.remove('live');return
 }
 const w=canvas.width/1.12,h=canvas.height/2.34;
 fc.setTransform(1,0,0,1,0,0);fc.clearRect(0,0,canvas.width,canvas.height);
 // Use a stable sampling grid for a given backing size, even on turns.
 const n=Math.round(clamp(w/11,36,56)),len=w/n,sw=fish.naturalWidth/n;
 const effort=clamp(s.speed/Math.max(1,FW*bodyScale));
 const beat=.55+.18*effort+.065*Math.sin(wavePhase*.5);
 const texture=rolledTexture(s.roll),side=s.roll===-1?-1:1;
 let x0=w*.06,y0=canvas.height*.5;
 for(let i=0;i<n;i++){
  const u=(i+.5)/n,flex=clamp((u-.22)/.78);
  // Propagate the stroke down the spine. The head counters the tail
  // slightly while the fin trails behind each powered beat.
  const wave=flex*(beat*Math.sin(wavePhase-5.25*u)+.105*Math.sin(1.54*wavePhase-9*u))
     +.035*(1-flex)*Math.sin(wavePhase+.5);
  const tangent=wave-bend*.83*ease(clamp((u-.13)/.84));
  const dx=len*Math.cos(tangent),dy=len*Math.sin(tangent),height=1+.056*flex*Math.sin(wavePhase-6*u);
  fc.setTransform(dx/len,dy/len,0,height*side,x0,y0);
  fc.drawImage(texture,i*sw,0,Math.min(sw+.75,fish.naturalWidth-i*sw),fish.naturalHeight,0,-h*.5,len+.9,h);
  x0+=dx;y0+=dy
 }
 swim.classList.add('live')
}
function particles(t,p){
 if(!ctx)return;ctx.clearRect(0,0,W,H);
 window.AyuWildlife(ctx,W,H,p,t,ptr.x,ptr.y);
 ctx.fillStyle='#fff9df';ctx.strokeStyle='#e2f8ff';ctx.lineWidth=1;
 for(const q of specks){
 const x=(q.x*W+Math.sin(t*.26+q.a)*18+ptr.x*9*q.z+W)%W;
 const y=((q.y-t*.009*q.z-p*q.z*.51)%1+1)%1*H;
 const boundary=port?.82-.39*(x/W):.83-.57*(x/W);
 const alpha=clamp((y/H-boundary+p*.92)*6);
 if(!alpha)continue;
 ctx.globalAlpha=alpha*q.z*(.42+.23*Math.cos(t+q.a));
 if(light===3&&!q.ring&&q.r>1.55){
  ctx.fillStyle='#67dfed';
  ctx.globalAlpha*=1.36;
  ctx.beginPath();ctx.arc(x,y,q.r*2.8,0,tau);ctx.globalAlpha*=.16;ctx.fill();ctx.globalAlpha/=.16
 }else ctx.fillStyle='#fff9df';
 ctx.beginPath();ctx.arc(x,y,q.r*(q.ring?2.35:1),0,tau);q.ring?ctx.stroke():ctx.fill();
 }
 const nose=FW*bodyScale*.485,x0=bodyX-nose*Math.cos(bodyAngle),y0=bodyY-nose*Math.sin(bodyAngle);
 for(let i=0;i<6;i++){
  let q=(t*.253+i*.179+(i%2)*.064)%1;
  ctx.globalAlpha=.71*Math.sin(q*Math.PI);
  const r=(i%3+1)*(1+.6*q)*(port?.88:1.35);
  ctx.beginPath();ctx.arc(x0-Math.cos(bodyAngle)*q*45+Math.sin(t*1.67+i)*9,y0-H*.16*q,r,0,tau);ctx.stroke();
 }
 ctx.globalAlpha=1
}



const shore=$('#headland'),out=$('#outside');
let guestX=0,guestY=0,moveTarget=null;
function place(x,y,size,dir,tilt,stride,sitting){
 guest.classList.toggle('riding',sitting);
 guest.style.setProperty('--look',(ptr.y*10*dir)+'deg');
 guest.style.setProperty('--stride',stride+'deg');
 guest.style.setProperty('--swing',(reduce.matches?0:Math.sin(anim*2.2)*6+stride*.52)+'deg');
 guest.style.transform='translate3d('+(x-personW*.5)+'px,'+(y-personH)+'px,0) rotate('+tilt+'rad) scale('+dir*size+','+size+')'
}
function travelParty(t,p,dt){
 const q=clamp(at+1),park=ease(clamp(q/.50));
 const shoreY=-coastHeight(p)*H;
 if(shore.hidden!==(p>1.08))shore.hidden=p>1.08;
 if(!shore.hidden){
  shore.style.transform='translate3d(0,'+shoreY+'px,0)';
  window.AyuCoast.update({q,p,t,park,W,H,road,port,light,x:ptr.x,y:ptr.y,still:reduce.matches})
 }
 // Time the leap independently so releasing the wheel halfway cannot leave
 // the traveller suspended in mid-air.
 const lastLeap=leap,boarding=q>.55;
 if(reduce.matches)leap=boarding?1:0;
 else leap=clamp(leap+dt*(boarding?1:-1)/.56);
 const ride=ease(leap),saddle=FW*bodyScale,cos=Math.cos(bodyAngle),sin=Math.sin(bodyAngle);
 const along=.303-.018*ptr.x;
 const seatX=bodyX-saddle*(cos*along-.055*sin*clamp(cos*4,-1,1));
 if(lastLeap<1&&leap===1&&!reduce.matches){
   landedAt=t;window.AyuLanterns.burst(seatX,bodyY,'splash');window.seaMusic.note(2)
 }
 const since=t-landedAt;
 const heave=since<.68&&!reduce.matches?Math.sin(since*11)*Math.exp(-since*5)*FW*.052:0;
 const seatY=bodyY+heave-saddle*(along*sin+.048*Math.abs(cos));
 const onRoad=W*mix((port?.328:.355)+ptr.x*.043,.478,park);
 const steps=park*(port?4:7)*pi,bounce=4*leap*(1-leap);
 const stride=Math.sin(steps);
 const feet=road+shoreY-Math.abs(stride)*personH*.058+personH*.028;
 const size=mix(.97,clamp(saddle*.167/personH,.68,1.08),ride);
 place(mix(onRoad,seatX,ride),mix(feet,seatY,ride)-bounce*Math.min(.145*H,2.3*personH),
  size,ride>.69?-swimmerState.side:1,ride*sin*cos*.44+ptr.x*.049+bounce*.19,
  -36*stride-21*bounce,ride>.84);
 if(at<.45){
  // As the lantern leaves the pier, give the rider the entire sky.
  const title=1-ease(clamp((q-.18)/.39));
  chapters[0].style.setProperty('--words',title);
  if(sign.inert!==(q>.56))sign.inert=q>.56;
  diveHint.style.opacity=1-ease(clamp(q/.34));
  diveHint.inert=at>-.73;
  descent.style.opacity=ease(clamp((at+.72)/.31))*(1-ease(clamp((at-.02)/.2)))
 }
}
lib.guest=(x,y,pose='stand',height)=>{
 if(!current)return;
 const next={x:clamp(x/100),y:clamp(y/100),pose,height};
 if(!moveTarget||reduce.matches){guestX=next.x;guestY=next.y}
 moveTarget=next;
 wakeGuest();
};
function visit(dt){
 if(!current||!moveTarget)return;
 const {x,y,pose,height}=moveTarget;
 const dx=x-guestX,dy=y-guestY;
 const f=reduce.matches?1:1-Math.exp(-dt*8.7);
 guestX+=dx*f;guestY+=dy*f;
 const walking=Math.abs(dx)*W>3||Math.abs(dy)*H>3;
 const h=height||clamp(.08*H,45,94);
 const bounce=walking&&!reduce.matches?Math.sin(performance.now()*.022):0;
 guest.style.opacity=pose==='hidden'?'0':'';
 guest.dataset.pose=walking?'walk':pose;
 const sat=pose==='sit'||pose==='back';
 place(guestX*W,guestY*H-Math.abs(bounce)*h*.045,h/personH,dx<-.002?-1:1,0,bounce*31,sat&&!walking)
}
// A guest can still walk, sit and follow the pointer indoors. Only ask
// for frames until the requested pose and gaze have settled.
let guestFrame=0,guestTime=0;
function wakeGuest(){
 if(!current||guestFrame)return;
 guestTime=performance.now();
 guestFrame=requestAnimationFrame(moveGuest)
}
function moveGuest(time){
 guestFrame=0;
 if(!current||!moveTarget)return;
 const dt=clamp((time-guestTime)/1000,0,.05);
 guestTime=time;
 const f=reduce.matches?1:1-Math.exp(-dt*6);
 ptr.x=mix(ptr.x,ptr.tx,f);ptr.y=mix(ptr.y,ptr.ty,f);
 visit(dt);
 if(Math.abs(guestX-moveTarget.x)*W>.05||Math.abs(guestY-moveTarget.y)*H>.05||
    Math.abs(ptr.ty-ptr.y)>.001||Math.abs(ptr.tx-ptr.x)>.001){
  guestFrame=requestAnimationFrame(moveGuest)
 }
}
let doorStep=0,doorRequested=false;
const gate=lands[6].b;
function knock(follow){
 if(at<5.94){jump(6,true);paint(0)}
 if(doorStep>=1){enter(6,'',gate);return}
 doorRequested=follow;
 if(reduce.matches){doorStep=1;atDoor(6,0);if(follow)enter(6,'',gate)}
}
function atDoor(p,dt){
 if(p<5.937||rising){
  if(doorStep||doorRequested){
   guest.dataset.pose='';doorStep=0;doorRequested=false;gate.classList.remove('opened');
   lands[6].info.querySelector('.entry').setAttribute('aria-label',stops[6]+' · '+lib.data.stops[6].action)
  }
  return
 }
 const prev=doorStep;
 doorStep=reduce.matches?1:clamp(doorStep+dt/(doorRequested?1.46:3.18));
 const u=doorStep,o=lands[6],w=o.span;
 // Both feet meet the top step. Leave space for Ayu's wave as the door opens.
 const x=o.x-.026*w,y=o.y-.050*w;
 const space=ease(clamp((u-.765)/.14));
 const a=clamp(u/.30),b=clamp((u-.30)/.30),walk=ease(b);
 const x0=bodyX-FW*bodyScale*.29*Math.cos(bodyAngle);
 const y0=bodyY-FW*bodyScale*(.29*Math.sin(bodyAngle)+.05*Math.abs(Math.cos(bodyAngle)));
 const h=clamp(w*.12,34,H*.14);
 const feet=y+w*.152*(1-walk)-Math.abs(Math.sin(4*pi*b))*h*.076-Math.sin(pi*space)*h*.042;
 const tapping=u>=.61&&u<.79;
 guest.dataset.pose=tapping?'knock':'stand';
 place(mix(x0,x-w*.104+walk*w*.025-space*w*.024,ease(a)),mix(y0,feet,ease(a))-Math.sin(pi*a)*H*.112,
   mix(clamp(FW*bodyScale*.167/personH,.68,1.08),h/personH,ease(a)),1,tapping?.1*Math.sin((u-.61)*96):0,Math.sin(b*pi*4)*33,a<.09);
 if(prev<.63&&u>=.63||prev<.71&&u>=.71)window.seaMusic.note(0);
 if(u>=.78){
  gate.classList.add('opened');
  if(prev<.78){lands[6].info.querySelector('.entry').setAttribute('aria-label',stops[6]+' · '+L('进屋看看','Come in'));tell(L('你来啦，进来看看吧。','You made it! Come on in.'));window.seaMusic.note(4)}
 }
 if(doorRequested&&u>=1){doorRequested=false;requestAnimationFrame(()=>{if(at>5.93&&!current&&!rising)enter(6,'',gate)})}
}
function tell(words){
 clearTimeout(noticeTimer);notice.textContent=words;notice.classList.toggle('on',!!words);
 noticeTimer=setTimeout(()=>notice.classList.remove('on'),3300)
}
function kindle(i){
 if(i<1||i>5||seen.has(i))return;
 const near=lure&&lure.i===i?lure:{x:lands[i].x,y:lands[i].y-lands[i].span*.14};
 seen.add(i);lands[i].land.classList.add('lit');
 dots[i].classList.add('raised');
 dots[i].setAttribute('aria-label',stops[i]+L('，已点亮',', visited'));
 window.AyuLanterns.burst(near.x,near.y,'catch');
 window.seaMusic.note(i+1);
 if(lure?.i===i){lure=null;lureButton.hidden=true}
 if(!current)tell(seen.size===1?L('小灯鱼跟上了你','A lanternfish has joined you'):seen.size===5?L('五尾灯鱼，陪你回家','Five lanternfish to guide you home'):'')
}
let finished=false;
function calling(){return at>-.989&&at<=-.36&&!reduce.matches}
function lanternCall(){
 // The pier lantern sends one spark out over the water. Its path ends
 // at the nose of the waiting fish, just before the leap.
 if(!calling())return;
 const u=clamp((at+.99)/.63),k=clamp(personH/62,.68,1.55);
 const x0=W*mix((port?.328:.355)+ptr.x*.043,.478,ease(clamp((at+1)/.5)))+personH*.37;
 const y0=road-personH*.26;
 const x1=bodyX-FW*bodyScale*.45*Math.cos(bodyAngle);
 const y1=bodyY-FW*bodyScale*.45*Math.sin(bodyAngle);
 gold.save();
 for(let j=0;j<22;j++){
  const f=u-j*.013;
  if(f<=0)continue;
  const a=(1-j/23)*Math.sin(u*pi)**.64;
  const x=mix(x0,x1,f),y=mix(y0,y1,f)-Math.sin(pi*f)*Math.min(H*.088,W*.113)+Math.sin(j*2)*2*k;
  gold.fillStyle='#fff4b8';gold.shadowColor='#ffbd37';gold.shadowBlur=j?5*k:19*k;gold.globalAlpha=a;
  gold.beginPath();gold.arc(x,y,(j===0?4:1.2)*k,0,tau);gold.fill()
 }
 gold.restore()
}
function companions(t,p,dt){
 const r=FW*bodyScale,facing=-swimmerState.side;
 if(mark){mark.amount=1-(t-mark.born)/.86;if(mark.amount<=0)mark=null}
 if(lure&&aim){
  const reach=Math.hypot(lure.x-(bodyX+facing*Math.abs(Math.cos(bodyAngle))*r*.26),lure.y-bodyY);
  if(reach<Math.max(40,r*.29)||Math.hypot(lure.x-bodyX,lure.y-bodyY)<r*.298){
   kindle(lure.i);aim=null
  }
 }
 const amount=ease(clamp((p-5.59)/.37));
 lands[6].land.style.setProperty('--warmth',amount*(seen.size/5));
 const home=amount?{amount,x:lands[6].x,y:lands[6].y-lands[6].span*.119}:null;
 if(p>5.955&&!finished&&seen.size){
  finished=true;tell(L('灯鱼游到了阿鱼的窗前','The lanternfish have found Ayu’s window'));window.seaMusic.note(5)
 }
 // An empty full-window canvas still incurs clearing and compositing costs.
 const idle=!seen.size&&!lure&&!mark&&!calling()&&!window.AyuLanterns.hasBursts;
 if(glow.hidden!==idle)glow.hidden=idle;
 if(idle)return;
 gold.clearRect(0,0,W,H);lanternCall();
 window.AyuLanterns.draw({ctx:gold,w:W,h:H,t,dt,still:reduce.matches,x:bodyX,y:bodyY,facing,span:r,lights:seen.size,home,lure,mark,room:p<.04||!!current})
}
function paint(dt){
 if(reduce.matches)at=goal;
 else if(dt){
  const limit=dt*(4.8+3.5*Math.abs(goal-at));
  at+=clamp((goal-at)*(1-Math.exp(-dt*16)),-limit,limit)
 }
 if(Math.abs(at-goal)<.0001)at=goal;
 const p=Math.max(at,0);
 if(p!==oldP)renderPanels(p);
 islands(p,anim);seaLife(anim,p);swimTo(anim,p,dt);particles(anim,p);travelParty(anim,p,dt);
 companions(anim,p,dt);if(!current)atDoor(p,dt);oldP=p
}
// Enter through the place itself. The same camera and rider travel in
// opposite directions on return. Only the artwork moves, never the input.
// The temporary passenger is parented to the swimming body while passing
// through the bottle. Its entire trajectory then follows the tail animation.
let fishMotion;
const passage=guest.querySelector('svg').cloneNode(true);
passage.querySelector('defs').remove();
passage.classList.add('passage');
passage.style.display='none';
swim.append(passage);
function dismount(){passage.style.display='none'}
function ferry(){
 const side=swimmerState.side;
 const h=personH*clamp(FW*bodyScale*.167/personH,.68,1.08)/bodyScale;
 Object.assign(passage.style,{
  display:'block',height:h+'px',width:h*60/86+'px',
  left:(FW*(.197+.018*ptr.x)-h*30/86)+'px',top:(FH*.5-h-side*FW*.048)+'px',
  transform:'rotate('+(-bodyAngle)+'rad) scaleX('+(-side)+')'
 });
}
let portal='none',origin='50% 50%',returnTimer=0;
function crossRoom(i,inside,from){
 roomMotion?.cancel();cameraMotion?.cancel();guestMotion?.cancel();fishMotion?.cancel();
 dismount();clearTimeout(returnTimer);camera.classList.remove('returning');
 if(reduce.matches)return;
 const land=lands[i], house=i===6;
 const x=land.x-(house?land.span*.026:0),y=land.y-land.span*(house?.194:.155);
 const time=inside?1120:805;
 const easeInOut='cubic-bezier(.48,.02,.21,1)';
 origin=x+'px '+y+'px';
 portal='translate3d('+(W*.5-x)+'px,'+(H*.5-y)+'px,0) scale('+(house?4.2:3.62)+')';
 camera.style.transformOrigin=origin;
 cameraMotion=camera.animate([
  {transform:'none',opacity:1},
  {transform:'scale(1.045)',opacity:1,offset:.34},
  {transform:portal,opacity:inside?.86:.45}
 ],{duration:time,direction:inside?'normal':'reverse',easing:easeInOut,fill:inside?'forwards':'none'});
 // The bottle mouth is the vanishing point for both the rider and the fish.
 if(!house){
  ferry();
  const dx=x-bodyX,dy=y-bodyY;
  fishMotion=swim.animate([
   {translate:'0px 0px',scale:1,opacity:1},
   {translate:dx*.52+'px '+(dy*.56-H*.055)+'px',scale:.73,opacity:1,offset:.25},
   {translate:dx+'px '+dy+'px',scale:.12,opacity:.65,offset:.48},
   {translate:dx+'px '+dy+'px',scale:.05,opacity:0,offset:.57},
   {translate:dx+'px '+dy+'px',scale:.05,opacity:0}
  ],{duration:time,direction:inside?'normal':'reverse',easing:easeInOut})
 }
 if(inside){
  const open=(x*.79+W*.105)+'px '+(y*.79+H*.105)+'px';
  roomMotion=room.animate([
   {clipPath:'circle(0px at '+open+')',opacity:0},
   {clipPath:'circle(0px at '+open+')',opacity:0,offset:.43},
   {clipPath:'circle('+land.span*.18+'px at '+open+')',opacity:.95,offset:.61},
   {clipPath:'circle('+Math.hypot(W,H)+'px at 50% 50%)',opacity:1}
  ],{duration:time,easing:easeInOut});
 }else{
  camera.classList.add('returning');
  returnTimer=setTimeout(()=>camera.classList.remove('returning'),830)
 }
 if(!house){
  guestMotion=guest.animate([
    {opacity:0,translate:'0px -15px'}, {opacity:0,translate:'0px -15px',offset:.66}, {opacity:1,translate:'0px 0px'}
  ],{duration:time,direction:inside?'normal':'reverse',easing:easeInOut});
  const trip=fishMotion;
  trip.onfinish=()=>{if(trip===fishMotion)dismount()};
  return
 }
 const to=guest.getBoundingClientRect();
 const delta=(ax,ay)=>(ax-to.left-to.width/2)+'px '+(ay-to.bottom)+'px';
 const start={translate:delta(from.left+from.width/2,from.bottom),scale:1,opacity:1};
 const end={translate:'0px 0px',scale:1,opacity:1};
 guestMotion=guest.animate([
  start,
  {translate:delta(x,y),scale:.30,opacity:0,offset:inside?.47:.39},
  {translate:inside?'0 0':delta(x,y),scale:.38,opacity:0,offset:inside?.73:.57},
  end
 ],{duration:time,easing:easeInOut});
}
// The portal animation owns the frozen outdoor frame until the room is opaque.
function parkCamera(){
 if(!current)return;
 camera.classList.add('parked');
 cameraMotion?.cancel();
}
function enter(i,intent,trigger,record=true,portalAnimation=true){
 if(current||!window.AyuRooms[i]||rising)return;
 if(i===6&&doorStep<1&&record){knock(true);return}
 focusBefore=trigger?.closest('.chapter')===chapters[i]?trigger:chapters[i].querySelector('.entry');
 interrupt();aim=mark=null;
 if(Math.abs(at-i)>.37){jump(i,true);paint(0)}
 const from=guest.getBoundingClientRect();
 current=i;kindle(i);tell('');
 cancelAnimationFrame(seaFrame);seaFrame=0;
 if(record)history.pushState({ayu:i,intent},'');
 document.documentElement.classList.add('reading');
 $('#leave').textContent=returnHome?L('←　回到房间','←  Back to the room'):L('←　回到海里','←  Back to sea');
 room.hidden=false;room.dataset.place=i;
 $('#room-title').textContent=stops[i];
 out.inert=true;stage.classList.add('inside');
 moveTarget=null;guest.dataset.pose='stand';
 lib.guest(10,88);
 $('#leave').focus({preventScroll:true});
 host.scrollTop=0;
 cleanup=window.AyuRooms[i](host,{...lib,intent});
 host.firstElementChild?.append(guest);
 visit(0);
 if(portalAnimation)crossRoom(i,true,from);
 if(reduce.matches||!portalAnimation)parkCamera();
 else{
  const opening=roomMotion;
  opening.onfinish=()=>{if(opening===roomMotion&&current===i)parkCamera()}
 }
}
function exitRoom(next=false,portalAnimation=true){
 if(!current)return;
 const i=current,from=guest.getBoundingClientRect();
 cancelAnimationFrame(guestFrame);guestFrame=0;
 camera.classList.remove('parked');
 stage.append(guest);
 cleanup?.();cleanup=null;host.dismiss=null;room.hidden=true;room.classList.remove('immersive');host.replaceChildren();
 guest.dataset.pose='';guest.style.opacity='';moveTarget=null;lib.mute(false);
 document.documentElement.classList.remove('reading');
 stage.classList.remove('inside');out.inert=false;current=0;

 measure();
 if(Math.abs(goal-i)>.002)jump(i,true);
 oldP=-2;paint(0);
 if(portalAnimation)crossRoom(i,false,from);
 lastTime=performance.now();
 seaFrame=requestAnimationFrame(loop);
 if(next&&i<count){$('#next').focus({preventScroll:true});jump(i+1)}
 else focusBefore?.focus({preventScroll:true})
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
function leave(next=false){
 exitRoom(next);
 if(history.state?.ayu)history.back()
}
addEventListener('popstate',e=>{
 if(rising){resetShore();return}
 if(transferring)return;
 const sheet=document.querySelector('dialog[open]');
 if(current&&(sheet||host.dismiss)){
  if(host.dismiss)host.dismiss();
  else sheet.close();
  history.pushState({ayu:current},'');return
 }
 if(returnHome&&current){switchInterior(6,false,true);return}
 returnHome=false;
 if(current)exitRoom();
 if(e.state?.ayu)enter(e.state.ayu,e.state.intent,null,false)
});
let rising=false,rideStart=0,fromDepth,fromX,fromY,fromAngle,breakWater,returnHome=false,transferring=false;
const bye=$('#goodbye');
const openAgain=()=>{
 const i=current;
 if(!i)return;
 stage.append(guest);cleanup?.();host.replaceChildren();host.dismiss=null;room.classList.remove('immersive');lib.mute(false);
 $('#room-title').textContent=stops[i];moveTarget=null;lib.guest(8,85);
 cleanup=window.AyuRooms[i](host,{...lib});host.firstElementChild?.append(guest);visit(0)
};
$$('[data-locale]').forEach(b=>b.onclick=()=>{
 lib.switch();applyContent();timeMode();soundLabel();oldP=prevGoal=-2;
 if(returnHome)$('#leave').textContent=L('←　回到房间','←  Back to the room');
 if(current)openAgain();else paint(0);
});
// Returning through a doorway inside Ayu's home keeps the camera indoors.
function switchInterior(index, linkedHome, push=false){
 if(!current||transferring)return;
 transferring=true;
 const cover=document.createElement('div');
 cover.className='room-passage';
 cover.setAttribute('aria-hidden','true');
 stage.append(cover);
 room.inert=true;
 function swap(){
  roomMotion?.cancel();cameraMotion?.cancel();guestMotion?.cancel();fishMotion?.cancel();
  exitRoom(false,false);
  returnHome=linkedHome;
  if(index===6)doorStep=1;
  jump(index,true);paint(0);
  enter(index,'',lands[index].b,false,false);
  history[push?'pushState':'replaceState']({ayu:index},'');
  room.inert=false;$('#leave').focus({preventScroll:true});
  const done=()=>{cover.remove();transferring=false};
  if(reduce.matches)done();
  else cover.animate([{opacity:1},{opacity:0}],{duration:390,easing:'ease-out',fill:'forwards'}).finished.then(done,done);
 }
 if(reduce.matches){swap();return}
 cover.animate([{opacity:0},{opacity:1}],{duration:430,easing:'ease-in',fill:'forwards'}).finished.then(swap,swap);
}
function backToSea(){
 if(transferring)return;
 if(returnHome&&current&&current!==6){switchInterior(6,false);return}
 returnHome=false;leave()
}
$('#leave').onclick=backToSea;
lib.revisit=i=>{
 if(current===6)switchInterior(i,true);
};
function surface(){
 if(rising)return;
 returnHome=false;
 if(current){exitRoom();history.replaceState(null,'')}
 cameraMotion?.cancel();guestMotion?.cancel();roomMotion?.cancel();fishMotion?.cancel();
 glow.hidden=false;dismount();rideStart=performance.now();interrupt();aim=mark=null;rising=true;
 fromDepth=Math.max(0,at);fromX=bodyX;fromY=bodyY;
 fromAngle=wrapAngle(bodyAngle);breakWater=false;
 guest.dataset.pose='';stage.classList.add('surfacing');out.inert=true;
 tell('');document.documentElement.classList.add('reading');
 if(reduce.matches)ascend(rideStart+3600,0)
}
lib.surface=surface;
function ascend(time,dt){
 if(!bye.hidden){
  if(!reduce.matches){
   phase+=dt*2.66;anim+=dt;
   const riseY=Math.sin(anim*1.3)*H*.008;
   swim.style.transform='translate3d('+(bodyX-FW*.5)+'px,'+(bodyY+riseY-FH*.5)+'px,0) rotate('+bodyAngle+'rad) scale('+bodyScale+')';
   paintSwimmer(phase,0,bodyAngle,dt);
   const r=FW*bodyScale;
   place(bodyX-r*Math.cos(bodyAngle)*.27,bodyY+riseY-r*(.27*Math.sin(bodyAngle)+.046*Math.abs(Math.cos(bodyAngle))),clamp(r*.17/personH,.7,1.1),1,0,0,true);
   gold.clearRect(0,0,W,H);
   window.AyuLanterns.draw({ctx:gold,w:W,h:H,t:anim,dt,still:false,x:bodyX,y:bodyY,facing:1,span:r,lights:0,home:null,lure:null,mark:null,room:true})
  }
  return
 }
 const elapsed=reduce.matches?4000:time-rideStart;
 const span=clamp(470+fromDepth*209,710,1720);
 const u=clamp(elapsed/span),v=clamp((elapsed-span)/1230);
 const p=fromDepth*(1-u*u);
 anim+=dt;phase+=dt*8;
 renderPanels(p);islands(p,anim);seaLife(anim,p);particles(anim,p);
 if(p<1.08){
  shore.hidden=false;shore.style.transform='translateY('+(-coastHeight(p)*H)+'px)';
  window.AyuCoast.update({q:0,p,t:anim,park:0,W,H,road,port,light,x:0,y:0,still:reduce.matches})
 }
 const start=ease(clamp(u*2.8));
 const x=port?.57:.62,peak=port?.34:.41;
 const arc=4*v*(1-v),endX=x+(port?.096:.115);
 const coastV=ease(clamp((v-.04)*1.3));
 bodyX=mix(fromX,W*(x+.055*Math.sin(u*3*pi)*(1-u)),start)+(endX-x)*W*coastV;
 bodyY=mix(fromY,H*(.7-.068*u),start)+H*(v*.089-arc*peak);
 bodyAngle=fromAngle+wrapAngle(-pi*.53-fromAngle)*start+Math.sin(u*pi*4)*.18*(1-u);
 bodyAngle+=wrapAngle(-pi*.53-bodyAngle)*u;
 bodyAngle+=-1.6*ease(clamp(v*1.86))-.54*Math.sin(clamp((v-.49)*2)*pi);
 bodyScale=.62+.205*ease(u);
 swim.style.transform='translate3d('+(bodyX-FW*.5)+'px,'+(bodyY-FH*.5)+'px,0) rotate('+bodyAngle+'rad) scale('+bodyScale+')';
 paintSwimmer(phase,-.23*Math.sin(pi*v*2),bodyAngle,dt);
 const cos=Math.cos(bodyAngle),sin=Math.sin(bodyAngle),r=FW*bodyScale;
 place(bodyX-r*cos*.27,bodyY-r*(.27*sin+.046*Math.abs(cos)),clamp(r*.17/personH,.7,1.1),1,cos*sin*.58,0,true);
 gold.clearRect(0,0,W,H);
 if(!reduce.matches){
  if(u<1){
   gold.save();gold.globalAlpha=.37*start;gold.strokeStyle='#bde7fa';gold.lineWidth=1.2;
   for(let i=0;i<28;i++){
    const sx=W*((i*173%97)/97),sy=H*((i*.73+u*3.5)%1);
    gold.beginPath();gold.moveTo(sx,sy);gold.lineTo(sx-4,sy+H*.11*u);gold.stroke()
   }
   gold.restore()
  }
  if(!breakWater&&v>.018){breakWater=true;window.AyuLanterns.burst(W*x,H*.63,'splash');window.seaMusic.note(5)}
  if(breakWater===true&&v>.91){breakWater=2;window.AyuLanterns.burst(bodyX,H*.66,'splash');window.seaMusic.note(3)}
  window.AyuLanterns.draw({ctx:gold,w:W,h:H,t:anim,dt,still:false,x:bodyX,y:bodyY,facing:1,span:r,lights:0,home:null,lure:null,mark:null,room:true})
 }
 if(v>=1){
  bye.hidden=false;$('#parting').focus({preventScroll:true});
  if(!reduce.matches)bye.animate([{opacity:0},{opacity:1}],{duration:700})
 }
}
function resetShore(){
 rising=false;bye.hidden=true;stage.classList.remove('surfacing');out.inert=false;
 document.documentElement.classList.remove('reading');seen.clear();finished=false;lib.navigation(false);
 lands.slice(1).forEach(o=>o.land.classList.remove('lit'));dots.forEach(d=>d.classList.remove('raised'));
 applyContent();doorStep=1;jump(0,true);paint(0);$('#drive').focus({preventScroll:true})
}
$('#again').onclick=resetShore;

out.addEventListener('click',event=>{
 const b=event.target.closest('button');if(!b||current)return;
 if(b.id==='drive')startJourney();
 else if(b.id==='shortcut'){if(at>.48)surface();else jump(1,true)}
 else if(b.dataset.direct)window.ayuLetter(lib);
 else if(b.dataset.enter){
  const i=+b.dataset.enter;
  enter(i,'',b.classList.contains('land-approach')?lands[i].b:b);
 }
 else if(b.id==='next'&&at>5.77)enter(6,'',b);
 else if(b.dataset.go!==undefined)jump(+b.dataset.go)
});

function callAt(x,y){
 if(current)return;
 if(at<.26){startJourney();return}
 if(at>5.93){knock(false);return}
 aim={x,y};mark={x,y,amount:1,born:anim};
 window.seaMusic.note(1);
 if(reduce.matches){
  if(lure&&Math.hypot(x-lure.x,y-lure.y)<46)kindle(lure.i);
  mark=null;paint(0)
 }
}
lureButton.onclick=()=>{
 if(!lure)return;
 const i=lure.i;
 if(Math.abs(at-i)>.16){kindle(i);return}
 if(document.activeElement===lureButton)chapters[i].querySelector('.entry').focus({preventScroll:true});
 callAt(lure.x,lure.y)
};
stage.addEventListener('click',e=>{
 if(current||rising||e.target.closest('button,input,a,summary,textarea,iframe,video'))return;
 if(at<.29||e.clientY>H*.09&&e.clientY<H*.91)callAt(e.clientX,e.clientY)
});
let lastTime=0,prevGoal=-2,seaFrame=0;
function loop(time){
 if(current)return;
 const dt=clamp((time-lastTime)/1000,0,.05);lastTime=time;
 const still=reduce.matches;
 ptr.x=mix(ptr.x,ptr.tx,still?1:1-Math.exp(-dt*6));ptr.y=mix(ptr.y,ptr.ty,still?1:1-Math.exp(-dt*6));
 if(fishMotion&&passage.style.display!=='none'){if(fishMotion.effect.getComputedTiming().progress===null)dismount();else ferry()}
 if(rising)ascend(time,dt);
 else{
  advance(time);
  if(!still||prevGoal!==goal||oldP<0){
   if(!still)anim+=dt;
   paint(dt);prevGoal=goal
  }
 }
 seaFrame=requestAnimationFrame(loop)
}
addEventListener('resize',()=>{
 resize();oldP=prevGoal=-2;
 if(current)visit(0);
 if(rising&&!bye.hidden){bye.hidden=true;rideStart=performance.now()-4000}
});
addEventListener('scroll',onScroll,{passive:true});
function point(e){
 ptr.tx=clamp(e.clientX/W*2-1,-1,1);ptr.ty=clamp(e.clientY/H*2-1,-1,1);
 if(current){wakeGuest();return}
 if(reduce.matches)prevGoal=-2;
 if(!rising&&e.buttons===1&&at>.4&&at<5.92&&e.pointerType==='mouse'&&!e.target.closest?.('button')){
  aim={x:e.clientX,y:e.clientY}
 }
}
addEventListener('pointermove',point,{passive:true});
addEventListener('pointerdown',point,{passive:true});
addEventListener('touchmove',e=>{if(e.touches.length)point(e.touches[0])},{passive:true});
reduce.addEventListener?.('change',()=>{interrupt();oldP=prevGoal=-2});

addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||rising||e.altKey||e.metaKey||e.ctrlKey||e.defaultPrevented)return;
 if(transferring)return;
 if(current){if(e.key==='Escape'){if(host.dismiss)host.dismiss();else backToSea()}return}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  if(at>.45){e.preventDefault();callAt(bodyX+W*(e.key==='ArrowLeft'?-.21:.21),bodyY)}
  return
 }
 if((e.key==='Enter'||e.key===' ')&&!e.target.closest('button,a')){
   e.preventDefault();if(at<.32)startJourney();
   else if(section&&chapters[section]&&!chapters[section].inert)enter(section,'',chapters[section].querySelector('.entry'));
   else jump(Math.min(6,Math.ceil(goal)));
   return
 }
 if(['PageDown','PageUp','ArrowDown','ArrowUp','Home','End'].includes(e.key)){
  e.preventDefault();
  if(e.key==='Home'||e.key==='End')jump(e.key==='Home'?0:6);
  else if(!e.repeat)step(/Down/.test(e.key)?1:-1)
 }
});
resize();leap=at>=-.45?1:0;paint(0);seaFrame=requestAnimationFrame(loop);
if(history.state?.ayu)enter(history.state.ayu,history.state.intent,null,false);
})();
