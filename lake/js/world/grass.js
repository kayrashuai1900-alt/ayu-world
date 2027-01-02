// 草：一丛一丛种下去，靠近路的地方密，远处疏而宽。风一阵一阵地过。
import { getBin } from './bin.js';
import * as THREE from '../../vendor/three.module.js';
import { U, LIGHT } from './glsl.js';
import { H, mask, TURF, T } from './ground.js';

export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

function tuft(blades, seed) {                                  // 一丛：几片叶子，每片两节
  const r = rng(seed), p = [], b = [], idx = [];
  for (let i = 0; i < blades; i++) {
    const a = r() * 6.283, d = Math.sqrt(r()) * .5, ox = Math.cos(a) * d, oz = Math.sin(a) * d, f = r() * 6.283, h = .62 + r() * .55, w = .5 + r() * .5, lean = .25 + r() * .75, k = p.length / 3;
    for (const [s, t] of [[-1, 0], [1, 0], [-.78, .45], [.78, .45], [0, 1]]) { p.push(s, t, 0); b.push(ox, oz, f, h, w, lean); }
    idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2, k + 2, k + 3, k + 4);
  }
  return { p: new Float32Array(p), b, idx };
}
export const BEND = /* glsl */`vec3 bendWind(vec3 root, float t, float h, vec2 seed){
  vec2 wd=normalize(vec2(.86,.5)); float g=vnoise(root.xz*.075-wd*uTime*.62); g=g*g*1.9; float g2=vnoise(root.xz*.6-wd*uTime*1.7);
  float a=(g*.75+g2*.30)*uWind; vec2 o=wd*a*.62+vec2(sin(uTime*2.1+seed.x*40.),cos(uTime*1.7+seed.y*40.))*.035;
  for(int i=0;i<4;i++){ vec2 d=root.xz-uTouch[i].xz; float L=length(d); float k=1.-smoothstep(uTouch[i].w*.35,uTouch[i].w,L); if(uTouch[i].w>0.) o+=d/(L+.05)*k*1.25; }
  float tt=t*t; return vec3(o.x*tt*h,-min(dot(o,o),1.6)*.36*tt*h,o.y*tt*h);
}`;
const VERT = /* glsl */`
attribute vec3 aA,aB; attribute vec4 iP,iQ; uniform vec4 uTouch[4]; uniform float uWide;
centroid varying vec3 vP,vN,vC; centroid varying float vT,vS;
` + BEND + ``;
const FRAG = /* glsl */`
centroid varying vec3 vP,vN,vC; centroid varying float vT,vS;
void main(){
  vec3 V=normalize(cameraPosition-vP); vec3 N=normalize(vN);
  float ao=.30+.70*vT; vec3 a=vC*uVeg*(.55+.65*vT); a=mix(a,vec3(.50,.41,.27)*(.55+.6*vT),uSnow*.85); a=mix(a,SNOW,uSnow*(.15+.75*smoothstep(.45,1.,vT)));
  vec3 c=a*(uSunCol*(clamp((dot(N,uSunDir)+.55)/1.55,0.,1.))*vS*(.35+.65*vT)+skyAmb(normalize(N+vec3(0.,.6,0.)))*ao+lampLight(vP,vec3(0.,1.,0.),.6)*ao);
  float tr=pow(max(dot(-V,uSunDir),0.),3.);                // 太阳从背后透过来
  c+=vC*vec3(1.15,1.0,.55)*uSunCol*tr*vT*1.05*vS;
  gl_FragColor=vec4(fogged(c,vP),1.);
}`;

export function pathNear(paths) {                               // 离哪条路最近
  const pts = []; for (const k in paths) for (const p of paths[k]) if (p[1] < 84) pts.push(p);
  const cell = 6, bins = new Map(); pts.forEach(p => { const k = Math.floor(p[0] / cell) + ',' + Math.floor(p[1] / cell); (bins.get(k) || bins.set(k, []).get(k)).push(p); });
  const near = (x, z) => { let m = 1e9; const a = Math.floor(x / cell), b = Math.floor(z / cell); for (let r = 0; r < 8; r++) { let any = false;
    for (let i = a - r; i <= a + r; i++) for (let j = b - r; j <= b + r; j++) { if (Math.max(Math.abs(i - a), Math.abs(j - b)) !== r) continue; const l = bins.get(i + ',' + j); if (l) { any = true; for (const p of l) m = Math.min(m, Math.hypot(p[0] - x, p[1] - z)); } }
    if (any && m < (r) * cell) break; } return m; };
  return near;
}

export function makeGrass(paths, amount = 1) {
  const grp = new THREE.Group(); grp.name = 'grass';
  const near = pathNear(paths);
  const C = 9, x0 = -54, x1 = 72, z0 = -36, z1 = 90;
  const kinds = [
    { t: tuft(6, 7), d: 34, r0: -1, r1: 7.5, w: .0085, h: .33, s: .20 },
    { t: tuft(6, 9), d: 13, r0: 5, r1: 22, w: .014, h: .44, s: .34 },
    { t: tuft(6, 13), d: 3.2, r0: 18, r1: 58, w: .034, h: .52, s: .70 },
  ];
  const mats = kinds.map(k => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...U, uWide: { value: 1 }, uK: { value: new THREE.Vector3(k.w, k.h, k.s) } },
    vertexShader: LIGHT.replaceAll('gl_FragCoord', 'vec4(0.)') + TURF + `uniform vec3 uK;` + VERT + /* glsl */`
void main(){
  float ca=cos(iQ.x),sa=sin(iQ.x); vec2 o=mat2(ca,sa,-sa,ca)*aA.xy*uK.z*2.;
  vec3 root=vec3(iP.x+o.x,iP.y+dot(o,iQ.zw),iP.z+o.y);
  float roofK=step(1.5,iQ.y), var=iQ.y-2.*roofK;
  float keep=(1.-roofK)*step(mix(.97,.84,uSnowAge),hash12(floor(iP.xz*1.7)+.5))*.62; float h=uK.y*aB.x*iP.w*mix(1.,keep,smoothstep(.2,.8,uSnow))*(1.-step(uCutB.x,iP.x)*step(iP.x,uCutB.y)*step(uCutB.z,iP.z)*step(iP.z,uCutB.w)*step(5.,uCutY.y)), t=position.y; float f=aA.z+iQ.x; vec3 side=vec3(cos(f),0.,sin(f)), fw=vec3(-side.z,0.,side.x);
  float w=uK.x*aB.y*uWide*(1.+.5*smoothstep(8.,34.,distance(cameraPosition,root)));
  vec3 p=root+side*position.x*w+vec3(0.,t*h-.03,0.)+fw*t*t*h*aB.z*.62;
  p+=bendWind(root,t,h,vec2(iQ.x,var));
  vP=p; vT=t; vN=normalize(fw*.55+vec3(0.,.75,0.)+side*position.x*.45);
  vC=turf(root.xz,var)*(.80+.55*hash12(root.xz*13.7))*mix(vec3(1.),vec3(1.35,1.2,.95),t)+vec3(.075,.050,.012)*t*step(.66,hash12(root.zx*5.1));
  vS=shadowAt(root+vec3(0.,.1,0.),vec3(0.,1.,0.));
  gl_Position=h<.004?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.);                       // 收到零高的草整片不画：以前会留下一小片薄片，屋里看着像屋顶上浮着光点
}`, fragmentShader: LIGHT + FRAG }));
  let total = 0;
  for (let cz = z0; cz < z1; cz += C) for (let cx = x0; cx < x1; cx += C) kinds.forEach((k, ki) => {
    const r = rng((cx * 73856093 ^ cz * 19349663 ^ ki * 83492791) | 0), n = Math.round(C * C * k.d * amount), P = [], Q = []; let ymin = 1e9, ymax = -1e9;
    const dc = near(cx + C / 2, cz + C / 2); if (dc > k.r1 + 7 || dc < k.r0 - 7) return;
    for (let i = 0; i < n; i++) {
      const x = cx + r() * C, z = cz + r() * C, u = r(), a = r() * 6.283, hh = r(), d = near(x, z); if (d < k.r0 + r() * 2 || d > k.r1 - r() * 2.5) continue;
      const y = H(x, z); if (y < .42) continue; const m = mask(x, z, 1) / 255; if (u > m * 1.15 - .12) continue;
      const e = .35, gx = (H(x + e, z) - H(x - e, z)) / (2 * e), gz = (H(x, z + e) - H(x, z - e)) / (2 * e);
      const calm = 1 - .55 * Math.max(0, 1 - d / 2.4); // 路边矮
      const lawn = Math.hypot(x + 1, z - 2) < 15 ? .62 : 1;
      P.push(x, y, z, (.62 + .6 * hh) * calm * lawn * (.55 + .45 * m)); Q.push(a, mask(x, z, 2) / 255, gx, gz); ymin = Math.min(ymin, y); ymax = Math.max(ymax, y);
    }
    if (!P.length) return;
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(k.t.p, 3)); const A = [], B = []; for (let i = 0; i < k.t.b.length; i += 6) { A.push(k.t.b[i], k.t.b[i + 1], k.t.b[i + 2]); B.push(k.t.b[i + 3], k.t.b[i + 4], k.t.b[i + 5]); }
    g.setAttribute('aA', new THREE.Float32BufferAttribute(A, 3)); g.setAttribute('aB', new THREE.Float32BufferAttribute(B, 3)); g.setIndex(k.t.idx);
    g.setAttribute('iP', new THREE.InstancedBufferAttribute(new Float32Array(P), 4)); g.setAttribute('iQ', new THREE.InstancedBufferAttribute(new Float32Array(Q), 4));
    g.instanceCount = P.length / 4; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(cx + C / 2, (ymin + ymax) / 2, cz + C / 2), C * .8 + (ymax - ymin) / 2);
    if (!grp.proto) grp.proto = g; const me = new THREE.Mesh(g, mats[ki]); me.userData.n = g.instanceCount; total += g.instanceCount; grp.add(me);
  });
  grp.roof = async url => {                             // 屋顶上也长草
    const f = new Float32Array(await getBin(url)), n = f.length / 5, P = new Float32Array(n * 4), Q = new Float32Array(n * 4), r = rng(4); let c = [0, 0, 0];
    for (let i = 0; i < n; i++) { P.set([f[i * 5], f[i * 5 + 1], f[i * 5 + 2], .55 + .75 * r()], i * 4); Q.set([r() * 6.283, 2.25 + r() * .5, f[i * 5 + 3], f[i * 5 + 4]], i * 4); c[0] += f[i * 5] / n; c[1] += f[i * 5 + 1] / n; c[2] += f[i * 5 + 2] / n; }
    const g = new THREE.InstancedBufferGeometry(), src = grp.proto; for (const k of ['position', 'aA', 'aB']) g.setAttribute(k, src.getAttribute(k)); g.setIndex(src.index);
    g.setAttribute('iP', new THREE.InstancedBufferAttribute(P, 4)); g.setAttribute('iQ', new THREE.InstancedBufferAttribute(Q, 4)); g.instanceCount = n; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(...c), 9);
    const me = new THREE.Mesh(g, mats[0]); me.userData.n = n; me.layers.enable(1); grp.add(me); grp.roofMesh = me; };
  grp.userData.total = total;
  grp.quality = q => { grp.children.forEach(m => m.geometry.instanceCount = Math.max(1, Math.round(m.userData.n * q))); mats.forEach(m => m.uniforms.uWide.value = 1 / Math.sqrt(q)); };
  return grp;
}
