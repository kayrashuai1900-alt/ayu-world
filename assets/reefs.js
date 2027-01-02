// The six original 1000 × 700 reef drawings are pre-rendered with their
// paper grain. Keep the landmarks and their interactive bottles separate.
(() => {
  'use strict';
  window.AyuReef=function(i){
    const reef=new Image();
    reef.className='ayu-reef';
    reef.alt='';
    reef.draggable=false;
    reef.decoding='async';
    reef.dataset.src='assets/paint/reef-'+i+'.webp';
    return reef
  }
})();
