# V5.6.9 · 河街与游戏厅的交互实现

以下是预览版中的连续源码节选，行号对应本地 V5.6.9。仅供审阅，省略了站点公共依赖和其他房间。

## 共用机台、画面遮挡与走近店门

play.js · 第 1062–1320 行

```js
  const hallArt={
    desktop:['townplay-568.png',1585,992],
    portrait:['townplay-phone-568.png',910,1728]
  };
  function furnish(world){
    for(const id of ['rally','squish']){
      const original=el(world,'original-cover568 '+id,'','span');
      original.setAttribute('aria-hidden','true');
    }
    const playingIntro=el(world,'playing-intro567','','span');
    playingIntro.setAttribute('aria-hidden','true');
    const masks=el(world,'glass-edges565');
    masks.setAttribute('aria-hidden','true');
    masks.innerHTML='<svg width="0" height="0" xmlns="http://www.w3.org/2000/svg"><defs>'+
      '<clipPath id="wideGlass565" clipPathUnits="objectBoundingBox"><path d="M .074 0 H .928 Q .984 0 .984 .134 L 1 .86 Q 1 1 .94 1 H .20 C .19 .815 .12 .655 .004 .72 L .018 .134 Q .018 0 .074 0 Z"/></clipPath>'+
      '<clipPath id="tallGlass565" clipPathUnits="objectBoundingBox"><path d="M .08 0 H .918 Q .97 0 .975 .104 L 1 .89 Q 1 1 .94 1 H .207 C .196 .835 .12 .686 .006 .772 L .02 .105 Q .025 0 .08 0 Z"/></clipPath></defs></svg>';
    // Each forearm is pivoted about the painted elbow. Coordinates here
    // are in 4x detail crops. The clean controls come from the greeting pose.
    const defs=masks.querySelector('defs');
    const trace=(name,w,h,x,y,d)=>{
      const clip=document.createElementNS(defs.namespaceURI,'clipPath');
      clip.id=name;clip.setAttribute('clipPathUnits','objectBoundingBox');
      const shape=document.createElementNS(defs.namespaceURI,'path');
      shape.setAttribute('transform','scale('+1/(4*w)+' '+1/(4*h)+') translate('+(4*x)+' '+(4*y)+')');
      shape.setAttribute('d',d);
      clip.append(shape);defs.append(clip);
    };
    trace('widePad569',1585,992,560,510,'M328 346 L448 264 L530 193 L665 197 L668 310 L533 344 L413 401 L371 439 L325 477 L302 466 L351 406 Z');
    trace('wideArm569',1585,992,560,510,'M262 385 L298 387 Q387 341 470 274 Q524 204 576 207 Q636 202 644 221 L644 239 L617 241 Q645 251 635 272 Q651 290 628 300 Q605 298 591 288 Q582 287 571 298 Q542 327 512 327 Q386 475 316 491 L258 493 Z');
    trace('tallPad569',910,1728,260,1040,'M243 387 L314 327 L428 221 L582 220 L583 341 L437 400 L354 421 L268 514 L225 548 L219 488 L250 456 Z');
    trace('tallArm569',910,1728,260,1040,'M166 455 L178 455 Q284 383 353 316 Q412 225 483 233 Q529 236 548 271 Q569 281 560 304 Q577 332 540 329 Q505 318 485 336 Q451 363 417 366 Q262 561 193 573 L163 573 Z');
    // Keep the reflected button light on the controls, below Ayu's fingers.
    for(const key of ['a','b'])el(playingIntro,'pad-light569 '+key,'','i');
    return playingIntro;
  }
  function demo(screen,id,reduced){
    const preview=el(screen,'crt565','','span');
    preview.setAttribute('aria-hidden','true');
    preview.dataset.preview=id;
    const image=picture(preview,'',id==='rally'?'assets/racer54.svg':'assets/squish-title568.jpg');
    image.decoding='async';
    let clip;
    if(id==='squish'&&!reduced){
      clip=el(preview,'opening565','','video');
      clip.dataset.game=id;
      clip.muted=clip.defaultMuted=clip.loop=clip.playsInline=true;
      clip.disablePictureInPicture=true;clip.disableRemotePlayback=true;
      clip.tabIndex=-1;clip.inert=true;clip.preload='metadata';
      clip.onplaying=()=>clip.classList.add('live55');
      clip.onerror=()=>clip.classList.remove('live55');
      clip.src='assets/squish-opening565.mp4';
    }
    return {preview,clip};
  }
  function town(host, api) {
    const {t,guest}=api;
    const {base,layer,clean,active}=room(host,api,'town');
    base.classList.add('v5-town','quay565');
    const settings={...window.AyuSettings.town,...api.town};
    const feltTitle=t('苏七镇奇缘','Suqi Town');
    const cabinTitle=t('镇上游戏厅','Arcade');
    const feltSubtitle=t('3D 毛毡版','3D felt edition');
    const back=t('←　回到游戏厅','←　Back to the hall');
    const local=location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname);
    const path=[settings.felt,local&&settings.localFelt].find(value=>
      typeof value==='string'&&value.length&&(/^https:\/\//i.test(value)||/^(?!\/\/)[^:?#]+\.html?(?:[?#].*)?$/i.test(value)));
    const invite=path?t('进入游戏','Play game'):t('看游戏故事','Game story');
    // Both doors, their lettering and the visitor use the same painting space.
    const art=el(base,'pw-town-paint');
    const porch=el(art,'porch569');
    porch.setAttribute('aria-hidden','true');
    furnish(porch);
    const glass=el(porch,'glass565','','span');
    const visible=def=>def.url&&!window.AyuHidden?.('game/'+def.id);
    const games=api.games.filter(g=>['rally','squish'].includes(g.id));
    let doorwayClip;
    function reflectGame(){
      const selected=games.find(g=>g.id===window.AyuArcade564?.last&&visible(g))||games.find(visible);
      if(glass.dataset.game===selected?.id)return;
      doorwayClip?.pause();doorwayClip=null;glass.replaceChildren();
      if(!selected){delete glass.dataset.game;return}
      glass.dataset.game=selected.id;
      doorwayClip=demo(glass,selected.id,api.reduced).clip;
      watchGame();
    }
    function watchGame(){
      if(!doorwayClip)return;
      if(base.inert||document.hidden||active())doorwayClip.pause();
      else doorwayClip.play().catch(()=>{});
    }
    reflectGame();
    const changes=new MutationObserver(watchGame);
    changes.observe(base,{attributes:true,attributeFilter:['inert']});
    document.addEventListener('visibilitychange',watchGame);
    window.addEventListener('ayu-visibility',reflectGame);
    // Keep the frame at viewport resolution throughout the dolly. A full
    // height phone screen would otherwise grow to a 6x off-screen surface.
    const streetArt={desktop:['riverhall-569.png',1585,992],portrait:['riverhall-phone-569.png',910,1727]};
    const jamb=new Image();
    let crossing=0;
    base.approachArcade=()=>{
      const box=porch.getBoundingClientRect(),plane=art.getBoundingClientRect();
      if(!box.width||!box.height||!jamb.complete||!jamb.naturalWidth)return Promise.resolve();
      const front=el(art,'jamb569','','canvas');
      const ctx=front.getContext('2d');
      if(!ctx)return Promise.resolve();
      const portrait=camera.portrait;
      const w=plane.width,h=plane.height;
      const resolution=Math.min(window.devicePixelRatio||1,1700/Math.max(w,h));
      const W=front.width=Math.round(w*resolution),H=front.height=Math.round(h*resolution);
      const indoor=portrait?Math.min(h,base.clientHeight*1.12):h;
      const bleed=(1-indoor/h)*.5;
      const [l,r,tl,tr,bl,br]=portrait?[.649,.9435,.5298,.5187,.6695,.6973]:[.736,.957,.4145,.3896,.692,.7165];
      const glassX=box.left-plane.left,glassY=box.top-plane.top;
      const shadow=ctx.createLinearGradient(0,0,0,H);
      shadow.addColorStop(0,'#020b258c');shadow.addColorStop(.15,'transparent');
      shadow.addColorStop(.78,'transparent');shadow.addColorStop(1,'#03091d8c');
      cancelAnimationFrame(frame);
      base.classList.add('crossing569');
      // Project the four corners of the opening and the room independently.
      // The near edges leave the frame slightly ahead of the machine.
      function draw(t){
        const u=t*t*(3-2*t),k=1-u;
        const x=-l*u/(r-l),y=(bleed-tr*(1-2*bleed)/(br-tr))*u;
        const sx=k+u/(r-l),sy=k+u*(1-2*bleed)/(br-tr);
        ctx.clearRect(0,0,W,H);
        ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);
        ctx.moveTo(W*l*k,H*(tl*k+bleed*u));
        ctx.lineTo(W*(r*k+u),H*(tr*k+bleed*u));
        ctx.lineTo(W*(r*k+u),H*(br*k+(1-bleed)*u));
        ctx.lineTo(W*l*k,H*(bl*k+(1-bleed)*u));
        ctx.closePath();ctx.clip('evenodd');
        ctx.drawImage(jamb,W*x,H*y,W*sx,H*sy);ctx.restore();
        ctx.fillStyle=shadow;ctx.fillRect(0,0,W,H);
        porch.style.transform='translate('+(-glassX*u)+'px,'+((h*bleed-glassY)*u)+'px) scale('+(k+u*w/box.width)+','+(k+u*indoor/box.height)+')';
      }
      draw(0);
      return new Promise(done=>{
        let then=0,duration=0;
        function advance(now){
          if(!base.isConnected||document.hidden)return done();
          if(then)duration+=Math.min(70,now-then);
          then=now;
          draw(Math.min(1,duration/730));
          if(duration<730)crossing=requestAnimationFrame(advance);
          else done();
        }
        crossing=requestAnimationFrame(advance);
      });
    };
    const fromCabin=api.intent==='back-3';
    const entrances=[
      {title:feltTitle,hot:'town-felt',sign:'town-felt-link',action:openFelt},
      {title:cabinTitle,hot:'town-entry',sign:'cottage-link53',action:()=>api.revisit(3)}
    ];
    const narration=el(base,'quay-voice565');
    const who=el(narration,'quay-face565','','span');
    who.setAttribute('aria-hidden','true');
    const words=el(narration,'','','span');
    const hints=[t('“苏七镇奇缘，讲的是我和 Toretto 的真实故事。”','“Suqi Town is the story of how Toretto and I met.”'),
      t('“灯还亮着呢，进来玩吧。”','“The lights are on. Come on in!”')];
    words.textContent=hints[0];
    let mark=-1;
    const introduce=i=>{
      if(mark===i)return;
      mark=i;
      words.textContent=hints[Math.max(i,0)];
      base.dataset.toward=String(i);
    };
    entrances.forEach((door,i)=>{
      const go=e=>{
        if(active()||window.AyuDesign?.holding)return;
        const bookmark=!e.isTrusted&&self!==parent&&new URLSearchParams(location.search).has('studio');
        door.action(door.label,bookmark);
      };
      door.gate=button(art,door.hot,'',go);
      named(door.gate,i?t('进入镇上游戏厅','Enter the arcade'):door.title+' · '+invite);
      door.gate.tabIndex=-1;
      door.label=button(art,'quay-sign565 '+door.sign,'',go);
      el(door.label,'quay-ink565',door.title,'strong');
      if(!i)el(door.label,'quay-stitch565',feltSubtitle,'small');
      named(door.label,i?cabinTitle:feltTitle+' · '+feltSubtitle);
      // Lettering is hand-painted. Keep translated and edited captions
      // available without printing the same Chinese words twice.
      const original=door.label.textContent;
      door.caption=new MutationObserver(()=>door.label.classList.toggle('caption569',door.label.textContent!==original));
      door.caption.observe(door.label,{childList:true,characterData:true,subtree:true});
      for(const node of [door.gate,door.label]){
        node.dataset.quay=i;
        node.addEventListener('pointerenter',()=>introduce(i));
        node.addEventListener('focus',()=>{
          introduce(i);
          if(node.matches(':focus-visible'))toward(i);
        });
        node.addEventListener('blur',()=>introduce(-1));
      }
    });
    for(let i=0;i<6;i++)el(art,'quay-spark565','','i').style.setProperty('--n',i);
    // On the phone the paths bend towards the viewer around the right-hand
    // parapet. Place footsteps on the path, never straight through the water.
    const paths=[
      [[.226,.744],[.285,.796],[.39,.861],[.492,.895],[.596,.868],[.68,.835],[.735,.804]],
      [[.304,.528],[.351,.572],[.301,.632],[.326,.7],[.43,.748],[.491,.758],[.554,.729]]
    ];
    let progress=fromCabin?6:3,goal=progress,offset=fromCabin?0:.017,dy=offset,frame=0,last=0;
    let floorLimit=0;
    const paint=(view,snap)=>{
      const points=paths[+view.portrait];
      const n=Math.min(5,Math.trunc(progress)),f=progress-n;
      const [x,y]=points[n],[a,b]=points[n+1];
      const v=y+(b-y)*f+offset;
      const pos=view.point(x+(a-x)*f,v);
      const h=view.height*(view.portrait?.077+.18*(v-.52):.112+.33*(v-.74));
      if(snap||!floorLimit)floorLimit=(narration.offsetTop||base.clientHeight)-Math.max(10,base.clientHeight*.018);
      guest(100*pos.x/base.clientWidth,100*Math.min(floorLimit,pos.y)/base.clientHeight,'stand',h,snap);
    };
    const camera=window.AyuView(base,art,{
      hall:true,quay:true,...streetArt,
      resize:view=>{
        if(!api.reduced)jamb.src='assets/'+(view.portrait?streetArt.portrait:streetArt.desktop)[0];
      },
      move:view=>paint(view,true)
    });
    const captionSize=new ResizeObserver(()=>paint(camera,true));
    captionSize.observe(narration);
    function step(now){
      frame=0;
      const dt=clamp(now-last,1,50);last=now;
      const delta=goal-progress;
      progress+=Math.sign(delta)*Math.min(Math.abs(delta),dt*.0076);
      offset+=(dy-offset)*(1-Math.exp(-dt*.009));
      if(Math.abs(dy-offset)<.001)offset=dy;
      paint(camera,false);
      if(goal!==progress||offset!==dy)frame=requestAnimationFrame(step);
    }
    function walk(to,d=0){
      goal=to;dy=d;
      if(api.reduced){progress=goal;offset=d;paint(camera,true)}
      else if(!frame){last=performance.now();frame=requestAnimationFrame(step)}
    }
    function toward(i){walk(i?6:0)}
    function follow(e){
      if(active()||window.AyuDesign?.holding||!camera.width)return;
      const gate=e.target.closest('[data-quay]');
      if(gate){const i=Number(gate.dataset.quay);introduce(i);toward(i);return}
      introduce(-1);
      const origin=camera.point(0,0);
      const x=(e.clientX-origin.x)/camera.width,y=(e.clientY-origin.y)/camera.height;
      if(camera.portrait){
        if(y<.5)return;
        const u=y<.67?clamp((y-.52)*17,0,3):clamp(3+(x-.326)*12.6,2.8,6);
        walk(u,clamp(y-.765,0,.115));return;
      }
      if(y<.73)return;
      walk(clamp((x-.2)*10,0,6),clamp(y-.865,-.015,.037));
    }
    base.addEventListener('pointermove',follow);
    base.addEventListener('pointerdown',follow);
    base.addEventListener('pointerleave',()=>introduce(-1));
```

## 进门切换

ocean.js · 第 1117–1151 行

```js
function switchInterior(index,path,push=false,intent=''){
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
  trail=path;
  if(index===6)doorStep=1;
  const reef=door(index);jump(reef,true);paint(0);
  enter(index,intent,lands[reef].b,false,false);
  history[push?'pushState':'replaceState']({ayu:index},'');
  room.inert=false;
  $('#leave').focus({preventScroll:true});
  const done=()=>{cover.remove();transferring=false};
  if(reduce.matches)done();
  else cover.animate([{opacity:1},{opacity:0}],{duration:390,easing:'ease-out',fill:'forwards'}).finished.then(done,done);
 }
 if(reduce.matches){swap();return}
 if(current===2&&index===3){
  const street=host.querySelector('.quay565');
  if(street?.approachArcade){
   // The same painted arcade fills the frame before the controls appear.
   cover.style.background='transparent';
   street.approachArcade().then(swap,swap);
   return
  }
 }
 cover.animate([{opacity:0},{opacity:1}],{duration:430,easing:'ease-in',fill:'forwards'}).finished.then(swap,swap);
}
function goParent(push=false){switchInterior(parentRoom(),trail.slice(0,-1),push,'back-'+current)}
```

## 阿鱼招呼、选卡、入座与换卡状态

play.js · 第 1400–1593 行

```js
  function race(host, api) {
    const {t,reduced,guest}=api;
    window.AyuSawArcade565=true;
    const {base,layer,clean,active}=room(host,api,'race');
    base.classList.add('v5-arcade','neon565');
    const world=el(base,'pw-race-paint');
    const playingIntro=furnish(world);
    const blocked=()=>!base.isConnected||active()||base.inert||window.AyuDesign?.holding||document.querySelector('dialog[open]');
    const events=new AbortController();
    const {signal}=events;
    const board=el(world,'pw-cartridges');
    board.setAttribute('role','group');
    named(board,t('游戏卡带展示柜','Game cartridge display'));
    const tapes=[];
    let camera,current,entering,session,seated=false,atSeat=false,speaking,line=-1,startTimer;
    const available=m=>!!m?.def.url&&!window.AyuHidden?.('game/'+m.def.id);
    const homeRequest=window.AyuArcade564?.fromHome;
    if(homeRequest)delete window.AyuArcade564.fromHome;
    const light=(parent,text,tag='span')=>el(parent,'brass-text565',text,tag);
    const rackName=light(board,t('游戏卡带展示柜','Game cartridges'));
    rackName.classList.add('rack-label565');
    function insert(m,animate=true){
      if(seated||!available(m))return;
      const swap=m!==current;
      current=m;
      (window.AyuArcade564||={}).last=m.def.id;
      const id=m.def.id,name=t(...m.def.title);
      base.dataset.cartridge=id;screen.dataset.game=id;
      for(const other of tapes){
        const on=other===m;
        other.node.setAttribute('aria-pressed',String(on));
        other.preview.hidden=!on;
        if(!on)other.clip?.pause();
      }
      const action=t('开始玩','Play');
      const aria=action+' · '+name+' · '+m.genre;
      named(screen,aria);named(controls,aria);named(start,aria);
      startName.textContent=action;
      status.textContent=name+' · '+m.genre;
      if(swap&&animate&&!reduced){
        const from=m.node.getBoundingClientRect(),to=slot.getBoundingClientRect();
        const stamp=el(world,'inserted565','','span');
        stamp.setAttribute('aria-hidden','true');
        stamp.dataset.game=id;
        const plane=world.getBoundingClientRect();
        Object.assign(stamp.style,{width:from.width*.78+'px',height:from.height*.72+'px',left:(from.left+from.width*.11-plane.left)+'px',top:(from.top+from.height*.14-plane.top)+'px'});
        const dx=to.left+to.width/2-from.left-from.width/2,dy=to.top+to.height/2-from.top-from.height/2;
        const move=stamp.animate([
          {opacity:0,transform:'scale(1)'},{opacity:1,transform:'translate(0,-16%) scale(1.02)',offset:.14},
          {transform:'translate('+dx+'px,'+dy+'px) rotate(-90deg) scale(.42)',opacity:1,offset:.76},
          {transform:'translate('+dx+'px,'+dy+'px) rotate(-90deg) scale(.36,.03)',opacity:0}
        ],{duration:495,easing:'cubic-bezier(.32,.02,.45,1)'});
        move.onfinish=move.oncancel=()=>stamp.remove();
        screen.animate([{filter:'brightness(.06)'},{filter:'brightness(.06)',offset:.65},{filter:'brightness(1.2)',offset:.78},{filter:'brightness(1)'}],{duration:585});
      }
      tune();
    }
    function pick(m){
      if(blocked()||seated||!available(m))return;
      speak(-1);
      insert(m);
    }
    function cycle(delta,follow){
      if(blocked()||seated)return;
      const options=tapes.filter(available);
      const m=options[(options.indexOf(current)+delta+options.length)%options.length];
      if(!m)return;
      pick(m);if(follow)focus(m.node);
    }
    // A single glass, a single active preview. A cassette is never a launch.
    const screen=button(world,'glass565 arcade-hit565','',play);
    const controls=button(world,'sticks565 arcade-hit565','',play);
    controls.tabIndex=-1;
    const start=button(world,'launch565 arcade-hit565','',play);
    const startName=light(start,t('开始玩','Play'));
    const slot=button(world,'slot565 arcade-hit565','',()=>cycle(1,false));
    named(slot,t('换下一盒卡带','Load next cartridge'));
    const status=el(world,'now-playing565','','span');
    status.setAttribute('role','status');
    const wish=button(world,'game-wish566 arcade-hit565','',()=>{
      if(blocked()||seated)return;
      window.ayuLetter(api,undefined,'','','','game-wish');
    });
    named(wish,t('游戏许愿信箱','Game wish mailbox'));
    wish.innerHTML='<span class="wish-caption566"></span>';
    wish.querySelector('.wish-caption566').textContent=t('许个游戏愿望','Wish for a game');
    for(const def of api.games.filter(g=>['rally','squish'].includes(g.id))){
      const m={def,genre:def.id==='rally'?t('越野拉力赛车','Off-road rally'):t('互动解压玩具','Interactive squishy')};
      tapes.push(m);
      const node=m.node=button(board,'pw-cartridge arcade-hit565 tape565','',()=>pick(m));
      node.dataset.game=def.id;
      const legend=light(node,t(...def.title),'strong');
      el(legend,'cartridge-genre568',m.genre,'small');
      named(node,t('换卡带 · ','Load cartridge · ')+t(...def.title)+' · '+m.genre);
      Object.assign(m,demo(screen,def.id,reduced));
      m.preview.hidden=true;
      node.addEventListener('keydown',e=>{
        if(/^Arrow(Left|Up|Right|Down)$/.test(e.key)){
          e.preventDefault();e.stopPropagation();cycle(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1,true);
        }
      });
    }
    const hostSeat=button(world,'pw-host-seat arcade-hit565','',()=>line<0?greet():advance());
    named(hostSeat,t('和阿鱼聊聊','Talk to Ayu'));
    const stool=button(world,'stool565 arcade-hit565','',()=>{
      if(blocked()||seated)return;
      speak(-1);play();
    });
    const stoolText=light(stool,'');
    function setSeat(value){
      atSeat=value;
      stool.setAttribute('aria-pressed',String(value));
      stoolText.textContent=value?t('起身','Stand up'):t('坐下','Sit here');
      place();
    }
    const dialogue=button(world,'host-line565','',advance);
    dialogue.hidden=true;
    dialogue.setAttribute('aria-live','polite');
    const lines=[t('快来快来，我正准备找个人一起玩呢！','Come on in! I was just looking for someone to play with!'),t('挑一盒卡带，坐下来一起玩吧。','Pick a game and come sit with me.')];
    function speak(n){
      clearTimeout(speaking);line=n;
      playingIntro.classList.toggle('has-noticed',n>=0);
      dialogue.hidden=n<0;
      dialogue.textContent=lines[n]||'';
      if(n<0)return;
      if(!reduced)dialogue.animate([{opacity:0},{opacity:1}],{duration:200});
      speaking=setTimeout(()=>{if(!blocked()&&!seated)advance()},n===0?3800:6200);
    }
    function greet(){if(!blocked()&&!seated)speak(0)}
    function advance(){if(!blocked()&&!seated)speak(line===0?1:-1)}
    window.addEventListener('keydown',e=>{
      if(e.defaultPrevented||e.repeat||e.isComposing||e.metaKey||e.altKey||e.ctrlKey||blocked()||seated||
         e.target.closest?.('input,textarea,select,a,summary,[contenteditable],iframe'))return;
      if(!['Enter',' '].includes(e.key)||line<0)return;
      if(e.target.closest?.('button')&&![dialogue,hostSeat,document.querySelector('#leave')].includes(e.target))return;
      if(e.target===document.querySelector('#leave')&&e.target.matches(':focus-visible')&&e.key==='Enter')return;
      e.preventDefault();advance();
    },{signal});
    base.addEventListener('click',e=>{
      if(!e.defaultPrevented&&!e.target.closest('button,a,input,textarea,[contenteditable]')&&line>=0)advance();
    });
    function tune(){
      for(const m of tapes){
        if(!m.clip)continue;
        if(m!==current||document.hidden||base.inert||active()||seated||!available(m))m.clip.pause();
        else m.clip.play().catch(()=>{});
      }
    }
    function place(view=camera,snap=false){
      if(!view?.height)return;
      const box=(atSeat?stool:world).getBoundingClientRect(),root=base.getBoundingClientRect();
      const small=view.portrait;
      const h=atSeat?box.height*(small?1.37:1.6):view.height*(small?.142:.253);
      const point=atSeat?{x:box.left-root.left+box.width*.5,y:box.top-root.top+box.height*.68}:
        view.point(small?.535:.757,small?.935:.932);
      guest(100*point.x/root.width,Math.min(95.4,100*point.y/root.height),atSeat?'sit':'stand',h,snap);
    }
    function finish(){
      clearTimeout(startTimer);
      session=null;entering=null;seated=false;
      base.classList.remove('loading565');
      setSeat(false);tune();
    }
    function play(){
      if(blocked()||seated||!available(current))return;
      speak(-1);seated=true;entering=current;
      base.classList.add('loading565');
      const walk=!atSeat;
      setSeat(true);tune();
      startTimer=setTimeout(()=>{
        if(blocked()||host.closest('#room')?.inert||!available(entering)||current!==entering){finish();return}
        session=layer('game pw-rally',start,t(...current.def.title),t('←　回游戏厅','←　Back to the arcade'),finish);
        game(session,api,current.def);
      },reduced||!walk?0:620);
    }
    function syncGames(){
      if(entering&&!available(entering)){session?.close(true);finish()}
      for(const m of tapes)m.node.disabled=!available(m);
      const next=available(current)?current:tapes.find(available);
      for(const node of [controls,start,screen,slot])node.disabled=!next;
      rackName.hidden=!next;
      if(!next){
        current=null;delete base.dataset.cartridge;status.textContent='';
        for(const m of tapes){m.node.setAttribute('aria-pressed','false');m.preview.hidden=true}
      }else if(!seated)insert(next,false);
      tune();
    }
    const watch=new MutationObserver(tune);
    watch.observe(base,{attributes:true,attributeFilter:['inert']});
    document.addEventListener('visibilitychange',tune,{signal});
    window.addEventListener('ayu-visibility',syncGames,{signal});
    const requested=tapes.find(m=>m.def.id===homeRequest&&available(m));
    current=requested||tapes.find(m=>m.def.id===window.AyuArcade564?.last&&available(m));
    syncGames();setSeat(false);
```
