// 花：春天草里开小白花、小黄花；夏天湖边开成一片一片的鲁冰花。秋天和冬天收回土里，不画。
import * as THREE from '../../vendor/three.module.js';
import { U, LIGHT } from './glsl.js';
import { H, mask } from './ground.js';
import { rng, BEND, pathNear } from './grass.js';

// 和着色器里同一套噪声，远处地上那层淡紫才对得上花的位置
const fr = x => x - Math.floor(x);
const hash = (x, y) => { let a = fr(x * .1031), b = fr(y * .1031), c = a; const d = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33); a += d; b += d; c += d; return fr((a + b) * c); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), q = f => f * f * f * (f * (f * 6 - 15) + 10), u = q(x - i), v = q(y - j), m = (a, b, t) => a + (b - a) * t; return m(m(hash(i, j), hash(i + 1, j), u), m(hash(i, j + 1), hash(i + 1, j + 1), u), v); };
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const patchL = (x, z) => vn(x * .115 + 7.3, z * .115 + 7.3) * .7 + vn(x * .41 + 2.1, z * .41 + 2.1) * .3;
const patchD = (x, z) => vn(x * .16 + 31.7, z * .16 + 11.2) * .6 + vn(x * .55 + 5.1, z * .55 + 9.4) * .4;

function shape(build) {                                         // 一点一点搭三角面：位置、朝向、部位（0 茎叶 1 花瓣 2 花心）和深浅
  const P = [], N = [], K = [];
  const tri = (a, b, c, part, k, out) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) || 1; n = n.map(x => x / l);
    if (out) { if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) n = n.map(x => -x); n = n.map((x, i) => x * .55 + out[i] * .45); }
    [a, b, c].forEach((p, i) => { P.push(...p); N.push(...n); K.push(part, Array.isArray(k) ? k[i] : k); }); };
  build(tri); return { P: new Float32Array(P), N: new Float32Array(N), K: new Float32Array(K), n: P.length / 9 };
}
const pol = (a, r, y) => [Math.cos(a) * r, y, Math.sin(a) * r];
function stem(tri, r, y1, sides = 3) { for (let i = 0; i < sides; i++) { const a = i / sides * 6.283, b = (i + 1) / sides * 6.283, o = pol((a + b) / 2, 1, 0); tri(pol(a, r, 0), pol(b, r, 0), pol(a, r * .7, y1), 0, [.2, .2, .7], o); tri(pol(b, r, 0), pol(b, r * .7, y1), pol(a, r * .7, y1), 0, [.2, .7, .7], o); } }
// 鲁冰花：一根花穗，小花一圈一圈往上收；底下是手掌一样张开的叶子
const lupin = lod => shape(tri => {
  const rows = [8, 6, 0][lod], y0 = .36, y1 = 1, env = f => .088 * (1 - Math.pow(f, 1.35) * .86) * (f < .08 ? .8 : 1);
  if (lod < 2) {
    stem(tri, .010, .96, lod ? 2 : 3);
    for (let i = 0; i < rows; i++) { const f = i / (rows - 1), y = y0 + (y1 - y0 - .03) * f, R = env(f), n = Math.max(3, Math.round((lod ? 4.2 : 5.6) * (1 - f * .45))), hgt = (y1 - y0) / rows * (lod ? 1.05 : .98), w = R * (lod ? .90 : .66) + .004;
      for (let j = 0; j < n; j++) { const a = (j + (i % 2) * .5) / n * 6.283 + i * .31, o = pol(a, 1, .25), sx = -Math.sin(a), sz = Math.cos(a), at = (r, dy, s) => [Math.cos(a) * r + sx * s, y + dy, Math.sin(a) * r + sz * s];
        const A = at(R * .15, 0, 0), B = at(R, hgt * .30, 0), C = at(R * .66, hgt * .10, -w), D = at(R * .66, hgt * .10, w), E = at(R * .58, hgt * .92, 0);
        tri(C, B, E, 1, [f, f, f + 1.3], o); tri(B, D, E, 1, [f, f, f + 1.3], o); if (!lod) { tri(A, C, E, 1, [f, f, f + 1.3], o); tri(D, A, E, 1, [f, f, f + 1.3], o); } } }
    const leaves = lod ? 2 : 4, fing = lod ? 4 : 6;
    for (let i = 0; i < leaves; i++) { const a = i * 2.4 + .3, y = .10 + .26 * i / leaves, c = pol(a, .10, y + .05); for (let j = 0; j < fing; j++) { const b = a + (j / (fing - 1) - .5) * 4.4, L = .115 - .02 * Math.abs(j / (fing - 1) - .5), tip = [c[0] + Math.cos(b) * L, c[1] - .012, c[2] + Math.sin(b) * L], m = [c[0] + Math.cos(b) * L * .55, c[1] + .012, c[2] + Math.sin(b) * L * .55], sx = -Math.sin(b) * .019, sz = Math.cos(b) * .019;
      tri(c, [m[0] - sx, m[1], m[2] - sz], tip, 0, [.5, .75, .95], [0, 1, 0]); tri(c, tip, [m[0] + sx, m[1], m[2] + sz], 0, [.5, .95, .75], [0, 1, 0]); } if (!lod) tri([0, y - .06, 0], c, [0, y - .045, 0], 0, .4, [0, 1, 0]); }
  } else for (let q = 0; q < 2; q++) { const a = q * 1.571, W = .085, o = pol(a + 1.571, .4, .6), at = (s, y) => [Math.cos(a) * s, y, Math.sin(a) * s];      // 远处：两片交叉的花穗
    tri(at(-W * .8, .34), at(W * .8, .34), at(-W, .55), 1, [.0, .0, .2], o); tri(at(W * .8, .34), at(W, .55), at(-W, .55), 1, [0, .2, .2], o); tri(at(-W, .55), at(W, .55), at(0, 1.02), 1, [.2, .2, 1.1], o); tri(at(-.02, 0), at(.02, 0), at(0, .36), 0, .5, o); }
});
// 小雏菊、毛茛：细茎上一朵，花面会朝着看的人偏一点
const daisy = lod => shape(tri => {
  const R = .135, n = [9, 6, 5][lod]; if (lod < 2) { const r = .010; tri([-r, 0, 0], [r, 0, 0], [0, .97, 0], 0, [.2, .2, .8], [0, .5, 1]); tri([0, 0, -r], [0, 0, r], [0, .97, 0], 0, [.2, .2, .8], [1, .5, 0]); }
  for (let j = 0; j < n; j++) { const a = j / n * 6.283, d = 3.1416 / n, m = R * .62, w = lod > 1 ? 1 : .80; const at = (b, r, y) => [Math.cos(b) * r, 1 + y, Math.sin(b) * r];
    if (lod > 1) { tri([0, 1.01, 0], at(a - d, R, 0), at(a + d, R, 0), 1, [.4, 1, 1], [0, 1, 0]); continue; }
    tri([0, 1, 0], at(a - d * w, m, .010), at(a, R, -.006), 1, [.3, .8, 1.05], [0, 1, 0]); tri([0, 1, 0], at(a, R, -.006), at(a + d * w, m, .010), 1, [.3, 1.05, .8], [0, 1, 0]); }
  const cn = [7, 4, 3][lod]; for (let j = 0; j < cn; j++) { const a = j / cn * 6.283, b = (j + 1) / cn * 6.283, r = R * .36; tri(Object.assign(pol(a, r, 1.008)), Object.assign(pol(b, r, 1.008)), [0, 1.04, 0], 2, [.7, .7, 1.1], [0, 1, 0]); }
});

const VERT = /* glsl */`
attribute vec2 aK; attribute vec4 iP,iQ; uniform vec4 uTouch[4]; uniform float uWhich;
centroid varying vec3 vP,vN,vC; centroid varying float vS,vT,vF;` + BEND + /* glsl */`
void main(){
  float bl=uWhich>.5?uBloom.y:uBloom.x, g=smoothstep(iQ.z*.7,iQ.z*.7+.3,bl); vec3 root=iP.xyz; float h=iP.w*(.35+.65*g);
  vec3 p=position, n=normal; float ca=cos(iQ.x),sa=sin(iQ.x);
  if(uWhich<.5&&aK.x>.5){ vec3 V=normalize(cameraPosition-root-vec3(0.,h,0.)); vec3 u=normalize(vec3(0.,.62,0.)+V*.8+vec3(ca,0.,sa)*.34), s=normalize(cross(u,vec3(.1,0.,1.))), w=cross(s,u); p-=vec3(0.,1.,0.); p=s*p.x+u*p.y+w*p.z+vec3(0.,1.,0.); n=normalize(s*n.x+u*n.y+w*n.z); }
  else { p.xz=mat2(ca,sa,-sa,ca)*p.xz; n.xz=mat2(ca,sa,-sa,ca)*n.xz; }
  float t=clamp(p.y,0.,1.); p*=h; p.xz+=vec2(sa,ca)*t*t*h*(iQ.w-.5)*.42; p+=bendWind(root,t,h,iQ.xw)*(uWhich>.5?.42:.75);
  p+=root-vec3(0.,.02,0.); vP=p; vN=n; vT=t; vF=aK.x;
  float q=iQ.y, k=aK.y; vec3 c;
  if(aK.x<.5) c=mix(vec3(.030,.060,.012),vec3(.105,.170,.036),k)*uVeg;
  else if(uWhich>.5){ vec3 b=q<.68?mix(vec3(.125,.060,.42),vec3(.27,.13,.56),q/.68):q<.88?mix(vec3(.50,.13,.34),vec3(.66,.27,.46),(q-.68)*5.):vec3(.72,.68,.70);
    float up=fract(min(k,2.)/1.3000001)*1.3; float tipK=k>1.29?1.:0.; float f=k>1.29?k-1.3:max(k,0.);
    c=b*(.62+.62*f); c=mix(c,mix(b,vec3(.80,.74,.86),.55),tipK*.55); c=mix(c,vec3(.16,.19,.10)+b*.35,smoothstep(.80,1.,f)*.55); c*=k<0.?.55:1.; }
  else if(aK.x>1.5) c=mix(vec3(.62,.34,.02),vec3(.86,.60,.06),k-.2);
  else c=(q<.56?vec3(.86,.85,.80):q<.86?vec3(.86,.62,.05):vec3(.84,.46,.56))*(.62+.40*k);
  vC=c; vS=shadowAt(root+vec3(0.,.15,0.),vec3(0.,1.,0.));
  bool cut=p.x>uCutB.x&&p.x<uCutB.y&&p.z>uCutB.z&&p.z<uCutB.w&&uCutY.y>5.;
  gl_Position=g<.01||cut?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.);
}`;
const FRAG = /* glsl */`
centroid varying vec3 vP,vN,vC; centroid varying float vS,vT,vF;
void main(){
  vec3 V=normalize(cameraPosition-vP), N=normalize(vN); if(dot(N,V)<0.) N=-N; float ao=.36+.64*vT;
  vec3 c=vC*(uSunCol*clamp((dot(N,uSunDir)+.45)/1.45,0.,1.)*vS*(.45+.55*vT)+skyAmb(normalize(N+vec3(0.,.5,0.)))*ao+lampLight(vP,vec3(0.,1.,0.),.6)*ao);
  float tr=pow(max(dot(-V,uSunDir),0.),3.); c+=vC*uSunCol*tr*(vF>.5?.7:.5)*vS*vT;      // 太阳从背后透过花瓣
  gl_FragColor=vec4(fogged(c,vP),1.);
}`;

export function makeFlowers(paths, amount = 1) {
  const grp = new THREE.Group(); grp.name = 'flowers'; const near = pathNear(paths);
  const mat = which => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...U, uWhich: { value: which } }, vertexShader: LIGHT.replaceAll('gl_FragCoord', 'vec4(0.)') + VERT, fragmentShader: LIGHT + FRAG });
  const D = [mat(0), mat(1)], make = [daisy, lupin], bands = [[-1, 4.6], [4.6, 17], [17, 58]];
  // 路边隔几步种一丛，走着走着身边就有花
  const beds = [], br = rng(515); for (const [name, step, R] of [['road', 11, 2.3], ['side', 15, 2], ['loop', 19, 1.7]]) { const pp = paths[name]; if (!pp) continue; for (let i = 3, s = 1; i < pp.length - 2; i += step, s = -s) for (const sd of br() < .5 ? [s, -s] : [s]) { const [ax, az] = pp[i], [bx, bz] = pp[i + 1], l = Math.hypot(bx - ax, bz - az) || 1, r = R * (.75 + .6 * br()), o = sd * (1.5 + r * .75); beds.push([ax - (bz - az) / l * o, az + (bx - ax) / l * o, r]); } }
  const bed = (x, z) => { let m = 0; for (const b of beds) { const d = Math.abs(x - b[0]) + Math.abs(z - b[1]) > b[2] * 1.5 ? 9 : Math.hypot(x - b[0], z - b[1]) / b[2]; if (d < 1) m = Math.max(m, 1 - d * d); } return m; };
  const ok = (x, z) => { const y = H(x, z); return y > .55 && mask(x, z, 1) > 150 && !(x > 1.9 && x < 16 && z > -9.2 && z < .8) ? y : null; };
  for (let which = 0; which < 2; which++) for (let lod = 0; lod < 3; lod++) {
    const s = make[which](lod), [r0, r1] = bands[lod], den = which ? [5.2, 5.0, 3.4][lod] : [13, 9, 3.4][lod], r = rng(9001 + which * 77 + lod), P = [], Q = [], c = 3;
    for (let cz = -36; cz < 90; cz += c) for (let cx = -54; cx < 72; cx += c) {
      const dc = near(cx + 1.5, cz + 1.5); if (dc > r1 + 3 || dc < r0 - 3) continue;
      for (let i = 0, n = c * c * den * amount; i < n; i++) { const x = cx + r() * c, z = cz + r() * c, a = r(), b = r(), q = r(), o = r(), w = r(); const d = near(x, z); if (d < r0 || d >= r1 || d < (which ? 1.55 : 1.05)) continue;
        const k = which ? Math.max(sm(.42, .56, patchL(x, z)) * .97 + .012, lod < 2 ? bed(x, z) * 1.25 : 0) : .20 + sm(.42, .60, patchD(x, z)) * .78; if (a > k) continue; const y = ok(x, z); if (y === null) continue;
        const lawn = Math.hypot(x + 1, z - 2) < 13 ? .74 : 1, side = .72 + .28 * sm(1.6, 5, d);
        P.push(x, y, z, (which ? (.50 + .30 * b) * [1, 1.16, 1.45][lod] : (.20 + .13 * b) * [1, 1.35, 2.3][lod]) * lawn * side); Q.push(o * 6.283, hash(Math.floor(x * .7) + 3, Math.floor(z * .7)) * .55 + q * .45, w, hash(x * 7.1, z * 7.1)); } }
    for (let i = P.length / 4 - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); for (let k = 0; k < 4; k++) { let t = P[i * 4 + k]; P[i * 4 + k] = P[j * 4 + k]; P[j * 4 + k] = t; t = Q[i * 4 + k]; Q[i * 4 + k] = Q[j * 4 + k]; Q[j * 4 + k] = t; } }      // 打乱先后：画质降一档时各处匀着少，不是少掉一头
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(s.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(s.N, 3)); g.setAttribute('aK', new THREE.BufferAttribute(s.K, 2));
    g.setAttribute('iP', new THREE.InstancedBufferAttribute(new Float32Array(P), 4)); g.setAttribute('iQ', new THREE.InstancedBufferAttribute(new Float32Array(Q), 4)); g.instanceCount = P.length / 4;
    const me = new THREE.Mesh(g, D[which]); me.frustumCulled = false; me.userData = { n: g.instanceCount, which, tris: g.instanceCount * s.n }; grp.add(me);
  }
  grp.quality = q => grp.children.forEach(m => m.geometry.instanceCount = Math.max(1, Math.round(m.userData.n * Math.min(1, q + .1))));
  grp.tick = () => { const b = U.uBloom.value; grp.children.forEach(m => m.visible = (m.userData.which ? b.y : b.x) > .01); };
  grp.tick(); return grp;
}
