/* The cape layer sits just behind the breaking wave. The boards use
   the traveller's exact footfall line and slide up along with the headland. */
(() => {
  'use strict';
  const head=document.querySelector('#headland'),sky=document.querySelector('#surface');
  const back=document.createElement('div'),fore=document.createElement('div');
  back.className='cape';fore.className='landing';
  sky.insertBefore(back,sky.querySelector('img'));head.append(fore);
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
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
      <g filter="url(#dry-brush)">
        <path d="M0 -90Q30 -86 93 -62T166 -58L224 -43 266 -44 322 -23 340 -25 364 -19 390 -19 431 -7 502 -1 410 1H0Z" fill="var(--mist)" opacity=".68"/>
        <path d="M0 -67Q44 -37 111 -42L168 -31Q190 -43 238 -24L253 -22 306 -17 333 -8 357 -7 389 1H0Z" fill="var(--reef)" opacity=".43"/>
        <path d="M0 -25L147 -17 199 -10 224 -11 270 -8 368 1 264 5 0 7Z" fill="var(--reef)" opacity=".8"/>
        <path d="M85 0L501 -1 420 1 374 0 328 3 272 1 139 4ZM489 2L540 1 528 3 498 3Z" fill="var(--shine)"/>
      </g>
      <g fill="var(--shine)">${crests}</g>
      <path d="M546 1H685L545 3ZM545 5H607L595 7ZM523 11L606 7 542 11ZM539 18L609 16 553 19ZM527 25L629 23 560 26Z" fill="var(--shine)"/>
    </svg>
    <svg class="cape-tower" viewBox="-288 -196 526 232">
      <defs>
        <radialGradient id="cape-glimmer"><stop stop-color="#fffbc4"/><stop offset=".16" stop-color="#ffd480" stop-opacity=".86"/><stop offset=".45" stop-color="#ffb450" stop-opacity=".32"/><stop offset="1" stop-color="#ff9046" stop-opacity="0"/></radialGradient>
        <linearGradient id="cape-arc"><stop stop-color="#ffefbb" stop-opacity=".7"/><stop offset=".82" stop-color="#ffe2b0" stop-opacity=".12"/><stop offset="1" stop-color="#ffedb1" stop-opacity="0"/></linearGradient>
        <filter id="cape-edge" x="-4%" y="-8%" width="108%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".41" numOctaves="3" result="paper" seed="61"/>
          <feDisplacementMap in="SourceGraphic" in2="paper" scale="3.3" xChannelSelector="G" yChannelSelector="B"/>
        </filter>
      </defs>
      <g filter="url(#cape-edge)">
        <path d="M-273 3L-213 -17 -190 -31 -147 -38 -129 -35 -101 -41 -88 -39 -77 -42 -68 -40 -43 -52 -2 -54 7 -49 23 -50 47 -45 55 -39 71 -40 89 -31 97 -31 118 -18 153 -15 169 -7 202 -5 215 1 80 4 -119 1Z" fill="var(--reef)"/>
        <path d="M-44 -50L0 -55 35 -49 45 -42 74 -39 30 -39 14 -36 -12 -40 -79 -35Z M-146 -37L-120 -34 -94 -38 -88 -33 -128 -22Z" fill="var(--crop)"/>
        <path d="M13 -48L37 -47 69 -40 33 -37 58 -33 24 -27 -4 -27 23 -34 15 -37 23 -43Z M76 -34L112 -22 79 -26 56 -24Z M124 -16L153 -15 177 -7 139 -11Z" fill="#e78d6a" opacity=".78"/>
        <path d="M-162 -22L-141 -21 -119 -26 -146 -12 -110 -15 -123 -10 -72 -23 -52 -25 -38 -32 -10 -33 -40 -15 68 -13 18 -5 102 -8 166 -7 210 2 -100 4Z" fill="var(--shadow)" opacity=".66"/>
        <path d="M32 -5L81 -6 97 -4 148 -7 92 -1 157 -2 165 -5 188 -4 192 -2 211 -1 157 2 109 0Z M7 5L91 4 60 8Z M89 10L163 8 135 11Z" fill="var(--shine)"/>
        <path d="M-65 -41V-61H-36V-45Z" fill="#f5ddbc"/>
        <path d="M-65 -41L-52 -45V-58L-57 -66 -67 -60Z M-47 -44V-53H-41V-45Z" fill="var(--reef)"/>
        <path d="M-71 -57L-59 -71H-40L-31 -59 -54 -58 -59 -65Z" fill="#b94032"/>
        <path d="M-62 -51H-58V-47H-62ZM-48 -53H-43V-48H-48Z" fill="#ffdf96"/>
        <path d="M-106 -38L-102 -50 -92 -54 -98 -65 -88 -62 -88 -58 -80 -60 -74 -55 -76 -50 -84 -48 -84 -39Z M-121 -34L-120 -52 -113 -56 -109 -53 -111 -46 -114 -37Z" fill="var(--shadow)"/>
      </g>
      <g filter="url(#dry-brush)">
        <path d="M-11 -135H9L16 -51 -18 -50Z" fill="#f8e4bd"/>
        <path d="M-13 -111L12 -110 14 -87 -15 -89Z M-17 -65L15 -64 16 -51 -18 -50Z" fill="#df503a"/>
        <path d="M-11 -135L-2 -134 -5 -50 -18 -50Z" fill="#133562" opacity=".6"/>
        <path d="M-3 -122H1V-116H-3Z M3 -102H7V-95H3Z M-3 -82H1V-76H-3Z M0 -50V-65Q4 -70 8 -65V-50Z" fill="#163559"/>
        <path d="M-16 -48Q-17 -56 -23 -55L-30 -51 3 -52 21 -50Z M-15 -129L-20 -137 -18 -140 16 -140 18 -137 11 -132Z" fill="#163559"/>
        <path d="M-12 -140L-11 -156 9 -157 10 -140Z" fill="#ffcf77" stroke="#1c3961" stroke-width="2"/>
        <path d="M-5 -141V-156M3 -155V-141M-18 -144H16M-18 -138V-144M16 -138V-144M-1 -167V-176" stroke="#18345b" stroke-width="1.7"/>
        <path d="M-15 -155L-1 -169 13 -156Z" fill="#db4e3d" stroke="#193862" stroke-width="1.6"/>
        <path d="M-13 -136H13L4 -134Z" fill="#e58257"/>
      </g>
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
  const planks=repeat(17,i=>'<path fill="'+['#b76447','#df9260','#eeb574','#d18756'][i%4]+'" d="M'+(249+i*15.55)+' .6l15 -.8 -.9 5 -14 1z"/>');
  const grass=repeat(28,i=>'<use href="#landing-grass" transform="translate('+(i*19%227)+' '+(37+Math.floor(i/14)*9+i%8)+') scale('+(.53+((i*7)%15)/13)+')" fill="'+['#0c3871','#224f78','#0b2447','#073161','#c05e51'][i%5]+'"/>');
  const pegs=[265,304,422,503].map(x=>'<g transform="translate('+x+' 0)"><path d="M-2 -27H2L3 3H-2Z" fill="#102c4a"/><path d="M-2 -27H2L1 -19H-2Z" fill="#ad5e43"/><path d="M-3 -28H3V-26H-3ZM-2 -21H3V-19H-2Z" fill="#ffdaa0"/></g>').join('');
  fore.innerHTML=`
    <svg class="jetty" viewBox="0 -106 540 338" preserveAspectRatio="none">
      <defs>
        <path id="landing-grass" d="M0 0Q2 -27 21 -33Q5 -19 0 0Q-6 -32 -21 -38Q-3 -32 0 0Q-10 -21 -26 -16Q-6 -15 0 0Q4 -17 22 -12Q8 -11 0 0"/>
        <filter id="jetty-ink" x="-6%" y="-9%" width="112%" height="118%">
          <feTurbulence type="fractalNoise" baseFrequency=".35 .55" numOctaves="3" seed="77" result="paper"/>
          <feDisplacementMap in="SourceGraphic" in2="paper" scale="2.7" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
      </defs>
      <g filter="url(#jetty-ink)">
        <path d="M0 -22L144 -4 170 0 201 5 262 -4 291 11 295 39 276 47 266 75 224 77 184 113 170 150 107 142 62 155 36 177 0 199Z" fill="#06254d"/>
        <path d="M0 -24L74 -16 122 -6 161 -7 192 -3 227 -1 259 -6 291 12 225 18 170 41 109 39 63 95 0 109Z" fill="#0e457d"/>
        <path d="M0 -25Q130 -8 173 -9Q214 -4 252 -11L290 8 233 7 158 24 77 15 42 35 0 40Z" fill="#265e89"/>
        <path d="M0 -26L98 -11 161 -11 177 -6 228 -8 246 -11 278 6 209 -2 151 10 162 -2 38 2Z" fill="#4379a7"/>
        <path d="M0 22L87 51 143 51 110 69 193 62 169 77 111 88 53 150 0 160Z" fill="#0c3468"/>
        <path d="M-5 140Q41 74 109 64Q67 73 56 86Q136 50 208 86Q114 58 0 182ZM129 142Q166 96 208 98L149 126Z" fill="#08448d"/>
        <path d="M164 -8L233 -9 264 -4 209 -4ZM255 31L296 10 290 28 273 25ZM242 41L261 32 270 39 249 37ZM224 70L252 54 244 61Z" fill="#dd895e"/>
        <path d="M173 -7L241 -11 218 -9 190 -4ZM226 16L280 11 259 16ZM180 77Q235 85 278 76Q269 87 180 77Z" fill="#f9d396"/>
        <path d="M323 2L331 6 327 90 319 95ZM396 9L405 7 401 99 394 100ZM479 8L488 8 483 93 474 91Z" fill="#082341"/>
        <path d="M332 36L392 8 404 9 333 44ZM482 55L405 10 417 7 485 44Z M408 55L478 7 488 9 405 66Z M253 6H513L510 14 254 17Z" fill="#0d3050"/>
        <path d="M267 5H513L509 10 263 12Z M407 57L478 7 444 28ZM479 12L481 13 476 75ZM401 19L403 24 398 55Z" fill="#b0664f"/>
        <path d="M241 0H512V8H243Z" fill="#0e2344"/>
        ${planks}
        <path d="M243 -2L349 -.6 513 -2 513 0 245 1Z" fill="#ffe6bc"/>
        <path d="M265 -22 Q284 -8 304 -20 Q365 7 422 -19 Q463 0 503 -23" stroke="#3a3846" stroke-width="1.5" fill="none"/>
        <path d="M265 -22 Q284 -10 304 -21 Q365 5 422 -20 Q463 -2 503 -24" stroke="#f6d292" stroke-width=".87" fill="none"/>
        ${pegs}
        <path d="M281 72L307 78 219 80 263 78ZM294 91Q364 95 386 88L374 94 322 97ZM430 90L477 87 463 92 440 91Z" fill="#3980b0"/>
        <path d="M274 88L339 90 354 88 312 93ZM368 97L402 94 418 98 394 95ZM456 91L483 89 505 92 490 92 477 91 464 93Z" fill="#ffce8a"/>
        <path d="M-4 75Q87 66 197 117Q260 147 328 114Q246 175 162 148Q98 116 -1 198Z" fill="#0a398a"/>
        <path d="M-3 80Q86 72 187 115Q86 78 -3 91ZM143 137L211 149 244 144 212 154Z" fill="#2379b5"/>
      </g>
      <g class="cape-reeds" filter="url(#jetty-ink)">${grass}
        <path d="M5 60Q36 -30 99 -66Q52 -30 5 60Q36 -42 -20 -98Q24 -50 5 60M50 39Q82 -11 152 -3Q97 -2 50 39" fill="#082956"/>
        <path d="M71 25Q119 -9 144 -21Q101 5 71 25Q105 -32 93 -50Q111 -22 71 25ZM83 72Q97 39 159 43Q111 43 83 72Z" fill="#f78067"/>
      </g>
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
