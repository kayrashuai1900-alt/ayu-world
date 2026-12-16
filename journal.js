'use strict';
const dialog=$('#dialog'),inside=$('#inside'),account='阿鱼ayu_';
const services=[
 ['想法评估','299 元','先看同类案例，再帮你判断这个想法值不值得继续。你会拿到一份结论，和一个用一到两周就能跑完的最小实验方案。'],
 ['需求梳理与可点击原型','800 元起','从谁在什么场景下遇到问题开始，把零散的想法理成需求，交付一份能从头点到尾的原型。'],
 ['落地页或单页官网','1500 元起','从访客第一眼看到什么，到最后点在哪里，一起打磨一页适配电脑和手机的网站，并协助部署。'],
 ['网页小游戏','3000 元起','把故事或挑战做成点开链接就能玩的网页游戏，可以分享给朋友体验。'],
 ['小工具与 AI 自动化','800 元起','从你反复要做的一件事入手，先跑通一遍流程，再做成可以重复使用的小工具。']
];
const films=[
 ['阿鱼和小克 · 05','关于人类，我想知道','01:13','letter5','为什么人类明明困了还不睡？小克带着三个问题出门，最后一个留给了我。'],
 ['阿鱼和小克 · 06','假如我是人类，最想过的一天','01:24','letter6','醒来还记得昨天，吃一碗烫嘴的面，再和朋友一起看晚霞。小克的一天就这样排满了。'],
 ['苏七镇奇缘','小镇开场','00:09','suqi','夜色里的花船和打铁花。这是游戏开场的九秒循环动画，原片无声。']
];
const caption='同人创作，角色形象灵感来自 Claude，与 Anthropic 无关联';
const mapData=[
 ['海面','从头开始'],['海底放映室','像素短片与游戏开场'],['苏七镇奇缘','像素叙事游戏'],['落日飞车','网页赛车游戏'],['灯下的手记','产品方案与交互原型'],['合作与报价','可以一起做的事'],['海底信箱','给阿鱼写信']
];
const pictures={
 town:[['suqi-harbour','在港口找到乌龟船，下一站要从海上走。'],['suqi-letter','收齐材料，回到书桌写下邀请函。'],['suqi-opening','灯笼点亮整条河，故事从这里开始。']],
 race:[['rally-start','火焰山起跑线，八辆车蓄势待发。'],['rally-garage','在车库挑一辆车，换上喜欢的涂装。'],['rally-title','游戏标题画面与赛地选择入口。']]
};
let active='',photo=0,track=0,pausedSea=false,draft='',prior=null,wasPanel=false;
function ratesPage(){
 return title('05　／　一起做点什么','合作与报价')+'<div class="rates">'+services.map(([n,price],i)=>`<button data-service="${i}"><span>${n}</span><b>${price}</b></button>`).join('')+'<small>暂不接带支付、带用户账号和大量数据的后端系统。</small></div>';
}
const title=(line,name)=>`<div class="eyebrow">${line}</div><h2 id="panel-title">${name}</h2>`;
const under=(label,panel)=>`<button class="inline" data-panel="${panel}">${label} ↗</button>`;
const link=(label,url)=>`<a class="ink-btn" target="_blank" rel="noopener noreferrer" href="${url}">${label} ↗</a>`;
function mapPage(){
 return title('沿着海流，去你想去的地方','作品地图')+
 '<div class="maplist">'+mapData.map(([a,b],i)=>`<button data-go="${i}" ${section===i?'aria-current="location"':''}><em>0${i}</em><strong>${a}</strong><small>${b}</small><b>↘</b></button>`).join('')+'</div>'
}
function filmPage(){
 return `<div class="reel"><div class="screen" id="projector"><img src="assets/film.webp" alt=""><button class="watch" data-film="0" aria-label="播放第一部">▷</button></div>
 <div class="reellist">${title('01　／　影像','海底放映室')}
 <p>一组我和 AI 的小故事，还有一座会动的像素小镇。</p>
 <div class="tracklist">${films.map(([tag,n,t],i)=>`<button class="track" data-film="${i}"><small>${tag}</small><strong>▷　${n}</strong><span>${t}</span></button>`+(i===1?`<div class="disclaimer">《阿鱼和小克》两集均为${caption}</div>`:'')).join('')}</div>
 <p id="synopsis" aria-live="polite">选择片名开始放映。</p></div></div>`
}
function leaveMovie(){
 const v=$('#projector video');
 if(v){v.pause();v.removeAttribute('src');v.load()}
 if(pausedSea){toggleOcean();pausedSea=false}
}
function playMovie(i){
 const f=films[i];
 if($('#sound').getAttribute('aria-pressed')==='true'){toggleOcean();pausedSea=true}
 $$('.track').forEach((b,a)=>b.setAttribute('aria-pressed',a===i));
 $('#synopsis').textContent=f[4];
 const host=$('#projector');
 if(host.querySelector('video'))host.querySelector('video').pause();
 host.innerHTML=`<video src="assets/${f[3]}.mp4" playsinline controls preload="metadata" aria-label="${f[1]}" ${i===2?'muted loop':''}></video>`;
 const v=host.firstChild;v.play().catch(()=>{});
 v.onerror=()=>{$('#synopsis').textContent='浏览器未能播放。';const a=document.createElement('a');a.href='assets/'+f[3]+'.mp4';a.className='inline';a.textContent='单独打开影片 ↗';a.target='_blank';$('#synopsis').appendChild(a)}
 if(matchMedia('(max-width:740px)').matches)dialog.scrollTo({top:0,behavior:'smooth'})
}
function photoView(){
 const [src,cap]=pictures[active][photo];
 return `<img src="assets/${src}.webp" alt="${cap}"><figcaption><button data-dir="-1" aria-label="上一张">←</button><span>0${photo+1} / 03</span><button data-dir="1" aria-label="下一张">→</button></figcaption><p aria-live="polite">${cap}</p>`
}
function gamePage(id){
 const town=id==='town';
 return `<div class="game ${id}"><figure id="photos">${photoView()}</figure><div>
 ${title(town?'02　／　像素叙事游戏':'03　／　网页赛车游戏',town?'苏七镇奇缘':'落日飞车')}
 <p>${town?'一场婚礼，从写一封请柬开始。玩家要走过不同的地方，收齐钢笔、墨水、信纸、印章、火漆和信封。':'在浏览器里跑完一场拉力赛。选一台车，从火焰山出发，穿过库木塔格沙丘，驶入温宿大峡谷。'}</p>
 <h3>${town?'把一封信拆成一段旅行':'把一站拆成三段路'}</h3>
 <p>${town?'我让请柬上的每件东西都连着一段经历。去卧龙喂熊猫，在港口登上乌龟船。等你回到书桌，邀请函里已经装着一路上的故事。':'我把一次比赛的结果分散到三个赛段。第一个弯没过好，还有两段路可以追。三段总成绩进前五，就能解锁下一站。'}</p>
 <p class="small">${town?'可在浏览器打开试玩版。':'11 台赛车 · 8 个赛地 · 24 个赛段'}</p>
 <div class="actions">${link('打开游戏',town?'https://sqzqy.ayu.thinkinggyro.com/':'https://lrfc.ayu.thinkinggyro.com/')}${town?'<button data-clip class="inline">看开场动画</button>':'<button class="inline" data-go="4">继续下潜 ↓</button>'}</div></div></div>`
}
function bioPage(){
 return `<div class="bio">${title('个人简历　／　独立创作者','你好，我是阿鱼。')}
 <p>我做过产品经理，习惯先把一个模糊的需求问清楚。现在，我和 AI 一起把想法做成游戏、产品和短片。</p>
 <div class="cv-line"><strong>产品设计</strong><div>高校心理服务系统与正念训练 App<br><small>需求拆解、任务流程、可交互原型</small></div>${under('看手记','studio')}</div>
 <div class="cv-line"><strong>游戏创作</strong><div>《苏七镇奇缘》《落日飞车》<br><small>叙事与玩法设计、网页互动、试玩迭代</small></div>${under('看作品','map')}</div>
 <div class="cv-line"><strong>短片创作</strong><div>《阿鱼和小克》<br><small>日常对话、像素画面与短篇叙事</small></div>${under('去放映室','film')}</div>
 <div class="actions"><button class="ink-btn" data-panel="contact">联系阿鱼 ↗</button><button class="inline" id="print-cv">打印 / 存为 PDF</button></div>
 <div class="print-only">小红书 · 抖音　@${account}　　游戏试玩　sqzqy.ayu.thinkinggyro.com · lrfc.ayu.thinkinggyro.com</div></div>`
}
const booking=[['周三 14:00','咨询师 A'],['周三 16:00','咨询师 B'],['周四 10:00','咨询师 A']];
function studioPage(){
 return `${title('04　／　两页产品手记','先看人，还是先看时间？')}
 <div class="switch"><button data-case="0" aria-pressed="true">高校心理服务系统</button><button data-case="1" aria-pressed="false">正念训练 App</button></div>
 <div class="casegrid"><div id="rationale"></div><section class="demo"><div class="eyebrow">可操作示意　·　虚构数据</div><div id="sample" aria-live="polite"></div></section></div>`
}
let dayChoice=0;
function demo(k,step=0){
 if(k!==undefined){
 track=Number(k);dayChoice=0;
 $$('.switch button').forEach((el,i)=>el.setAttribute('aria-pressed',track===i));
 $('#panel-title').textContent=track===0?'先看人，还是先看时间？':'练习结束后，下一步呢？';
 $('#rationale').innerHTML=track===0?`<p>有的学生只在周三下午有空，有的学生只想再约上次的咨询师。把所有人都带进同一个日历，第二种人就得逐天翻找。</p><h3>两个入口，一份排班</h3><p>可以先看时段，也可以先选咨询师。两条路都指向同一场预约。试着切换排序，找到周三下午两点的场次。</p>`:`<p>播放器知道一段音频什么时候放完，练习的人还需要知道，自己走到了哪一步。</p><h3>把一次练习接回计划</h3><p>今天的任务打开后，先进入引导，再留一小步记下感受。回到日历能看到刚做完的练习。这里用几秒钟演示这段流程。</p>`;
 }
 const host=$('#sample');
 if(track===0){
  host.innerHTML=`<h3>本周可约场次</h3><div class="choices"><button data-sort="0" aria-pressed="${dayChoice===0}">按时间</button><button data-sort="1" aria-pressed="${dayChoice===1}">按咨询师</button></div>`+(dayChoice?[0,2,1]:[0,1,2]).map(j=>`<button class="slot" data-slot="${j}"><b>${booking[j][dayChoice]}</b>${booking[j][1-dayChoice]}　›</button>`).join('');
 }else{
  host.innerHTML=[`<h3>今日计划 · 第 3 天</h3><p>听一段声音，留意它的变化。</p><button class="ink-btn" data-step="1">开始演示 →</button>`,`<h3>听一听周围</h3><p>选一个稍远的声音，再听一个近处的声音。</p><button class="ink-btn" data-step="2">结束练习</button>`,`<h3>想留下什么感受？</h3><div class="choices"><button data-feel="安静">安静</button><button data-feel="分心">分心</button><button data-feel="好奇">好奇</button></div><button class="inline" data-feel="未记录">跳过</button>`][step]
 }
}
function servicePage(i){
 const [name,price,desc]=services[i];
 return title('05　／　合作邀请',name)+`<div class="fee">${price}</div><p>${desc}</p><p class="small">具体交付范围和时间可以在开始前一起确认。</p><div class="actions"><button class="ink-btn" data-ask="${i}">聊聊这个项目 ↗</button><button class="inline" data-panel="rates">看看其他服务</button></div>`
}
function contactPage(){
 return title('06　／　海底信箱','写给阿鱼')+`<p>可以去小红书或抖音搜我的作品署名 <strong>@${account}</strong>。</p><button class="inline" data-copy="account">复制账号</button>
 <label for="draft" class="draft-label">想说的话</label><textarea id="draft" rows="4" placeholder="阿鱼你好，我有个想法……" maxlength="800"></textarea>
 <div class="actions"><button class="ink-btn" data-copy="draft">复制这封信</button><button class="inline" data-panel="rates">合作与报价</button></div>
 <p class="small" id="notice" role="status">复制后，粘贴到私信里发给我。这里只写草稿，不会上传或发送。</p>`
}
function openPage(id,opt=0){
 if(!dialog.open){
  prior=document.activeElement;try{history.pushState({ayuSheet:true},'',location.href);wasPanel=true}catch{wasPanel=false}
 }else leaveMovie();
 active=id;photo=0;
 const render={rates:ratesPage,map:mapPage,bio:bioPage,contact:contactPage,film:filmPage,studio:studioPage,service:()=>servicePage(opt),town:()=>gamePage(id),race:()=>gamePage(id)};
 dialog.dataset.page=id;inside.innerHTML=render[id]();
 if(id==='studio')demo(0);
 if(id==='contact')$('#draft').value=draft;
 document.documentElement.classList.add('reading');
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;$('#close').focus({preventScroll:true});
 window.seaMusic.note(section)
}
function dismiss(pop=false){
 if(!dialog.open)return;
 leaveMovie();dialog.close();inside.replaceChildren();active='';document.documentElement.classList.remove('reading');
 if(!pop&&wasPanel&&history.state?.ayuSheet)history.back();
 wasPanel=false;
 if(prior?.isConnected)prior.focus({preventScroll:true});
}
history.scrollRestoration='manual';
window.addEventListener('popstate',()=>{if(dialog.open)dismiss(true)});
dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
dialog.addEventListener('click',e=>{if(e.target===dialog)dismiss()});
$('#close').onclick=()=>dismiss();
document.addEventListener('input',e=>{if(e.target.id==='draft')draft=e.target.value});
async function copyValue(what,btn){
 const field=$('#draft'),msg=$('#notice'),who=what==='account',v=who?account:field.value.trim();
 if(!v){field.focus();msg.textContent='先写一句你想说的话吧。';return}
 try{
  try{await navigator.clipboard.writeText(v)}catch{
   const temp=document.createElement('textarea');dialog.append(temp);temp.value=v;temp.style.cssText='position:fixed;left:0;bottom:0;opacity:0';temp.select();let ok=document.execCommand('copy');temp.remove();if(!ok)throw Error()
  }
  msg.textContent=who?'账号已复制，去小红书或抖音搜索吧。':'已复制。去小红书或抖音，粘贴到给阿鱼的私信里。'
 }catch{if(!who)field.select();msg.textContent=who?'请手动选中并复制账号 '+account:'请手动复制已选中的文字。'}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset,has=k=>Object.hasOwn(d,k);
 if(has('go')){if(dialog.open)dismiss();jump(+d.go);return}
 if(has('panel'))openPage(d.panel);
 if(has('film'))playMovie(+d.film);
 if(has('clip')){openPage('film');playMovie(2)}
 if(has('dir')){photo=(photo+Number(d.dir)+3)%3;$('#photos').innerHTML=photoView();$('#photos [data-dir="'+d.dir+'"]').focus({preventScroll:true})}
 if(has('service'))openPage('service',Number(d.service));
 if(has('ask')){
  const start='阿鱼你好，我想聊聊「'+services[Number(d.ask)][0]+'」。';
  if(!draft)draft=start+'我的想法是…';
  else if(/^阿鱼你好，我想聊聊「[^」]+」。/.test(draft))draft=draft.replace(/^阿鱼你好，我想聊聊「[^」]+」。/,start);
  openPage('contact')
 }
 if(has('copy'))copyValue(d.copy,b);
 if(has('case'))demo(d.case);
 if(has('sort')){dayChoice=Number(d.sort);demo()}
 if(has('slot'))$('#sample').innerHTML=`<h3>已选场次</h3><p>${booking[Number(d.slot)].join(' · ')}</p><p>仅演示流程，没有提交预约。</p><button class="inline" data-sort="${dayChoice}">返回场次</button>`;
 if(has('step'))demo(undefined,Number(d.step));
 if(has('feel'))$('#sample').innerHTML=`<h3>本周练习日历</h3><p>①　②　❸　④　⑤　⑥　⑦</p><p>第 3 天 · 已完成<br>练习感受　${d.feel}</p><button class="inline" data-case="1">重新体验</button>`;
 if(b.id==='print-cv')window.print()
});
