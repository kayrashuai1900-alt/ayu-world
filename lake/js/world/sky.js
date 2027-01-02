// 天：颜色、云、星星、极光、太阳和月亮
import * as THREE from '../../vendor/three.module.js';
import { U, LIGHT } from './glsl.js';
import { S } from './time.js';

export function makeSky() {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: true,
    uniforms: { ...U, ...S },
    vertexShader: `varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,
    fragmentShader: LIGHT + /* glsl */`
varying vec3 vD;
uniform vec3 uZen,uMid,uLow,uEdge,uHalo,uCl,uCd,uDisc,uMoonDir; uniform float uCa,uStar,uAur,uMoon,uOver;
float stars(vec3 d, float den, float sz){
  vec3 a=abs(d); vec2 uv; float f;                       // 贴在一个方盒子上，不会在头顶挤成一团
  if(a.y>a.x&&a.y>a.z){uv=d.xz/a.y;f=1.;}else if(a.x>a.z){uv=d.yz/a.x;f=2.;}else{uv=d.xy/a.z;f=3.;}
  uv=uv*den+f*37.; vec2 i=floor(uv),g=fract(uv)-.5; vec2 h=hash22(i+f*11.);
  if(h.x<.82) return 0.;
  vec2 o=(hash22(i+3.1)-.5)*.7; float r=length(g-o);
  float tw=.72+.28*sin(uTime*(1.2+h.y*3.)+h.y*40.);
  return smoothstep(sz*(.6+h.y),0.,r)*tw*(h.x-.80)*5.;
}
void main(){
  vec3 d=normalize(vD); float y=d.y;
  float az=dot(normalize(d.xz+1e-5),normalize(uDisc.xz+1e-5))*.5+.5;
  float yy=max(y,0.);
  vec3 c=mix(uLow,uMid,smoothstep(.015,.23,yy)); c=mix(c,uZen,smoothstep(.12,.68,yy));
  c=mix(c,uEdge,exp(-yy*9.5)*pow(az,2.2)*.85);
  c=mix(c,uFogCol,exp(-yy*24.)*.55);
  float sd=max(dot(d,uDisc),0.);
  c+=uHalo*(pow(sd,6.)*.10+pow(sd,38.)*.26+pow(sd,420.)*.75);
  // 云：贴着天边的长条，和高处几缕
  if(y>.0){
    vec2 p=d.xz/(y+.17);
    float w=fbm(p*vec2(1.05,1.5)+vec2(uTime*.0035,4.));
    float n=fbm(p*vec2(.62,2.2)*1.25+vec2(uTime*.005,0.)+w*1.35);
    float n2=fbm(p*vec2(.62,2.2)*1.25+vec2(uTime*.005,0.)+w*1.35+uDisc.xz*.10);
    float k=smoothstep(.47,.80,n)*smoothstep(.01,.11,y)*smoothstep(1.,.28,y);
    float lit=clamp((n-n2)*5.+.52,0.,1.);
    vec3 cc=mix(uCd,uCl,lit); cc+=uHalo*pow(sd,8.)*.55;
    c=mix(c,cc,k*uCa*1.25);
    float e=fbm(vec2(atan(d.x,-d.z)*5.5+uTime*.002,y*34.+2.)); float band=smoothstep(.50,.72,e)*smoothstep(.02,.055,y)*smoothstep(.24,.08,y)*smoothstep(3.10,2.60,abs(atan(d.x,-d.z)));
    c=mix(c,mix(uCd,uCl,az)+uHalo*pow(sd,10.)*.4,band*uCa*.75);
  }
  // 太阳
  float disc=smoothstep(.99982,.99991,dot(d,uDisc)); c+=uHalo*disc*9.*smoothstep(-.03,.0,uDisc.y);
  // 星星
  if(uStar>.01&&y>-.05){
    float s=stars(d,120.,.10)*1.5+stars(d.zxy,64.,.075)*2.6;
    float mw=pow(max(0.,1.-abs(dot(d,normalize(vec3(.62,.38,.55)))*2.6)),2.); s+=stars(d.yzx,210.,.13)*mw*1.6;
    c+=vec3(.86,.92,1.1)*s*uStar*smoothstep(.0,.16,y);
    c+=vec3(.10,.13,.24)*mw*uStar*fbm(d.xz*6.+d.y*4.)*.55;
  }
  // 极光：几道竖着的帘子
  if(uAur>.01&&y>.02){
    vec3 a=vec3(0.); float ang=atan(d.x,-d.z);
    for(int i=0;i<3;i++){
      float fi=float(i);
      float u=ang*(1.5+fi*.35)+fi*2.1+.35*sin(ang*2.7+uTime*.05+fi)+.12*sin(ang*7.+uTime*.11);
      float base=.13+.055*fi+.055*sin(u*2.1+uTime*.06)+.03*sin(u*5.3-uTime*.09);
      float ray=.55+.45*vnoise(vec2(u*26.+uTime*.25,fi*9.)); ray*=.6+.6*vnoise(vec2(u*7.-uTime*.12,fi*5.));
      float h=(y-base); float v=smoothstep(0.,.022,h)*exp(-max(h,0.)*(6.4-fi));
      float m=smoothstep(.42,.78,vnoise(vec2(u*1.35+uTime*.03,fi*3.7+uTime*.012)));
      vec3 cl=mix(vec3(.20,.78,.48),vec3(.36,.34,.80),smoothstep(.04,.36,h));
      a+=cl*v*ray*m;
    }
    c+=a*uAur*.34*smoothstep(3.10,2.35,abs(ang));      // 正南是角度的接缝，极光在那一段收住
  }
  // 躺在阁楼床上往上看：极光正好漫过头顶，两道弯弯的光带，光丝朝着天顶
  if(uOver*uAur>.01&&y>.2){
    vec2 q=d.xz/y; vec3 a=vec3(0.);
    for(int i=0;i<2;i++){
      float fi=float(i), u=q.x*(1.05+fi*.3)+fi*3.1+.22*sin(q.x*2.3+uTime*.06+fi);
      float e0=-(1.18-.62*fi)+.30*sin(u*1.6+uTime*.075+fi*1.7)+.10*sin(u*4.1-uTime*.12), h=q.y-e0;
      float ray=.50+.50*vnoise(vec2((q.x-q.y*.10)*17.+uTime*.30,fi*9.)); ray*=.55+.60*vnoise(vec2(q.x*5.-uTime*.16,fi*5.+uTime*.05));
      float v=smoothstep(-.03,.07,h)*exp(-max(h,0.)*(2.7-fi*.5));
      a+=mix(vec3(.20,.80,.50),vec3(.42,.34,.82),smoothstep(.10,.85,h))*v*ray*(.72+.4*vnoise(vec2(u*1.1+uTime*.04,fi*3.)));
    }
    c+=a*uAur*uOver*.62*smoothstep(.2,.42,y);
  }
  // 月亮
  if(uMoon>.01){ float md=dot(d,uMoonDir); c+=vec3(.95,.97,1.)*smoothstep(.99990,.99994,md)*2.2*uMoon+vec3(.42,.52,.80)*(pow(max(md,0.),160.)*.30+pow(max(md,0.),14.)*.07)*uMoon; }
  if(y<0.) c=mix(c,uFogCol,smoothstep(0.,-.02,y));
  gl_FragColor=vec4(c,1.);
}` });
  const s = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), m);
  s.frustumCulled = false; s.renderOrder = -10; s.name = 'sky'; s.layers.enable(1);
  return s;
}
