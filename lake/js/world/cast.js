// 住在这里的：阿鱼过她的一天（上班、做手工、做饭、看书、钓鱼），求求找暖和的地方睡，喜多带路，小克在书桌上，有电影时去管放映机
import * as THREE from '../../vendor/three.module.js';
import { U } from './glsl.js';
import { bodyShadow } from './props.js';
import { DOG, HOME, SEAT, DOCK, TOWN, CINEMA } from '../route.js';

import { clamp, sm, wrap, poser, blinker, makeNav, quadGait, stepToward, roamer } from './pets.js';
const q4 = new THREE.Quaternion(), e3 = new THREE.Euler(), v3 = new THREE.Vector3(), LEGS = { fl: 1, fr: 1, bl: 1, br: 1, flp: 1, frp: 1, blp: 1, brp: 1 };

export function makeCast(W, rail) {
  const { toys: T, H, info } = W, I = info.home, L = info.land, TW = info.town, RM = info.room, F = RM.F;
  const { ayu, dog, cat, ke, figure, pair } = T;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  // ---- 阿鱼会待的地方 ----
  const AS = 1.08, SIT = .56 * AS; ayu.scale.setScalar(AS);
  const dk = RM.deskChair, de = L.dockend, SS = RM.sofaSeats[1], X0 = RM.box[0], Z0 = RM.box[2];
  const SP = {
    door:  { p: V(9.95, F, -.45), yaw: 0, pose: 'stand', path: [[9.95, -1.3]] },
    type:  { p: V(dk[0], dk[1] - SIT, dk[2]), yaw: Math.PI, pose: 'type', path: [[9.9, -4.6], [9.7, -6.0]] },
    read:  { p: V(SS[0], SS[1] - SIT + .01, SS[2]), yaw: Math.atan2(-Math.cos(SS[3]), -Math.sin(SS[3])), pose: 'read', path: [[8.5, -2.3], [7.0, -2.35], [6.0, -3.0], [5.6, -4.0]] },      // 晚上窝在弧形沙发上看书，对着炉火
    cook:  { p: V(RM.cook[0], F, RM.cook[2]), yaw: Math.PI / 2, pose: 'cook', path: [[11.6, -3.3], [12.4, -3.45], [14.15, -3.5]] },
    craft: { p: V(RM.craftSeat[0], RM.craftSeat[1] - SIT + .01, RM.craftSeat[2]), yaw: 0, pose: 'craft', path: [[11.4, -2.7]] },      // 在工具房的手工台上戳羊毛毡
    fish:  { p: V(de[0] - .16, L.dock[2] - SIT + .02, de[2] - .62), yaw: -2.82, pose: 'fish', out: 1 },
  };
  const MID = [9.95, -3.0];
  // 一天怎么过：白天上班（她是远程办公），傍晚做饭，晚上在窗边看书；秋天下午做手工，夏天白天去码头钓鱼，夜深了看着书睡着
  const plan = (h, si) => si === 1 && h >= 10 && h < 17 ? 'fish' : h >= 18 && h < 19.75 ? 'cook' : h >= 9 && h < 18 ? (si === 2 && h >= 14 || si === 0 && h >= 15.5 ? 'craft' : 'type') : 'read';
  const ap = poser(ayu), ablink = blinker(ayu); let at = null, going = null, wave = 0, talk = 0, glance = 0, glanceT = 6, inHouse = false, wph = 0, greet = 0, bookLie = 0, waveOff = 0;
  const book = new THREE.Group(); { const M = c => new THREE.MeshBasicMaterial({ color: c }), B = (w, h, d, c, x, y, z, to) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); to.add(m); };      // 摊开的一本书：两片封面撑开一点，中间两叠纸，封面上有书名的位置
    for (const s of [-1, 1]) { const g = new THREE.Group(); g.rotation.z = s * .26; B(.106, .005, .152, '#7c4032', s * .053, 0, 0, g); B(.098, .011, .142, '#d9cbb0', s * .050, .008, 0, g); B(.094, .003, .138, '#eadfc8', s * .048, .015, 0, g); for (let i = 0; i < 7; i++) B(.066 - (i % 3) * .009, .0006, .0032, '#a08f78', s * .047, .0168, -.05 + i * .0165, g); B(.058, .0012, .026, '#d9b56a', s * .053, -.0032, -.034, g); book.add(g); } B(.014, .006, .152, '#6a3529', 0, -.001, 0, book); }
  book.visible = false; W.scene.add(book);
  // 屋里的路；从屋外看时，不在外壳里的人和动物先藏起来（屋里比外壳大）
  const nav = makeNav(info.nav), inBox = (x, z) => x > RM.box[0] && x < RM.box[1] && z > RM.box[2] && z < RM.box[3], inShell = (x, z) => x > 4.3 && x < 13.7 && z > -5.7 && z < -.2;
  const sunny = c => c.si !== 3 && c.h > 8 && c.h < 18.5, night = c => c.h >= 22.5 || c.h < 6.5;
  // 求求：灰虎斑，自己在屋里走。夜里和冬天爱待在炉边的垫子上，白天去窗台晒太阳，有人坐下就跳上沙发挨着
  const cp = poser(cat), cblink = blinker(cat, 3, 7), CG = { ph: 0, tr: 0 }, CATG = { leg: .185, smin: .04, smax: .22, k: .26, duty: .64, dmin: .34, trotV: 1.5, bend: .9 }; let awake = 1, petT = 0;
  cat.parts.pupil.material.uniforms.uOff = { value: new THREE.Vector3() };
  const CR = roamer(nav, { r: 1, speed: .62, turn: 4.2, F, spots: {
    bed:  { p: [RM.cat[0], RM.cat[1] + .005, RM.cat[2]], yaw: 1.9, pose: 'sleep', stay: [70, 160], w: c => night(c) ? 6 : c.si === 3 ? 3 : 1 },
    sill: { p: [RM.catsill[0], RM.catsill[1] + .005, RM.catsill[2] + .03], yaw: 1.95, pose: 'sit', stay: [40, 90], via: [[RM.catsill[0], F, RM.catsill[2] + .62]], w: c => sunny(c) ? 5 : night(c) ? .3 : 1.5 },
    sofa: { p: [RM.sofaSeats[2][0], RM.sofaSeats[2][1] + .005, RM.sofaSeats[2][2]], yaw: 2.5, pose: 'loaf', stay: [50, 110], via: [[X0 + 3.81, F, Z0 + 3.16]], w: c => c.seat ? 3 : 2.5 },
    rug:  { p: [X0 + 2.3, F + .015, Z0 + 4.55], yaw: -1.2, pose: 'sit', stay: [18, 40], w: 1.2 },
    cook: { p: [X0 + 11.4, F, Z0 + 2.5], yaw: 2.4, pose: 'sit', stay: [25, 50], w: c => c.ayu === 'cook' ? 5 : .4 },
    bedA: { p: [X0 + 1.6, RM.bed[1] + .005, Z0 + 7.15], yaw: 1.4, pose: 'loaf', stay: [60, 140], via: [[X0 + 2.62, F, Z0 + 6.9]], w: c => night(c) ? 2 : .8 },
    desk: { p: [RM.deskChair[0] - .8, F, RM.deskChair[2] + .6], yaw: 2.6, pose: 'sit', stay: [20, 40], w: c => c.ayu === 'type' ? 1.5 : .3 },
  } });
  // 喜多：柯基。屋外跟着来客跑，进了屋有自己的垫子；来客坐下，它过来趴在脚边
  const dp = poser(dog), dblink = blinker(dog, 2, 4), DG = { ph: 0, tr: 0 }, DOGG = { leg: .185, smin: .05, smax: .30, k: .2, duty: .6, dmin: .22, trotV: .9, bend: 1 };
  const D = { p: new THREE.Vector3(), yaw: 0, v: 0, idle: 0, tilt: 0, init: false, wasIn: false, greet: 0, sat: 0, barkN: 0, barkT: 0, barkA: 0, wake: 0, yardK: 0 };
  const DR = roamer(nav, { r: 2, speed: .95, turn: 4.5, F, spots: {
    cushion: { p: [RM.dog[0], RM.dog[1], RM.dog[2]], yaw: .9, pose: 'sleep', stay: [60, 150], w: c => night(c) ? 5 : c.si === 3 ? 2.5 : 1.5 },
    desk:    { p: [RM.deskmat[0], RM.deskmat[1], RM.deskmat[2]], yaw: 2.9, pose: 'sleep', stay: [50, 120], w: c => c.ayu === 'type' ? 6 : .3 },
    hearth:  { p: [RM.dogrug[0], RM.dogrug[1], RM.dogrug[2]], yaw: -1.57, pose: 'lie', stay: [50, 120], w: c => c.si === 3 || night(c) ? 4 : 1 },
    feet:    { p: [RM.seat[0] - .1, F, RM.seat[2] + .72], yaw: 2.8, pose: 'lie', stay: [40, 90], w: c => c.seat ? 8 : 0 },
    mat:     { p: [9.55, F, -1.3], yaw: 2.9, pose: 'sit', stay: [15, 30], w: .5 },
    kitchen: { p: [X0 + 10.6, F, Z0 + 1.4], yaw: 1.57, pose: 'sit', stay: [30, 60], w: c => c.ayu === 'cook' ? 7 : 0 },
    mid:     { p: [9.5, F, -3.9], yaw: 0, pose: 'sit', stay: [6, 10], w: 0 },
  } });
  CR.put('bed'); DR.put('cushion');
  // 小克：平时在书桌上，露天电影那边有人了就去管放映机
  const pb = L.projbase, kd = RM.ke; const kp = poser(ke), kblink = blinker(ke, 1.8, 4); let hello = 0, keOut = null;
  // 公仔在书桌上，毛毡小人在桥上
  figure.position.set(RM.laptop[0] - .36, RM.laptop[1], RM.laptop[2] + .22); figure.rotation.y = .5; figure.scale.setScalar(.95);
  pair.position.set(...TW.bridge); pair.rotation.y = TW.ry + .1; pair.scale.setScalar(.86);
  const boat = W.land.parts.boat, door = W.home.parts.door, dglass = W.home.parts.doorglass, bo = { x: 0, z: 0, yaw: 0, fx: 0, fz: 1, on: false };
  const camF = new THREE.Vector3(), camR = new THREE.Vector3();

  function look(toy, yaw, cam, head, o = {}) {      // 头转向来客：返回左右、上下两个角
    toy.bones[head].getWorldPosition(v3); const dx = cam.x - v3.x, dy = cam.y - v3.y, dz = cam.z - v3.z;
    return [clamp(wrap(Math.atan2(dx, dz) - yaw), -(o.max || 1.15), o.max || 1.15), clamp(-Math.atan2(dy, Math.hypot(dx, dz)), -.5, .55)];
  }
  function line(pts, s) {                           // 折线上按长度取点
    let tot = 0; const d = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); d.push(l); tot += l; }
    let u = s * tot; for (let i = 0; i < d.length; i++) { if (u <= d[i] || i === d.length - 1) { const f = d[i] > 0 ? clamp(u / d[i]) : 0, a = pts[i], b = pts[i + 1]; const x = a[0] + (b[0] - a[0]) * f, z = a[1] + (b[1] - a[1]) * f;
      const ya = a[2] ?? H(a[0], a[1]), yb = b[2] ?? H(b[0], b[1]), on = a[2] != null || b[2] != null; return [x, z, on ? ya + (yb - ya) * f : H(x, z), tot]; } u -= d[i]; }
    return pts[pts.length - 1]; }
  const bow = () => [bo.x + bo.fx * 1.02, bo.z + bo.fz * 1.02, .19];
  const spot = i => DOG.spots[i] === 'boat' ? bow() : DOG.spots[i];
  function dogAt(k, dir) {
    const n = DOG.spots.length - 1; k = clamp(k, 0, n); const i = Math.min(n - 1, Math.floor(k)), t = k - i; if (t < 1e-4) return spot(i); if (k >= n) return spot(n);
    if (i === SEAT) return spot(t < .5 ? SEAT : DOCK);
    let s = dir >= 0 ? Math.min(1, t * 1.4) : Math.max(0, 1.4 * t - .4);
    if (i === DOCK) s = clamp(t * 2.9); if (i === TOWN) s = clamp((t - .31) / .5);
    return line([spot(i), ...DOG.legs[i], spot(i + 1)], s);
  }
  function place(n) { const s = SP[n]; at = n; going = null; ayu.position.copy(s.p); ayu.rotation.y = s.yaw; for (const b in ayu.bones) ayu.bones[b].quaternion.identity(); ap.clear(); ap.apply(1, 99); }
  function go(n) { const a = SP[at], b = SP[n]; if (a.out || b.out) return place(n);
    const raw = nav.path([ayu.position.x, ayu.position.z], [b.p.x, b.p.z], 2); let len = 0; for (let i = 1; i < raw.length; i++) len += Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]);
    going = { to: n, pts: raw.map(q => [q[0], q[1], F]), s: 0, len: Math.max(len, .01) }; ayu.position.y = F; }

  const api = {
    cat, dog, ayu, ke, SP,
    pet() { awake = 1; petT = 1.4; api.onSound && api.onSound('purr'); }, isAwake: () => awake > .5, bark(n = 2) { D.barkN = n; D.barkT = 0; D.wake = 1; }, catPos: CR.st.p, pets: { CR, DR }, onSound: null,
    wave(s = 2.4) { wave = s; }, talk(s = 2.5) { talk = s; glance = Math.max(glance, s + 1); }, hello(s = 2.6) { hello = s; },
    doing: () => going ? 'walk' : at, dogPos: D.p, settle() { if (going) place(going.to); },
    update(dt, t, s) {
      const k = s.k, cam = s.cam, h = s.h ?? 19, si = s.season ?? 3;
      // ---- 船 ----
      rail.boat(k, bo); const pv = boat.userData.p;
      boat.position.set(bo.x, pv[1] + Math.sin(t * 1.1) * .015, bo.z); boat.rotation.set(Math.sin(t * .8) * .012, bo.yaw, Math.sin(t * .93) * .02);
      // ---- 阿鱼 ----
      if (k >= 2.9) inHouse = true; else if (k < 1.4) inHouse = false;
      const meet = !inHouse && k > 1.72 && s.to <= 2, want = meet ? 'door' : plan(h, si);
      if (at == null) place(want); else if (!going && want !== at) { if (cam.distanceTo(ayu.position) > 28 || want === 'door' && SP[at]?.out) place(want); else go(want); } else if (going && going.to !== want && want === 'door') place('door');
      wave = Math.max(0, wave - dt); talk = Math.max(0, talk - dt); glance = Math.max(0, glance - dt); glanceT -= dt;
      const near = cam.distanceTo(ayu.position); if (glanceT < 0) { glanceT = 11 + Math.random() * 9; if (near < 7.5 && !going) glance = 2.6; }
      const doze = at === 'read' && (h >= .5 && h < 7), seen = !doze && (glance > 0 || wave > 0 || at === 'door'), [ly, lx] = look(ayu, ayu.rotation.y, cam, 'head'), br = Math.sin(t * 1.5) * .012, lk = seen ? 1 : 0;
      ap.clear(); ayu.bones.hips.position.copy(ayu.rest.hips.p); book.visible = false;
      const g = talk > 0 ? sm(0, .3, talk) : 0, sw = Math.sin(t * 1.3);
      const seated = () => { ap.set('legL', -1.46, 0, .04); ap.set('legR', -1.46, 0, -.04); ap.set('shinL', 1.30, 0, 0); ap.set('shinR', 1.30, 0, 0); };
      if (going) {
        going.s += dt * 1.25 / going.len; const q = line(going.pts, Math.min(1, going.s)), ox = ayu.position.x, oz = ayu.position.z; ayu.position.set(q[0], F, q[1]);
        const yw = Math.atan2(q[0] - ox, q[1] - oz); if (Math.hypot(q[0] - ox, q[1] - oz) > 1e-4) ayu.rotation.y += wrap(yw - ayu.rotation.y) * (1 - Math.exp(-dt * 7));
        wph += dt * 7.6; const c = Math.sin(wph);
        ap.set('legL', c * .52); ap.set('legR', -c * .52); ap.set('shinL', Math.max(0, -Math.cos(wph)) * .75); ap.set('shinR', Math.max(0, Math.cos(wph)) * .75);
        ap.set('armL', -c * .32, 0, .05); ap.set('armR', c * .32, 0, -.05); ap.set('foreL', -.25); ap.set('foreR', -.25); ap.set('spine', .04 + br); ap.set('head', 0, 0, 0);
        ayu.bones.hips.position.y += Math.abs(Math.cos(wph)) * .014;
        if (going.s >= 1) place(going.to);
      } else if (at === 'door') {
        const w = sm(0, .35, wave) * sm(0, .3, 2.9 - wave + .3);
        ap.set('spine', br, ly * .2, 0); ap.set('chest', 0, ly * .2, 0); ap.set('head', lx * .8, ly * .55, .04);
        ap.set('armR', 0, 0, -2.5 * w - .06); ap.set('foreR', -.2, 0, -(.2 + .45 * Math.sin(t * 7.5)) * w); ap.set('armL', -g * .5, 0, .08); ap.set('foreL', -.1 - g * (.8 + .25 * Math.sin(t * 5)), 0, 0);
      } else if (at === 'cook') {
        const chop = sm(.1, .5, Math.sin(t * .55 + 1)) * (seen ? .25 : 1), c = -Math.abs(Math.sin(t * 8.5)) * .30 * chop;
        ap.set('spine', .08 + br, 0, 0); ap.set('chest', .07, ly * .22 * lk, 0); ap.set('head', seen ? lx * .8 + .04 : .34, seen ? ly * .72 : Math.sin(t * .4) * .12, 0);
        ap.set('armR', -.62, 0, .06); ap.set('foreR', -1.08 + c, 0, .12); ap.set('armL', -.50, 0, -.05); ap.set('foreL', -1.22, 0, -.18);
        if (wave > 0) { const w = sm(0, .35, wave) * sm(0, .3, 2.6 - wave + .3); ap.set('armL', -.6 * (1 - w), 0, 2.55 * w); ap.set('foreL', -.25, 0, (.25 + .42 * Math.sin(t * 10)) * w); }
        ayu.bones.hips.position.y += Math.sin(t * 1.5) * .003;
      } else {
        seated(); ayu.bones.hips.position.y = ayu.rest.hips.p.y;
        if (at === 'type') { const ty = Math.sin(t * 13) * .035 * (seen ? .2 : 1);
          ap.set('spine', .12 + br, ly * .25 * lk, 0); ap.set('chest', .06, ly * .3 * lk, 0); ap.set('head', seen ? lx * .7 : .2 + Math.sin(t * .3) * .03, seen ? ly * .6 : Math.sin(t * .23) * .08, 0);
          ap.set('armR', -.86 - g * .3, 0, .04); ap.set('foreR', -.92 + ty - g * (.5 + .25 * Math.sin(t * 5)), 0, .2); ap.set('armL', -.84, 0, -.04); ap.set('foreL', -.94 - ty, 0, -.2);
        } else if (at === 'craft') { const pk = -Math.abs(Math.sin(t * 5.2)) * .16 * (seen ? .2 : 1);
          ap.set('spine', .16 + br, ly * .2 * lk, 0); ap.set('chest', .08, ly * .25 * lk, 0); ap.set('head', seen ? lx * .7 : .36, seen ? ly * .6 : -.1, 0);
          ap.set('armR', -.74 - g * .3, 0, .0); ap.set('foreR', -1.0 + pk - g * .5, 0, .34); ap.set('armL', -.70, 0, .0); ap.set('foreL', -1.12, 0, -.36);
        } else if (at === 'fish') {
          ap.set('shinL', 1.30 + sw * .12, 0, 0); ap.set('shinR', 1.30 - sw * .12, 0, 0);
          ap.set('spine', .10 + br, ly * .25 * lk, 0); ap.set('chest', .04, ly * .25 * lk, 0); ap.set('head', seen ? lx * .7 : .05, seen ? ly * .6 : Math.sin(t * .2) * .15, 0);
          ap.set('armR', -.8, 0, -.1); ap.set('foreR', -.75, 0, .3); ap.set('armL', -.8, 0, .1); ap.set('foreL', -.8, 0, -.3);
        } else {                                      // 看书；夜深了就看着书睡着
          const dz = doze ? 1 : 0;
          ap.set('shinL', 1.30 + sw * .05 * (1 - dz), 0, 0); ap.set('shinR', 1.30 - sw * .05 * (1 - dz), 0, 0);
          ap.set('spine', .05 + br * (1 + dz), ly * .22 * lk, dz * .08); ap.set('chest', .05, ly * .3 * lk, 0); ap.set('head', seen ? lx * .7 : .40 + dz * .26, seen ? ly * .6 : dz * .12, dz * .14);
          ap.set('armR', -.346 + dz * .016 - g * .3, .223 - dz * .045, .205 + dz * .126); ap.set('foreR', -1.416 + dz * .678 - g * .4, .108 - dz * .212, .722 - dz * .194); ap.set('armL', -.346 + dz * .016, -.223 + dz * .045, -.205 - dz * .126); ap.set('foreL', -1.416 + dz * .678, -.108 + dz * .212, -.722 + dz * .194);      // 两只手扶着书的下角（角度是解出来的）
          book.visible = true; bookLie += (dz - bookLie) * (1 - Math.exp(-dt * 3));
          if (Math.sin(t * .21) > .985 && !dz) ap.add('foreR', .25, 0, 0);                 // 翻一页
        }
        if (wave > 0) { const w = sm(0, .35, wave); ap.set('armL', -.4 * (1 - w), 0, 2.5 * w); ap.set('foreL', -.25, 0, (.25 + .42 * Math.sin(t * 10)) * w); }
      }
      ap.set('hair', -ayu.bones.head.rotation.x * .5 + Math.sin(t * 1.1) * .02, 0, Math.sin(t * .9) * .015);
      ap.apply(dt, going ? 12 : 7); ablink(dt, doze); ayu.visible = near < 80;
      if (book.visible) {      // 书跟着手走：平时以左手为准，左手在挥的时候以右手为准；睡着了书摊在腿上
        const R = wave > 0 || waveOff > 0; waveOff = wave > 0 ? .8 : Math.max(0, waveOff - dt); ayu.updateMatrixWorld(true); ayu.bones[R ? 'handR' : 'handL'].getWorldPosition(v3); ayu.bones.chest.getWorldQuaternion(q4); e3.setFromQuaternion(q4, 'YXZ');
        const yw = e3.y, sx = (R ? 1 : -1) * .097 * AS, up = .070 - .052 * bookLie, fw = .058 - .02 * bookLie; book.position.set(v3.x + Math.cos(yw) * sx + Math.sin(yw) * fw, v3.y + up, v3.z - Math.sin(yw) * sx + Math.cos(yw) * fw); book.rotation.set(-.9 * (1 - bookLie), yw, 0, 'YXZ');
      }
      // ---- 门：阿鱼出来迎客时开着，客人进了屋就带上 ----
      if (door) { const o = sm(1.72, 1.9, k) * (1 - sm(2.94, 3, k)) * (k < 3.02 ? 1 : 0); door.rotation.y += (-1.75 * o - door.rotation.y) * (1 - Math.exp(-dt * 5)); if (dglass) dglass.rotation.y = door.rotation.y; }
      // ---- 求求 ----
      const ctx = { h, si, seat: !!s.indoor && k > SEAT - .3 && k < SEAT + .5, ayu: going ? 'walk' : at };
      CR.update(dt, ctx); const cs = CR.st, cpose = CR.pose(); cat.position.copy(cs.p); cat.rotation.y = cs.yaw; petT = Math.max(0, petT - dt);
      if (cpose !== 'sleep') awake = 1; else awake = Math.max(petT > 0 ? 1 : 0, awake - dt * .1);
      cp.clear(); let cdy = 0; const [cy, cx] = look(cat, cs.yaw, cam, 'head', { max: .9 }), cnear = sm(6, 3, cam.distanceTo(cs.p)), breath = Math.sin(t * (awake > .5 ? 2.2 : 1.25));
      cat.bones.body.scale.set(1 + breath * .012, 1 + breath * .026, 1); let casleep = false;
      if (cs.mode === 'walk') { const g = quadGait(CG, cp, cs.ds, cs.v, CATG); cdy += g.bob; cp.set('hip', 0, g.sway, 0); cp.set('body', 0, -g.sway * .6, 0);
        cp.set('tail1', -.35, Math.sin(t * 2.3) * .14, 0); cp.set('tail2', -.2, Math.sin(t * 2.3 + .8) * .16, 0); cp.set('tail3', .45, Math.sin(t * 2.3 + 1.6) * .2, 0); cp.set('neck', -.06, cy * .2 * cnear, 0); cp.set('head', .04, cy * .3 * cnear, 0);
      } else if (cs.mode === 'hop') { if (cs.crouch > 0 && cs.air < .5) { cdy -= .05; cp.set('fl', .35); cp.set('fr', .35); cp.set('flp', -.6); cp.set('frp', -.6); cp.set('bl', -.7); cp.set('br', -.7); cp.set('blp', 1.2); cp.set('brp', 1.2); cp.set('neck', -.2); }
        else { cp.set('fl', -.95); cp.set('fr', -.95); cp.set('bl', .85); cp.set('br', .85); cp.set('hip', -.25); cp.set('neck', .15); } cp.set('tail1', -.2); cp.set('tail3', .2);
      } else { const e = sm(.1, 1.2, cs.restT), sit = cpose === 'sit' ? e : 0, lf = cpose === 'loaf' || cpose === 'sleep' ? e : 0, slp = cpose === 'sleep' ? sm(3, 7, cs.restT) * (1 - sm(.3, .8, awake)) : 0, aw = 1 - slp; casleep = slp > .5;
        cdy -= .115 * sit + .128 * lf; cp.set('hip', -.62 * sit); cp.set('fl', .62 * sit - 1.5 * lf, 0, .25 * lf); cp.set('fr', .62 * sit - 1.5 * lf, 0, -.25 * lf); cp.set('flp', 2.2 * lf); cp.set('frp', 2.2 * lf);
        cp.set('bl', -.85 * sit - 1.35 * lf, 0, -.3 * sit - .35 * lf); cp.set('br', -.85 * sit - 1.35 * lf, 0, .3 * sit + .35 * lf); cp.set('blp', 1.5 * sit + 1.6 * lf); cp.set('brp', 1.5 * sit + 1.6 * lf);
        const tw = Math.sin(t * 1.7) * .1 * aw; cp.set('tail1', .75 * sit + .3 * lf, .9 * sit + 1.3 * lf + tw, 0); cp.set('tail2', .3 * lf, 1.0 * (sit + lf) + tw, 0); cp.set('tail3', .4 * lf, .8 * sit + .9 * lf + tw * 2, 0);
        const px = s.pointer ? s.pointer.x : 0, py = s.pointer ? s.pointer.y : 0, lk = aw * cnear;
        cp.set('neck', .45 * sit + .25 * lf + .35 * slp + cx * .3 * lk - petT * .08, cy * .4 * lk, 0); cp.set('head', .2 * sit + .1 * lf + .25 * slp + cx * .45 * lk - py * .1 * lk, cy * .5 * lk, petT * .25 * Math.sin(t * 6));
        cat.parts.pupil.material.uniforms.uOff.value.set(-px * .005 * lk, py * .004 * lk, 0);
      }
      cat.bones.hip.position.copy(cat.rest.hip.p); cat.bones.hip.position.y += cdy; cp.apply(dt, 9, cs.mode === "walk" ? LEGS : null, 45); cblink(dt, casleep || petT > .3 && Math.sin(t * 3) > 0); cat.parts.pupil.visible = cat.parts.eyeO.visible;
      // ---- 喜多 ----
      let ds = 0, pose = 'stand', rt = 0; const dir = s.dir || 0;
      if (s.indoor) {
        if (!D.wasIn) { D.wasIn = true; DR.place(9.8, F, -1.0, Math.PI); DR.go('mid'); D.greet = 1; D.barkN = 2; D.barkT = .5; }
        if (D.greet && DR.st.mode === 'rest') { D.greet = 0; DR.st.left = 5; }
        if (ctx.seat && !D.sat && DR.st.mode === 'rest') { D.sat = 1; DR.go('feet'); } if (!ctx.seat) D.sat = 0;
        DR.update(dt, { ...ctx, hurry: D.greet }); D.p.copy(DR.st.p); D.yaw = DR.st.yaw; D.v = DR.st.v; ds = DR.st.ds; pose = DR.pose(); rt = DR.st.restT;
      } else {
        const q = dogAt(k, dir), tx = q[0], tz = q[1]; if (D.wasIn) { D.wasIn = false; D.p.set(9.95, H(9.95, .9), .9); D.yaw = 0; D.v = 0; }
        const dist = Math.hypot(tx - D.p.x, tz - D.p.z), onBoat = bo.on && DOG.spots[Math.round(clamp(k, 0, DOG.spots.length - 1))] === 'boat' && dist < 1.2 || bo.on && Math.hypot(D.p.x - bow()[0], D.p.z - bow()[1]) < .6;
        if (!D.init || dist > 14 || onBoat) { D.p.set(tx, q[2] ?? H(tx, tz), tz); if (!D.init) D.yaw = 2.6; if (onBoat) D.yaw = Math.atan2(bo.fx, bo.fz); D.init = true; D.v = 0; }
        else { ds = stepToward(D, tx, tz, dt, { speed: clamp(dist * 2.4, 1.1, 7.5), turn: 7.5, final: true, brake: 2.8, stop: .14, acc: 5 }); const gy = q[2] ?? H(D.p.x, D.p.z); D.p.y += (gy - D.p.y) * (1 - Math.exp(-dt * 12)); }
        if (D.v < .05) { D.idle += dt; if (!onBoat && D.idle > 1.2) { const d = wrap(Math.atan2(cam.x - D.p.x, cam.z - D.p.z) - D.yaw); if (Math.abs(d) > 1.1) { const dy2 = clamp(d, -2.2 * dt, 2.2 * dt); D.yaw += dy2; ds = Math.abs(dy2) * .1; } } } else D.idle = 0;
        pose = onBoat || D.idle > 2.5 ? 'sit' : 'stand'; rt = Math.max(0, D.idle - 2.5) + (onBoat ? 2 : 0);
        if (k > 1.55 && D.yardK <= 1.55 && dir > 0) { D.barkN = 2; D.barkT = .2; } D.yardK = k;
      }
      D.barkT -= dt; D.barkA = Math.max(0, D.barkA - dt); D.wake = Math.max(0, D.wake - dt * .15); if (D.barkN > 0 && D.barkT <= 0) { D.barkN--; D.barkT = .34 + Math.random() * .12; D.barkA = .2; D.wake = 1; api.onSound && api.onSound('bark'); }
      dog.position.copy(D.p); dog.rotation.y = D.yaw; dog.visible = cam.distanceTo(D.p) < 70;
      dp.clear(); let ddy = 0; const moving = D.v > .03 || ds > 1e-4, bk = sm(0, .08, D.barkA), [hy, hx] = look(dog, D.yaw, cam, 'head', { max: 1.0 });
      if (moving) { const g = quadGait(DG, dp, ds, Math.max(D.v, .25), DOGG), run = clamp(D.v / 3); ddy += g.bob; dp.set('hip', Math.sin(DG.ph * Math.PI * 4) * .03 * run, g.sway, 0); dp.set('body', 0, -g.sway * .5, 0);
        dp.set('earL', -.12 * run, 0, .1 * run); dp.set('earR', -.12 * run, 0, -.1 * run); dp.set('tail', -.2, Math.sin(t * 15) * .5, 0); dp.set('jaw', .1 + .1 * run + .5 * bk); dp.set('neck', -.05 - .2 * bk, hy * .25, 0); dp.set('head', .04 - .2 * bk, hy * .3, 0);
      } else { const e = pose === 'stand' ? 0 : sm(.15, 1.3, rt), lie = pose === 'lie' || pose === 'sleep' ? e : 0, sit = pose === 'sit' ? e : 0, slp = pose === 'sleep' ? sm(2.5, 6, rt) * (1 - sm(.2, .7, D.wake)) : 0, aw = 1 - slp, calm = s.indoor ? .4 : 1;
        D.tilt = aw > .5 && Math.sin(t * .31 + 2) > .93 ? .38 : 0; ddy -= .098 * lie + .085 * sit;
        dp.set('hip', -.26 * sit); dp.set('fl', .26 * sit - 1.45 * lie); dp.set('fr', .26 * sit - 1.45 * lie); dp.set('bl', -1.1 * sit - 1.25 * lie, 0, -.35 * sit - .5 * lie); dp.set('br', -1.1 * sit - 1.25 * lie, 0, .35 * sit + .5 * lie); dp.set('blp', 1.3 * sit + .5 * lie); dp.set('brp', 1.3 * sit + .5 * lie);
        dp.set('neck', hx * .35 * aw + .12 * sit + .12 * lie * aw + .6 * slp - .3 * bk, hy * .45 * aw, 0); dp.set('head', hx * .45 * aw + .1 * sit + .28 * slp - .25 * bk, hy * .5 * aw, D.tilt);
        dp.set('tail', -.1, Math.sin(t * 13 * calm) * (.45 + .2 * Math.sin(t * .7)) * calm * aw, 0); dp.set('jaw', (s.indoor ? .03 : .14 + .07 * Math.sin(t * 8.5)) * aw + .55 * bk); dp.set('earL', aw * (Math.sin(t * .9) > .96 ? -.3 : 0)); const br2 = Math.sin(t * (slp > .5 ? 1.3 : 2.2)); dog.bones.body.scale.set(1 + br2 * .01, 1 + br2 * .02, 1);
        dblink(dt, slp > .5);
      }
      if (moving) dblink(dt, false);
      dog.bones.hip.position.copy(dog.rest.hip.p); dog.bones.hip.position.y += ddy + bk * .012; dp.apply(dt, 11, moving ? LEGS : null, 45);
      U.uTouch.value[0].set(D.p.x, 0, D.p.z, .6); U.uTouch.value[1].set(cam.x, 0, cam.z, .9);
      // 从屋外看：屋里比外壳大，站在外壳外面的先不显示
      cat.visible = ke.visible = figure.visible = true; if (!s.indoor) for (const o of [ayu, cat, dog, ke, figure, book]) if (inBox(o.position.x, o.position.z) && !inShell(o.position.x, o.position.z)) o.visible = false;
      // ---- 小克 ----
      const out = k > CINEMA - .7; if (out !== keOut) { keOut = out; if (out) { ke.position.set(pb[0], pb[1], pb[2]); ke.scale.setScalar(1.25); } else { ke.position.set(kd[0], kd[1], kd[2]); ke.scale.setScalar(.46); ke.rotation.y = .3; } }
      hello = Math.max(0, hello - dt); kp.clear(); const kb = Math.sin(t * 2.3), ky0 = out ? pb[1] : kd[1];
      ke.position.y = ky0 + Math.abs(kb) * .012 * (out ? 1 : .4); const kn = cam.distanceTo(ke.position) < (out ? 9 : 3.2);
      const kyaw = kn && (hello > 0 || !out || k > CINEMA - .4) ? Math.atan2(cam.x - ke.position.x, cam.z - ke.position.z) : out ? pb[3] + Math.PI + .9 : .3 + Math.sin(t * .17) * .5; ke.rotation.y += wrap(kyaw - ke.rotation.y) * (1 - Math.exp(-dt * 4));
      kp.set('armL', 0, 0, .25 + kb * .18); kp.set('armR', 0, 0, hello > 0 ? -1.15 + Math.sin(t * 11) * .45 : -.25 - kb * .18);
      for (let i = 1; i <= 4; i++) kp.set('l' + i, Math.sin(t * 2.3 + i * 1.6) * .10);
      kp.apply(dt, 10); kblink(dt, false);
      pair.rotation.z = Math.sin(t * 1.1) * .02;
      // ---- 屋里脚下的影子 ----
      if (s.indoor) { const low = pose === 'lie' || pose === 'sleep' ? sm(.15, 1.3, rt) : 0, cl = cpose === 'loaf' || cpose === 'sleep' ? sm(.1, 1.2, cs.restT) : 0, yw = ayu.rotation.y, sit = !going && at !== 'door' && at !== 'cook', fx = Math.sin(yw), fz = Math.cos(yw);
        bodyShadow(0, D.p.x, D.p.y, D.p.z, D.yaw, .40 + .04 * low, .235 + .05 * low, .80 + .16 * low); bodyShadow(1, cs.p.x, cs.p.y, cs.p.z, cs.yaw, .27, .15 + .05 * cl, (cs.mode === 'hop' && cs.air > .3 ? .3 : .78) + .16 * cl);
        bodyShadow(2, ayu.position.x + (sit ? fx * .10 : 0), ayu.position.y + (sit ? SIT : 0), ayu.position.z + (sit ? fz * .10 : 0), yw, sit ? .32 : .21, sit ? .28 : .25, SP[at] && SP[at].out ? 0 : .8);
        bodyShadow(3, ayu.position.x + fx * .36, F, ayu.position.z + fz * .36, yw, .25, .22, sit && at !== 'fish' ? .72 : 0); bodyShadow(4, ke.position.x, ky0, ke.position.z, ke.rotation.y, .08, .11, out ? 0 : .8);
      }
    },
  };
  return api;
}
