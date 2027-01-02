// A school of lantern fish. The scene owns the clock, the light count and the canvas.
(() => {
  'use strict';
  const tau = Math.PI * 2;
  const clamp = (v,a,b) => Math.min(b,Math.max(a,v));
  const mix = (a,b,t) => a+(b-a)*t;
  const school = [], events = [];
  const body = new Path2D('M-20 0 Q-8 -11 6 -12 C18 -12 27 -5 27 0 Q24 9 10 10 Q-5 12 -20 0Z');
  const belly = new Path2D('M-17 1 Q1 6 9 1 Q20 -3 26 1 Q19 16 -4 7Z');
  const back = new Path2D('M-9 -5Q-12 -12 -19 -16Q-1 -17 7 -10Z M-6 6Q-8 11 -17 11Q-8 17 2 9Z');
  const tail = new Path2D('M1 0 Q-10 -2 -18 -14 Q-6 -12 6 -1 Q-5 5 -12 13 Q-13 5 1 0Z');
  const fin = new Path2D('M3 1 Q0 9 -10 6 Q-7 2 3 1');
  const gleam = new Path2D('M-10 -4Q0 -11 12 -9Q2 -8 -10 -4 M-11 -4L-16 -11L-8 -5Z');
  const star = new Path2D('M0 -1 Q.07 -.13 .72 0 Q.09 .1 0 1 Q-.09 .1 -.72 0 Q-.07 -.13 0 -1Z');

  function dot(c,x,y,r,color) {
    c.fillStyle=color; c.beginPath(); c.arc(x,y,r,0,tau); c.fill();
  }
  function glow(c,x,y,r,a) {
    const gradient=c.createRadialGradient(x,y,0,x,y,r);
    gradient.addColorStop(0,'rgba(255,241,150,'+a+')');
    gradient.addColorStop(.32,'rgba(255,191,74,'+(a*.51)+')');
    gradient.addColorStop(1,'rgba(255,152,43,0)');
    c.fillStyle=gradient;
    c.fillRect(x-r,y-r,r*2,r*2);
  }
  function spark(c,x,y,r) {
    c.save();c.translate(x,y);c.scale(r,r);c.fillStyle='#fff8c0';c.fill(star);c.restore();
  }
  function ring(c,x,y,r,alpha,flat) {
    c.lineWidth=1.2;
    c.strokeStyle='rgba(255,248,211,'+alpha+')';
    c.beginPath(); c.ellipse(x,y,r,r*flat,-.12,0,tau); c.stroke();
  }
  function paintFish(c,x,y,length,face,tilt,phase,guide) {
    const beat=Math.sin(phase);
    c.save(); c.translate(x,y); c.rotate(tilt); c.scale(face*length/64,length/64);
    glow(c,1,0,guide?64:48,guide?.78:.46);
    c.save(); c.translate(-17,0); c.rotate(beat*.42); c.scale(1,.92+beat*.1);
    c.fillStyle='#ffb449'; c.fill(tail);
    c.restore();
    c.fillStyle='#feb350'; c.fill(back);
    c.fillStyle=guide?'#ffbd36':'#ffcd62'; c.fill(body);
    c.fillStyle='#ffefab'; c.fill(belly);
    c.fillStyle='#fff9d0'; c.fill(gleam);
    c.fillStyle='#e58c3b'; c.fill(fin);
    dot(c,16,-3.2,2.3,'#4c343a');
    dot(c,12,1.8,2.2,'#ff8952');
    if (guide) {
      // A luminous pearl, held above the snout by a curved filament.
      c.strokeStyle='#ffe095'; c.lineWidth=1.2; c.beginPath();
      c.moveTo(15,-9);c.quadraticCurveTo(21,-24,30,-15+beat);c.stroke();
      glow(c,30,-15+beat,17,.8);
      dot(c,30,-15+beat,3.7,'#ffffdc');
      spark(c,30,-15+beat,6.2);
    }
    c.restore();
  }

  function burst(x,y,kind) {
    if (events.length>=9) events.shift();
    events.push({x,y,kind,age:0});
  }
  function ripple(c,x,y,a,scale) {
    if (a<=0) return;
    const u=1-a;
    glow(c,x,y,27*scale,.43*a);
    spark(c,x,y,(4+u*5)*a*scale);
    ring(c,x,y,(11+u*28)*scale,a*.76,.87);
    if (u>.1) ring(c,x,y,(6+u*20)*scale,a*.44,.87);
  }
  function effects(c,dt,k) {
    for (let i=events.length-1;i>=0;i--) {
      const e=events[i],water=e.kind==='splash',lit=e.kind==='catch';
      const u=e.age/(water?.82:lit?.96:.56);
      if (u>=1) {events.splice(i,1); continue}
      e.age+=dt;
      const a=1-u,m=1-a*a*a;
      c.save();c.translate(e.x,e.y);c.scale(k,k);
      if (water) {
        ring(c,0,0,18+58*m,.72*a,.19);
        ring(c,0,5,4+45*m,.54*a,.21);
      } else if (lit) {
        glow(c,0,0,30+60*m,.62*a*a);
        ring(c,0,0,9+38*m,.61*a*a,.98);
        spark(c,0,0,22*a*a);
      }
      const n=water?16:lit?11:5;
      for(let j=0;j<n;j++) {
        const frac=(j*1.618)%1,angle=j*2.4;
        if (water) {
          const seed=(j*.2764)%1;
          const x=(j%2===0?1:-1)*(12+frac*57)*m;
          const y=u*(u-.63-.27*seed)*280*(1.18-.63*frac);
          if(y>5)continue;
          c.globalAlpha=a*.94;
          dot(c,x,y,1.2+frac*1.8,'#fffae1');
          if(j%3===0)dot(c,x*.86,y*.79,1,'#b8f1ff');
        } else {
          const d=(9+frac*(lit?60:26))*m;
          const x=Math.cos(angle)*d,y=Math.sin(angle)*d-u*20;
          c.globalAlpha=a;
          if (j%3===0) spark(c,x,y,(3+frac*5)*a);
          else dot(c,x,y,.6+frac*1.8,'#ffe598');
        }
      }
      c.restore();
    }
  }
  // Critically damped followers with independent lag and tail phase.
  function follow(agent,x,y,dt,rate) {
    const a=Math.exp(-rate*dt),dx=agent.x-x,dy=agent.y-y;
    const vx=agent.vx+rate*dx,vy=agent.vy+rate*dy;
    agent.x=x+(dx+vx*dt)*a;agent.y=y+(dy+vy*dt)*a;
    agent.vx=(agent.vx-rate*vx*dt)*a;agent.vy=(agent.vy-rate*vy*dt)*a;
  }
  function draw(s) {
    const {ctx:c,w,h,x,y,span,facing,lights,home,lure,mark,room,still}=s;
    if(!c||!w||!h)return;
    const t=still?0:s.t,dt=clamp(s.dt,0,.065),k=clamp(Math.min(w,h)/760,.74,1.45);
    if(still)events.length=0;
    const caught=events.find(e=>e.kind==='catch'&&e.age===0);
    const dir=facing<0?-1:1;
    const count=clamp(lights|0,0,5);
    if (school.length>count)school.length=count;
    c.save();
    const amount=home?clamp(home.amount,0,1):0;
    // Fold the school over the flank near an edge instead of piling it at that edge.
    const free=dir>0?x:w-x;
    const spacing=Math.min(span*.20,72*k);
    const size=clamp(span*.127,19*k+5,51*k);
    const tailRoom=Math.max(0,free-size);
    for(let i=0;i<count;i++) {
      const offset=i*2.4,phase=t*(1.67-.08*i)+offset;
      const depth=Math.ceil(i/2);
      const distance=span*.48+spacing*(depth+.19*Math.sin(phase*.87));
      const fold=clamp((distance-tailRoom)/Math.max(distance,1),0,1);
      const sign=i%2?1:-1;
      let tx=x-dir*(Math.min(distance,tailRoom)-fold*size*(1+depth));
      let ty=y+sign*(spacing*(.20+.48*depth)+size*fold*1.65)+Math.sin(phase)*size*.45;
      if(home&&amount>0) {
        const angle=t*.41+i*tau/count;
        const radius=Math.min(w*.235,Math.max(58*k,span*.52));
        tx=mix(tx,home.x+Math.cos(angle)*radius,amount);
        ty=mix(ty,home.y+Math.sin(angle)*radius*.48+Math.sin(phase)*size*.5,amount);
      }
      tx=clamp(tx,size*.7,w-size*.7);ty=clamp(ty,size*.65,h-size*.65);
      if(!school[i])school.push({x:caught?.x??x,y:caught?.y??y,vx:0,vy:0,face:dir,tail:offset});
      const agent=school[i];
      if(still)Object.assign(agent,{x:tx,y:ty,vx:0,vy:0,tail:offset,face:dir});
      if(room)continue;
      if(!still)follow(agent,tx,ty,dt,10-depth*1.5);
      if(Math.abs(agent.vx)>size*.6)agent.face=Math.sign(agent.vx);
      else if(!amount&&Math.abs(tx-agent.x)<size*.26)agent.face=dir;
      const speed=Math.min(1,Math.hypot(agent.vx,agent.vy)/Math.max(1,span));
      if(!still)agent.tail+=dt*(6.1+speed*7+i*.32);
      const pitch=(.14*Math.sin(phase)+.58*clamp(agent.vy/Math.max(size*3,1),-1,1))*agent.face;
      paintFish(c,clamp(agent.x,size*.65,w-size*.65),clamp(agent.y,size*.6,h-size*.6),
                size*(1-i*.064),agent.face,pitch,agent.tail,false);
    }
    if(!room&&lure){
      const a=lure.x,b=lure.y,r=clamp(span*.19,32,56*k);
      glow(c,a,b,r*1.25,.3+.08*Math.sin(t*2.4));
      for(let j=0;j<4;j++){
        const angle=t*.49+1.64*j,amplitude=r*(.65+.12*Math.cos(j));
        spark(c,a+Math.cos(angle)*amplitude,b+Math.sin(angle)*amplitude*.72,k*(3+2*Math.cos(t*3+2*j)));
      }
      paintFish(c,a,b+2*k*Math.sin(t*2),r,a>w*.5?-1:1,.11*Math.sin(t*1.5),t*5,true);
    }
    if(!room&&mark)ripple(c,mark.x,mark.y,still?1:clamp(mark.amount,0,1),k);
    effects(c,dt,k);
    c.restore();
  }
  window.AyuLanterns={draw,burst,get hasBursts(){return events.length>0}};
})();
