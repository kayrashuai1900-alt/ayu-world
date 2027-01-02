// 屋顶上那层雪：照着草皮屋顶的形状长出来，厚厚一层，边上圆鼓鼓地探出屋檐，烟囱边化开一圈；屋檐挂几根冰凌
import * as THREE from '../../vendor/three.module.js';
import { propMaterial } from './props.js';
const h1 = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
const n2 = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), q = (a, b) => h1(a * 1.7 + b * 57.3); return (q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - v) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * v; };
const mesh = (V, C, F, m, off) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(V), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(C), 4)); if (off) g.setAttribute('off', new THREE.BufferAttribute(new Float32Array(off), 3)); g.setIndex(F); g.computeVertexNormals(); const o = new THREE.Mesh(g, m); o.layers.enable(1); o.layers.enable(2); return o; };
// 雪少的时候往下缩，化到底就没有了
const melt = m => { m.vertexShader = m.vertexShader.replace('vec4 w=modelMatrix', 'transformed-=off*(1.-uSnow);\n  vec4 w=modelMatrix').replace('void main(){', 'attribute vec3 off;\nvoid main(){'); return m; };
// 雪面自己的起伏和闪光，和地上的雪是同一套
const soft = m => { m.fragmentShader = m.fragmentShader.replace('float dist=length(cameraPosition-vP);', `float dist=length(cameraPosition-vP);
  { vec2 q=vP.xz; float d0=vnoise(q*.8), t0=vnoise(q*5.2), nr=smoothstep(26.,6.,dist); vec3 g=vec3(d0-vnoise((q+vec2(.25,0.))*.8),0.,d0-vnoise((q+vec2(0.,.25))*.8))*.75+vec3(t0-vnoise((q+vec2(.06,0.))*5.2),0.,t0-vnoise((q+vec2(0.,.06))*5.2))*.26*nr; N=normalize(N+g*smoothstep(.2,.7,N.y)); }`)
  .replace('c+=a*uUp;', `{ vec2 gc=floor((vP.xz+vP.y*.3)*34.), gh=hash22(gc); float gl=step(.985,hash12(gc+3.))*pow(max(dot(normalize(V+uSunDir),normalize(vec3(gh.x-.5,1.1,gh.y-.5))),0.),48.); c+=uSunCol*gl*s*smoothstep(22.,8.,dist)*2.2; } c+=a*uUp;`); return m; };
export function snowRoof(turf, chimney = [11.6, -3]) {
  const NX = 66, NZ = 34, p = turf.geometry.attributes.position, Y = new Float32Array(NX * NZ), X0 = p.getX(0), X1 = p.getX((NX - 1) * NZ), Z0 = p.getZ(0), Z1 = p.getZ(NZ - 1);
  for (let k = 0; k < NX * NZ; k++) Y[k] = p.getY(k);
  for (let t = 0; t < 3; t++) { const A = Y.slice(); for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { let s = 0, w = 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const x = i + a, z = j + b; if (x < 0 || z < 0 || x >= NX || z >= NZ) continue; const k = b ? .6 : 1; s += A[x * NZ + z] * k; w += k; } const e = j < 2 || j > NZ - 3 ? 0 : 1; Y[i * NZ + j] = e ? s / w : A[i * NZ + j]; } }
  const yAt = (x, z) => { const u = Math.min(.9999, Math.max(0, (x - X0) / (X1 - X0))) * (NX - 1), v = Math.min(.9999, Math.max(0, (z - Z0) / (Z1 - Z0))) * (NZ - 1), i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j; return (Y[i * NZ + j] * (1 - g) + Y[i * NZ + j + 1] * g) * (1 - f) + (Y[(i + 1) * NZ + j] * (1 - g) + Y[(i + 1) * NZ + j + 1] * g) * f; };
  const R = .17, D = .13, ph = [-78, -48, -18, 12, 42, 72].map(a => a * Math.PI / 180), edge = s => ph.map(a => [s, -.03 + R * Math.cos(a), (1 + Math.sin(a)) / 2]);      // 一圈圆边：往外多少、高多少
  const list = (a, b, n) => [...edge(-1).map(e => [a, ...e]), ...Array.from({ length: n }, (_, i) => [a + (b - a) * i / (n - 1), 0, 0, 1]), ...edge(1).reverse().map(e => [b, ...e])];
  const xs = list(X0, X1, 92), zs = list(Z0, Z1, 58), V = [], C = [], O = [], F = [], nz = zs.length;
  for (const [x, sx, ox, hx] of xs) for (const [z, sz, oz, hz] of zs) {
    const zc = (Z0 + Z1) / 2, dn = z < zc ? -1 : 1, e = .05, sl = Math.max(-1.1, Math.min(1.1, (yAt(x, Math.min(Z1, z + e)) - yAt(x, Math.max(Z0, z - e))) / (Math.min(Z1, z + e) - Math.max(Z0, z - e)))), L = Math.hypot(1, sl);
    let T = .27 + .17 * (n2(x * .45 + 3, z * .5) - .4) + .05 * (n2(x * 1.9, z * 1.7 + 9) - .5); const c = Math.hypot(x - chimney[0], z - chimney[1]); T *= .10 + .90 * Math.min(1, Math.max(0, (c - .50) / .55)) ** .7;
    const wob = sz ? .06 * (n2(x * 1.1 + 20, dn * 5) - .5) + .035 * (n2(x * 3.7, dn * 9) - .5) : 0, h = -D * (hx < 1 || hz < 1 ? 1 : 0) * (1 - hx * hz) + T * hx * hz, out = sz * (oz + wob), s = sl * out;
    // 高沿着屋面的法线走，边沿着屋面往外走
    const px = x + sx * ox, pz = z + out / L - h * sl / L, py = yAt(x, z) + s / L + h / L;
    V.push(px, py, pz); O.push(px - x, py - yAt(x, z) + .10, pz - z); C.push(.97, .985, 1, Math.min(1, .55 + .45 * Math.min(1, hx * hz * 1.3)));
  }
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < nz - 1; j++) { const a = i * nz + j, b = a + 1, c = a + nz, d = c + 1; F.push(a, b, d, a, d, c); }
  const cap = mesh(V, C, F, soft(melt(propMaterial({ spec: .05, wrap: .42, grain: .06, side: THREE.DoubleSide }))), O); cap.name = 'roofsnow';
  // 冰凌：一簇一簇的，屋檐和门廊边上都有
  const iv = [], ic = [], io = [], f2 = []; let k = 0;
  for (const [z, s] of [[Z1, 1], [Z0, -1]]) for (let x = X0 + .25; x < X1 - .2;) { const g = n2(x * .9 + s * 7, 3.3); x += g > .46 ? .05 + h1(++k) * .13 : .32 + h1(++k) * .5; if (x > X1 - .2) break; const L = (.05 + .34 * h1(k + 90) ** 2.2) * (g > .46 ? 1.15 : .7), r = .010 + L * .042, y = yAt(x, z) - .10 + .02 * h1(k + 5), zz = z + s * (.075 + .03 * h1(k + 11)), b = iv.length / 3;
    for (let q = 0; q < 6; q++) { const a = q / 6 * 6.2832; iv.push(x + Math.cos(a) * r, y + .03, zz + Math.sin(a) * r); io.push(0, 0, 0); ic.push(.80, .90, 1, 1); } for (let q = 0; q < 6; q++) { const a = q / 6 * 6.2832; iv.push(x + Math.cos(a) * r * .55, y - L * .5, zz + Math.sin(a) * r * .55); io.push(0, -L * .5, 0); ic.push(.84, .93, 1, 1); } iv.push(x + (h1(k + 3) - .5) * .015, y - L, zz); io.push(0, -L, 0); ic.push(.95, .98, 1, 1);
    for (let q = 0; q < 6; q++) { const n = (q + 1) % 6; f2.push(b + q, b + 6 + q, b + n, b + n, b + 6 + q, b + 6 + n, b + 6 + q, b + 12, b + 6 + n); } }
  const ice = mesh(iv, ic, f2, melt(propMaterial({ spec: .85, wrap: .5, grain: 0, snow: 0, trans: 1.1, side: THREE.DoubleSide })), io); ice.name = 'icicles'; ice.layers.disable(2);
  const g = new THREE.Group(); g.name = 'snowcap'; g.add(cap, ice); g.cap = cap; g.ice = ice; return g;
}
