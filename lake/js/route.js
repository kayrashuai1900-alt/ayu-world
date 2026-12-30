// 一条路，十一站。镜头就是来客的眼睛：一次手势走一站，天色跟着往前走。
import * as THREE from '../vendor/three.module.js';

// cam [x, 眼睛离地多高, z]（abs 为真时第二个数是绝对高度），look 看向哪里
export const STOPS = [
  { id: 'road',   cam: [11.4, 1.35, 63.5], look: [1.2, 5.8, 36], fov: 37, sr: 36, sd: 24, camP: [11.3, 1.35, 63.2], lookP: [0.4, 6.4, 40.4], fovP: 76 },
  { id: 'cross',  cam: [10.9, 1.55, 40.6], look: [9.4, 5.0, 32.2], fov: 40, sr: 16, sd: 9, camP: [10.5, 1.6, 44.6], lookP: [9.9, 5.4, 32], fovP: 70 },
  { id: 'yard',   cam: [3.5, 1.50, 9.3], look: [-2.3, 3.25, 5.0], fov: 34, sr: 14, sd: 8, camP: [3.6, 1.5, 9.6], lookP: [-2.4, 3.5, 5.0], fovP: 56 },
  { id: 'porch',  cam: [3.95, 3.72, -.9], abs: 1, look: [2.55, 3.2, -3.6], fov: 36, sr: 8, sd: 3, camP: [4.0, 3.8, -.5], lookP: [2.6, 3.25, -3.6], fovP: 52 },
  { id: 'desk',   cam: [17.55, 1.62, -5.2], look: [19.5, 2.72, -7.9], fov: 37, sr: 10, sd: 4, camP: [16.7, 1.5, -4.1], lookP: [19.5, 3.2, -8.0], fovP: 56 },
  { id: 'dock',   cam: [7.25, 2.15, -16.4], abs: 1, look: [2.9, 1.3, -30], fov: 40, sr: 20, sd: 10, fovP: 60 },
  { id: 'town',   cam: [-8.75, 1.95, -24.95], abs: 1, look: [-12.75, .78, -26.75], fov: 34, sr: 6, sd: 4.4, camP: [-8.1, 2.1, -24.6], fovP: 50 },
  { id: 'games',  cam: [-11.1, 1.35, -4.3], look: [-14.1, 1.75, -7.0], fov: 38, sr: 8, sd: 4, camP: [-10.6, 1.45, -3.7], fovP: 56 },
  { id: 'cinema', cam: [-13.6, 1.5, 7.6], look: [-27.1, 3.3, .65], fov: 33, sr: 16, sd: 8, camP: [-19.4, 1.5, 2.9], lookP: [-27.1, 3.9, .65], fovP: 52 },
  { id: 'dinner', cam: [-3.24, 1.12, .56], look: [-5.6, 2.55, -1.9], fov: 44, sr: 8, sd: 3, camP: [-2.9, 1.2, .9], lookP: [-4.15, 2.72, -1.5], fovP: 62 },
  { id: 'dawn',   cam: [5.0, 1.6, 17.6], look: [8.7, 3.9, -1.0], fov: 38, sr: 28, sd: 14, camP: [7.2, 1.6, 17], lookP: [9.4, 4.4, -1], fovP: 56 },
];
// 两站之间怎么走：中间经过的点 [x, z, 眼高, 是否绝对高度]
export const LEGS = [
  { via: [[10.9, 52], [10.6, 45]] },
  { via: [[9.6, 35], [8.2, 26], [6.6, 17], [5.6, 12]] },
  { via: [[4.2, 6.6], [4.9, 3.0], [4.9, .6, 1.45]] },
  { via: [[5.4, 1.1, 1.5], [9.6, 2.3], [14.6, 1.4], [16.4, -1.8]] },
  { via: [[14.4, -8.6], [10.4, -11.8], [8.6, -13.3, 1.55], [7.9, -14.4, 2.15, 1]] },
  { via: [[6.35, -19.2, 2.15, 1], [3.5, -19.1, 1.2, 1], [-2.6, -22.0, 1.35, 1]], boat: [.46, 1] },
  { via: [[-10.4, -21.2, 1.3, 1], [-12.3, -16.2, 1.2, 1], [-12.3, -13.2], [-12.0, -8.6]], boat: [0, .52] },
  { via: [[-11.6, .2], [-13.2, 4.6]], near: 1 },
  { via: [[-12.5, 3.8], [-8.2, 3.0], [-5.0, 2.0]] },
  { via: [[-1.5, 3.6, 1.6], [3.0, 9.5, 1.6]], fade: 1, dur: 7 },
];
export const MOOR = { p: [3.0, -19.2], f: [-.900, -.435] };

const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const UP = new THREE.Vector3(0, 1, 0), m4 = new THREE.Matrix4();
const lookQ = (eye, at, q) => q.setFromRotationMatrix(m4.lookAt(eye, at, UP));

export function makeRail(H, portrait) {
  const P = s => { const c = portrait && s.camP || s.cam; return new THREE.Vector3(c[0], (s.abs ? 0 : H(c[0], c[2])) + c[1], c[2]); };
  const stops = STOPS.map(s => ({ ...s, pos: P(s), at: new THREE.Vector3(...(portrait && s.lookP || s.look)), fov: portrait ? (s.fovP || s.fov + 16) : s.fov }));
  const legs = LEGS.map((l, i) => {
    const pts = [stops[i].pos, ...l.via.map(v => new THREE.Vector3(v[0], (v[3] ? 0 : H(v[0], v[1])) + (v[2] ?? 1.5), v[1])), stops[i + 1].pos];
    const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal'); curve.arcLengthDivisions = 300; const len = curve.getLength();
    return { ...l, curve, len, dur: l.dur || Math.max(3.0, Math.min(7.5, len / 3.4 + 1.2)) };
  });
  const qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), qf = new THREE.Quaternion(), p2 = new THREE.Vector3();
  // k：0 到 10 的连续位置。整数就是站在某一站。
  function pose(k, out) {
    k = Math.max(0, Math.min(stops.length - 1, k)); const i = Math.min(legs.length - 1, Math.floor(k)), t = k - i;
    if (t < 1e-5 || k >= stops.length - 1) { const s = stops[Math.round(k)]; out.pos.copy(s.pos); lookQ(s.pos, s.at, out.quat); out.fov = s.fov; out.sr = s.sr; out.sd = s.sd; out.speed = 0; return out; }
    const L = legs[i], a = stops[i], b = stops[i + 1];
    if (L.fade) {                                    // 中间黑一下，直接换到下一站
      const s = t < .5 ? a : b; out.pos.copy(s.pos); lookQ(s.pos, s.at, out.quat);
      if (t < .5) { out.pos.y += sm(0, .5, t) * .55; } out.fov = s.fov; out.sr = s.sr; out.sd = s.sd; out.speed = 0; return out;
    }
    L.curve.getPointAt(t, out.pos); lookQ(out.pos, a.at, qa); lookQ(out.pos, b.at, qb);
    if (L.near) out.quat.slerpQuaternions(qa, qb, sm(.05, .95, t));
    else { L.curve.getPointAt(Math.min(1, t + Math.max(.08, 5 / L.len)), p2); p2.y = out.pos.y - .12; if (p2.distanceToSquared(out.pos) < .01) qf.copy(qb); else lookQ(out.pos, p2, qf);
      out.quat.slerpQuaternions(qa, qf, sm(0, .34, t)); out.quat.slerp(qb, sm(.58, 1, t)); }
    const u = sm(.1, .9, t); out.fov = a.fov + (b.fov - a.fov) * u; out.sr = a.sr + (b.sr - a.sr) * u; out.sd = a.sd + (b.sd - a.sd) * u; out.speed = 1; return out;
  }
  // 船：停在码头，或者载着来客
  const bp = new THREE.Vector3(), bq = new THREE.Vector3();
  function railPoint(k, v) { const i = Math.min(legs.length - 1, Math.floor(k)); return legs[i].curve.getPointAt(Math.min(1, Math.max(0, k - i)), v); }
  const A = 5 + LEGS[5].boat[0], B = 6 + LEGS[6].boat[1];
  function boat(k, out) {
    const kk = Math.max(A, Math.min(B, k)); railPoint(kk, bp); railPoint(Math.min(B + .02, kk + .03), bq); let fx = bq.x - bp.x, fz = bq.z - bp.z; const l = Math.hypot(fx, fz) || 1; fx /= l; fz /= l;
    if (k >= 6 - .08 && k <= 6 + .05) { const s = STOPS[6], d = [s.look[0] - s.cam[0], s.look[2] - s.cam[2]], dl = Math.hypot(...d), w = k < 6 ? sm(6 - .08, 6, k) : 1 - sm(6, 6.05, k); fx += (d[0] / dl - fx) * w; fz += (d[1] / dl - fz) * w; }
    const w = sm(A - .10, A + .04, k);                // 上船前，船还系在码头
    out.x = MOOR.p[0] + (bp.x + fx * .45 - MOOR.p[0]) * w; out.z = MOOR.p[1] + (bp.z + fz * .45 - MOOR.p[1]) * w;
    const f0 = Math.atan2(MOOR.f[0], MOOR.f[1]); let f1 = Math.atan2(fx, fz), d = f1 - f0; d = Math.atan2(Math.sin(d), Math.cos(d)); out.yaw = d * w; out.fx = Math.sin(f0 + d * w); out.fz = Math.cos(f0 + d * w); out.on = k > A - .02 && k < B + .02; return out;
  }
  return { stops, legs, pose, boat, railPoint };
}

// 喜多带路：每一段它跑在前面
export const DOG = {
  spots: [[5.5, 12], [8.5, 36.3], [-1.3, 6.5], [3.3, -.7, 2.6], [18.0, -6.0], [5.3, -22.2, .64], 'boat', [-12.5, -5.5], [-16.9, 4.7], [-3.79, .86], [8.9, 1.25]],
  legs: [
    [[6.6, 20], [8.4, 29]],
    [[8.6, 30], [6.8, 20], [4.6, 10]],
    [[2.6, 5.5], [4.6, 2.4], [4.7, .2, 2.5]],
    [[5.4, .9], [9.6, 2.4], [14.6, 1.6], [16.6, -2.2]],
    [[14.5, -9.5], [10, -12.2], [8.5, -13.5, .5], [7.2, -16.5, .64], [6.2, -19.6, .64]],
    [[6.1, -19.8, .64], [5.2, -19.5, .5], [3.9, -19.4, .22]],
    [[-12.5, -15.2, .2], [-12.4, -13.4], [-12.8, -9]],
    [[-14, 0]],
    [[-12, 3.6], [-6, 2.4]],
    [],
  ],
};
