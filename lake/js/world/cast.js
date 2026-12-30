// 住在这里的：阿鱼在做饭，求求在廊下睡觉，喜多带路，小克管放映机
import * as THREE from '../../vendor/three.module.js';
import { U } from './glsl.js';
import { DOG } from '../route.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const e3 = new THREE.Euler(), q4 = new THREE.Quaternion(), v3 = new THREE.Vector3();

function poser(toy) {                       // 每根骨头一个目标角度，慢慢靠过去，动作就不会跳
  const tgt = {}; for (const n in toy.bones) tgt[n] = [0, 0, 0];
  return { tgt, set(n, x = 0, y = 0, z = 0) { const a = tgt[n]; a[0] = x; a[1] = y; a[2] = z; }, add(n, x = 0, y = 0, z = 0) { const a = tgt[n]; a[0] += x; a[1] += y; a[2] += z; },
    clear() { for (const n in tgt) { const a = tgt[n]; a[0] = a[1] = a[2] = 0; } },
    apply(dt, k = 9) { const f = 1 - Math.exp(-dt * k); for (const n in tgt) { const a = tgt[n]; q4.setFromEuler(e3.set(a[0], a[1], a[2], 'YXZ')); toy.bones[n].quaternion.slerp(q4, f); } } };
}
function blinker(toy, lo = 2.6, hi = 5.5) { let next = lo, shut = 0; return (dt, force) => { next -= dt; if (next < 0) { shut = .13; next = lo + Math.random() * (hi - lo); } shut -= dt; toy.blink(force || shut > 0); }; }

export function makeCast(W, rail) {
  const { toys: T, H, info } = W, I = info.home, L = info.land, TW = info.town;
  const { ayu, dog, cat, ke, figure, pair } = T;
  // ---- 位置 ----
  const tc = I.table, rt = tc[3], TT = (x, y, z) => new THREE.Vector3(tc[0] + Math.cos(rt) * x + Math.sin(rt) * z, tc[1] + y, tc[2] - Math.sin(rt) * x + Math.cos(rt) * z);
  const AS = 1.08; ayu.scale.setScalar(AS);
  const kc = I.kitchen, cookAt = new THREE.Vector3(kc[0] - Math.cos(kc[3]) * .95, 0, kc[2] + Math.sin(kc[3]) * .95); cookAt.y = H(cookAt.x, cookAt.z);
  const seat = TT(.87, .455, .22), doorAt = new THREE.Vector3(I.door[0] + .1, 0, 1.15); doorAt.y = H(doorAt.x, doorAt.z);
  const A = { cook: { p: cookAt, yaw: kc[3] + Math.PI / 2 }, dinner: { p: new THREE.Vector3(seat.x, seat.y - .56 * AS, seat.z), yaw: -.12 }, dawn: { p: doorAt, yaw: -.23 } };
  const ap = poser(ayu), ablink = blinker(ayu); let amode = 'cook', wave = 0, talk = 0;
  // 求求
  const ch = I.chair; cat.position.set(ch[0] + .02, ch[1] + .50, ch[2] + .02); cat.rotation.y = ch[3] + .35; const catHome = cat.position.clone(), catYaw = cat.rotation.y;
  const benchCat = TT(-.87, .455, .55); const cp = poser(cat); let awake = 0, petT = 0;
  cat.parts.pupil.material.uniforms.uOff = { value: new THREE.Vector3() };
  // 喜多
  const dp = poser(dog), dblink = blinker(dog, 2, 4); const D = { p: new THREE.Vector3(), yaw: 0, ph: 0, v: 0, idle: 0, tilt: 0, init: false };
  // 小克
  const pb = L.projbase; ke.position.set(pb[0], pb[1], pb[2]); ke.scale.setScalar(1.25); const kp = poser(ke), kblink = blinker(ke, 1.8, 4); let hello = 0;
  // 公仔和毛毡小人
  const fg = L.deskspots.fig; figure.position.set(fg[0], fg[1], fg[2]); figure.rotation.y = -.67; figure.scale.setScalar(1.05);
  pair.position.set(...TW.bridge); pair.rotation.y = TW.ry + .1; pair.scale.setScalar(.86);
  // 船、门
  const boat = W.land.parts.boat, door = W.home.parts.door, bo = { x: 0, z: 0, yaw: 0, fx: 0, fz: 1, on: false };
  const camF = new THREE.Vector3(), camR = new THREE.Vector3();

  function look(toy, yaw, cam, head, o = {}) {      // 头转向来客：返回左右、上下两个角
    toy.bones[head].getWorldPosition(v3); const dx = cam.x - v3.x, dy = cam.y - v3.y, dz = cam.z - v3.z;
    return [clamp(wrap(Math.atan2(dx, dz) - yaw), -(o.max || 1.15), o.max || 1.15), clamp(-Math.atan2(dy, Math.hypot(dx, dz)), -.5, .55)];
  }
  function line(pts, s) {                           // 折线上按长度取点
    let tot = 0; const d = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); d.push(l); tot += l; }
    let u = s * tot; for (let i = 0; i < d.length; i++) { if (u <= d[i] || i === d.length - 1) { const f = d[i] > 0 ? clamp(u / d[i]) : 0, a = pts[i], b = pts[i + 1]; const x = a[0] + (b[0] - a[0]) * f, z = a[1] + (b[1] - a[1]) * f;
      const ya = a[2] ?? H(a[0], a[1]), yb = b[2] ?? H(b[0], b[1]), on = a[2] != null || b[2] != null; return [x, z, on ? ya + (yb - ya) * f : H(x, z)]; } u -= d[i]; }
    return pts[pts.length - 1]; }
  const bow = () => [bo.x + bo.fx * 1.02, bo.z + bo.fz * 1.02, .19];
  const spot = i => DOG.spots[i] === 'boat' ? bow() : DOG.spots[i];
  function dogAt(k, dir) {
    const n = DOG.spots.length - 1; k = clamp(k, 0, n); const i = Math.min(n - 1, Math.floor(k)), t = k - i; if (t < 1e-4) return spot(i); if (k >= n) return spot(n);
    if (i === 9) return spot(t < .5 ? 9 : 10);
    let s = dir >= 0 ? Math.min(1, t * 1.4) : Math.max(0, 1.4 * t - .4);
    if (i === 5) s = clamp(t * 2.9); if (i === 6) s = clamp((t - .5) / .42);
    return line([spot(i), ...DOG.legs[i], spot(i + 1)], s);
  }

  const api = {
    cat, dog, ayu, ke, A,
    pet() { awake = 1; petT = 1.2; }, isAwake: () => awake > .5,
    wave(s = 2.4) { wave = s; }, talk(s = 2.5) { talk = s; }, hello(s = 2.6) { hello = s; },
    dogPos: D.p,
    update(dt, t, s) {
      const k = s.k, cam = s.cam;
      // ---- 船 ----
      rail.boat(k, bo); const pv = boat.userData.p;
      boat.position.set(bo.x, pv[1] + Math.sin(t * 1.1) * .015, bo.z); boat.rotation.set(Math.sin(t * .8) * .012, bo.yaw, Math.sin(t * .93) * .02);
      // ---- 阿鱼 ----
      const mode = k < 8.5 ? 'cook' : k < 9.5 ? 'dinner' : 'dawn';
      if (mode !== amode) { amode = mode; ayu.position.copy(A[mode].p); ayu.rotation.y = A[mode].yaw; for (const n in ayu.bones) ayu.bones[n].quaternion.identity(); ap.clear(); ap.apply(1, 99); }
      if (!api.placed) { api.placed = 1; ayu.position.copy(A[amode].p); ayu.rotation.y = A[amode].yaw; }
      ayu.visible = mode === 'cook' ? cam.distanceTo(ayu.position) < 60 : true;
      wave = Math.max(0, wave - dt); talk = Math.max(0, talk - dt);
      const near = cam.distanceTo(ayu.position), seen = mode !== 'cook' || near < 11 || wave > 0; ap.clear();
      const [ly, lx] = look(ayu, ayu.rotation.y, cam, 'head'); const br = Math.sin(t * 1.5) * .012;
      ayu.bones.hips.position.copy(ayu.rest.hips.p);
      if (mode === 'cook') {
        const chop = sm(.1, .5, Math.sin(t * .55 + 1)) * (seen ? .25 : 1), c = -Math.abs(Math.sin(t * 8.5)) * .30 * chop;
        ap.set('spine', .08 + br, 0, 0); ap.set('chest', .07, seen ? ly * .22 : 0, 0); ap.set('head', seen ? lx * .8 + .04 : .34, seen ? ly * .72 : Math.sin(t * .4) * .12, 0);
        ap.set('armR', -.62, 0, .06); ap.set('foreR', -1.08 + c, 0, .12); ap.set('armL', -.50, 0, -.05); ap.set('foreL', -1.22, 0, -.18);
        if (wave > 0) { const w = sm(0, .35, wave) * sm(0, .3, 2.6 - wave + .3); ap.set('armL', -.1 * (1 - w) - .5 * (1 - w), 0, 2.55 * w); ap.set('foreL', -.25, 0, (.25 + .42 * Math.sin(t * 10)) * w); ap.add('spine', 0, 0, -.05 * w); }
        ayu.bones.hips.position.y += Math.sin(t * 1.5) * .003;
      } else if (mode === 'dinner') {
        ayu.bones.hips.position.y = ayu.rest.hips.p.y; const sw = Math.sin(t * 1.3);
        ap.set('legL', -1.46, 0, .04); ap.set('legR', -1.46, 0, -.04); ap.set('shinL', 1.30 + sw * .10, 0, 0); ap.set('shinR', 1.30 - sw * .10, 0, 0);
        ap.set('spine', .10 + br, ly * .2, 0); ap.set('chest', .04, ly * .22, 0); ap.set('head', lx * .8 - .02, ly * .5, Math.sin(t * .7) * .04);
        const g = talk > 0 ? sm(0, .3, talk) : 0;
        ap.set('armR', -.80 - g * .35, 0, -.02); ap.set('foreR', -.98 - g * (.5 + .25 * Math.sin(t * 5)), 0, .35); ap.set('armL', -.78, 0, .02); ap.set('foreL', -1.0, 0, -.42);
        if (wave > 0) { const w = sm(0, .35, wave); ap.set('armL', -.4 * (1 - w), 0, 2.5 * w); ap.set('foreL', -.25, 0, (.25 + .42 * Math.sin(t * 10)) * w); }
      } else {
        const w = .75 + .25 * sm(0, .3, wave);
        ap.set('spine', br, ly * .2, 0); ap.set('chest', 0, ly * .2, 0); ap.set('head', lx * .8, ly * .55, .05);
        ap.set('armR', 0, 0, -2.5 * w); ap.set('foreR', -.2, 0, -(.2 + .45 * Math.sin(t * 7.5)) * w); ap.set('armL', 0, 0, .08); ap.set('foreL', -.1, 0, 0);
        ayu.bones.hips.position.y += Math.abs(Math.sin(t * 3.75)) * .012;
      }
      ap.set('hair', -ayu.bones.head.rotation.x * .5 + Math.sin(t * 1.1) * .02, 0, Math.sin(t * .9) * .015);
      ap.apply(dt, mode === 'cook' ? 9 : 7); ablink(dt, false);
      // ---- 门：天亮时开着 ----
      if (door) door.rotation.y = -1.75 * sm(9.5, 9.6, k);
      // ---- 求求 ----
      petT = Math.max(0, petT - dt); const atTable = awake > .5 && k > 8.5 && k < 9.5, atDoor = k >= 9.5;
      if (atTable) { cat.position.set(benchCat.x, benchCat.y, benchCat.z); cat.rotation.y = rt + Math.PI / 2 - .5; }
      else if (atDoor && awake > .5) { cat.position.set(doorAt.x + 1.1, H(doorAt.x + 1.1, .9), .9); cat.rotation.y = -.5; }
      else { cat.position.copy(catHome); cat.rotation.y = catYaw; }
      cp.clear(); const breath = Math.sin(t * (awake > .5 ? 2.2 : 1.25)); cat.bones.body.scale.set(1 + breath * .012, 1 + breath * .028, 1);
      if (awake > .5) {
        const [cy, cx] = look(cat, cat.rotation.y, cam, 'head', { max: .9 }); const px = s.pointer ? s.pointer.x : 0, py = s.pointer ? s.pointer.y : 0;
        cat.getWorldDirection(camF); cam.clone().sub(cat.position).normalize(); const side = Math.sign(Math.cos(cat.rotation.y) * (cam.z - cat.position.z) + Math.sin(cat.rotation.y) * (cam.x - cat.position.x)) || 1;
        cp.set('neck', -.16 - petT * .1, cy * .35, 0); cp.set('head', cx * .5 - .10 + py * -.12, cy * .5 - px * .22 * side, petT * .28 * Math.sin(t * 6));
        cat.parts.pupil.material.uniforms.uOff.value.set(-px * .0062 * side, py * .0042, 0);
        cp.set('tail2', 0, Math.sin(t * 1.9) * .35 + .2, 0); cp.set('tail1', 0, Math.sin(t * 1.9 + .6) * .12, 0);
        cat.blink(petT > .25 || (Math.sin(t * .37) > .985)); cat.parts.pupil.visible = cat.parts.eyeO.visible;
      } else { cp.set('head', .06, 0, 0); cp.set('tail2', 0, Math.sin(t * .5) * .05, 0); cat.blink(true); cat.parts.pupil.visible = false; }
      cp.apply(dt, 6);
      // ---- 喜多 ----
      const dir = s.dir || 0, q = dogAt(k, dir); let tx = q[0], tz = q[1], ty = q[2] ?? H(q[0], q[1]);
      if (!D.init) { D.p.set(tx, ty, tz); D.init = true; D.yaw = 2.6; }
      const ox = D.p.x, oz = D.p.z; const jump = Math.hypot(tx - ox, tz - oz) > 9;
      if (jump) D.p.set(tx, ty, tz); else { const f = 1 - Math.exp(-dt * 7); D.p.x += (tx - ox) * f; D.p.z += (tz - oz) * f; D.p.y += (ty - D.p.y) * (1 - Math.exp(-dt * 10)); }
      const vx = (D.p.x - ox) / Math.max(dt, 1e-3), vz = (D.p.z - oz) / Math.max(dt, 1e-3), sp = jump ? 0 : Math.hypot(vx, vz); D.v += (Math.min(sp, 6) - D.v) * (1 - Math.exp(-dt * 8));
      const onBoat = bo.on && Math.hypot(D.p.x - bow()[0], D.p.z - bow()[1]) < .5, sitting = (k > 8.6 && k < 9.5) || onBoat;
      const beg = k > 1.6 && k < 2.4, eye = beg ? ayu.bones.head.getWorldPosition(camR) : cam;      // 在院子里，它盯着阿鱼手里的吃的
      let want = D.yaw; if (D.v > .35) { want = Math.atan2(vx, vz); D.idle = 0; } else { D.idle += dt; want = onBoat ? Math.atan2(bo.fx, bo.fz) : Math.atan2(eye.x - D.p.x, eye.z - D.p.z) + (k > 8.6 && k < 9.5 ? -.9 : 0); }
      D.yaw += wrap(want - D.yaw) * (1 - Math.exp(-dt * (D.v > .35 ? 9 : 4)));
      dog.position.copy(D.p); dog.rotation.y = D.yaw; dog.visible = cam.distanceTo(D.p) < 70;
      D.ph += dt * (4 + D.v * 5.2); const run = clamp(D.v / 2.2), amp = .15 + .62 * run, c1 = Math.sin(D.ph), c2 = Math.sin(D.ph + Math.PI);
      dp.clear(); dog.bones.hip.position.copy(dog.rest.hip.p);
      if (run > .04) {
        dp.set('fl', c1 * amp); dp.set('br', c1 * amp * .9); dp.set('fr', c2 * amp); dp.set('bl', c2 * amp * .9);
        dp.set('flp', Math.max(0, -Math.cos(D.ph)) * amp * .8); dp.set('frp', Math.max(0, Math.cos(D.ph)) * amp * .8); dp.set('blp', -Math.max(0, Math.cos(D.ph)) * amp * .5); dp.set('brp', -Math.max(0, -Math.cos(D.ph)) * amp * .5);
        dog.bones.hip.position.y += Math.abs(Math.sin(D.ph)) * .022 * run; dp.set('hip', Math.sin(D.ph * 2) * .05 * run, 0, Math.sin(D.ph) * .04 * run);
        dp.set('earL', -.15 * run + Math.sin(D.ph * 2) * .1, 0, .12 * run); dp.set('earR', -.15 * run + Math.sin(D.ph * 2) * .1, 0, -.12 * run); dp.set('tail', -.2, Math.sin(t * 16) * .5, 0); dp.set('jaw', .16 * run); dp.set('neck', -.05); dp.set('head', .04);
      } else {
        const [hy, hx] = look(dog, D.yaw, eye, 'head', { max: 1.0 }); D.tilt = Math.sin(t * .31 + 2) > .93 ? .38 : 0;
        const st = sitting || beg ? sm(.3, 1.2, D.idle) : 0;
        dog.bones.hip.position.y -= st * .060; dp.set('hip', -.50 * st); dp.set('bl', 1.25 * st, 0, .25 * st); dp.set('br', 1.25 * st, 0, -.25 * st); dp.set('blp', -.9 * st); dp.set('brp', -.9 * st); dp.set('fl', .50 * st); dp.set('fr', .50 * st);
        dp.set('neck', hx * .35 + .12 * st, hy * .45, 0); dp.set('head', hx * .45 + .18 * st, hy * .5, D.tilt); dp.set('tail', -.1, Math.sin(t * 13) * (.45 + .2 * Math.sin(t * .7)), 0);
        dp.set('jaw', .14 + .07 * Math.sin(t * 8.5)); dp.set('earL', Math.sin(t * .9) > .96 ? -.3 : 0); dp.set('body', Math.sin(t * 2.2) * .01);
      }
      dp.apply(dt, 12); dblink(dt, false);
      U.uTouch.value[0].set(D.p.x, 0, D.p.z, .6); U.uTouch.value[1].set(cam.x, 0, cam.z, .9);
      // ---- 小克 ----
      hello = Math.max(0, hello - dt); kp.clear(); const kb = Math.sin(t * 2.3);
      ke.position.y = pb[1] + Math.abs(kb) * .012; const kn = cam.distanceTo(ke.position) < 9;
      const kyaw = kn && (hello > 0 || k > 7.6 && k < 8.6) ? Math.atan2(cam.x - pb[0], cam.z - pb[2]) : pb[3] + Math.PI + .9; ke.rotation.y += wrap(kyaw - ke.rotation.y) * (1 - Math.exp(-dt * 4));
      kp.set('armL', 0, 0, .25 + kb * .18); kp.set('armR', 0, 0, hello > 0 ? -1.15 + Math.sin(t * 11) * .45 : -.25 - kb * .18);
      for (let i = 1; i <= 4; i++) kp.set('l' + i, Math.sin(t * 2.3 + i * 1.6) * .10);
      kp.apply(dt, 10); kblink(dt, false);
      // 毛毡小人在桥上轻轻晃
      pair.rotation.z = Math.sin(t * 1.1) * .02;
    },
  };
  return api;
}
