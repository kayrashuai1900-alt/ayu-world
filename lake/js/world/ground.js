// 地：高度图、路、湖滩
import { getBin } from './bin.js';
import * as THREE from '../../vendor/three.module.js';
import { U, LIGHT } from './glsl.js';

export const T = { R: 130, N: 512, h: null, mask: null, M: 1024 };
export async function loadGround(base) {
  const [buf, img] = await Promise.all([getBin(base + 'height.bin'), loadImg(base + 'masks.png')]);
  const u = new Uint16Array(buf), h = new Float32Array(u.length); for (let i = 0; i < u.length; i++) h[i] = u[i] / 65535 * 48 - 8; T.h = h;
  const half = new Uint16Array(h.length); for (let i = 0; i < h.length; i++) half[i] = THREE.DataUtils.toHalfFloat(h[i]);
  T.htex = new THREE.DataTexture(half, T.N, T.N, THREE.RedFormat, THREE.HalfFloatType);
  T.htex.minFilter = T.htex.magFilter = THREE.LinearFilter; T.htex.needsUpdate = true;
  const c = document.createElement('canvas'); c.width = c.height = T.M; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
  T.mask = g.getImageData(0, 0, T.M, T.M).data;
  T.mtex = new THREE.DataTexture(new Uint8Array(T.mask.buffer), T.M, T.M, THREE.RGBAFormat); T.mtex.minFilter = THREE.LinearMipmapLinearFilter; T.mtex.magFilter = THREE.LinearFilter; T.mtex.generateMipmaps = true; T.mtex.anisotropy = 4; T.mtex.needsUpdate = true;
}
const loadImg = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; });

export function H(x, z) {                       // 地面高度
  const N = T.N, f = v => (v + T.R) / (2 * T.R) * N - .5;
  let a = Math.max(0, Math.min(N - 1.001, f(x))), b = Math.max(0, Math.min(N - 1.001, f(z)));
  const i = a | 0, j = b | 0; a -= i; b -= j; const h = T.h, k = j * N + i;
  return (h[k] * (1 - a) + h[k + 1] * a) * (1 - b) + (h[k + N] * (1 - a) + h[k + N + 1] * a) * b;
}
export function mask(x, z, ch) { const M = T.M, i = Math.round((x + T.R) / (2 * T.R) * M - .5), j = Math.round((z + T.R) / (2 * T.R) * M - .5);
  if (i < 0 || j < 0 || i >= M || j >= M) return ch === 1 ? 255 : 0; return T.mask[(j * M + i) * 4 + ch]; }

// 草和地要用同一个颜色，所以写成一个函数，两边都用
export const TURF = /* glsl */`
vec3 turf(vec2 p, float var){
  float a=vnoise(p*.052+3.), b=vnoise(p*.21+9.), c=vnoise(p*.9+1.7);
  vec3 moss=vec3(.060,.082,.020), green=vec3(.108,.122,.026), hay=vec3(.262,.190,.058), rust=vec3(.190,.104,.040);
  vec3 k=mix(moss,green,smoothstep(.25,.75,b));
  k=mix(k,hay,smoothstep(.40,.78,var*.55+a*.45+(c-.5)*.16));
  k=mix(k,rust,smoothstep(.66,.86,b*.6+c*.25+(1.-a)*.22)*.45);
  return k;
}`;

export function makeGround(q = 1) {
  const n = Math.round(260 * q) + 1, cx = 0, cz = 14, pos = [], idx = [];
  const warp = (i, c) => { const t = i / (n - 1) * 2 - 1, s = Math.sign(t) * (Math.abs(t) * .38 + Math.pow(Math.abs(t), 2.6) * .62); return Math.max(-T.R + .3, Math.min(T.R - .3, c + s * (T.R + Math.abs(c)))); };
  const xs = [], zs = []; for (let i = 0; i < n; i++) { xs.push(warp(i, cx)); zs.push(warp(i, cz)); }
  const nor = []; const hs = new Float32Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = xs[i], z = zs[j], y = H(x, z), e = .5; hs[j * n + i] = y; pos.push(x, y, z);
    const dx = (H(x + e, z) - H(x - e, z)) / (2 * e), dz = (H(x, z + e) - H(x, z - e)) / (2 * e), l = Math.hypot(dx, 1, dz); nor.push(-dx / l, 1 / l, -dz / l);
  }
  for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + 1, c = a + n, d = c + 1;
    if (Math.max(hs[a], hs[b], hs[c], hs[d]) < -.5) continue; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, uMask: { value: T.mtex } },
    vertexShader: `centroid varying vec3 vP,vN; void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
    fragmentShader: LIGHT + TURF + /* glsl */`
uniform sampler2D uMask; centroid varying vec3 vP,vN;
vec4 pebble(vec2 p){                                   // 石子：法线偏移 xy、圆顶、每颗的明暗
  vec2 i=floor(p),f=fract(p); float d1=9.; vec2 o1=vec2(0.); float id=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y),h=hash22(i+g),r=g+h*.8+.1-f; float R=.42+.45*h.y; float d=length(r*vec2(1.,.82+.4*h.x))/R; if(d<d1){d1=d;o1=r/R;id=hash12(i+g+7.);} }
  float dome=smoothstep(1.,.35,d1); return vec4(o1*smoothstep(1.1,.7,d1),dome,id);
}
void main(){
  if(vP.y<uClip) discard;
  vec2 p=vP.xz; vec4 k=texture(uMask,p/260.+.5);
  float dist=length(cameraPosition-vP);
  float near=smoothstep(26.,5.,dist), mid=smoothstep(70.,18.,dist);
  vec3 N=normalize(vN);
  float fine=vnoise(p*7.)*.5+vnoise(p*19.)*.5;
  vec3 g=turf(p,k.b);
  g*=mix(.92,.50+.5*fine,mid);                         // 近处草根压暗，远处当成一整片草
  g*=mix(1.,.80+.40*vnoise(p*vec2(2.4,1.1)),1.-near);
  // 路
  float rd=(k.r-.5)*3.6; float strip=smoothstep(1.06,1.40,rd+(vnoise(p*4.)-.5)*.4); float ed=rd+(vnoise(p*3.1)-.5)*.55+(vnoise(p*11.)-.5)*.28;
  float path=smoothstep(-.10,.16,ed)*(1.-strip*.8);
  vec2 pw=p; vec4 pb=near>0.?pebble(pw*13.):vec4(0.,0.,.5,.5); vec4 pb2=near>0.?pebble(pw*31.+4.):vec4(0.,0.,.5,.5);
  vec3 grit=mix(vec3(.105,.090,.076),vec3(.205,.180,.152),mix(.5,.25+.45*pb2.w*pb2.z+.30*fine,near)); grit=mix(grit,mix(vec3(.115,.108,.104),vec3(.29,.27,.245),pb.w),pb.z*step(.62,pb.w+.25*vnoise(p*1.7))*near); grit*=.80+.40*vnoise(p*.8);
  float rut=smoothstep(.55,.0,abs(abs(rd-.05)-.62))*.0;
  grit*=.86+.28*vnoise(p*1.3)+rut; grit=mix(grit,vec3(.12,.10,.055),(1.-smoothstep(.0,.7,rd))*.45);
  // 湖滩
  float sh=vP.y+(vnoise(p*1.9)-.5)*.42; float bch=1.-smoothstep(.34,.95,sh);
  vec3 stone=mix(vec3(.062,.062,.070),vec3(.190,.184,.182),mix(.5,pb.z*.35+pb.w*.45+pb2.w*.2,near)); stone*=.8+.4*vnoise(p*.7);
  float wet=1.-smoothstep(.02,.16,vP.y+(vnoise(p*2.7+uTime*.12)-.5)*.10); stone*=mix(1.,.42,wet);
  vec3 a=mix(g,grit,path); a=mix(a,stone,bch*(1.-path*.6));
  float gr=max(path,bch);
  vec2 bump=(pb.xy*.42*mix(step(.62,pb.w+.25*vnoise(p*1.7)),1.,bch)+pb2.xy*.26)*gr*near;
  N=normalize(N+vec3(-bump.x,0.,-bump.y)*.9);
  float ao=mix(mix(.95,.62,mid*k.g),mix(1.,.72+.28*pb2.z,near),gr)*k.a;
  float s=shadowAt(vP,normalize(vN));
  a*=mix(vec3(1.),uVeg,(1.-gr)*.85);
  if(uBloom.y>.01){ float pch=vnoise(p*.115+7.3)*.7+vnoise(p*.41+2.1)*.3; a=mix(a,vec3(.17,.11,.34),uBloom.y*smoothstep(.42,.60,pch)*.36*(1.-gr)*(1.-near*.75)); }      // 远处的鲁冰花连成一片紫
  // 冬天：雪把草和石子都盖住。路是踩实的雪，路两边堆起一道缓坡，雪面自己有起伏
  float sn=uSnow*smoothstep(.3,.72,normalize(vN).y)*(1.-wet*bch)*smoothstep(.16,.5,sh);
  if(sn>.01){
    float e=.24; float rx=texture(uMask,(p+vec2(e,0.))/260.+.5).r-texture(uMask,(p-vec2(e,0.))/260.+.5).r, rz=texture(uMask,(p+vec2(0.,e))/260.+.5).r-texture(uMask,(p-vec2(0.,e))/260.+.5).r;
    float band=smoothstep(-.85,-.15,ed)*(1.-smoothstep(.0,.55,ed));
    float d0=vnoise(p*.5), dxn=vnoise((p+vec2(.25,0.))*.5)-d0, dzn=vnoise((p+vec2(0.,.25))*.5)-d0;
    float t0=vnoise(p*6.), txn=vnoise((p+vec2(.06,0.))*6.)-t0, tzn=vnoise((p+vec2(0.,.06))*6.)-t0;
    vec3 Ns=normalize(normalize(vN)+vec3(rx,0.,rz)*7.*band+vec3(-dxn,0.,-dzn)*1.5*(1.-path)+vec3(-txn,0.,-tzn)*.7*path*near);
    N=normalize(mix(N,Ns,sn));
    vec3 sc=SNOW*(.965+.07*d0); sc=mix(sc,SNOW*vec3(.885,.93,1.),path*.8);
    a=mix(a,sc,sn); ao=mix(ao,mix(1.,k.a,.45),sn);
  }
  vec3 c=lit(a,N,vP,ao,s*mix(1.,.86,k.g*(1.-gr)*mid),mix(.35,.05,gr));
  // 逆光时草地自己也发亮
  vec3 V=normalize(cameraPosition-vP); float tr=pow(max(dot(-V,uSunDir),0.),4.);
  c+=a*uSunCol*tr*.40*(1.-gr)*s*(1.-sn*.75);
  if(sn>.01&&near>0.){ vec2 gc=floor(p*36.); vec2 gh=hash22(gc); float gl=step(.985,hash12(gc+3.))*pow(max(dot(normalize(V+uSunDir),normalize(vec3(gh.x-.5,1.1,gh.y-.5))),0.),48.); c+=uSunCol*gl*sn*s*near*2.4; }
  c+=uSunCol*wet*pow(max(dot(normalize(V+uSunDir),N),0.),60.)*.5*s*bch;
  gl_FragColor=vec4(fogged(c,vP),1.);
}` });
  const mesh = new THREE.Mesh(g, m); mesh.name = 'ground'; mesh.frustumCulled = false; mesh.layers.enable(1); return mesh;
}

export async function makeMountains(base) {
  const buf = await getBin(base + 'mountains.bin'), [nv, nt] = new Uint32Array(buf, 0, 2); let o = 8;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(buf, o, nv * 3), 3)); o += nv * 12;
  g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(buf, o, nv * 4), 4, true)); o += nv * 4;
  g.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(buf, o, nv * 4), 4, true)); o += nv * 4;
  g.setIndex(new THREE.BufferAttribute(new Uint32Array(buf, o, nt * 3), 1));
  const m = new THREE.ShaderMaterial({ uniforms: U,
    vertexShader: `attribute vec4 color; centroid varying vec3 vP,vN,vC; void main(){ vP=position; vN=normal.xyz; vC=color.rgb; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
    fragmentShader: LIGHT + /* glsl */`
centroid varying vec3 vP,vN,vC;
void main(){
  if(vP.y<uClip) discard;
  vec3 N=normalize(vN); vec3 q=vP*.02;
  float n=fbm(vP.xz*.028+vP.y*.05), n2=vnoise(vec2(vP.x+vP.z,vP.y*2.6)*.06);
  N=normalize(N+vec3(n-.5,0.,n2-.5)*.38);
  vec3 a=vC*vC*(.72+.56*n);
  float nl=max(dot(N,uSunDir),0.);
  a=mix(a,SNOW,uSnow*.9*smoothstep(.1,.55,N.y));
  // 山脚到半山是一带深色的针叶林，冬天也压不白；有了它，隔着湖才看得出对岸
  // 一棵一棵立着的树：越往山脚越密，往上稀疏下去；离得太远看不清一棵棵时，化成一片均匀的深色
  float al=atan(vP.x,-vP.z)*length(vP.xz), big=fbm(vec2(al*.005,vP.y*.016)+3.1), cov=smoothstep(135.,14.,vP.y+(big-.5)*190.);
  vec2 tq=vec2(al*.17,vP.y*.072); float fw=length(fwidth(tq)), st=vnoise(tq)*.62+vnoise(tq*2.3+9.)*.38;
  float tree=mix(smoothstep(.90-cov,1.14-cov,st+(cov-.5)*.22),cov,clamp(fw*1.2-.3,0.,1.));
  a=mix(a,mix(vec3(.036,.060,.054)*(.75+.6*n),SNOW,uSnow*.10*smoothstep(.45,.75,st)),tree*.93);
  vec3 c=a*(uSunCol*nl*.95+skyAmb(N)*.95);
  gl_FragColor=vec4(fogged(c,vP),1.);
}` });
  const mesh = new THREE.Mesh(g, m); mesh.name = 'mountains'; mesh.frustumCulled = false; mesh.layers.enable(1); return mesh;
}
