// Tiny hand-drawn atolls. The same coordinates are used for the lights,
// reef and landing so the silhouette moves with the glass above it.
(() => {
  'use strict';
  const ink='#051938', shadow='#082452', slate='#17427d', blue='#17659a',
    wave='#2d8faf', sky='#74b8cc', fire='#f5775d', pink='#ffb08a',
    paper='#ffe9be', lemon='#ffcf80', kelp='#1b789c', jade='#2a9f9c';
  const p=(d,fill,opacity=1)=>'<path d="'+d+'" fill="'+fill+'" opacity="'+opacity+'"/>';
  const l=(d,c,w=2,o=1,dash='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" opacity="'+o+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
  const oval=(x,y,rx,ry,c,o=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" opacity="'+o+'"/>';
  const dot=(x,y,r,c,o)=>oval(x,y,r,r,c,o);
  const at=(x,y,s,art,angle=0,flip=1)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+s*flip+' '+s+')">'+art+'</g>';
  const many=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
  let instance=0;
  window.AyuReef=function(i){
    const root=document.createElementNS('http://www.w3.org/2000/svg','svg');
    root.setAttribute('viewBox','0 0 1000 700');
    root.setAttribute('aria-hidden','true');
    root.setAttribute('focusable','false');
    root.setAttribute('class','ayu-reef');
    root.style.pointerEvents='none';
    // Every island gets its own ids, even if the map is mounted twice.
    const prefix='atoll'+(++instance)+'-';
    const ref=key=>'url(#'+prefix+key+')';
    const defs='<defs>'+
      '<radialGradient id="'+prefix+'light"><stop stop-color="#fff6bc"/><stop offset=".23" stop-color="#ffc568" stop-opacity=".6"/><stop offset="1" stop-color="#ff6e4a" stop-opacity="0"/></radialGradient>'+
      '<linearGradient id="'+prefix+'beam" x1="0" x2="1" y1="1" y2=".6"><stop stop-color="#ffe3a2" stop-opacity=".85"/><stop offset=".6" stop-color="#ffe6ad" stop-opacity=".21"/><stop offset="1" stop-color="#ffeed2" stop-opacity="0"/></linearGradient>'+
      '<linearGradient id="'+prefix+'cliff" x2=".11" y2="1"><stop stop-color="#153c77"/><stop offset=".7" stop-color="#071e48"/><stop offset="1" stop-color="#071736"/></linearGradient>'+
      '<linearGradient id="'+prefix+'copper" x1="0" x2=".6" y1=".1" y2="1"><stop stop-color="#ffc58a"/><stop offset=".42" stop-color="#f87c50"/><stop offset="1" stop-color="#ad3542"/></linearGradient>'+
      '<filter id="'+prefix+'tooth" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">'+
       '<feTurbulence type="fractalNoise" baseFrequency=".36" numOctaves="2" seed="'+(i*11)+'" result="rough"/>'+
       '<feDisplacementMap in="SourceGraphic" in2="rough" scale="4" xChannelSelector="R" yChannelSelector="G" result="paint"/>'+
       '<feColorMatrix in="rough" values="1 0 0 0 -.15  1 0 0 0 -.15  1 0 0 0 -.15   0 0 0 0 .34" result="dust"/>'+
       '<feComposite in="dust" in2="paint" operator="in"/><feBlend in2="paint" mode="overlay"/>'+
      '</filter></defs>';
    const rock=ref('cliff'),brass=ref('copper'),glow=ref('light'),beam=ref('beam');
    const star=p('M0 -13Q1 -1 10 0Q1 1 0 13Q-2 1 -10 0Q-1 -1 0 -13Z',paper);
    const lamp=(x,y,size=1)=>at(x,y,size,dot(0,0,43,glow,.78)+dot(0,0,8,lemon)+dot(-1,-1,5,paper));
    const tuft=(x,y,s,c,a=0,f=1)=>at(x,y,s,
      p('M-17 0Q-28 -55 -85 -95Q-46 -93 -11 -36Q-58 -139 -42 -172Q-38 -134 -12 -115Q7 -96 5 -57C0 -109 32 -139 16 -211C64 -143 25 -85 26 -50Q32 -96 88 -143Q61 -101 56 -61Q54 -40 32 -26Q62 -47 99 -57Q51 -31 41 -3Z',c)+
      l('M6 -8Q-8 -89 -36 -123M15 -20Q20 -53 32 -105M40 -46L50 -72M-17 -19L-44 -58',sky,2,.52),a,f);
    const fan=(x,y,s,c,a=0,f=1)=>at(x,y,s,
      p('M-12 0C-8 -69 -13 -76 -53 -108Q-88 -136 -78 -209Q-67 -136 -39 -117Q-3 -96 -7 -153Q-9 -194 -42 -250Q8 -196 4 -154L0 -116C35 -114 46 -221 43 -246Q66 -211 37 -149Q98 -165 108 -201Q110 -149 43 -139Q8 -119 0 -67C7 -105 85 -85 107 -135Q109 -102 71 -95Q100 -81 132 -109Q117 -79 79 -82Q13 -91 12 -5Z',c)+
      p('M-51 -113Q-135 -127 -125 -187Q-116 -134 -56 -128M-79 -151Q-69 -204 -55 -209Q-67 -176 -72 -143M-57 -124Q-88 -179 -34 -227Q-66 -177 -47 -137M-5 -169Q18 -180 23 -225Q26 -188 -3 -161M36 -159Q94 -223 80 -243Q100 -208 52 -164M82 -154Q95 -229 145 -228Q104 -220 92 -159M29 -86Q56 -143 73 -132Q45 -120 40 -90M84 -82Q131 -59 153 -84Q145 -55 108 -64M-8 -40C-29 -99 -106 -49 -146 -120Q-116 -89 -78 -95L-108 -121Q-89 -103 -60 -94Q-11 -83 -6 -56Z',c)+
      l('M2 -23Q-6 -65 12 -100M-15 -93Q-61 -117 -70 -145M-74 -83Q-109 -82 -128 -99M49 -145Q85 -151 94 -173M48 -91Q81 -92 90 -105',paper,3,.46),a,f);
    const boulder=(x,y,s,c=slate)=>at(x,y,s,
      p('M-99 8L-62 -29L-27 -52L30 -59L94 10L56 22L-52 26Z',c)+
      p('M-99 8L-34 -48L26 -58L-18 -38L-50 -5Z',blue)+
      p('M-9 15L29 -55L92 9Z',ink,.8)+
      l('M-62 -21L-35 -41L3 -51M-37 8L-23 -10',sky,2,.6));
    const chips=(x,y,s,a=0)=>at(x,y,s,
      p('M0 0L47 -8L85 -2L73 3L20 8ZM-39 37L4 21L32 26L6 35ZM97 -17L137 -28L111 -17Z',wave,.7)+
      l('M0 -2L47 -9M-33 34L-1 22M114 -24L135 -28',sky,2,.75),a);
    const drip=(x,y,s,c=blue)=>at(x,y,s,
      p('M0 0C4 27 -17 58 1 90Q-3 61 9 51Q10 112 35 125Q22 92 31 29C30 45 45 84 59 91C43 46 56 31 48 0Z',c)+
      l('M16 2Q12 71 21 89M37 6L44 58',sky,2,.5));
    const scattered=(x,y,s)=>at(x,y,s,
      at(0,0,.74,star)+at(44,25,.44,star)+dot(32,-16,2,paper)+dot(-42,40,3,paper,.75));
    const string=(x,y,w,h,count=6)=>{
      const wire='M'+x+' '+y+'q'+w/2+' '+h*2+' '+w+' 0';
      return l(wire,ink,5)+l(wire,sky,1,.7)+many(count,j=>{
        const t=(j+.5)/count;
        return lamp(x+w*t,y+4*t*(1-t)*h+5,j%2?.45:.64)
      })
    };
    function cinema(){
      const projector=p('M-21 37L-9 0L27 0L38 37L25 37L20 15L-4 16L-12 37Z',ink)+
        p('M-34 -29L31 -31L37 4L-30 7Z',shadow)+p('M-32 -28L26 -31L21 -5L-30 5Z',brass)+
        p('M17 -17L50 -23L52 -2L23 -6Z',slate)+p('M46 -23H53V-2H49Z',paper)+
        l('M-25 -21H-13M-25 -15H-14M-24 -9H-15',ink,3)+
        many(2,j=>at(j?23:-11,j?-46:-44,j?1:.83,
          dot(0,0,19,lemon)+dot(0,0,16,ink)+dot(0,0,4,paper)+
          many(5,k=>at(0,0,1,dot(0,11,3.5,sky),72*k))));
      return tuft(225,388,1.1,shadow,-25)+fan(738,394,1.02,blue,18)+
        tuft(823,407,.6,kelp,33)+tuft(693,393,.87,slate,22)+
        p('M220 362C330 342 695 370 803 351L882 419L793 504L699 498L622 568L564 576L498 637L434 566L361 545L314 498L244 485L201 451L114 420Z',rock)+
        p('M186 421L289 453L376 536L280 489ZM805 425L709 467L620 562L675 531L704 496L779 480Z',blue,.6)+
        p('M443 493L508 543L558 535L501 632L471 555L405 554L374 493Z',ink)+
        chips(550,547,.65,-18)+drip(324,495,.7,shadow)+drip(621,541,.61,slate)+
        many(3,k=>at(500,460-40*k,1-.13*k,
          p('M-326 -40L-327 -3C-225 56 195 60 314 -7L318 -41Z',shadow)+
          p('M-327 -41Q-295 -85 -31 -78Q300 -87 319 -45C309 43 -278 44 -327 -41Z',slate)+
          l('M-327 -42C-278 36 264 39 317 -39',wave,6)+
          l('M-293 -22Q-241 -2 -168 -1M138 5Q256 1 303 -23',paper,3,.65)+
          many(6,n=>lamp(-239+92*n,33-29*((n-2.5)/2.5)**2,.48))))+
        boulder(162,415,.8)+boulder(826,420,.83)+
        fan(207,452,.4,fire,-34)+fan(753,437,.54,fire,26)+
        p('M245 308L370 67Q479 127 489 199L243 326Z',beam,.84)+
        l('M239 313L358 104M242 320L416 205',lemon,1.8,.6)+
        at(198,347,1.1,projector,-13)+lamp(247,320,.8)+
        string(288,440,423,59,9)+scattered(257,221,.94)+scattered(772,147,.85)
    }
    function town(){
      const lantern=dot(0,0,79,glow,.48)+
        p('M-5 20L0 65L6 26Z',fire)+oval(0,0,27,34,brass)+
        oval(1,-3,17,28,lemon)+oval(0,0,11,21,paper)+
        l('M-10 -29Q-24 -1 -8 27M9 -30Q21 2 10 27',fire,2)+
        p('M-14 -35H14V-30H-14ZM-13 30H15V36H-13Z',ink)+l('M0 32V54',lemon,3);
      const post=p('M-6 0L-4 -114L5 -105L8 0Z',shadow)+l('M-4 -97L-1 -26',pink,2)+
        l('M-23 -109L55 -109L91 -126M49 -110L1 -74',ink,9)+
        l('M-18 -112L50 -112L87 -126M61 -115V-93',lemon,2)+at(62,-68,.76,lantern);
      const bridge='M-315 64Q-195 -34 0 -30Q183 -34 315 64';
      return tuft(153,483,1.3,slate,-9)+tuft(820,473,1.38,slate,24)+
        fan(825,480,.82,blue,41)+fan(218,465,.65,kelp,-31)+
        p('M109 435L245 411L338 482L536 542L697 483L772 428L854 424L922 459L818 540L749 532L671 592L513 605L430 641L354 586L217 568L179 501L94 478Z',rock)+
        p('M279 463Q466 404 688 459L643 546L566 578L457 599L347 542Z',ink)+
        p('M320 486L464 475L441 485L580 483L634 492L483 491L410 503L353 494Z',blue,.62)+
        l('M379 495L438 496M512 495H622M411 512L535 515M484 523H569',wave,2.2)+
        l('M460 505H517M501 513L478 512M487 525H505',lemon,2,.86)+
        p('M157 512Q265 495 386 528Q567 560 795 487Q720 533 620 543L708 532Q637 573 482 581Q320 541 157 512Z',blue)+
        l('M325 530L421 541M449 555L564 552M607 540L671 529M328 522L400 527',sky,3)+
        at(500,410,1,p('M-315 53Q-201 -60 0 -51Q188 -55 320 53L300 96L207 96C146 -62 -151 -56 -203 96L-294 92Z',ink)+
          l(bridge,'#9f414b',34)+l(bridge,brass,26)+l(bridge,shadow,12)+
          l(bridge,paper,3,.9,'11 15')+
          many(11,j=>at((j-5)*60,-37+87*((j-5)/5)**2,1,
            l('M0 0V-37',ink,8)+l('M-2 -30V-6',fire,3)+lamp(0,-38,.54))))+
        at(169,454,1.51,post)+at(790,438,1,post,0,-1)+
        at(866,483,.77,post,4,-1)+
        boulder(153,495,.95)+boulder(835,488,.95)+
        tuft(188,510,.67,fire,-35)+tuft(789,515,.54,fire,25)+
        chips(326,571,.7,15)+chips(606,571,.5,-19)+drip(412,590,.53,slate)+
        scattered(262,233,.78)+scattered(730,254,.68)
    }
    function race(){
      const pole=p('M-7 0L-3 -103H1L15 -110L51 -108L62 -98H26L4 -95L6 0Z',ink)+
        l('M-3 -6V-98L17 -106H47',sky,2)+p('M32 -96L-26 0L119 -1L50 -96Z',paper,.1)+lamp(42,-96,.72);
      const arrow=p('M0 0H28L44 23L23 48H-2L17 25Z',fire)+l('M6 1L24 25L4 46',lemon,6);
      const track='M217 452C294 376 735 344 813 426C886 504 464 471 369 516C259 567 654 581 694 524';
      return p('M87 406L214 296L241 280L249 220L301 198L310 344L664 349L692 290L731 285L749 241L768 227L780 333L850 355L907 424Z',slate)+
        p('M222 348L246 305L254 227L283 216L282 309ZM768 229L777 334L745 344Z',blue)+
        p('M248 221L306 196L274 220L263 295L261 223ZM742 267L766 224L755 257L756 298Z',fire)+
        p('M134 419L490 361L838 383L912 436L864 523L791 521L715 592L572 608L395 644L318 596L230 569L227 505L157 490Z',rock)+
        p('M422 627L514 551L538 495L681 524L749 534L683 587Z',ink)+
        p('M164 469L222 451L245 499L313 501L258 553L264 512L226 512Z',slate)+
        l(track,ink,71)+l(track,blue,63)+l(track,shadow,53)+l(track,paper,4,.85,'20 15')+
        l('M212 415C256 359 729 304 823 400M334 507C292 573 606 630 710 542',fire,9,1,'33 17')+
        at(779,367,1.17,pole,-4,-1)+at(869,467,.88,pole,4,-1)+
        at(151,366,.95,pole,-4)+
        at(119,407,.94,arrow,-8)+at(151,401,.94,arrow,-8)+
        at(805,503,.64,arrow,11,-1)+at(780,498,.64,arrow,11,-1)+
        boulder(153,482,.5)+tuft(174,485,.41,jade,-65)+tuft(833,502,.56,jade,35)+
        chips(369,599,.81,16)+scattered(175,238,.62)+scattered(832,322,.7)
    }
    function studio(){
      const beamPole=p('M-20 0L-9 -222H8L18 0Z',ink)+
        l('M-8 -225L-3 -5M-18 -190L13 -199M-10 -182L17 -190',blue,4)+
        p('M-26 -182L-26 -171L154 -145L149 -164Z',shadow)+l('M0 -220L131 -163M0 -117L66 -166',ink,7)+
        l('M-26 -178L149 -158M0 -223L115 -171M0 -127L57 -165',sky,2)+
        l('M119 -152V-96',shadow,4)+
        p('M107 -100L138 -98L202 -4L44 -12Z',paper,.14)+
        lamp(120,-97,1.5)+p('M93 -99L109 -121H128L148 -98Z',brass)+
        oval(120,-98,26,4,paper);
      const crate=p('M0 0L5 -47L57 -48L61 0Z',slate)+
        l('M6 -4L52 -46M4 -43L56 -7',blue,5)+l('M4 -1V-46L55 -45L59 -1Z',sky,2);
      return tuft(228,440,1.37,slate,-19)+tuft(790,444,1.34,blue,21)+
        fan(854,462,.68,jade,39)+
        p('M154 493L297 419L419 441L541 405L703 455L804 442L869 489L757 529L717 577L586 568L572 609L459 627L349 597L327 565L220 564Z',rock)+
        p('M301 498L484 503L574 467L661 500L503 562L394 562Z',ink)+
        p('M210 530L278 488L302 485L279 516L392 555L337 546ZM527 557L700 491L763 488L662 497L590 548Z',blue)+
        at(156,387,1.13,beamPole,4)+
        many(5,j=>at(213+142*j,397,1,
          p('M-9 0H8L5 103L-11 95Z',ink)+l('M-7 17L-8 76',wave,3)+l('M-14 11L14 17M-16 22L15 29',lemon,3)+
          l('M-3 66L-57 10M0 58L70 2',ink,12)))+
        p('M86 382L899 375L922 409L99 411Z',shadow)+
        p('M86 381L900 376L912 390L98 397Z',blue)+
        l('M86 382L910 378M176 394L364 392M666 390L798 389',paper,3)+
        many(12,j=>l('M'+(131+j*68)+' 381l7 11',ink,3))+
        at(707,377,.88,crate)+at(763,378,1.12,crate)+at(739,332,.83,crate,5)+
        string(210,415,289,43,6)+string(499,415,289,63,6)+
        boulder(223,528,.91)+boulder(734,505,.61)+
        fan(261,525,.54,fire,-23)+tuft(758,516,.79,fire,39)+
        chips(485,594,.74,-17)+drip(357,564,.59,slate)+scattered(733,188,.79)
    }
    function workbench(){
      const gear=(x,y,k)=>at(x,y,k,many(12,i=>at(0,0,1,p('M-9 -42L-8 -59H8L9 -42Z',brass),30*i))+oval(0,0,46,46,brass)+oval(0,0,31,31,ink)+oval(0,0,12,12,lemon)+many(5,i=>at(0,0,1,l('M0 0V40',brass,8),72*i)));
      return fan(784,450,.76,kelp,34)+tuft(161,404,.88,blue,-26)+
       p('M91 395L862 394 798 494 579 574 478 550 319 570 172 503Z',rock)+
       p('M101 388L875 368 827 414 109 426Z',shadow)+
       p('M87 375L847 364 895 380 120 399Z',slate)+
       l('M92 377L845 365M125 399L871 381',sky,4)+
       many(25,i=>l('M'+(140+i*29)+' '+(393-i*.63)+'l-4 -'+(i%5?8:16),lemon,2,.91))+
       gear(199,339,1.02)+gear(294,350,.68)+gear(746,399,.6)+
       at(763,368,.85,p('M0 0L-4 -164 18 -201 39 -156 34 0Z',fire)+p('M-4 -164L18 -201 39 -156Z',paper)+p('M6 -180L18 -201 27 -180Z',ink)+l('M5 -149V-22',pink,6),19)+
       at(712,373,.87,p('M0 0V-124H45L39 0Z',wave)+many(6,i=>l('M2 '+(-121+i*20)+'h18',sky,4)),-7)+
       string(160,422,320,38,6)+string(480,422,308,48,6)+
       fan(213,504,.6,fire,-38)+tuft(778,471,.83,fire,45)+chips(401,572,.54,-3)+scattered(114,241,.71)
    }
    function home(){
      const seed=p('M0 0Q49 -93 12 -155Q60 -87 6 1Z',jade)+
        p('M16 -49Q8 -113 -18 -135Q-15 -98 16 -49M26 -59Q72 -78 74 -132Z',kelp)+
        p('M-1 0Q-8 -57 -41 -84Q-12 -24 -1 0M8 -9Q44 -73 73 -67Q24 -29 8 -9Z',blue)+
        dot(12,-156,72,glow,.64)+p('M11 -141Q-22 -153 10 -198Q43 -152 11 -141Z',brass)+
        p('M11 -147Q-3 -163 9 -187Q31 -155 11 -147Z',paper);
      return tuft(217,441,1.18,slate,-21)+tuft(769,436,1.53,slate,23)+
        fan(809,437,.66,kelp,26)+
        p('M76 438L150 422L314 352L646 350Q796 411 908 421L808 463L701 492L660 536L598 538L475 576L305 546L251 507L207 505Z',rock)+
        p('M111 431Q245 343 538 357Q741 354 864 425Q650 474 507 477Q287 462 111 431Z',slate)+
        p('M128 421Q303 344 501 370Q701 345 880 426Q775 399 665 403L476 429L264 396Z',blue)+
        many(5,k=>at(536-14*k,397+24*k,1-.11*k,
          p('M-82 -6L80 -11L107 5L115 18L-106 18Z',shadow)+
          p('M-87 -10L81 -12L107 4L-103 7Z',blue)+l('M-103 6L96 4',sky,3)))+
        boulder(270,432,.76)+boulder(729,432,.79)+
        at(203,414,1.11,seed,-11)+at(274,428,.68,seed,1)+
        at(787,408,.86,seed,14,-1)+at(844,429,.48,seed,19,-1)+
        tuft(226,462,.44,fire,-33)+tuft(784,453,.48,fire,22)+
        scattered(253,224,.71)+scattered(778,172,.74)+
        chips(312,480,.75,21)+chips(628,490,.66,-18)+
        l('M90 447Q276 549 398 534M557 530Q711 506 862 452',wave,3,.6)
    }
    const draw=[cinema,town,race,studio,workbench,home][i-1];
    if(draw)root.innerHTML=defs+'<g fill="none" stroke-linejoin="round" stroke-linecap="round" filter="'+ref('tooth')+'">'+draw()+'</g>';
    return root
  }
})();
