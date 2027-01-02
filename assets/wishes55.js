/* Each jar is part of the painting. A wish has no contact field.
   Private replies belong in the existing sealed letter, never in a public thread. */
(()=>{
 'use strict';
 const jar=id=>{
  const light=(x,y,r,i)=>'<g transform="translate('+x+' '+y+') rotate('+((i*29)%49-25)+') scale('+r+')"><g class="spark55" style="animation-delay:-'+i*.53+'s"><circle r="2.3" fill="url(#shine'+id+')"/><path d="M0-1.05.36-.38 1.08-.28.53.24.67 1 0 .64-.69 1-.53.24-1.08-.3-.36-.39Z" stroke="#ffda7f" stroke-width=".095" fill="'+(i%3?'#ffce6c':'#fff2b0')+'"/><path d="M-.48-.17-.16-.21 0-.61" fill="none" stroke="#fffbea" stroke-width=".1"/></g></g>';
  return `<svg viewBox="0 0 300 312" aria-hidden="true">
   <defs>
   <radialGradient id="shine${id}"><stop stop-color="#fff4a5" stop-opacity=".94"/><stop offset=".39" stop-color="#ffbc47" stop-opacity=".63"/><stop offset="1" stop-color="#ff8320" stop-opacity="0"/></radialGradient>
   <linearGradient id="deep${id}" x2=".54" y2="1"><stop stop-color="#44bad0"/><stop offset=".35" stop-color="#14668d"/><stop offset=".72" stop-color="#12345b"/><stop offset="1" stop-color="#285e7c"/></linearGradient>
   <linearGradient id="rope${id}"><stop stop-color="#a6522a"/><stop offset=".35" stop-color="#ffce70"/><stop offset=".77" stop-color="#de8141"/><stop offset="1" stop-color="#96382c"/></linearGradient>
   </defs>
   <ellipse cx="150" cy="283" rx="116" ry="17" fill="#010d21" opacity=".6"/>
   <ellipse cx="154" cy="283" rx="85" ry="9" fill="#ffb24e" opacity=".13"/>
   <g stroke-linejoin="round" stroke-linecap="round">
   <path d="M94 76Q97 91 76 101 47 113 49 145L47 237Q46 276 83 281 140 290 216 281 255 276 253 235L251 143Q252 117 224 101 204 90 207 75Z" fill="url(#deep${id})" stroke="#85d1da" stroke-width="4"/>
   <path d="M53 163Q97 137 137 159T247 150L248 178Q184 197 145 179T52 192Z" fill="#9ce2db" opacity=".12"/>
   <path d="M59 236Q83 262 143 261T244 239Q244 274 216 277T90 277Q58 274 59 236" fill="#55c6c8" opacity=".53"/>
   <path d="M66 193Q55 112 106 107M66 205v18M231 124q12 9 10 59m-1 13v12M73 266q10 9 33 8" stroke="#b5f3df" stroke-width="6" opacity=".8" fill="none"/>
   <path d="M101 60L91 25Q135 13 208 24L200 62Z" fill="url(#rope${id})" stroke="#763927" stroke-width="3"/>
   <ellipse cx="149" cy="25" rx="58" ry="8" fill="#feb15f" stroke="#e68338" stroke-width="2"/>
   <path d="M102 37l2 10m10-12 4 6m12-2 1 8m14-5 2-2m11 5 3-7m15 5 5-9m11 4-1 7" stroke="#a05332" stroke-width="4"/>
   <path d="M86 57Q151 49 214 57L211 76Q151 86 85 76Z" fill="#328296" stroke="#a3dfd0" stroke-width="4"/>
   <path d="M86 64q54 9 126-1" stroke="#e2ffda" stroke-width="3" fill="none"/>
   <path d="M88 81Q140 97 212 79m-2 9q-68 18-121 0m109 2c58-77 90 9 4-2 51 7 47 31 29 30-13-1-24-13-28-28 38 60 77 29 65 68" fill="none" stroke="#ee8752" stroke-width="5"/>
   <path d="M89 81q48 15 105 3m10 6q65-50 48-15" stroke="#ffdb84" stroke-width="1.5" fill="none"/>
   <circle cx="202" cy="88" r="9" fill="#bf492b" stroke="#ffbc65" stroke-width="2"/>
   <path d="M76 224l29-45 31 26 59-67 22 70" fill="none" stroke="#ebd697" stroke-width="1.6" stroke-dasharray="3 6"/>
   ${[[91,226,13],[131,236,21],[171,247,12],[200,217,24],[118,186,14],[174,166,14],[99,134,7],[202,130,6],[140,115,5],[36,94,7],[266,196,5],[22,161,3],[246,46,4]].map(v=>v).map(([x,y,r],i)=>light(x,y,r,i)).join('')}
   <path d="M97 283l47 3 69-4M60 251q0 8 5 10" fill="none" stroke="#ffdc89" stroke-width="2"/>
   </g></svg>`
 };
 const get=k=>{try{return localStorage.getItem('ayu55.'+k)}catch{return null}};
 const put=(k,v)=>{try{localStorage.setItem('ayu55.'+k,v);return true}catch{return false}};
 function device(){
   let token=get('wisher');
   if(!/^[0-9a-f]{32}$/.test(token)){
     token=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
     if(!put('wisher',token))throw Error();
   }
   return token;
 }
 function open(page,api,ctx){
   const {t}=api;
   const base=String(api.discussion||(['localhost','127.0.0.1'].includes(location.hostname)?'/ayu-talk/':''));
   const endpoint=/^\/[\w-]+\/$/.test(base)&&/^https?:$/.test(location.protocol)?base:'';
   const owner=new AbortController();
   const close=()=>owner.abort();
   ctx.dialog.addEventListener('close',close,{once:true});
   ctx.signal.addEventListener('abort',close,{once:true,signal:owner.signal});
   const make=(root,tag,name,text)=>{const el=document.createElement(tag);el.className=name;if(text!=null)el.textContent=text;root.append(el);return el};
   const btn=(root,name,text,click)=>{const b=make(root,'button',name,text);b.type='button';b.onclick=click;return b};
   const glass=make(page,'div','glass55');
   const art=btn(glass,'constellation55','',()=>switchTab(1));
   art.innerHTML=jar('shelf');art.setAttribute('aria-label',t('打开星罐','Open the jar'));
   const count=make(glass,'small','sparkCount55');
   const body=make(page,'div','wishes55');
   make(body,'h2','',t('许愿星罐','A jar of wishes'));
   const nav=make(body,'nav','wTabs55');
   const compose=btn(nav,'',t('写一颗星','Add a star'),()=>switchTab(0));
   const read=btn(nav,'',t('他人许愿','Read wishes'),()=>switchTab(1));
   const paper=make(body,'div','wishBody55');
   const status=make(body,'p','wishStatus55');status.setAttribute('role','status');
   let data=[],online=false,busy=false,current=0,selected=null;
   function local(){
     try{const raw=JSON.parse(get('stars')||'[]');return Array.isArray(raw)?raw.filter(x=>x&&typeof x.text==='string'&&Array.isArray(x.comments)&&/^\d+$/.test(x.id)).slice(0,50):[]}catch{return []}
   }
   function label(){
     read.textContent=online?t('他人许愿','Read wishes'):t('我的星罐','My wishes');
     count.textContent=(online?t('大家的愿望','Shared wishes'):t('已收藏','Saved'))+'　·　'+data.length;
   }
   async function request(path,text){
     const ctrl=new AbortController(),cancel=()=>ctrl.abort();
     const expiry=setTimeout(cancel,7000);owner.signal.addEventListener('abort',cancel,{once:true});
     try{
       const res=await fetch(endpoint+path,{cache:'no-store',redirect:'error',credentials:'omit',signal:ctrl.signal,
         ...(text==null?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({deviceId:device(),text})})});
       if(!res.ok)throw Error('http');
       const answer=await res.json();
       if(!answer.moderated||!Array.isArray(answer.wishes))throw Error('reply');
       data=answer.wishes.filter(r=>r&&/^\d+$/.test(r.id)&&typeof r.text==='string'&&Array.isArray(r.comments));
       online=true;label();
     }finally{clearTimeout(expiry);owner.signal.removeEventListener('abort',cancel)}
   }
   const safe=s=>s.trim().replace(/[\t\n\r]+/g,' ').slice(0,100);
   const rank=()=>data.sort((a,b)=>b.score-a.score||+b.id-+a.id);
   async function act(id,value,input){
     if(busy||owner.signal.aborted)return;
     const vote=typeof value==='number',text=vote?String(value):safe(value);
     if(!text)return;
     busy=true;status.textContent='';body.setAttribute('aria-busy','true');
     try{
       if(online){
         if(!vote&&(/@|\d[\d -]{7,}\d|https?:\/\//i.test(text))){
          status.textContent=t('联系方式请留在私信里。','Keep contact details in a private letter.');return;
         }
         await request(!id?'wishes':(vote?'wish-vote-':'wish-comment-')+id,text);
         if(vote)put('vote.'+location.origin+'.'+id,text);
       }else{
         const row=data.find(r=>r.id===id);
         if(!id){
           if(data.length>=50){status.textContent=t('星罐满了，可以把愿望一起装进信封。','Your jar is full. You can send all your wishes together.');return}
           data.unshift({id:String(Date.now()),text,comments:[],score:0,vote:0});
         }
         else if(vote){row.score+=value-row.vote;row.vote=value}
         else{row.comments.push(text);row.score++}
         rank();data=data.slice(0,50);
         if(!put('stars',JSON.stringify(data))){data=local();throw Error('local')}
         label();
       }
       if(input){input.value='';put(input.dataset.key,'')}
       if(!id&&!online)selected=data.find(x=>x.text===text)?.id;
       switchTab(1);
       if(!vote)status.textContent=online?t('已送去审核，通过后公开。','Pending approval.'):t('已收进本机星罐，尚未发送。','Saved on this device only.');
       if(!api.reduced)art.animate([{rotate:'0deg'},{rotate:'-5deg'},{rotate:'4deg'},{rotate:'0deg'}],{duration:440});
     }catch{status.textContent=online?t('暂时没收到回执，请稍后再试。','No confirmation yet. Please retry.'):t('本机保存失败，请先复制文字。','Unable to save. Please copy the text.')}
     finally{busy=false;body.removeAttribute('aria-busy')}
   }
   function form(id){
     const f=make(paper,'form','starForm55'),input=make(f,'textarea','');
     input.rows=id?2:3;input.maxLength=100;input.required=true;
     input.placeholder=id?t('你会怎么用它？','How would you use it?'):t('我想要一个能帮我……的小工具','A tool that could help me…');
     input.setAttribute('aria-label',input.placeholder);
     const key='starDraft.'+(online?'share.':'local.')+(id||'new');
     input.value=get(key)||'';input.dataset.key=key;input.oninput=()=>put(key,input.value);
     const foot=make(f,'div','wishFoot55');
     const action=make(foot,'button','submit55',online?t('提交审核','Submit for review'):id?t('记在本机','Save note'):t('先收进星罐','Save for later'));
     action.type='submit';f.onsubmit=e=>{e.preventDefault();act(id,input.value,input)};
     if(!id)btn(foot,'priv55',online?t('只写给阿鱼 ↗','Private letter ↗'):t('寄给阿鱼 ↗','Send to Ayu ↗'),()=>{
       const line=safe(input.value);
       if(!online&&!line){input.reportValidity();input.focus();return}
       ctx.dismiss();
       window.ayuLetter(api,1,line?t('我想要的小工具：','My tool wish: ')+line:'','',t('我想要的小工具：','My tool wish: '),line?'wish.'+line:'wish');
     });
     if(online)make(f,'small','',t('审核后公开。请不要填写联系方式。','Public after approval. Omit contact details.'));
     else if(!id)foot.classList.add('offline56');
   }
   function switchTab(n){
     current=n;paper.replaceChildren();status.textContent='';
     [compose,read].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
     if(!n){
       make(paper,'p','wishLead55 say56',t('“写下你想要的工具类型，有时间我就会尽可能地帮你完成哟。”','“Tell me what tool you’d like. I’ll do my best to make it when I have time.”'));form(null);return
     }
     if(!data.length){
       make(paper,'p','wishLead55',t('星罐还是空的。','No wishes yet.'));
       btn(paper,'priv55',t('写下第一颗星 →','Add the first star →'),()=>switchTab(0));return;
     }
     let idx=Math.max(0,data.findIndex(r=>r.id===selected));
     const item=data[idx];selected=item.id;
     const head=make(paper,'div','starTurn55');
     const turn=d=>{selected=data[(idx+d+data.length)%data.length].id;switchTab(1)};
     btn(head,'','‹',()=>turn(-1)).disabled=data.length===1;
     make(head,'span','',t('心愿','Wish')+' '+(idx+1)+' / '+data.length);
     btn(head,'','›',()=>turn(1)).disabled=data.length===1;
     make(paper,'p','oneStar55',item.text);
     if(!online){
       const foot=make(paper,'div','wishFoot55');
       const send=all=>{
         const rows=all?data:[item];
         const text=rows.map((r,i)=>(all?(i+1)+'. ':'')+r.text).join('\n');
         ctx.dismiss();
         window.ayuLetter(api,1,t('我想要的小工具：','My tool wishes: ')+'\n'+text,'','',all?'stars.'+data.map(r=>r.id).join('.'):'star.'+item.id);
       };
       btn(foot,'submit55',t('寄给阿鱼 ↗','Send to Ayu ↗'),()=>send(false));
       if(data.length>1)btn(foot,'priv55',t('一起装进信封','Send all together'),()=>send(true));
       make(paper,'small','',t('寄出前可以在信纸上修改。','Review your letter before sending.'));
       return;
     }
     const votes=make(paper,'div','starVotes55');
     const v=online?Number(get('vote.'+location.origin+'.'+item.id)||0):item.vote;
     for(const [by,title]of [[1,t('♡ 我也想要','♡ Me too')],[-1,t('− 不太需要','− Pass')]]){
       const b=btn(votes,'',title,()=>act(item.id,v===by?0:by));b.setAttribute('aria-pressed',String(v===by));
     }
     make(votes,'small','',t('热度 ','Score ')+item.score);
     for(const c of item.comments)make(paper,'p','reply55',typeof c==='string'?c:c.text);
     form(item.id);
   }
   async function init(){
     body.setAttribute('aria-busy','true');
     if(endpoint)try{await request('wishes')}catch{}
     if(owner.signal.aborted)return;
     if(!online)data=local();
     label();switchTab(current);body.removeAttribute('aria-busy')
   }
   init();
 }
 window.AyuWishes55={open,jar};
})();
