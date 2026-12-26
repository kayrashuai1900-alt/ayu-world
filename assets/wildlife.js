// Background swimmers have their own strokes and travel more slowly than
// the neighbouring reefs. All coordinates are local to the drawing.
(() => {
 'use strict';
 const wave=Math.sin;
 function jelly(c,x,y,k,t){
  const pulse=wave(t*2.16),r=34+4*pulse;
  c.save();c.translate(x,y-7*pulse*k);c.scale(k,k);c.rotate(.13*wave(t*.93));
  const wash=c.createRadialGradient(0,-23,1,0,-9,r*1.3);
  wash.addColorStop(0,'#ffefdcba');wash.addColorStop(.62,'#6fd9fc6e');wash.addColorStop(1,'#74e4ff12');
  c.strokeStyle='#b5efffb3';c.lineWidth=1.3;
  for(let i=0;i<7;i++){
   const a=(i-3)*.21;
   c.beginPath();c.moveTo(a*r,0);
   for(let j=1;j<12;j++){
    const z=j/11;
    c.lineTo(a*r+z*(13*wave(t*2.1-z*7+i*.43)+15*wave(t*.72)),z*(78+31*wave(i*4)-pulse*9))
   }
   c.strokeStyle=i%2?'#fff5df70':'#94deff82';c.lineWidth=i%3===0?2.1:1;c.stroke()
  }
  c.beginPath();c.moveTo(-r,3);
  c.bezierCurveTo(-r,-50+pulse*7,r,-50+pulse*7,r,3);
  for(let i=5;i>=0;i--){
   c.quadraticCurveTo(r*(i*2/6-5/6),10,r*(i*2/6-1),3)
  }
  c.fillStyle=wash;c.fill();c.lineWidth=1.4;c.strokeStyle='#dfebfcc7';c.stroke();
  c.beginPath();c.moveTo(-.75*r,-13);c.quadraticCurveTo(-.53*r,-27,-.2*r,-29);c.stroke();
  c.restore()
 }
 function ray(c,x,y,k,t){
  const fin=wave(t*1.6);
  c.save();c.translate(x,y);c.scale(k,k);c.rotate(-.12+.043*wave(t));
  c.beginPath();c.moveTo(-93,1);
  c.bezierCurveTo(-43,-32,0,-28,72,-79+49*fin);
  c.quadraticCurveTo(84,-85+49*fin,60,-48+33*fin);
  c.quadraticCurveTo(34,-6,47,0);
  c.bezierCurveTo(61,8,86,55-38*fin,115,83-57*fin);
  c.quadraticCurveTo(36,51-42*fin,-22,28-13*fin);
  c.quadraticCurveTo(-76,25,-93,1);c.fillStyle='#041f48';c.fill();
  c.strokeStyle='#12294a';c.lineWidth=3;c.beginPath();c.moveTo(27,-3);
  c.bezierCurveTo(110,6,169,22*wave(t),221,29*wave(t-1.4));c.stroke();
  c.lineWidth=1.7;c.strokeStyle='#7dbee28c';c.beginPath();c.moveTo(-86,6);
  c.quadraticCurveTo(-58,25,-13,17);c.stroke();
  c.fillStyle='#edf5d8';c.beginPath();c.arc(-66,2,1.85,0,Math.PI*2);c.fill();c.restore()
 }
 function whale(c,x,y,k,t){
  c.save();c.translate(x,y);c.scale(k,k);c.rotate(-.09+.04*wave(.41*t));
  const a=wave(t*.78)*27;
  c.beginPath();c.moveTo(-275,0);
  c.bezierCurveTo(-279,-31,-185,-66,-89,-61);
  c.bezierCurveTo(35,-61,59,-30,120,-45);
  c.lineTo(112,-32);c.quadraticCurveTo(210,-5,288,a);
  c.quadraticCurveTo(318,a-47,373,a-49);c.quadraticCurveTo(346,a-30,328,a+2);
  c.quadraticCurveTo(370,a+9,390,a+39);
  c.quadraticCurveTo(331,a+41,289,a+10);
  c.bezierCurveTo(189,a+26,77,67,-73,71);
  c.bezierCurveTo(-177,76,-264,42,-275,0);
  c.fillStyle='#011732';c.fill();
  c.beginPath();c.moveTo(-77,24);c.quadraticCurveTo(-54,102,94,133+2*a/3);
  c.lineTo(-13,21);c.fill();
  c.strokeStyle='#72bad54d';c.lineWidth=2;
  for(let i=0;i<5;i++){
   c.beginPath();c.moveTo(-264+i*5,5+i*6);c.quadraticCurveTo(-194,55+i*6,-108,49+i*5);c.stroke()
  }
  c.beginPath();c.moveTo(-263,-14);c.quadraticCurveTo(-202,-57,-94,-58);c.stroke();
  c.fillStyle='#a5e1de';c.beginPath();c.arc(-130,10,2.2,0,Math.PI*2);c.fill();
  c.restore()
 }
 window.AyuWildlife=(c,w,h,p,t,px,py)=>{
  const i=Math.floor(p),u=p-i;
  if(u<.145||u>.853||!i)return;
  const blend=Math.pow(Math.sin((u-.145)*Math.PI/.708),2);
  const s=Math.min(w/1080,h/680),y=h*(.42-(u-.5)*1.09)-py*13;
  const x=w*(.53+.15*wave(.175*t)-.28*(u-.5))-px*18;
  c.save();c.globalAlpha=.77*blend;
  if(i===1||i===4){
   for(let j=0;j<6;j++){
    const scale=(.50+.14*(j%3))*s*(i===4?1.27:1);
    const phase=j*2.21;
    jelly(c,w*((j+.42)/6+.025*wave(t*1.1+phase)),y+h*.235*wave(j*7.8+t*.4),scale,t+phase)
   }
  }else if(i===2){
   ray(c,x,y,1.05*s,t);ray(c,x+w*.17,y+h*.14,.43*s,t-1.45)
  }else if(i===5){
   c.globalAlpha=.76*blend;whale(c,x,y,1.26*s,t)
  }else{
   for(let j=0;j<42;j++){
    const a=j*2.399,phase=t*.47+2.6*a;
    const xx=w*(.07+.89*j/42+.12*wave(.44*t));
    const yy=y+h*(.10*wave(a*.071)+.12*wave(phase));
    const length=(8+4*wave(j))*s;
    c.fillStyle=j%4?'#7ec1e9':'#e2dcc3';c.save();c.translate(xx,yy);c.rotate(.16*wave(t+a)+.18);
    c.beginPath();c.moveTo(-length,0);c.quadraticCurveTo(0,-.48*length,length*.53,0);
    c.lineTo(length,.29*length);c.lineTo(length,-.22*length);c.lineTo(length*.53,0);
    c.quadraticCurveTo(0,.44*length,-length,0);c.fill();c.restore()
   }
  }
  c.restore()
 }
})();
