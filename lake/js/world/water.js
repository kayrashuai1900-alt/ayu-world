// 湖：把天、山、屋子、灯都倒映在里面
import * as THREE from '../../vendor/three.module.js';
import { U, LIGHT } from './glsl.js';
import { T } from './ground.js';

export function makeWater() {
  const u = { ...U, uRefl: { value: null }, uReflM: { value: new THREE.Matrix4() }, uH: { value: T.htex }, uCalm: { value: 1 },
    uRing: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, -99, 0)) } };     // 水圈：x z 开始时间 强度
  const m = new THREE.ShaderMaterial({ uniforms: u,
    vertexShader: `varying vec3 vP; void main(){ vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: LIGHT + /* glsl */`
uniform sampler2D uRefl,uH; uniform mat4 uReflM; uniform float uCalm; uniform vec4 uRing[6]; varying vec3 vP;
vec2 grad(vec2 p){ float e=.06; float a=vnoise(p); return vec2(vnoise(p+vec2(e,0.))-a,vnoise(p+vec2(0.,e))-a)/e; }
void main(){
  vec3 V=cameraPosition-vP; float L=length(V); V/=L; vec2 p=vP.xz;
  float far=smoothstep(12.,260.,L);
  vec2 uv=p/260.+.5; float dep=8.; if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.) dep=-texture(uH,uv).r;
  float gust=.35+.9*smoothstep(.35,.75,vnoise(p*.035+uTime*.03));
  vec2 n=grad(p*vec2(.55,.9)+vec2(uTime*.16,uTime*.10))*.055+grad(p*vec2(1.7,2.6)-vec2(uTime*.22,uTime*.34))*.030*(1.-far);
  n+=grad(p*vec2(5.2,7.)+vec2(uTime*.5,-uTime*.6))*.012*smoothstep(30.,3.,L);
  n*=uCalm*gust*mix(1.,.42,far);
  for(int i=0;i<6;i++){ float t=uTime-uRing[i].z; if(t<0.||t>5.) continue; vec2 d=p-uRing[i].xy; float r=length(d); float w=exp(-pow((r-t*1.15)*3.4,2.))*exp(-t*.9)*uRing[i].w; n+=d/(r+.01)*sin((r-t*1.15)*17.)*w*.30; }
  vec3 N=normalize(vec3(-n.x,1.,-n.y));
  float F=.022+.978*pow(1.-max(dot(N,V),0.),5.);
  vec4 q=uReflM*vec4(vP.x-n.x*min(L,46.)*.55,0.,vP.z-n.y*min(L,46.)*1.6,1.); vec2 ru=q.xy/q.w;
  vec3 R=texture(uRefl,clamp(ru,.002,.998)).rgb;
  if(far>.5){ vec2 e=vec2(0.,1.6/float(textureSize(uRefl,0).y)); R=min(R,min(texture(uRefl,clamp(ru+e,.002,.998)).rgb,texture(uRefl,clamp(ru-e,.002,.998)).rgb)); }      // 对岸水边那一行会取到山脚底下的天，亮成一道细线：取上下最暗的
  // 水底：岸边看得见石子，深处是湖的颜色
  float k=1.-exp(-max(dep,0.)*1.15);
  vec2 bp=p+n*1.4; float st=vnoise(bp*4.)*.6+vnoise(bp*11.)*.4;
  vec3 bed=mix(vec3(.10,.105,.10),vec3(.27,.26,.23),st)*mix(1.,.55,clamp(dep*.8,0.,1.));
  vec3 deep=mix(vec3(.020,.052,.072),vec3(.028,.075,.085),vnoise(p*.02));
  float s=shadowAt(vec3(vP.x,.0,vP.z),vec3(0.,1.,0.));
  vec3 day=uSkyUp*.9+uSunCol*max(uSunDir.y,0.)*s*1.2;
  vec3 body=mix(bed*vec3(.72,.92,.95),deep*1.6,k)*day;
  body+=lampLight(vP,vec3(0.,1.,0.),.3)*bed*(1.-k)*.6;
  vec3 c=mix(body,R,clamp(F*1.12+.05,0.,1.));
  // 太阳落在水上的一条路
  vec3 hv=normalize(V+uSunDir); float sp=pow(max(dot(N,hv),0.),mix(900.,190.,far));
  float gl=step(.55,hash12(floor(p*vec2(7.,11.))+floor(uTime*5.)))*.7+.3;
  c+=uSunCol*sp*(1.6+3.2*gl)*s*smoothstep(-.02,.02,uSunDir.y);
  // 岸线
  float edge=smoothstep(.10,.0,dep+(vnoise(p*2.1+uTime*.25)-.5)*.10); c=mix(c,uSkyHor*.55+uSunCol*.05*s,edge*.30);
  gl_FragColor=vec4(fogged(c,vP),1.);
}` });
  const g = new THREE.PlaneGeometry(1, 1, 1, 1).rotateX(-Math.PI / 2);
  const w = new THREE.Mesh(g, m); w.scale.set(5000, 1, 5000); w.frustumCulled = false; w.name = 'water'; w.renderOrder = 2;
  let ri = 0; w.ring = (x, z, s = 1) => { u.uRing.value[ri].set(x, z, U.uTime.value, s); ri = (ri + 1) % 6; };
  return w;
}
// 从水面底下往上看的那台相机
const vp = new THREE.Vector3(), lt = new THREE.Vector3(), rot = new THREE.Matrix4();
export function mirror(cam, out, M) {
  vp.setFromMatrixPosition(cam.matrixWorld); rot.extractRotation(cam.matrixWorld);
  lt.set(0, 0, -1).applyMatrix4(rot); const up = new THREE.Vector3(0, 1, 0).applyMatrix4(rot);
  out.position.set(vp.x, -vp.y, vp.z); out.up.set(up.x, -up.y, up.z).negate();
  // 镜像后左右是反的，用投影矩阵再翻回来
  out.lookAt(vp.x + lt.x, -vp.y - lt.y, vp.z + lt.z); out.updateMatrixWorld();
  out.projectionMatrix.copy(cam.projectionMatrix); out.projectionMatrixInverse.copy(cam.projectionMatrixInverse); out.near = cam.near; out.far = cam.far;
  M.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(out.projectionMatrix).multiply(out.matrixWorldInverse);
}
