// 屋子和东西：读进来，套上同一套光
import { getBin } from './bin.js';
import * as THREE from '../../vendor/three.module.js';
import { U, LIGHT } from './glsl.js';

const VS = /* glsl */`
#include <skinning_pars_vertex>
uniform float uSnow;
#ifdef HEAP
uniform float uHeap;
#endif
attribute vec4 color; centroid varying vec3 vP,vL; centroid varying vec3 vN,vC; centroid varying float vA;
#ifdef LT
attribute vec4 lt; attribute vec2 sk; attribute float mt; centroid varying vec4 vLt; centroid varying vec2 vSk; centroid varying float vM;
#endif
#ifdef SWAY
uniform float uTime,uWind; uniform vec4 uSway;
#endif
void main(){
  vec3 transformed=position; vec3 objectNormal=normal;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  vL=position; vC=color.rgb*color.rgb*(.72+.28*color.rgb); vA=color.a;
  #ifdef LT
  vLt=lt*lt; vSk=sk*sk; vM=mt; if(mod(mt+.5,64.)>=63.) vC=color.rgb;                 // 63 号：颜色里存的是那张小图在图集里的位置
  #endif
  vec4 w=modelMatrix*vec4(transformed,1.);
  #ifdef SWAY
  float k=clamp((uSway.x-w.y)*uSway.y,0.,1.); w.xyz+=vec3(.8,.0,.5)*(sin(uTime*1.9+w.x*1.7)*.5+sin(uTime*3.1+w.z*2.3)*.25+.55)*k*k*uSway.z*uWind;
  #endif
  vN=normalize(mat3(modelMatrix)*objectNormal);
  #ifdef HEAP
  w.y+=uSnow*uHeap*smoothstep(.30,.95,vN.y)*smoothstep(.62,.92,color.a);
  #endif
  vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;
}`;
export function propMaterial({ spec = .12, wrap = .22, grain = 1, side = THREE.FrontSide, trans = 0, sway = null, tint = null, snow = 1, cut = 0, heap = 0, open = [.62, .9] } = {}) {
  return new THREE.ShaderMaterial({ side, defines: { ...(sway ? { SWAY: 1 } : {}), ...(cut ? { CUT: 1 } : {}), ...(heap ? { HEAP: 1 } : {}) }, uniforms: { ...U, uHeap: { value: heap }, uOpen: { value: new THREE.Vector2(...open) }, uSpec: { value: spec }, uWrap: { value: wrap }, uGrain: { value: grain }, uTrans: { value: trans }, uSat: { value: 1 }, uSway: { value: new THREE.Vector4(...(sway || [0, 0, 0, 0])) }, uTint: { value: new THREE.Color(tint || '#ffffff') }, uUp: { value: 0 }, uSnowK: { value: snow } },
    vertexShader: VS, fragmentShader: LIGHT + /* glsl */`
centroid varying vec3 vP,vL; centroid varying vec3 vN,vC; centroid varying float vA; uniform float uSpec,uWrap,uGrain,uTrans,uUp,uSnowK,uSat; uniform vec3 uTint; uniform vec2 uOpen;
void main(){
  if(vP.y<uClip) discard;
#ifdef CUT
  if(vP.x>uCutB.x&&vP.x<uCutB.y&&vP.z>uCutB.z&&vP.z<uCutB.w&&vP.y>uCutY.x&&vP.y<uCutY.y) discard;      // 地基的石头不伸进屋里
#endif
  vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; vec3 V=normalize(cameraPosition-vP);
  float dist=length(cameraPosition-vP);
  vec3 a=mix(vec3(dot(vC,vec3(.3,.5,.2))),vC,uSat)*uTint; float g=vnoise(vL.xy*vec2(38.,9.)+vL.z*31.)*.5+vnoise(vL.xz*24.)*.5; a*=mix(1.,.80+.40*g,uGrain*smoothstep(14.,2.,dist));
  a=snowy(a,vP,N,uSnowK*smoothstep(uOpen.x,uOpen.y,vA));
  float s=shadowAt(vP,N);
  vec3 c=lit(a,N,vP,vA*vA*.35+vA*.65,s*mix(1.,.55+.45*vA,.8),uWrap);
  vec3 hv=normalize(V+uSunDir); c+=uSunCol*pow(max(dot(N,hv),0.),42.)*uSpec*s;
  float fr=pow(1.-max(dot(N,V),0.),4.); c+=uSkyHor*fr*uSpec*.9*vA;
  c+=a*uSunCol*uTrans*pow(max(dot(-V,uSunDir),0.),2.)*(.4+.6*s);
  c+=a*uUp;
  gl_FragColor=vec4(fogged(c,vP),1.);
}` });
}

// 屋里的东西：光都是事先用光线追踪算好的，分三样存：灯（带颜色）、炉火、从玻璃进来的天光。
// 小东西存在每个顶点上；地板、墙、屋顶、桌面这些大平面存在一张贴图里（影子才细）。窗外天色一变，天光那一份跟着变。
// 材质的细节（木纹、灰泥、织纹、针织、圈圈绒……）是代码生成的一叠纹理，按每个顶点的材质号从三个方向贴上去。
export const LMN = 20, BODS = 6;      // BODS：屋里会动的（喜多、求求、阿鱼坐着的地方和脚、小克），脚下各有一团软影子
const V3 = n => Array.from({ length: n }, () => new THREE.Vector3()), V4 = n => Array.from({ length: n }, () => new THREE.Vector4());
export const ROOM = { uRoomAmb: { value: 1 }, uSatA: { value: .74 }, uSatL: { value: .78 }, uLtMid: { value: .35 }, uLtG: { value: .14 }, uAoK: { value: .45 }, uLampK: { value: 1 }, uFireK: { value: 1 }, uSkyK: { value: 1 }, uMainK: { value: 1 }, uMainG: { value: 1.7 }, uMainC: { value: new THREE.Vector3(1, .755, .50) }, uLt: { value: new THREE.Vector4(1, 1, 1, 1) }, uOut: { value: 0 }, uLtK: { value: 1.0 },
  uLm1: { value: null }, uLm2: { value: null }, uLmS: { value: new THREE.Vector4(1, 1, 1, 1) }, uLmC: { value: 0 }, uLmO: { value: V3(LMN) }, uLmU: { value: V3(LMN) }, uLmV: { value: V3(LMN) }, uLmN: { value: V4(LMN) }, uLmR: { value: V4(LMN) },
  uMats: { value: null }, uPics: { value: null }, uGlassW: { value: new THREE.Vector4(2.8, 15.2, 7.2, -8.2) }, uGab: { value: new THREE.Vector3(7.55, 4.75, 2.7) }, uFloorY: { value: 2.58 }, uFireP: { value: new THREE.Vector3(3.6, 3.1, -4.5) }, uRug: { value: new THREE.Vector4(5.8, 2.592, -4.45, 1.95) }, uBd: { value: V4(BODS) }, uBe: { value: V4(BODS) }, uPx: { value: 900 } };
for (const v of ROOM.uBd.value) v.set(0, 0, 0, 0);
export const bodyShadow = (i, x, y, z, yaw, len, wid, k) => { ROOM.uBd.value[i].set(x, y, z, k); ROOM.uBe.value[i].set(Math.cos(yaw), Math.sin(yaw), 1 / len, 1 / wid); };
const ROOM_FS = /* glsl */`
#define LMN ${LMN}
#define BODS ${BODS}
precision highp sampler2DArray;
uniform vec4 uBd[BODS],uBe[BODS];
centroid varying vec3 vP,vL; centroid varying vec3 vN,vC; centroid varying float vA,vM; centroid varying vec2 vSk; centroid varying vec4 vLt;   // centroid：边缘像素不往三角形外面推算，不然会冒出一颗颗孤零零的亮点
uniform float uPx,uUp,uRoomAmb,uLampK,uFireK,uSkyK,uOut,uLtK,uLeaf,uFloorY,uSatA,uSatL,uLtMid,uLtG,uAoK,uMainK,uMainG; uniform vec3 uTint,uFireP,uMainC; uniform vec4 uLt,uLmS; uniform vec4 uGlassW,uRug; uniform vec3 uGab;
uniform sampler2D uLm1,uLm2,uPics; uniform sampler2DArray uMats; uniform int uLmC;
uniform vec3 uLmO[LMN],uLmU[LMN],uLmV[LMN]; uniform vec4 uLmN[LMN],uLmR[LMN];
// 每种材质：一米里纹理铺几遍、起伏多深、明暗细节多重、反光多少、反光多聚、绒面的边光
//                          0光滑 1木头 2地板 3灰泥 4织物 5针织 6圈绒 7地毯 8皮   9铁   10釉  11石头 12叶  13藤   14铜  15纸
const float SC[16]=float[16](3.3,  2.3,  1.3,  .67,  6.2,  4.2,  2.3,  3.3,  3.3,  3.3,  2.0,  1.0,  5.0,  8.3,  5.0,  5.0);
const float KN[16]=float[16](0.,   .55,  .16, .34,  .90,  1.3,  1.5,  .85,  .80,  .45,  .12,  .90,  .30,  1.1,  .30,  .35);
const float KA[16]=float[16](0.,   .30,  .20, .15,  .45,  .65,  .85,  .55,  .60,  .35,  .08,  .70,  .25,  .70,  .25,  .25);
// 每种材质的底色再乘一下：圈圈绒的沙发太白，压一点才看得出明暗
const float MB[16]=float[16](1.,   1.,   1.,   .96,  1.,   1.,   .88,  1.,   .92,  1.,   1.,   1.,   1.,   1.,   1.,   1.);
const float SP[16]=float[16](.10,  .20,  .22,  .02,  0.,   0.,   0.,   0.,   .30,  .24,  .60,  .05,  .16,  .10,  .85,  .02);
const float SH[16]=float[16](30.,  26.,  34.,  8.,   8.,   8.,   8.,   8.,   18.,  14.,  70.,  10.,  16.,  14.,  40.,  8.);
const float SN[16]=float[16](0.,   0.,   0.,   0.,   .30,  .36,  .42,  .22,  .05,  0.,   0.,   0.,   .10,  0.,   0.,   .05);
float lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
// 客厅那张圆地毯的花样：直接按位置画，走多近都是清楚的。中心一朵团花，中间满地小菱格，外面三道边，最外一圈穗子
vec3 rugPattern(vec2 p){
  float R=uRug.w, rr=length(p), r=rr/R, th=atan(p.y,p.x), ar=fwidth(r)*1.3+1e-4;
  vec3 red=vec3(.215,.098,.082), rust=vec3(.300,.165,.110), navy=vec3(.066,.078,.110), cream=vec3(.470,.420,.325), gold=vec3(.360,.265,.140), moss=vec3(.160,.180,.125);
  #define RING(a,b) (smoothstep(a-ar,a+ar,r)*(1.-smoothstep(b-ar,b+ar,r)))
  // 中间的满地：对数极坐标下的菱格，越往外格子越大
  float K=44., a=th*K/6.2832, b=log(max(r,.02))*K/6.2832, row=floor(b), fa=fract(a+.5*mod(row,2.))-.5, fb=fract(b)-.5, d=abs(fa)+abs(fb), aw=fwidth(b)*1.4+1e-4;
  float hsh=hash12(vec2(floor(a+.5*mod(row,2.)),row)+3.);
  vec3 c=red; c=mix(c,rust,smoothstep(.44+aw,.44-aw,d)*.55);
  c=mix(c,hsh>.5?cream:navy,smoothstep(.27+aw,.27-aw,d)); c=mix(c,hsh>.5?navy:gold,smoothstep(.12+aw,.12-aw,d));
  // 团花
  float pk=abs(cos(th*8.)), pet=.205+.075*pow(pk,.7), pet2=.120+.055*pow(abs(sin(th*8.)),.8), pet3=.060+.030*pow(abs(cos(th*4.)),.8);
  vec3 m=navy; m=mix(m,gold,smoothstep(pet+.012+ar,pet+.012-ar,r)); m=mix(m,red,smoothstep(pet+ar,pet-ar,r)); m=mix(m,cream,smoothstep(pet*.80+ar,pet*.80-ar,r)*(1.-smoothstep(pet*.72-ar,pet*.72+ar,r))*0.+smoothstep(.165+ar,.165-ar,r)*step(.150,r)); m=mix(m,navy,smoothstep(pet2+.01+ar,pet2+.01-ar,r)); m=mix(m,rust,smoothstep(pet2+ar,pet2-ar,r)); m=mix(m,cream,smoothstep(pet3+.008+ar,pet3+.008-ar,r)); m=mix(m,navy,smoothstep(pet3+ar,pet3-ar,r)); m=mix(m,gold,smoothstep(.024+ar,.024-ar,r));
  c=mix(c,m,1.-smoothstep(.315-ar,.315+ar,r)); c=mix(c,cream,RING(.315,.335)); c=mix(c,navy,RING(.335,.350));
  // 内边：锯齿
  float K2=40., a2=fract(th*K2/6.2832), tri=abs(a2-.5)*2., v2=(r-.775)/.095, a2w=fwidth(v2)*1.6+1e-4;
  vec3 e=rust; e=mix(e,cream,smoothstep(.16+a2w,.16-a2w,abs(v2-(.18+.64*tri)))); e=mix(e,navy,smoothstep(.10+a2w,.10-a2w,length(vec2((a2-.5)*.9,v2-.30)))); e=mix(e,moss,smoothstep(.09+a2w,.09-a2w,length(vec2((fract(a2+.5)-.5)*.9,v2-.72))));
  c=mix(c,cream,RING(.745,.775)); c=mix(c,e,RING(.775,.870)); c=mix(c,cream,RING(.870,.885));
  // 外边：深蓝底，小金菱
  float K3=64., a3=fract(th*K3/6.2832)-.5, v3=(r-.925)/.04, d3=abs(a3)+abs(v3)*.5, a3w=fwidth(v3)*1.2+1e-4;
  vec3 o=navy; o=mix(o,gold,smoothstep(.30+a3w,.30-a3w,d3)); o=mix(o,red,smoothstep(.12+a3w,.12-a3w,d3));
  c=mix(c,o,RING(.885,.965)); c=mix(c,cream*(.82+.18*step(.5,fract(th*150./6.2832))),smoothstep(.965-ar,.965+ar,r));
  // 一个结一个结织出来的：每个结深浅差一点
  c*=.90+.20*hash12(floor(p*170.)+11.);
  return c;
}
void main(){
  // 从屋外看：屋里比外壳大，只露出外壳里面的那一块
  if(uOut>.5 && (vP.x<4.3||vP.x>13.7||vP.z<-5.7||vP.y>6.78-abs(vP.z+3.)*.775||(vP.z>-.27&&(vP.x<9.46||vP.x>10.46||vP.y>4.66)))) discard;      // 从外面看：只留小房子装得下的那一块，不许戳出外墙
  vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; vec3 V=normalize(cameraPosition-vP); float dC=length(cameraPosition-vP);
  int id=int(vM+.5), mid=id&15, gax=(id>>4)&3; float kn=KN[mid], ka=KA[mid], sn_=SN[mid], sc_=SC[mid]; bool felt=(id&63)==48, pic=(id&63)==63;
  if(felt){ kn=.74*clamp(1.-(dC-1.2)/5.,.25,1.); ka=.46; sn_=.85; sc_=10.5; }                       // 羊毛毡：纤维铺得密，边上一圈绒光
  vec3 a=vC*uTint, Nb=N; float det=0.;
  if(pic){ float ld=vC.b*16.+log2(max(dC,.05)/uPx)-.35+.5*log2(1./max(abs(dot(N,V)),.3)); vec3 t=textureLod(uPics,vC.xy,clamp(ld,0.,4.)).rgb; a=t*t*(.72+.28*t); }      // 远近按距离自己算：centroid 的导数在三角形边上不准，会画出一格一格的淡印子
  if(mid==7 && abs(vP.y-uRug.y)<.03 && length(vP.xz-uRug.xz)<uRug.w*1.02) a=rugPattern(vP.xz-uRug.xz)*clamp(1.-(dC-9.)/14.,.0,1.)+a*clamp((dC-9.)/14.,0.,1.);
  { float mx=max(a.r,max(a.g,a.b)), mn=min(a.r,min(a.g,a.b)), st=(mx-mn)/(mx+1e-4), k=smoothstep(.42,.85,st);       // 太鲜的颜色多收一些、压暗一点，木头和布的本色不动
    a=mix(vec3(lum(a)),a,uSatA*mix(1.,.66,k))*mix(1.,.86,k); }
  if(mid==2){
    // 地板：一条条木板，每块长短、深浅不一样，木纹各取各的一段；拼缝略微凹下去
    float bw=.142, row=floor(vP.z/bw), fz=fract(vP.z/bw), len=1.5+hash12(vec2(row,3.7))*1.1, off=hash12(vec2(row,91.3))*len, bx=(vP.x+off)/len, bi=floor(bx), fx=fract(bx);
    float bid=hash12(vec2(row*1.31+7.,bi*2.17+3.)); vec2 uvb=vec2(vP.x*SC[2]+bid*13.7,vP.z*SC[2]*1.15+bid*7.3);
    vec3 t=texture(uMats,vec3(uvb,2.)).rgb; det=t.b*2.-1.;
    float wz=max(.0012,fwidth(vP.z)*1.1), wx=max(.0012,fwidth(vP.x)*1.1), dz=min(fz,1.-fz)*bw, dx=min(fx,1.-fx)*len;
    float sz=smoothstep(0.,wz,dz), sx=smoothstep(0.,wx,dx), seam=sz*sx, fade=clamp(1.-dC/26.,0.,1.);
    a*=vec3(1.52,1.26,1.04)*(.95+.10*bid)*mix(vec3(1.),vec3(1.02,.995,.97),hash12(vec2(bi,row)+5.))*mix(1.,.80+.20*seam,fade);
    vec3 bev=vec3((fx<.5?1.:-1.)*(1.-sx),0.,(fz<.5?1.:-1.)*(1.-sz))*.12*fade;
    Nb=normalize(N+vec3(t.r*2.-1.,0.,t.g*2.-1.)*kn*N.y+bev*N.y);
  } else if((id&64)!=0){
    // 顶板和阁楼的地板：一条条企口木板，顺着屋檐的方向铺；每块深浅、木纹不一样，中间一道细细的 V 槽，远了就淡下去，不闪
    float flat_=step(.92,abs(N.y)), sn=max(sqrt(max(1.-N.y*N.y,0.)),.2); bool ew=flat_>.5||abs(N.z)>=abs(N.x);
    float al=ew?vP.x:vP.z, ac=flat_>.5?vP.z:vP.y/sn; vec3 Ta=ew?vec3(1.,0.,0.):vec3(0.,0.,1.), Tc=normalize(cross(N,Ta)); if(flat_<.5&&Tc.y<0.) Tc=-Tc;
    float bw=.165, row=floor(ac/bw), fz=fract(ac/bw), len=2.6+hash12(vec2(row,8.7))*1.8, off=hash12(vec2(row,41.3))*len, bx=(al+off)/len, bi=floor(bx), fx=fract(bx), bid=hash12(vec2(row*1.17+3.,bi*2.71+9.));
    vec3 t=texture(uMats,vec3(al*SC[1]*.55+bid*11.3,ac*SC[1]*.8+bid*5.9,1.)).rgb; det=t.b*2.-1.;
    float fc=fwidth(ac)+1e-4, fa_=fwidth(al)+1e-4, dz=min(fz,1.-fz)*bw, dx=min(fx,1.-fx)*len, wz=max(.0055,fc*.9), wx=max(.0025,fa_*.9);
    float gz=(1.-smoothstep(wz*.35,wz,dz))*min(1.,.0055/wz), gx=(1.-smoothstep(wx*.35,wx,dx))*min(1.,.0025/wx);
    a*=(.84+.32*bid)*mix(vec3(1.05,.98,.94),vec3(.96,1.01,1.03),hash12(vec2(bi,row)+5.))*(1.-.62*gz)*(1.-.5*gx);
    Nb=normalize(N+(Ta*(t.r*2.-1.)+Tc*(t.g*2.-1.))*kn*.8+Tc*(fz<.5?1.:-1.)*gz*.5);
  } else if(kn>0.||ka>0.){
    // 从三个方向贴；木纹顺着这件东西的长边
    float sc=sc_, ly=float(mid); vec3 w=pow(abs(N),vec3(6.)); w/=w.x+w.y+w.z;
    vec2 ux=gax==1?vP.yz:vP.zy, uy=gax==2?vP.zx:vP.xz, uz=gax==1?vP.yx:vP.xy;
    vec3 tx=texture(uMats,vec3(ux*sc,ly)).rgb, ty=texture(uMats,vec3(uy*sc,ly)).rgb, tz=texture(uMats,vec3(uz*sc,ly)).rgb;
    det=dot(vec3(tx.b,ty.b,tz.b),w)*2.-1.; vec2 nx=tx.rg*2.-1., ny=ty.rg*2.-1., nz=tz.rg*2.-1.;
    vec3 d=w.x*(gax==1?vec3(0.,nx.x,nx.y):vec3(0.,nx.y,nx.x))+w.y*(gax==2?vec3(ny.y,0.,ny.x):vec3(ny.x,0.,ny.y))+w.z*(gax==1?vec3(nz.y,nz.x,0.):vec3(nz.x,nz.y,0.));
    if(mid==1){ float pt=smoothstep(.008,.035,vC.g-vC.r); d*=mix(1.,.32,pt); det*=mix(1.,.28,pt); }      // 刷了绿漆的木头：木纹只隐隐看得见
    Nb=normalize(N+d*kn);
  }
  a*=(1.+ka*det)*MB[mid];
  // 光：先看是不是落在记了贴图的大平面上，不是就用顶点上存的
  vec3 Ll=vLt.rgb*uLt.x; float Lf=vLt.a*uLt.y, Ls=vSk.x*uLt.z, Lm=vSk.y*uLt.w;
  for(int i=0;i<LMN;i++){ if(i>=uLmC) break; vec3 d=vP-uLmO[i]; float h=dot(d,uLmN[i].xyz);
    if(h>.0012||h<-uLmN[i].w||dot(N,uLmN[i].xyz)<.7) continue;
    float s=dot(d,uLmU[i]), t=dot(d,uLmV[i]); if(s<0.||s>1.||t<0.||t>1.) continue;
    vec2 uv=uLmR[i].xy+vec2(s,t)*uLmR[i].zw; vec3 p=textureLod(uLm1,uv,0.).rgb, q=textureLod(uLm2,uv,0.).rgb;
    Ll=p*p*uLmS.x; Lf=q.r*q.r*uLmS.y; Ls=q.g*q.g*uLmS.z; Lm=q.b*q.b*uLmS.w; break; }
  Ll=mix(vec3(lum(Ll)),Ll,uSatL); Ll*=pow(lum(Ll)/uLtMid+1e-4,uLtG);                 // 灯下更亮、远处更暗：把明暗拉开
  float mk=uMainK*uMainG; Ll=Ll*uLampK+uMainC*Lm*mk;                                   // 小灯（台灯、串灯、吊灯）加上主灯（梁上的射灯，开关管）
  // 纹理的起伏要显出来，得知道光大致从哪边来：最近几盏灯、朝湖的玻璃、炉火
  vec3 Dl=vec3(0.,.12,0.), spec=vec3(0.); float nv=max(dot(Nb,V),0.), sp=felt?0.:SP[mid], sh=SH[mid];
  { float nw=length(fwidth(vN)); float kr=clamp(1.-nw*2.6,0.,1.); sp*=kr*kr; sh=mix(6.,sh,kr); }                       // 细小的棱角在屏幕上不到一个像素：反光收掉，不然是一颗颗乱闪的亮点
  for(int i=0;i<LAMPS;i++){ if(uLampC[i].w<=0.) continue; vec3 d=uLampP[i].xyz-vP; float L2=dot(d,d); vec3 l=d*inversesqrt(L2+1e-4); float wgt=1./(1.+L2*L2*.2); Dl+=l*wgt;
    vec3 hv=normalize(l+V); spec+=uLampC[i].rgb*pow(max(dot(Nb,hv),0.),sh)*max(dot(Nb,l),0.)/(1.+L2*.6); }
  Dl+=vec3(0.,1.4,0.)*clamp(Lm*mk*5.,0.,1.); Dl=normalize(Dl); vec3 Ds=normalize(vec3(0.,.55,-1.)), Df=normalize(uFireP-vP);
  float bl=clamp((dot(Nb,Dl)+1.25)/(dot(N,Dl)+1.25),.4,1.7), bs=clamp((dot(Nb,Ds)+1.25)/(dot(N,Ds)+1.25),.4,1.7), bf=clamp((dot(Nb,Df)+1.25)/(dot(N,Df)+1.25),.4,1.7);
  float ao=vA*vA*.4+vA*.6, fl=.86+.2*vnoise(vec2(uTime*5.3,1.7))+.1*vnoise(vec2(uTime*13.,7.3));
  vec3 skyc=(uSkyUp*.62+uSkyHor*.70)*uSkyK, firec=vec3(1.,.50,.20)*uFireK*fl;
  vec3 irr=Ll*uLtK*bl+firec*Lf*uLtK*bf+skyc*Ls*bs;
  irr+=(vec3(.95,.62,.38)*.012*uLampK+uMainC*.022*mk+skyc*.02)*ao*uRoomAmb;
  irr*=1.-uAoK*(1.-ao);
  if(N.y>.3&&uOut<.5){ float sd=1.; for(int i=0;i<BODS;i++){ if(uBd[i].w<=0.) continue; vec3 d=vP-uBd[i].xyz; if(abs(d.y)>.16) continue;      // 猫狗和人在屋里走，脚下跟着一团软影子，才像踩在地上
      vec2 q=vec2(d.x*uBe[i].y+d.z*uBe[i].x,d.x*uBe[i].x-d.z*uBe[i].y)*uBe[i].zw; float r2=dot(q,q), fy=uBd[i].w*exp(-d.y*d.y*160.); sd*=(1.-fy*.62*exp(-r2*.55))*(1.-fy*.72*exp(-r2*2.4)); } irr*=sd; Ll*=sd; }
  vec3 c=a*irr;
  // 玻璃外面的平台和雪：和屋外别的东西一样受天光、日光，再加上从屋里漏出去的灯光和火光
  if(vP.z<uGlassW.w-.012){ float s=shadowAt(vP,N), nl=clamp((dot(N,uSunDir)+.35)/1.35,0.,1.), gr=vnoise(vP.xz*9.)*.5+vnoise(vP.xz*43.)*.5;
    a*=.94+.09*gr; c=a*(uSunCol*nl*s+skyAmb(N)*(.55+.45*ao))+a*(Ll*uLtK*1.25+firec*Lf*uLtK); }
  c+=a*irr*sn_*pow(1.-nv,2.5)*1.5;                                   // 绒面：边上泛一圈柔光
  c+=a*Ll*uLtK*uLeaf*.25;                                         // 叶子透一点光
  // 灯跟前的东西别亮成一团白光：越亮收得越多，颜色和花纹留得住
  if(vP.z>uGlassW.w-.012){ float m=max(c.r,max(c.g,c.b)); if(m>.66) c*=(.66+.34*(1.-exp(-(m-.66)/.34)))/m; }
  // 反光：灯在漆面上的亮点，和落地玻璃映在地板、桌面上的一片天光
  float fr=.04+.96*pow(1.-nv,5.), occ=clamp(lum(Ll)*6.,0.,1.);
  c+=min(spec*sp*(sh+8.)*.02*uLampK*occ*(.35+.65*ao),vec3(.9));
  vec3 R=reflect(-V,Nb);
  if(sp>.03&&R.z<-.03){ float t=(uGlassW.w-vP.z)/R.z; vec3 H=vP+R*t; float b=max(t*(1.6/sh+.012),.03), gt=uGlassW.z+max(0.,1.-abs(H.x-uGab.x)/uGab.y)*uGab.z;   // 窗顶是尖的
    float m=smoothstep(uGlassW.x-b,uGlassW.x+b,H.x)*smoothstep(uGlassW.y+b,uGlassW.y-b,H.x)*smoothstep(uFloorY-b,uFloorY+b,H.y)*smoothstep(gt+b*2.,gt-b,H.y);
    vec3 rc=mix(uSkyHor*.85,uSkyUp,smoothstep(uFloorY+.8,uGlassW.z,H.y))*uSkyK; c+=rc*m*fr*sp*clamp(Ls*5.+.15,0.,1.); }
  // 金属和釉面：映出一圈屋子。头顶的灯和木顶、四面的暖墙、脚下的暗地板，朝湖那面是天光
  if(mid==14||mid==10){ float ry=R.y, wall=smoothstep(-.42,.10,ry), lampb=smoothstep(.20,.40,ry)*(1.-smoothstep(.55,.80,ry)), st=.5+.5*sin(atan(R.z,R.x)*5.+vP.x*2.+vP.z);
    float win=smoothstep(.12,.50,-R.z)*smoothstep(-.26,-.04,ry)*(1.-smoothstep(.50,.78,ry));
    vec3 li=irr*(.55+.45*ao), env=li*(.10+.55*wall+1.75*lampb*(.35+.65*st*st))+skyc*win*(.25+1.6*Ls)*(.4+.6*ao);
    if(mid==14) c=c*.20+pow(a,vec3(.82))*env*1.12; else c+=env*(.035+.75*pow(1.-nv,4.)); }
  if(uOut>.5){ float s=shadowAt(vP,N); c+=a*uSunCol*clamp((dot(N,uSunDir)+.12)/1.12,0.,1.)*s*1.05; }
  c+=a*uUp;
  gl_FragColor=vec4(fogged(c,vP),1.);
}`;
export function roomMaterial({ side = THREE.FrontSide, tint = null, leaf = 0 } = {}) {
  return new THREE.ShaderMaterial({ side, defines: { LT: 1 }, uniforms: { ...U, ...ROOM, uTint: { value: new THREE.Color(tint || '#ffffff') }, uUp: { value: 0 }, uLeaf: { value: leaf } }, vertexShader: VS, fragmentShader: LIGHT + ROOM_FS });
}
// 阁楼的小天窗：看得出是一块玻璃。斜着看映一点天光，四角结着霜，下沿积一条雪；化雪的季节就只剩玻璃
export function skylightMaterial() {
  return new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, uniforms: { ...U, uOut: ROOM.uOut, uLampK: ROOM.uLampK },
    vertexShader: `centroid varying vec2 vU; centroid varying vec3 vP,vN; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: LIGHT + /* glsl */`centroid varying vec2 vU; centroid varying vec3 vP,vN; uniform float uOut,uLampK;
void main(){ if(uOut>.5) discard; vec3 N=normalize(vN), V=normalize(cameraPosition-vP); if(dot(N,V)<0.) N=-N; float nv=max(dot(N,V),0.), fr=.04+.96*pow(1.-nv,5.);
  vec2 e=min(vU,1.-vU); float ed=min(e.x,e.y), cr=length(max(vec2(.34)-e,0.)), n=fbm(vU*vec2(9.,8.))*.6+fbm(vU*31.)*.4;
  float frost=smoothstep(.10,.40,cr+(n-.5)*.34)*.62+smoothstep(.055,.0,ed+(n-.5)*.03)*.45;
  float pile=smoothstep(.015,-.015,vU.y-(.13+.05*sin(vU.x*5.+1.)+.045*(vnoise(vec2(vU.x*7.,2.))-.5)));      // 下沿积的雪
  float w=clamp(frost+pile,0.,1.)*uSnow; vec3 day=uSkyHor*.75+uSkyUp*.35, ice=day*1.05+vec3(.95,.62,.36)*.05*uLampK;
  vec3 c=mix(day*.55+vec3(.95,.62,.36)*.03*uLampK,ice,w); float a=max(w*.92,.09+.5*fr); gl_FragColor=vec4(c,a); }` });
}
// 落地玻璃和玻璃屋顶：平时几乎看不见，只在斜着看的时候映出一点屋里的暖光和灯的亮点；天越黑映得越清楚
export function glassMaterial() {
  return new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { ...U, uLampK: ROOM.uLampK, uOut: ROOM.uOut },
    vertexShader: `centroid varying vec3 vP,vN; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: LIGHT + /* glsl */`centroid varying vec3 vP,vN; uniform float uLampK,uOut;
void main(){ if(uOut>.5) discard; vec3 N=normalize(vN), V=normalize(cameraPosition-vP); if(dot(N,V)<0.) N=-N; float nv=max(dot(N,V),0.), fr=.04+.96*pow(1.-nv,5.);
  float dark=clamp(1.-dot(uSkyHor+uSkyUp,vec3(.33))*1.6,0.,1.);                       // 外面越黑，玻璃越像镜子
  vec3 c=vec3(.95,.60,.34)*.018*fr*uLampK*dark;                                       // 只在很斜的角度留一点点暖色的反光；不映灯影，窗外要看得清楚
  gl_FragColor=vec4(c,.012*fr); }` });
}
// 炉门里的火：底下一床红炭，火苗一条条往上窜；玻璃四角熏黑
export function fireMaterial() {
  return new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...U, uGlowK: GLOW, uFireP: ROOM.uFireP, uK: { value: 1 } },
    vertexShader: `centroid varying vec3 vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: LIGHT + /* glsl */`centroid varying vec3 vP; uniform float uGlowK,uK; uniform vec3 uFireP;
void main(){ if(vP.y<uClip) discard; float y=(vP.y-(uFireP.y-.22))/.45, z=(vP.z-uFireP.z)/.215, t=uTime;
  float n=fbm(vec2(z*2.4,y*2.2-t*1.5)), n2=vnoise(vec2(z*6.+n*3.,y*5.-t*3.4)), n3=vnoise(vec2(z*13.,y*9.-t*5.5));
  float h=1.02-y*1.42+(n-.5)*1.05+(n2-.5)*.42+(n3-.5)*.14-z*z*.30;                 // 火苗有多旺：下面旺，往上被噪声撕成一条条
  vec3 soot=vec3(.022,.012,.008), deep=vec3(.50,.07,.008), mid=vec3(1.,.36,.05), hot=vec3(1.,.78,.36);
  vec3 c=mix(soot,deep,smoothstep(.10,.42,h)); c=mix(c,mid,smoothstep(.38,.70,h)); c=mix(c,hot,smoothstep(.72,1.05,h));
  float bed=smoothstep(.24,.02,y)*(.55+.45*vnoise(vec2(z*17.,t*1.3+y*30.)));       // 炭床，一粒一粒明暗
  c+=vec3(1.,.30,.04)*bed*.9;
  vec2 e=vec2(abs(z),abs(y-.5)*2.); c*=1.-.75*smoothstep(.62,1.02,max(e.x,e.y));   // 玻璃边上熏黑
  float fl=.86+.2*vnoise(vec2(t*5.3,1.7))+.1*vnoise(vec2(t*13.,7.3));
  gl_FragColor=vec4(c*2.2*uK*uGlowK*fl,1.); }` });
}
export const GLOW = { value: 1 };
export function glowMaterial(k = 5, flick = 0, inside = 0) {      // inside：屋里自己的灯；屋外的灯泡不伸进大屋里
  return new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...U, uGlowK: GLOW, uK: { value: k }, uF: { value: flick }, uA: { value: 1 }, uIn: { value: inside }, uOut: ROOM.uOut },
    vertexShader: `attribute vec4 color; centroid varying vec3 vP,vC,vN; void main(){ vC=color.rgb; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: LIGHT + `centroid varying vec3 vP,vC,vN; uniform float uGlowK,uK,uF,uA,uIn,uOut; void main(){ if(vP.y<uClip) discard; if(uIn>.5&&uOut>.5&&(vP.x<4.4||vP.x>13.6||vP.z<-5.65||vP.z>-.3||vP.y>4.7)) discard; if(uIn<.5&&vP.x>uCutB.x&&vP.x<uCutB.y&&vP.z>uCutB.z&&vP.z<uCutB.w&&vP.y>uCutY.x&&vP.y<uCutY.y&&uCutY.y>5.) discard; float f=1.+uF*(vnoise(vec2(uTime*7.,vP.x*9.+vP.z*7.))-.5);
  vec3 V=normalize(cameraPosition-vP); float s=shadowAt(vP,normalize(vN)); vec3 base=vC*vC*(uSkyHor*.35+uSunCol*.10*s); vec3 c=base+vC*vC*uK*uGlowK*f*mix(.45,1.,pow(abs(dot(normalize(vN),V)),1.4)); c+=uSkyHor*pow(1.-abs(dot(normalize(vN),V)),4.)*.3; gl_FragColor=vec4(fogged(c,vP),uA); }` });
}
export const depthMat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: `#include <skinning_pars_vertex>
void main(){ vec3 transformed=position; vec3 objectNormal=normal;
#include <skinbase_vertex>
#include <skinning_vertex>
gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(transformed,1.); }`, fragmentShader: `void main(){ gl_FragColor=vec4(1.); }` });

export async function loadProps(url) {
  const [js, buf] = await Promise.all([fetch(url + '.json').then(r => r.json()), getBin(url + '.bin')]);
  const out = {}; for (const p of js) {
    const g = new THREE.BufferGeometry(); let o = p.o; const n = p.v, pos = new Uint16Array(buf, o, n * 4), P = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { P[i * 3] = pos[i * 4] / 65535 * p.sz[0] + p.lo[0]; P[i * 3 + 1] = pos[i * 4 + 1] / 65535 * p.sz[1] + p.lo[1]; P[i * 3 + 2] = pos[i * 4 + 2] / 65535 * p.sz[2] + p.lo[2]; }
    o += n * 8; const N = new Int8Array(buf, o, n * 4), N3 = new Float32Array(n * 3); for (let i = 0; i < n; i++) { N3[i * 3] = N[i * 4] / 127; N3[i * 3 + 1] = N[i * 4 + 1] / 127; N3[i * 3 + 2] = N[i * 4 + 2] / 127; } o += n * 4;
    if (p.lt) { const SK = new Float32Array(n * 2), MT = new Float32Array(n); for (let i = 0; i < n; i++) { const w = pos[i * 4 + 3]; SK[i * 2] = (w >> 8) / 255; SK[i * 2 + 1] = (w & 255) / 255; MT[i] = N[i * 4 + 3]; } g.setAttribute('sk', new THREE.BufferAttribute(SK, 2)); g.setAttribute('mt', new THREE.BufferAttribute(MT, 1)); }
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N3, 3)); g.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(buf, o, n * 4), 4, true)); o += n * 4;
    if (p.lt) { g.setAttribute('lt', new THREE.BufferAttribute(new Uint8Array(buf, o, n * 4), 4, true)); o += n * 4; }
    g.setIndex(new THREE.BufferAttribute(p.b ? new Uint32Array(buf.slice(o, o + p.f * 12)) : new Uint16Array(buf.slice(o, o + p.f * 6)), 1));
    const m = new THREE.Mesh(g); m.name = p.n; m.userData = p; m.position.set(...p.p); out[p.n] = m;
  }
  return out;
}
export function cast(m, { shadow = true, refl = true } = {}) { m.traverse(o => { if (o.isMesh) { if (refl) o.layers.enable(1); if (shadow) o.layers.enable(2); } }); return m; }
// 不会动的东西并成一个，少画几次
export function merge(list, mat) {
  let nv = 0, ni = 0; list.forEach(m => { nv += m.geometry.attributes.position.count; ni += m.geometry.index.count; });
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), C = new Uint8Array(nv * 4), I = new Uint32Array(ni); let v = 0, k = 0;
  for (const m of list) { const g = m.geometry, p = g.attributes.position, n = g.attributes.normal, c = g.attributes.color, ix = g.index; m.updateMatrixWorld();
    const q = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(m.matrixWorld);
    for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).toArray(P, (v + i) * 3); q.fromBufferAttribute(n, i).applyMatrix3(nm).normalize().toArray(N, (v + i) * 3); }
    C.set(c.array.subarray(0, p.count * 4), v * 4); for (let i = 0; i < ix.count; i++) I[k + i] = ix.array[i] + v; v += p.count; k += ix.count; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 4, true)); g.setIndex(new THREE.BufferAttribute(I, 1)); return new THREE.Mesh(g, mat);
}
