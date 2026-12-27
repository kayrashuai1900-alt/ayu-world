'use strict';
window.openQiuqiu = function openQiuqiu({read=false,fromToy=false}={}){
  const previous=document.activeElement, modal=document.createElement('dialog'), frame=document.createElement('iframe');
  modal.className='study-archive';
  frame.title=read?'为什么猫咪要在深夜开会？':'求求和 DJI 疆小喵';
  frame.src='assets/story.html'+(read?'#manuscript':fromToy?'#figurine':'');
  frame.addEventListener('load',()=>{modal.classList.add('visible');frame.focus()});
  modal.append(frame);document.body.append(modal);modal.showModal();
  const leave=e=>{if(e.source===frame.contentWindow&&e.data==='ayu-story-close')modal.close()};
  window.addEventListener('message',leave);
  modal.addEventListener('close',()=>{
    window.removeEventListener('message',leave);modal.remove();
    if(previous?.isConnected)previous.focus({preventScroll:true});
  },{once:true});
};
