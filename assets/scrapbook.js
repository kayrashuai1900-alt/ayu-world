'use strict';
(() => {
  let prepared=false;
  window.prepareQiuqiu=()=>{
    if(prepared||!/^https?:$/.test(location.protocol))return;
    prepared=true;
    // Only warm the reading files once the visitor is inside the study.
    for(const file of ['story.html','story.css','story.js']){
      const link=document.createElement('link');
      link.rel='prefetch';link.href='assets/'+file;link.fetchPriority='low';
      document.head.append(link);
    }
  };
  window.openQiuqiu = function openQiuqiu({read=false,fromToy=false}={}){
    const previous=document.activeElement, modal=document.createElement('dialog'), frame=document.createElement('iframe');
    modal.className='study-archive';
    frame.title=read?'为什么猫咪要在深夜开会？':'求求和 DJI 疆小喵';
    const wait=document.createElement('div'),back=document.createElement('button'),paper=document.createElement('div');
    wait.className='story-loading';
    back.type='button';back.textContent='‹　回到书房';back.onclick=()=>modal.close();
    paper.setAttribute('role','status');paper.textContent=frame.title;
    wait.append(back,paper);
    const show=()=>{
      if(!modal.open||wait.hidden)return;
      wait.hidden=true;modal.classList.add('visible');frame.focus()
    };
    const receive=e=>{
      if(e.source!==frame.contentWindow)return;
      if(e.data==='ayu-story-close')modal.close();
      if(e.data==='ayu-story-ready')show()
    };
    window.addEventListener('message',receive);
    frame.addEventListener('load',show);
    frame.src='assets/story.html'+(read?'#manuscript':fromToy?'#figurine':'');
    modal.append(wait,frame);document.body.append(modal);modal.showModal();
    modal.addEventListener('close',()=>{
      window.removeEventListener('message',receive);modal.remove();
      if(previous?.isConnected)previous.focus({preventScroll:true});
    },{once:true});
  };
})();
