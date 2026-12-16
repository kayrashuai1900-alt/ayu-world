'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const stops=['海面','放映室','苏七镇奇缘','落日飞车','产品手记','合作与报价','联系阿鱼'];
const stage=$('#stage'), chapters=$$('.chapter'), reduce=matchMedia('(prefers-reduced-motion:reduce)');
const layer=$('#surface'),kelp=$('#kelp'),abyss=$('#abyss'),swim=$('#swimmer'),fish=$('#carp'),canvas=$('#animal'),dust=$('#silt'),depthNav=$('.stones');
const clamp=(a,b=0,c=1)=>Math.max(b,Math.min(c,a)), mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t), tau=Math.PI*2;
let W,H,FW,FH,port,range,at=0,section=-1,goal=0,dpr,phase=0,anim=0,clockState=-1,light=0,clockTimer;
const bioNames=['清晨','白天','黄昏','夜晚'];
const ptr={x:0,y:0,tx:0,ty:0};
depthNav.innerHTML=stops.map((n,i)=>'<button data-go="'+i+'" aria-label="'+n+'"><span>'+n+'</span></button>').join('');
const dots=[...depthNav.children],diveHint=$('.dive');
const ctx=dust.getContext('2d'),fc=canvas.getContext('2d');
const specks=Array.from({length:118},(_,i)=>({x:Math.random(),y:Math.random(),z:.22+.78*Math.random(),r:.5+Math.random()*1.5,a:Math.random()*tau,ring:i%12===0}));
const drifts=[];
for(const [v,pos,s,side] of [[1.18,.24,21,1],[2.16,.71,17,-1],[3.38,.21,31,1],[4.3,.69,23,-1],[5.14,.26,22,1],[6.2,.7,28,-1]]){
 const el=document.createElement('div');el.style.width=s+'vw';el.innerHTML='<img src="assets/shoal.webp" alt="">';$('#drift').append(el);
 drifts.push({v,pos,s,side,el})
}
const weeds=[];
for(const [v,s,side] of [[1.11,19,-1],[1.55,12,1],[2.47,17,1],[3.32,15,-1],[4.15,16,1],[4.8,13,-1],[5.85,19,-1],[6.05,20,1]]){
 const el=document.createElement('div');el.innerHTML='<img class="sway" src="assets/grass.webp" alt="">';el.firstChild.style.animationDelay=(-v*4.32)+'s';el.style.width=s+'vw';
 $('#fronds').append(el);weeds.push({v,s,side,el})
}
function resize(){
 const previous=range;
 W=stage.clientWidth;H=stage.clientHeight;port=W/H<.801||(W<=670&&W<H);
 FW=swim.clientWidth;FH=swim.clientHeight;range=Math.max(document.documentElement.scrollHeight-innerHeight,1);
 if(previous&&Math.abs(previous-range)>4)scrollTo({top:goal/6*range,behavior:'instant'});
 dpr=Math.min(1.7,devicePixelRatio||1);
 dust.width=W*dpr;dust.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 canvas.width=Math.round(Math.min(1050,FW*1.12*dpr));canvas.height=Math.round(canvas.width*.423*1.48/1.12);
 measure();at=goal
}
function measure(){goal=clamp(scrollY/range)*6}
function jump(i,instant=false){
 const target=clamp(Number(i),0,6);
 const cut=instant||Math.abs(target-at)>1.7||reduce.matches;
 if(cut&&!reduce.matches&&!instant)stage.animate([{opacity:.52},{opacity:1}],{duration:360,easing:'ease-out'});
 scrollTo({top:target/6*range,behavior:cut?'instant':'smooth'});
 if(cut){at=goal=target;renderPanels(at)}
}
function timeMode(){
 const d=new Date(),hr=d.getHours(),mi=d.getMinutes(),current=hr<5?3:hr<9?0:hr<17?1:hr<19?2:3;
 const idx=clockState===-1?current:clockState,caption=clockState===-1?[hr,mi].map(x=>String(x).padStart(2,'0')).join(':'):bioNames[idx];
 $('#clock span').textContent=caption;$('#clock').title=(clockState===-1?'本地时间 · ':'手动光线 · ')+bioNames[idx]+'，点击切换';
 light=idx;
 $('#tint').dataset.period=stage.dataset.light=idx;
 const pt=(a,r)=>[12+Math.sin(a)*r,12-Math.cos(a)*r].join(' ');
 $('#hands').setAttribute('d','M'+pt(tau*mi/60,7.4)+'L12 12L'+pt(tau*(hr+mi/60)/12,5.4));
 return current
}
$('#clock').onclick=()=>{
 const current=timeMode();
 if(clockState===-1)clockState=(current+1)%4;else {clockState=(clockState+1)%4;if(clockState===current)clockState=-1}
 timeMode();const note=$('#time-note');note.textContent=clockState===-1?'已跟随本地时间':'海面 · '+bioNames[clockState];note.classList.add('on');clearTimeout(clockTimer);clockTimer=setTimeout(()=>note.classList.remove('on'),1600)
};
timeMode();setInterval(timeMode,20000);
function toggleOcean(){
 const on=window.seaMusic.toggle();
 $('#sound').setAttribute('aria-pressed',on);$('#sound').setAttribute('aria-label',on?'关闭海浪声':'听海，打开环境声音');$('#soundtext').textContent=on?'静音':'听海'
}
$('#sound').onclick=toggleOcean;
function renderPanels(p){
 const a=Math.round(p);
 if(a!==section){
  section=a;
  chapters.forEach((s,i)=>{s.inert=i!==a;s.setAttribute('aria-hidden',i!==a);if(i===a)dots[i].setAttribute('aria-current','location');else dots[i].removeAttribute('aria-current')});
 }
 stage.classList.toggle('changing',p>(port?.29:.045)&&p<.72);stage.classList.toggle('deep',p>.613);
 if(p<1.1){
  const alpha=clamp(1-(p-.016)*6.4);
  diveHint.style.opacity=alpha;diveHint.inert=alpha<.12;
 }
 layer.style.transform='translate3d(0,'+(-p*H)+'px,0)';layer.style.visibility=p>1.09?'hidden':'visible';
 kelp.style.transform='translate3d(0,'+((.6-p*.83)*H)+'px,0)';kelp.style.visibility=p>4.36?'hidden':'visible';
 abyss.style.transform='translate3d(0,'+((2.49-p*.82+ease(clamp(p-5))*.135)*H)+'px,0)';abyss.style.visibility=p<1.77?'hidden':'visible';
 for(let i=0;i<chapters.length;i++){
  const d=i-p,visible=Math.abs(d)<1.05,s=chapters[i];
  if(s.classList.contains('present')!==visible)s.classList.toggle('present',visible);
  if(!visible)continue;
  const off=port?1.05:1;
  s.style.transform='translate3d(0,'+(d*H*off)+'px,0)';
  s.style.opacity=clamp((.9-Math.abs(d))/.48)
 }
 window.seaMusic.depth(clamp(p/6))
}
function seaLife(t,p){
 for(const o of drifts){
  const y=(.32+(o.v-p)*.82)*H;
  o.el.hidden=y<-H*.18||y>H||p<.4;
  if(o.el.hidden)continue;
  const x=W*(o.pos-o.s*.005+Math.sin(t*.074+o.v)*.114);
  o.el.style.transform='translate3d('+x+'px,'+(y+Math.sin(t*.6+o.v)*7)+'px,0) scaleX('+o.side+')';o.el.style.opacity=(port?.16:.36)*clamp((p-.42)*3)*(light===1?1.45:1)
 }
 for(const o of weeds){
  const y=(.63+(o.v-p)*1.18)*H;
  o.el.hidden=y<-W*o.s*.016||y>H;if(o.el.hidden)continue;
  const x=o.side===1?W*(1-o.s*.006):W*(-o.s*.004);
  o.el.style.transform='translate3d('+(x+ptr.x*11)+'px,'+(y+ptr.y*14)+'px,0) scaleX('+(-o.side)+')'
 }
}
function bezier(t,values){
 let s=t*(values.length-1),i=Math.min(Math.floor(s),values.length-2);s-=i;
 const a=values[Math.max(0,i-1)],b=values[i],c=values[i+1],d=values[Math.min(i+2,values.length-1)];
 return b+.5*s*((c-a)+s*((2*a-5*b+4*c-d)+s*(3*(b-c)+d-a)))
}
const mobilePath=[[.555,.677,1],[.61,.58,.6],[.796,.463,.31],[.52,.52,.3],[.19,.438,.31],[.53,.5,.31],[.815,.45,.31],[.51,.51,.31],[.185,.435,.31],[.54,.51,.28],[.81,.452,.3],[.51,.5,.3],[.178,.431,.31]];
const widePath=[[.697,.586,1],[.431,.56,.64],[.174,.754,.39],[.473,.54,.41],[.813,.72,.395],[.52,.56,.42],[.178,.748,.39],[.47,.53,.41],[.811,.736,.39],[.52,.56,.4],[.196,.763,.385],[.49,.532,.37],[.815,.723,.39]];
const curves=[widePath,mobilePath].map(path=>[0,1,2].map(i=>path.map(v=>v[i])));
let face=1,bodyX=0,bodyY=0,bodyScale=1,bodyAngle=0,oldP=-1,lastFish=-1,instantTurn=0;
function swimTo(t,p,dt,motion){
 const [xs,ys,ss]=curves[port?1:0],pos=p/6,scale=bezier(pos,ss),dir=bezier(clamp(pos+.003),xs)-bezier(clamp(pos-.003),xs);
 let x=bezier(pos,xs),y=bezier(pos,ys);
 if(!port&&W/H<1.2){x+=.044*clamp(1-p*2);y+=.035*clamp(1-p*2)}
 if(port&&W/H<.55)y+=.012*clamp(1-p*2);
 let wish=dir*(motion<-.00002?-1:1)>0?-1:1;
 if(p<.075)wish=1;
 if((Math.abs(motion)>.00012||p<.075||oldP<0)&&wish!==face&&t-instantTurn>.5){face=wish;instantTurn=t}
 let side=face;
 if(!reduce.matches&&instantTurn>0&&t-instantTurn<.35)side*=Math.cos((1-(t-instantTurn)/.35)*Math.PI);
 const joy=reduce.matches?0:1;
 bodyX=x*W+(Math.cos(t*.57)*W*.012+ptr.x*13)*joy;
 bodyY=y*H+(Math.sin(t*1.04)*H*.012+ptr.y*10)*joy;
 bodyScale=scale;
 let tilt=(-10*clamp(1-p*1.9)-clamp(motion*2400,-22,22)+Math.sin(t*.9)*2.2)*joy;
 bodyAngle+=(tilt-bodyAngle)*(1-Math.exp(-dt*5.8));
 swim.style.transform='translate3d('+(bodyX-FW*.5)+'px,'+(bodyY-FH*.5)+'px,0) scale('+side*scale+','+scale+') rotate('+bodyAngle+'deg)';
 if(!fish.complete||!fish.naturalWidth||!fc||reduce.matches){swim.classList.remove('live');return}
 if(t-lastFish<.027)return;lastFish=t;
 const w=canvas.width/1.12,h=canvas.height/1.48;
 fc.setTransform(1,0,0,1,0,0);fc.clearRect(0,0,canvas.width,canvas.height);
 // A travelling lateral wave starts behind the gill plate. Follow the spine
 // at equal arc lengths so the tail keeps its length while sweeping sideways.
 const n=48,len=w/n,sw=fish.naturalWidth/n;
 let x0=w*.06,y0=h*.74;
 for(let i=0;i<n;i++){
  const u=i/n,flex=clamp((u-.22)/.78);
  const a=flex*(.46*Math.sin(phase-5.85*u)+.12*Math.sin(phase*1.26-9*u));
  const dx=len*Math.cos(a),dy=len*Math.sin(a),height=1+.056*flex*Math.sin(phase-6*u);
  fc.setTransform(dx/len,dy/len,0,height,x0,y0);
  fc.drawImage(fish,i*sw,0,sw+.7,fish.naturalHeight,0,-h*.5,len+.86,h);
  x0+=dx;y0+=dy
 }
 swim.classList.add('live')
}
function particles(t,p){
 if(!ctx)return;ctx.clearRect(0,0,W,H);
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
 const x0=bodyX-face*FW*bodyScale*.48,y0=bodyY-FW*bodyScale*.49*Math.sin(bodyAngle*Math.PI/180);
 for(let i=0;i<6;i++){
  let q=(t*.253+i*.179+(i%2)*.064)%1;
  ctx.globalAlpha=.71*Math.sin(q*Math.PI);
  const r=(i%3+1)*(1+.6*q)*(port?.88:1.35);
  ctx.beginPath();ctx.arc(x0-face*q*45+Math.sin(t*1.67+i)*9,y0-H*.16*q,r,0,tau);ctx.stroke();
 }
 ctx.globalAlpha=1
}
let lastTime=0,prevGoal=-1;
function loop(time){
 const dt=Math.min(.05,(time-lastTime)/1000||.017);lastTime=time;
 const still=reduce.matches;
 if(!$('#dialog').open&&(!still||goal!==prevGoal)){
 const before=at;
 at=still?goal:mix(at,goal,1-Math.exp(-dt*13));if(Math.abs(at-goal)<.0001)at=goal;
 const f=at%1,p=Math.floor(at)+mix(f,ease(f),.78);
 const speed=clamp((at-before)/Math.max(dt,.005),-2.4,2.4);
 ptr.x=mix(ptr.x,ptr.tx,dt*2);ptr.y=mix(ptr.y,ptr.ty,dt*2);
 anim+=still?0:dt;phase+=dt*(2.64+Math.abs(speed)*3.1);
 if(p!==oldP)renderPanels(p);
 seaLife(anim,p);swimTo(anim,p,dt,at-before);particles(anim,p);oldP=p;prevGoal=goal
 }
 requestAnimationFrame(loop)
}
addEventListener('resize',()=>{resize();oldP=prevGoal=-1});
addEventListener('scroll',measure,{passive:true});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){ptr.tx=e.clientX/W*2-1;ptr.ty=e.clientY/H*2-1}},{passive:true});
reduce.addEventListener?.('change',()=>{oldP=prevGoal=-1});
addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||$('#dialog').open)return;
 if(['PageDown','PageUp','ArrowDown','ArrowUp','Home','End'].includes(e.key)){
 e.preventDefault();jump(e.key==='Home'?0:e.key==='End'?6:Math.round(goal)+(/Down/.test(e.key)?1:-1))
 }
});
resize();requestAnimationFrame(loop);
