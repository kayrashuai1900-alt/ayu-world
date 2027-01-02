/* The cape layer sits just behind the breaking wave. The boards use
   the traveller's exact footfall line and slide up along with the headland. */
(() => {
  'use strict';
  const head=document.querySelector('#headland'),sky=document.querySelector('#surface');
  const back=document.createElement('div'),fore=document.createElement('div');
  back.className='cape';fore.className='landing';
  sky.insertBefore(back,sky.querySelector('img'));head.append(fore);
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  // The sky clock crossfades these painted silhouettes. Only the beam,
  // birds, water and reeds move independently of the coastline.
  const paints=(name,x,y,w,h)=>repeat(4,i=>
    '<image class="paint light-'+i+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" href="assets/paint/'+name+'-'+i+'.webp"/>');
  const crests=repeat(72,i=>'<path d="M'+(i*193%703)+' '+(i*47%105+1)+'l'+(5+i*127%44)+' -1 -10 2Z" opacity="'+(.1+.11*(i%7))+'"/>');
  back.innerHTML=`
    <svg class="cape-horizon" viewBox="0 -100 1000 400" preserveAspectRatio="none">
      <defs>
        <linearGradient id="offshore" x2="0" y2="1">
          <stop stop-color="var(--bay)"/><stop offset=".27" stop-color="var(--bay2)"/>
          <stop offset=".64" stop-color="#0b429d"/><stop offset="1" stop-color="#073581"/>
        </linearGradient>
      </defs>
      <path d="M0 -1Q217 1 410 -1Q541 -2 782 -1L1000 2V300H0Z" fill="url(#offshore)"/>
      ${paints('mist',0,-100,555,120)}
      <g fill="var(--shine)">${crests}</g>
      <path d="M546 1H685L545 3ZM545 5H607L595 7ZM523 11L606 7 542 11ZM539 18L609 16 553 19ZM527 25L629 23 560 26Z" fill="var(--shine)"/>
    </svg>
    <svg class="cape-tower" viewBox="-288 -196 526 232">
      <defs>
        <radialGradient id="cape-glimmer"><stop stop-color="#fffbc4"/><stop offset=".16" stop-color="#ffd480" stop-opacity=".86"/><stop offset=".45" stop-color="#ffb450" stop-opacity=".32"/><stop offset="1" stop-color="#ff9046" stop-opacity="0"/></radialGradient>
        <linearGradient id="cape-arc"><stop stop-color="#ffefbb" stop-opacity=".7"/><stop offset=".82" stop-color="#ffe2b0" stop-opacity=".12"/><stop offset="1" stop-color="#ffedb1" stop-opacity="0"/></linearGradient>
      </defs>
      ${paints('cape',-288,-196,526,232)}
      <path class="cape-beam" d="M0 -149L404 -170 389 -72 0 -145Z" fill="url(#cape-arc)"/>
      <circle class="cape-glow" cx="0" cy="-148" r="54" fill="url(#cape-glimmer)"/>
      <circle cx="0" cy="-148" r="4" fill="#ffffe4"/>
    </svg>
    <svg class="cape-wings" viewBox="0 0 170 85">
      <g fill="var(--gull)">
        <path d="M26 44q8 -2 13 2q2 -9 15 -15q-11 8 -15 18q-4 -4 -13 -5"/>
        <path d="M66 29q5 -3 10 0q2 -8 11 -10q-7 4 -10 12q-6 -3 -11 -2"/>
        <path d="M13 69q4 -2 7 1q1 -6 7 -8q-5 4 -6 10q-3 -2 -8 -3"/>
      </g>
    </svg>`;
  fore.innerHTML=`
    <svg class="jetty" viewBox="0 -106 540 338" preserveAspectRatio="none">
      <image href="assets/paint/pier.webp" x="0" y="-106" width="540" height="338"/>
      <image class="cape-reeds" href="assets/paint/reeds.webp" x="-40" y="-106" width="340" height="220"/>
    </svg>`;
  const far=back.querySelector('.cape-horizon'),tower=back.querySelector('.cape-tower');
  const birds=back.querySelector('.cape-wings'),reeds=fore.querySelector('.cape-reeds');
  const beam=back.querySelector('.cape-beam'),glow=back.querySelector('.cape-glow');
  let width=0,height=0,edge=0;
  window.AyuCoast={
    update({p,t,park,W,H,road,port,light,x,y,still}){
      if(p>1.12)return;
      if(width!==W||height!==H||edge!==road){
        width=W;height=H;edge=road;
        const horizon=road-H*(port?.092:.065);
        const scale=Math.min(H*(port?.00091:(W/H>1.68?.000676:.000742)),W*.00182);
        back.style.top=horizon+'px';
        tower.style.width=(526*scale)+'px';
        tower.style.left=(W*(port?.235:.26)-288*scale)+'px';
        tower.style.top=(-196*scale)+'px';
        const h=port?Math.min(1.35*W,H*.8):Math.min(W,1.54*H);
        fore.style.height=(.338*h)+'px';
        fore.style.top=(road-.106*h)+'px'
      }
      const dx=still?0:x*3,farShift=park*W*.016;
      far.style.transform='translate3d('+(-farShift-dx)+'px,0,0)';
      tower.style.transform='translate3d('+(-2*farShift-dx*1.7)+'px,0,0)';
      reeds.style.transform='translateX('+(-36*park+dx)+'px)';
      birds.style.transform='translate3d('+(-1.6*farShift+Math.sin(t*.23)*W*.021)+'px,'+(Math.cos(t*.67)*4)+'px,0)';
      if(light===3||light===2){
        beam.style.transform='rotate('+(Math.sin(t*.49)*6+2)+'deg)';
        glow.style.opacity=(light===3?.94:.65)+Math.cos(t*.98)*.06
      }else glow.style.opacity='.25'
    }
  }
})();
