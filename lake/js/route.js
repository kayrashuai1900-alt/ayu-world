// 一条路，八站。镜头就是来客的眼睛：一次手势走一站。
import * as THREE from '../vendor/three.module.js';

// cam [x, 眼睛离地多高, z]（abs 为真时第二个数是绝对高度），look 看向哪里
// 路上、路口、院子，进屋，在窗边坐下。想出去走走：码头、苏七镇、露天电影，再回屋。
export const STOPS = [
  { id: 'road',   cam: [11.4, 1.35, 63.5], look: [1.2, 9.6, 36], fov: 47, sr: 36, sd: 24, camP: [11.3, 1.5, 70], lookP: [2.4, 7.4, 40], fovP: 78 },
  { id: 'cross',  cam: [10.9, 1.55, 40.6], look: [9.4, 5.0, 32.2], fov: 40, sr: 16, sd: 9, camP: [10.5, 1.6, 44.6], lookP: [9.9, 5.4, 32], fovP: 70 },
  { id: 'yard',   cam: [8.7, 1.5, 6.9], look: [9.9, 3.72, -.2], fov: 40, sr: 12, sd: 6, camP: [9.0, 1.5, 7.6], lookP: [9.95, 3.8, -.2], fovP: 62 },
  { id: 'home',   cam: [9.78, 4.12, -1.2], abs: 1, look: [8.2, 3.7, -8.2], fov: 66, sr: 7, sd: 2.2, camP: [9.95, 4.1, -.95], lookP: [8.7, 4.2, -8.2], fovP: 92 },
  { id: 'seat',   cam: [6.15, 3.80, -7.76], abs: 1, look: [9.6, 3.72, -12.5], fov: 60, sr: 8, sd: 3, camP: [6.15, 3.80, -7.72], lookP: [8.2, 3.9, -12.5], fovP: 84 },
  { id: 'dock',   cam: [7.25, 2.15, -16.4], abs: 1, look: [2.9, 1.3, -30], fov: 40, sr: 20, sd: 10, fovP: 60 },
  { id: 'town',   cam: [-8.75, 1.95, -24.95], abs: 1, look: [-12.75, .78, -26.75], fov: 34, sr: 6, sd: 4.4, camP: [-8.1, 2.1, -24.6], fovP: 50 },
  { id: 'cinema', cam: [-13.6, 1.5, 7.6], look: [-27.1, 3.3, .65], fov: 33, sr: 16, sd: 8, camP: [-19.4, 1.5, 2.9], lookP: [-27.1, 3.9, .65], fovP: 52 },
];
export const HOME = 3, SEAT = 4, DOCK = 5, TOWN = 6, CINEMA = 7;
// 两站之间怎么走：中间经过的点 [x, z, 眼高, 是否绝对高度]
export const LEGS = [
  { via: [[10.9, 52], [10.6, 45]] },
  { via: [[9.6, 35], [8.5, 26], [7.7, 17], [8.2, 11]] },
  { via: [[9.5, 3.4], [9.93, 1.0, 4.02, 1], [9.96, -.2, 4.06, 1], [9.9, -.7, 4.1, 1]], dur: 5.4 },
  { via: [[9.9, -3.3, 4.08, 1], [9.75, -5.4, 4.06, 1], [8.9, -6.3, 4.02, 1], [8.2, -6.42, 3.98, 1], [7.2, -6.9, 3.9, 1]], near: 1, dur: 6.2 },
  { via: [[8.0, -9], [7.9, -14.4, 2.15, 1]], fade: 1, dur: 6 },
  { via: [[6.35, -19.2, 2.15, 1], [3.5, -19.1, 1.2, 1], [-2.6, -22.0, 1.35, 1]], boat: [.46, 1] },
  { via: [[-10.4, -21.2, 1.3, 1], [-12.3, -16.2, 1.2, 1], [-12.3, -13.2], [-12.0, -8.6], [-11.4, -3.2], [-12.0, 1.4], [-13.2, 4.6]], boat: [0, .33], dur: 9 },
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
  // k：0 到 7 的连续位置。整数就是站在某一站。
  // 往回走（dir < 0）时不是倒着退：先转过身，朝着要去的方向走，到了再转向那一站原来看的地方。
  const fv = new THREE.Vector3(), eu = new THREE.Euler(0, 0, 0, 'YXZ'), turn = { leg: -1, s: 0 };
  const yawPitch = q => { fv.set(0, 0, -1).applyQuaternion(q); return [Math.atan2(-fv.x, -fv.z), Math.asin(Math.max(-1, Math.min(1, fv.y)))]; };
  const arc = (a, b) => { const d = b - a; return Math.atan2(Math.sin(d), Math.cos(d)); };
  function poseBack(L, i, a, b, t, out) {
    const s = 1 - t; L.curve.getPointAt(t, out.pos); lookQ(out.pos, a.at, qa); lookQ(out.pos, b.at, qb);
    L.curve.getPointAt(Math.max(0, t - Math.max(.08, 5 / L.len)), p2); p2.y = out.pos.y - .12; if (p2.distanceToSquared(out.pos) < .01) qf.copy(qa); else lookQ(out.pos, p2, qf);
    const [yb, pb] = yawPitch(qb), [yf, pf] = yawPitch(qf), [ya, pa] = yawPitch(qa);
    let d1 = arc(yb, yf); if (turn.leg !== i || s < .02) { turn.leg = i; turn.s = d1 >= 0 ? 1 : -1; } else if (Math.abs(d1) > 2.2 && Math.sign(d1) !== turn.s) d1 += turn.s * Math.PI * 2;   // 接近正背后时，认准一个方向转到底
    const w1 = sm(0, .42, s), w2 = sm(.54, 1, s), y1 = yb + d1 * w1, p1 = pb + (pf - pb) * w1, yaw = y1 + arc(y1, ya) * w2, pitch = p1 + (pa - p1) * w2;
    out.quat.setFromEuler(eu.set(pitch, yaw, 0));
  }
  function pose(k, out, dir) {
    k = Math.max(0, Math.min(stops.length - 1, k)); const i = Math.min(legs.length - 1, Math.floor(k)), t = k - i;
    if (t < 1e-5 || k >= stops.length - 1) { const s = stops[Math.round(k)]; out.pos.copy(s.pos); lookQ(s.pos, s.at, out.quat); out.fov = s.fov; out.sr = s.sr; out.sd = s.sd; out.speed = 0; return out; }
    const L = legs[i], a = stops[i], b = stops[i + 1];
    if (L.fade) {                                    // 中间黑一下，直接换到下一站
      const s = t < .5 ? a : b; out.pos.copy(s.pos); lookQ(s.pos, s.at, out.quat);
      if (t < .5) { out.pos.y += sm(0, .5, t) * .55; } out.fov = s.fov; out.sr = s.sr; out.sd = s.sd; out.speed = 0; return out;
    }
    if (dir < 0 && !L.near) poseBack(L, i, a, b, t, out); else {
    L.curve.getPointAt(t, out.pos); lookQ(out.pos, a.at, qa); lookQ(out.pos, b.at, qb);
    if (L.near) out.quat.slerpQuaternions(qa, qb, sm(.05, .95, t));
    else { L.curve.getPointAt(Math.min(1, t + Math.max(.08, 5 / L.len)), p2); p2.y = out.pos.y - .12; if (p2.distanceToSquared(out.pos) < .01) qf.copy(qb); else lookQ(out.pos, p2, qf);
      out.quat.slerpQuaternions(qa, qf, sm(0, .34, t)); out.quat.slerp(qb, sm(.58, 1, t)); } }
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

// 喜多带路：每一段它跑在前面。进了屋，它回自己的垫子
export const DOG = {
  spots: [[8.6, 9], [8.5, 36.3], [8.75, 1.7], [9.0, -4.35, 2.66], [7.5, -4.5, 2.59], [5.3, -22.2, .64], 'boat', [-16.9, 4.7]],
  legs: [
    [[7.9, 18], [8.4, 29]],
    [[8.6, 30], [7.9, 20], [8.5, 10]],
    [[9.5, 1.0], [9.95, -.3, 2.59], [9.7, -2.6, 2.59]],
    [[8.4, -4.4, 2.59]],
    [],
    [[6.1, -19.8, .64], [5.2, -19.5, .5], [3.9, -19.4, .22]],
    [[-12.5, -15.2, .2], [-12.4, -13.4], [-12.8, -9], [-12.5, -5.5], [-14, 0]],
  ],
};
