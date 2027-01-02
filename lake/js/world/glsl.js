// 全站共用的一套光：太阳（或月亮）、天光、屋子里漏出来的灯、远处的雾。
// 草、地、屋、人用同一套，天色一变，所有东西一起变。
import * as THREE from '../../vendor/three.module.js';
export const LAMPS = 8;

const v3 = () => ({ value: new THREE.Vector3() });
const col = () => ({ value: new THREE.Color() });
export const U = {
  uTime: { value: 0 }, uWind: { value: 1 },
  uSunDir: v3(), uSunCol: col(), uSkyUp: col(), uSkyHor: col(), uGnd: col(), uGlow: col(),
  uFogCol: col(), uFogSun: col(), uFogP: { value: new THREE.Vector3(0.0008, 0.0022, 9) },
  uLampP: { value: Array.from({ length: LAMPS }, () => new THREE.Vector4(0, -99, 0, 1)) },
  uLampC: { value: Array.from({ length: LAMPS }, () => new THREE.Vector4()) },
  uShadow: { value: null }, uShadowM: { value: new THREE.Matrix4() }, uShadowK: { value: new THREE.Vector4(1 / 2048, 0, 0, 0.04) },
  uClip: { value: -99 }, uCutB: { value: new THREE.Vector4(4.31, 13.69, -5.69, -.31) }, uCutY: { value: new THREE.Vector2(2.5, 4.8) }, uSnow: { value: 0 }, uDay: { value: 0 }, uSnowAge: { value: .5 }, uVeg: { value: new THREE.Vector3(1, 1, 1) }, uBloom: { value: new THREE.Vector2(0, 0) },
  uTouch: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, -99, 0, 0)) },   // 有人、有狗走过，草会让开
};

export const LIGHT = /* glsl */`
#define LAMPS ${LAMPS}
uniform float uTime, uWind, uClip, uSnow, uSnowAge, uDay; uniform vec3 uVeg; uniform vec2 uBloom; uniform vec4 uCutB; uniform vec2 uCutY;
uniform vec3 uSunDir, uSunCol, uSkyUp, uSkyHor, uGnd, uGlow, uFogCol, uFogSun, uFogP;
uniform vec4 uLampP[LAMPS], uLampC[LAMPS], uShadowK;
uniform highp sampler2DShadow uShadow; uniform mat4 uShadowM;

float hash12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 hash22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.3; a*=.5; } return s; }

// 雪：只落在朝上的面，厚薄不匀
const vec3 SNOW=vec3(.86,.89,.95);
vec3 snowy(vec3 a, vec3 P, vec3 N, float k){ if(uSnow<.01) return a; float n=vnoise(P.xz*.8)*.55+vnoise(P.xz*4.7)*.45; return mix(a,SNOW,uSnow*k*smoothstep(.3,.72,N.y)*smoothstep(.02,.42,n+uSnow*.5)); }

float shadowAt(vec3 P, vec3 N){
  if(uShadowK.y<.01) return 1.;
  vec3 q=(uShadowM*vec4(P+N*uShadowK.w,1.)).xyz;
  if(min(q.x,q.y)<.002||max(q.x,q.y)>.998||q.z>1.||q.z<0.) return 1.;
  float r=uShadowK.x, s=0.;
  float a=hash12(gl_FragCoord.xy)*6.2831; mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a));
  s+=texture(uShadow,vec3(q.xy+R*vec2(-.94,-.40)*r,q.z)); s+=texture(uShadow,vec3(q.xy+R*vec2(.945,-.77)*r,q.z));
  s+=texture(uShadow,vec3(q.xy+R*vec2(-.09,-.93)*r*1.6,q.z)); s+=texture(uShadow,vec3(q.xy+R*vec2(.34,.29)*r,q.z));
  s+=texture(uShadow,vec3(q.xy+R*vec2(-.91,.46)*r*1.6,q.z)); s+=texture(uShadow,vec3(q.xy+R*vec2(.44,.98)*r*1.6,q.z));
  s/=6.;
  float e=smoothstep(.5,.40,max(abs(q.x-.5),abs(q.y-.5)));
  return mix(1.,s,e*uShadowK.y);
}
vec3 skyAmb(vec3 N){
  float u=N.y*.5+.5;
  vec3 c=mix(uGnd,uSkyHor,smoothstep(0.,.55,u)); c=mix(c,uSkyUp,smoothstep(.45,1.,u));
  vec2 h=normalize(uSunDir.xz+1e-4); float s=max(dot(N.xz,h),0.);
  return c+uGlow*s*s*.8;
}
vec3 lampLight(vec3 P, vec3 N, float wrap){
  vec3 c=vec3(0.);
  for(int i=0;i<LAMPS;i++){
    if(uLampC[i].w<=0.) continue;
    vec3 d=uLampP[i].xyz-P; float L2=dot(d,d), R=uLampP[i].w;
    float w=clamp(1.-L2/(R*R),0.,1.); if(w<=0.) continue;
    float nl=clamp((dot(N,d)*inversesqrt(L2+1e-4)+wrap)/(1.+wrap),0.,1.);
    c+=uLampC[i].rgb*nl*w*w/(1.+L2*uLampC[i].w);
  }
  return c;
}
// 物件和人都走这里
vec3 lit(vec3 alb, vec3 N, vec3 P, float ao, float sh, float wrap){
  vec3 V=normalize(cameraPosition-P);
  float nl=clamp((dot(N,uSunDir)+wrap)/(1.+wrap),0.,1.);
  vec3 c=alb*(uSunCol*nl*sh+skyAmb(N)*ao+lampLight(P,N,wrap+.15)*(.35+.65*ao));
  { float m=max(c.r,max(c.g,c.b)),k=max(m-.95,0.); c*=mix(1.,(min(m,.95)+k/(1.+k*1.75))/max(m,1e-4),uDay); }      // 大太阳正面照着：浅色的木头和白毛压住，不许亮成一团
  float back=clamp(dot(-V,uSunDir)*.5+.5,0.,1.);
  float rim=pow(1.-clamp(dot(N,V),0.,1.),3.5)*back*back*sh;
  return c+uSunCol*rim*(alb*.55+.05)*.55;
}
vec3 fogged(vec3 c, vec3 P){
  vec3 d=P-cameraPosition; float L=length(d); d/=L;
  float f=1.-exp(-L*uFogP.x*exp(-max(P.y,0.)*uFogP.y));
  float s=pow(max(dot(d,uSunDir),0.),uFogP.z);
  return min(max(vec3(0.),mix(c,mix(uFogCol,uFogSun,s),f)),vec3(30.));      // 算坏的点（不是数、负数、大得离谱）不许流出去，不然一个像素会晕成一大团紫光
}
`;
