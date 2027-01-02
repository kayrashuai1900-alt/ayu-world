// 发动机：搭世界、走路、推时间、每帧画一遍
import * as THREE from '../vendor/three.module.js';
import { U } from './world/glsl.js';
import { setClock, setClockF, seasonAt, now, seasonOf, SEASONS, S as SKY } from './world/time.js';
import { buildWorld, STEPS } from './world/index.js';
import { makeRenderer } from './render.js';
import { GLOW, ROOM } from './world/props.js';
import { makeRail, STOPS, HOME, SEAT, DOCK, TOWN, CINEMA } from './route.js';
import { makeCast } from './world/cast.js';
import * as X from './world/extras.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const ease = t => t * t * t * (t * (t * 6 - 15) + 10);

export async function createEngine({ canvas, progress = () => {}, q = {} }) {
  const coarse = matchMedia('(pointer:coarse)').matches, small = Math.min(innerWidth, innerHeight) < 600;
  const low = q.q === 'low' || (q.q !== 'high' && (coarse || small));
  let done = 0; const step = () => progress(++done / (STEPS + 4));
  const W = await buildWorld({ grass: low ? .55 : 1, step });
  const R = makeRenderer(canvas, { low });
  const { scene, water, info, H } = W, I = info.home, L = info.land, TW = info.town, RM = info.room;
  const E = { W, R, THREE, U, now, STOPS, k: 0, from: 0, to: 0, tau: 0, moving: false, dir: 0, t: 0, flags: {}, pointer: { x: 0, y: 0 }, listeners: {}, low, reduced: matchMedia('(prefers-reduced-motion:reduce)').matches };
  // 钟、季节、天气：默认跟来客那边的钟和北半球的月份走，也可以由来客自己换季
  E.sky = { age: q.age != null ? +q.age : null, h: q.h != null ? +q.h : null, season: q.season != null ? +q.season : null, wx: q.wx || null };
  // 这里的钟：平时跟着来客的钟走；来客也可以自己拨，或者让它走快（一分钟一小时、一天、一年）
  const RATES = { real: 1, hour: 60, day: 1440, year: 525600 }, hOf = d => d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600;
  const CK = E.clock = { mode: 'real', off: false, ms: Date.now(), hold: null, last: performance.now() };
  // 头一眼固定是冬天的极光夜，和海报上是同一片天；进来以后钟照常走，也能自己拨、换季，或者换成跟着来客自己的钟
  if (q.h == null && q.season == null && !q.now) { const d = new Date(), y = d.getMonth() * 100 + d.getDate(); if (y > 110 && y < 1120) d.setMonth(0, 15); d.setHours(20, 30, 0, 0); CK.ms = d.getTime(); CK.off = true; E.arrival = CK.fair = CK.ms; } else if (q.h != null || q.season != null) CK.own = CK.ownH = true;
  let leap = null;
  E.leap = (h, sec = 6) => { E.arrival = 0; CK.own = CK.ownH = true; CK.fair = 0; const a = CK.ms, d = new Date(a); d.setHours(Math.floor(h), Math.round((h % 1) * 60), 0, 0); if (d.getTime() < a + 6e5) d.setDate(d.getDate() + 1); E.sky.h = E.sky.season = null; CK.off = true; CK.mode = 'real'; CK.hold = null; leap = { a, b: d.getTime(), t: 0, sec }; emit('time'); };   // 睡到早上：钟在几秒里走过去
  E.vnow = () => { const p = performance.now(), dt = Math.min(p - CK.last, 250); CK.last = p; if (leap) { leap.t += dt / 1000 / leap.sec; const k = Math.min(1, leap.t); CK.ms = leap.a + (leap.b - leap.a) * k * k * (3 - 2 * k); if (k >= 1) leap = null; return CK.ms; } if (!CK.off) CK.ms = Date.now(); else CK.ms += dt * RATES[CK.mode]; return CK.ms; };
  E.vdate = () => new Date(CK.ms);
  E.hour = () => E.sky.h ?? CK.hold ?? hOf(E.vdate());
  E.season = () => E.sky.season ?? seasonOf(E.vdate());
  E.seasonF = () => E.sky.season != null ? E.sky.season + .5 : seasonAt(E.vdate());
  const MID = [[3, 15], [6, 15], [9, 15], [0, 15]];                       // 每一季最地道的那一天：四月、七月、十月、一月的十五号
  const NICE = [8.4, 19.8, 16.6, 20.5];                                   // 每一季最好看的钟点：来客没自己拨过钟点时，点一下季节就到这一刻
  // own：左上角写的是湖边的时间（来客拨过了）；没拨过就写来客自己的。ownH：钟点也是来客自己定的
  E.goal = () => { const d = new Date(leap ? leap.b : CK.ms); if (CK.hold != null) d.setHours(Math.floor(CK.hold), Math.floor((CK.hold % 1) * 60 + 1e-6), 0, 0); return d; };
  E.setTime = o => {
    const own = CK.own, setH = (d, x) => d.setHours(Math.floor(x), Math.floor((x % 1) * 60 + 1e-6), 0, 0); E.arrival = 0; CK.fair = 0;
    if (o.real) { CK.mode = 'real'; CK.off = CK.own = CK.ownH = false; CK.hold = null; leap = null; CK.ms = Date.now(); E.sky.season = q.season != null ? +q.season : null; }
    if (o.ms != null) { const a = CK.ms; if (CK.hold != null) CK.hold = hOf(new Date(o.ms)); CK.off = CK.own = CK.ownH = true; E.sky.h = E.sky.season = null; if (o.glide && CK.hold == null && Math.abs(o.ms - a) < 4 * 36e5) leap = { a, b: o.ms, t: 0, sec: .6 }; else { leap = null; CK.ms = o.ms; } }   // 拨一小时，天光顺着过去，不是跳过去
    if (o.h != null) { const d = E.goal(); setH(d, ((o.h % 24) + 24) % 24); leap = null; CK.ms = d.getTime(); CK.off = CK.own = CK.ownH = true; if (CK.hold != null) CK.hold = hOf(d); }
    if (o.season != null) { const d = E.goal(), n = new Date(), [m, day] = MID[o.season]; if (seasonOf(n) === o.season) d.setFullYear(n.getFullYear(), n.getMonth(), n.getDate()); else d.setFullYear(n.getFullYear(), m, day); if (!CK.ownH) setH(d, NICE[o.season]); leap = null; CK.ms = d.getTime(); CK.off = CK.own = true; if (!CK.ownH) CK.fair = CK.ms; E.sky.season = null; }
    if (o.mode) { const d = own ? E.goal() : new Date(); if (o.mode === 'year' && !CK.ownH) setH(d, 16.5); leap = null; CK.ms = d.getTime(); CK.hold = o.mode === 'year' ? hOf(d) : null; CK.mode = o.mode; CK.off = CK.own = CK.ownH = true; E.sky.h = E.sky.season = null; }
    emit('time'); };
  E.setSeason = i => { if (i === E.season() || E.turn) return; E.turn = { t: 0, to: i }; };
  E.on = (n, f) => { (E.listeners[n] ||= []).push(f); return E; };
  const emit = (n, ...a) => (E.listeners[n] || []).forEach(f => f(...a));

  // ---- 镜头 ----
  const cam = new THREE.PerspectiveCamera(40, 1, .08, 6000); E.camera = cam;
  let portrait = innerHeight > innerWidth * 1.05, rail = makeRail(H, portrait); E.rail = rail;
  const P = { pos: new THREE.Vector3(), quat: new THREE.Quaternion(), fov: 40, sr: 20, sd: 10, speed: 0 };
  const focus = { on: 0, f: 0, pos: new THREE.Vector3(), quat: new THREE.Quaternion(), fov: 30, sr: 6, sd: 3 }, goal = { pos: new THREE.Vector3(), quat: new THREE.Quaternion(), fov: 30, sr: 6, sd: 3 }; let path = null;
  const lookA = { x: 0, y: 0 }, fwd = new THREE.Vector3(), tmp = new THREE.Vector3(), qy = new THREE.Quaternion(), m4 = new THREE.Matrix4(), UP = new THREE.Vector3(0, 1, 0);
  let walk = 0, fadeIn = 1, panA = 0;

  // ---- 世界里的小东西 ----
  const cast = makeCast(W, rail); E.cast = cast; E.W = W; cast.onSound = n => emit('pet', n);
  const fc = I.fire; const fire = X.makeFire([fc[0], fc[1], fc[2]]); scene.add(fire);
  const steam = X.makePuffs([fc[0], fc[1] + .72, fc[2]], { n: 9, rise: 1.5, drift: .5, size: .5, rate: .16, alpha: .22, spread: .05 }); scene.add(steam);
  const smoke = X.makePuffs(I.chimney, { n: 16, rise: 4.2, drift: 5.5, size: 1.5, rate: .05, alpha: .34, tint: [.82, .82, .86] }); smoke.layers.enable(1); scene.add(smoke);
  const flies = X.makeFireflies([[-1, 8, 16, 12], [16, -4, 12, 10], [-14, -2, 14, 12], [-21, 6, 12, 10], [8, 26, 18, 16]], low ? 50 : 100); scene.add(flies);
  const cloth = X.makeCloth(L.film); scene.add(cloth); E.cloth = cloth;
  const beam = X.makeBeam(L.projector.slice(0, 3), L.film); scene.add(beam);
  const bob = X.makeBobber(L.rodtip); scene.add(bob); E.bobber = bob;
  const river = X.makeRiverLamps(TW.c, low ? 10 : 16); scene.add(river);
  // 书桌上的手记本、旧稿、速写本、便签
  { const DS = L.deskspots, dry = L.desk[3], slab = (p, w, d, hh, col, ry, y = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, hh, d), X.flatMaterial(col, { up: .04 })); m.position.set(p[0], p[1] + y + hh / 2, p[2]); m.rotation.y = dry + ry; m.layers.enable(2); scene.add(m); return m; };
    slab(DS.note, .30, .215, .016, '#efe6d2', .1); slab(DS.note, .31, .225, .008, '#3f6271', .1, .016); slab([DS.note[0] + .02, DS.note[1], DS.note[2]], .012, .225, .002, '#c9402e', .1, .0245);
    slab(DS.draft, .30, .21, .004, '#f6f1e6', -.22); slab(DS.draft, .30, .21, .004, '#fbf7ec', -.05, .004); slab(DS.draft, .30, .21, .003, '#f1ead8', .13, .008);
    slab(DS.sketch, .25, .18, .02, '#2f2a26', .32); slab(DS.sketch, .235, .165, .004, '#f4efe4', .32, -.001);
    slab(DS.want, .095, .095, .003, '#f2d766', -.18);
    const tp = [RM.table[0] - .25, RM.table[1], RM.table[2] - .25]; E.paperAt = tp; }
  W.land.letterMat.uniforms.uUp.value = .22;
  // 灯
  const always = s => .35 + .65 * s, dark = s => sm(.25, .6, s);
  X.lamp(I.lamps.door, '#ffb168', 5.5, 9, { f: .04 }); X.lamp(I.lamps.porch, '#ffb168', 5, 8, { f: .04 }); X.lamp(I.lamps.pole, '#ffb168', 4, 7, { f: .05 });
  { const px = 6.36, pz = 30.6, x = px + .25, z = pz - .15, y = H(px, pz) + .40, ln = X.makeLantern([x, y, z], .5, 1.25, [px - x, pz - z]); scene.add(ln); E.pathLantern = ln; X.lamp([x, y + .16, z], '#ffb268', 4.2, 7.5, { f: .16, on: dark }); }      // 路口木牌的柱子上挂着一盏小提灯：夜里照着牌子、雪地和来迎人的喜多
  X.lamp([7.2, 3.7, .7], '#ffc47e', 3.2, 8); X.lamp([9, 3.7, -6.6], '#ffc47e', 3.2, 9); X.lamp([3.4, 3.6, -3.2], '#ffc47e', 2.2, 5);
  const fireL = X.lamp([fc[0], fc[1] + .55, fc[2]], '#ff8336', 7.5, 9, { f: .28, on: always, k: .3 });
  X.lamp([I.table[0], I.table[1] + 1.05, I.table[2]], '#ffb060', 3.4, 5.5, { f: .12, on: dark });
  X.lamp([-.3, 4.2, -2.6], '#ffc070', 2.6, 7, { on: dark }); X.lamp([-4.9, 4.1, -1.0], '#ffc070', 3.2, 7.5, { on: dark }); X.lamp([-7.9, 4.2, -.6], '#ffc070', 2.4, 7, { on: dark });
  X.lamp(L.desklamp, '#ffc988', 4.6, 6.5, { on: s => .2 + .8 * s, k: .6 }); X.lamp(L.docklamp, '#ffb764', 5, 8, { f: .12 });
  // 屋里：台灯、落地灯、饭桌上的吊灯、窗上的小灯串、炉火、电脑的光。白天也留一点，天黑了才亮足
  // 屋子有自己的作息：后半夜阿鱼看着书睡着了，大灯都关了，只留窗边那盏落地灯、一点小灯串和炉火
  const asleep = () => { const h = E.hour(); return sm(.4, .6, h) * (1 - sm(6.8, 7.1, h)); };
  E.mainOn = () => E.mainUser == null ? asleep() < .5 : E.mainUser; E.setMain = v => { E.mainUser = !!v; };   // 屋里的主灯开关
  const RL = RM.lamps, cosy = s => .3 + .7 * s, stoveOn = () => now.season === 1 ? 0 : 1, late = k => s => cosy(s) * (1 - (1 - k) * asleep());
  X.lamp(RL.desk, '#ffc988', 3.4, 4.6, { on: late(0), k: .5 }); X.lamp(RL.floor, '#ffc27a', 4.4, 5.6, { on: late(.5), k: .4 }); X.lamp(RL.pendant, '#ffbe73', 4.4, 5.6, { on: late(0), k: .4 });
  X.lamp(RL.fairy, '#ffd49a', 2.0, 5, { on: late(.3), k: .5 }); X.lamp(RL.stove, '#ff7a30', 6.5, 5.6, { f: .3, on: stoveOn, k: .35 }); X.lamp([RM.laptop[0] + .3, RM.laptop[1] + .15, RM.laptop[2]], '#bcd3ff', 1.0, 1.8, { on: () => 1 - .85 * asleep(), k: 1 });
  E.tvL = X.lamp([RM.screen[0], RM.screen[1], RM.screen[2] - .6], '#a9c8ff', 0, 4.2, { f: .2, on: () => 1, k: .5 });
  const wxP = X.makeWeather(low ? 1300 : 2600); scene.add(wxP);
  // 雪地上的脚印：阿鱼从屋后去码头的一趟，喜多在院子里绕的几圈；来客走过的地方也会留下
  const tracks = X.makeTracks(); scene.add(tracks); E.tracks = tracks; let trackD = 0, trackS = 1; const trackP = new THREE.Vector3(1e9, 0, 0);
  // 雪每天不一样：按日期算出这层雪放了多久。刚下过的日子只有喜多的一小串爪印，放久了脚印就多
  const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5), age = E.sky.age ?? ((Math.sin(day * 12.9898) * 43758.5453) % 1 + 1) % 1; U.uSnowAge.value = age; E.snowAge = age;
  const paws = [[9.2, 1.6], [7.6, 2.6], [6.4, 4.4], [7.2, 6.2], [9.0, 6.6], [10.6, 5.2], [11.6, 3.2], [10.4, 1.9], [9.0, 3.4], [8.2, 5.0]];
  tracks.trail(age < .3 ? paws.slice(0, 4) : paws, { stride: .2, half: .05, paw: 1, size: .8 });
  if (age >= .3) tracks.trail([[9.3, -6.5], [8.6, -8.2], [8.1, -10.5], [7.9, -13.9]]);
  if (age >= .6) { tracks.trail([[7.7, -13.6], [8.0, -10.8], [8.9, -8.0], [10.2, -6.4]]); tracks.trail([[9.6, 3.2], [9.2, 6.0], [8.6, 9.5], [8.0, 13.5]]); }
  const tvL = X.lamp([L.screen[0] + .5, L.screen[1], L.screen[2] + .45], '#a9c8ff', 2.4, 4.5, { f: .25, on: dark });
  const scrL = X.lamp([L.film[0] + 1.6, L.film[1] - .6, L.film[2] + .4], '#cfdcff', 0, 10, { on: () => 1, k: .25 });
  TW.light.forEach(p => X.lamp(p, '#ffa55a', 3.0, 5.5, { f: .1, on: dark, k: .7 }));
  // 电视、照片、牌子：要图要字，慢一点没关系
  const later = (async () => {
    const tex = await Promise.all(['rally-title', 'rally-start', 'rally-garage'].map(n => X.loadTexture('img/tv/' + n + '.webp'))); const tv = X.makeTV(L.screen, tex); scene.add(tv); E.tv = tv; const tv2 = X.makeTV(RM.screen, tex, .22); tv2.material.uniforms.uOn.value = 0; scene.add(tv2); E.tv2 = tv2; { const f = RM.filmscreen, fs = [(f[0] + f[1]) / 2, (f[2] + f[3]) / 2, f[4] - .012, Math.PI, (f[1] - f[0]) - .14, (f[3] - f[2]) - .14]; E.filmAt = fs; const pj = X.makeProj(fs, tex[0]); scene.add(pj); E.film = pj; }
    filmStills();
    const ph = ['qiuqiu-hat', 'xiduo-puppy', 'qiuqiu-bath', 'xiduo-birthday'], at = [0, 1, 3, 4]; E.prints = [];
    for (let i = 0; i < ph.length; i++) { const img = await X.loadImage('img/pets/' + ph[i] + '.webp'), wide = i === 3; const pr = X.makePrint(X.cardTexture(img, wide ? { w: 640, h: 512 } : {}), wide ? .30 : .22, wide ? .24 : .275, L.photoline[at[i]]); pr.rotation.y = -.09; scene.add(pr); E.prints.push(pr); }
  })().catch(e => console.warn(e));
  // 幕布不放片时，轻轻映着几幅片子里的画面；电视一直开着落日飞车。进了屋才去取，不耽误进门
  let stillsDone = false, rally = null;
  async function filmStills() { if (stillsDone || !E.film || !E.indoorSeen) return; stillsDone = true;
    try { const a = E.filmAt[4] / E.filmAt[5], st = await Promise.all(['s1e08', 's1e06', 's1e07', 's1e10', 's1e05'].map(c => X.loadImage('img/reel/' + c + '.webp'))); E.film.idle(st.map(im => X.filmStill(im, a, .475))); } catch (e) { console.warn(e); } }
  const tvSeen = p => { tmp.set(p[0], p[1], p[2]).project(cam); return tmp.z < 1 && Math.abs(tmp.x) < 1.15 && Math.abs(tmp.y) < 1.2; };
  function runTV(room) { if (!E.tv2 || E.reduced) return; if (room && !rally) { rally = X.makeLoop([['img/tv/rally-loop.mp4', 'video/mp4'], ['img/tv/rally-loop.webm', 'video/webm']]); E.tv2.loop(rally); E.rally = rally; }
    if (rally) rally.want(room && !document.hidden && !E.tvPlay && asleep() < .9 && tvSeen(RM.screen)); }
  E.signs = [];
  E.writeSigns = async (names, stand, town) => {
    try { await document.fonts.load('500 40px Yozai', names.join('') + stand + town); } catch (e) { }
    if (!E.signs.length) {
      L.sign.forEach((a, i) => { for (const s of [1, -1]) { const d = X.textDecal(a[4] * .94, a[5] * .98, { align: s > 0 ? 'left' : 'right', color: '#1d110a', k: .84, bold: .055 }); d.position.set(a[0] + Math.sin(a[3]) * .0165 * s, a[1], a[2] + Math.cos(a[3]) * .0165 * s); d.rotation.set(0, a[3] + (s < 0 ? Math.PI : 0), Math.atan(a[6]) * s, 'YXZ'); d.idx = i; scene.add(d); E.signs.push(d); } });
      const ss = L.standsign, sd = X.textDecal(1.2, .2, { color: '#33231a', bold: .03 }); sd.position.set(ss[0] + Math.sin(ss[3]) * .004, ss[1], ss[2] + Math.cos(ss[3]) * .004); sd.rotation.y = ss[3]; scene.add(sd); E.standSign = sd;
      const ts = TW.sign, td = X.textDecal(.48, .09, { color: '#7a2f26', px: 64 }); td.position.set(ts[0] + Math.sin(ts[3]) * .003, ts[1], ts[2] + Math.cos(ts[3]) * .003); td.rotation.y = ts[3]; scene.add(td); E.townSign = td;
    }
    E.signs.forEach(d => d.write(names[d.idx] || '')); E.standSign.write(stand); E.townSign.write(town);
  };
  step();

  // ---- 画面大小和画质 ----
  // 手机屏一个点有三个像素：从 2.5 倍起，跟不上才降，只降不升，最低 1.5 倍
  const QL = low ? [{ d: 1.5, g: 1 }, { d: 2, g: 1 }, { d: 2.5, g: 1 }] : [{ d: .75, g: .3 }, { d: 1, g: .5 }, { d: 1.25, g: .75 }, { d: 1.5, g: 1 }, { d: 2, g: 1 }];
  let warm = low ? 2.5 : 0, ql = 2, ms = 16, slow = 0, fast = 0; if (q.q === 'high') ql = low ? 2 : 3; if (q.ql != null) ql = +q.ql;
  function resize() {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight, p = h > w * 1.05;
    if (p !== portrait) { portrait = p; rail = makeRail(H, portrait); E.rail = rail; cast.rail = rail; }
    const dpr = +q.dpr || Math.min(QL[ql].d, Math.max(1, devicePixelRatio || 1) * (QL[ql].d < 1 ? QL[ql].d : 1));   // ?dpr= 只在拍图核对时用
    R.size(w, h, dpr); E.ql = ql; cam.aspect = w / h; W.grass.quality(QL[ql].g); W.flowers.quality(QL[ql].g); E.w = w; E.h = h; E.portrait = portrait;
  }
  addEventListener('resize', resize); resize();
  // 画面慢了就降一档。但有的设备本来就只给每秒 30 帧（手机省电模式、嵌在别的 App 里的浏览器），降多少档都还是 30，白白变糊。
  // 所以第一次想降档前先停画几帧量一下：不画也是 33 毫秒一帧，就是被限了帧（E.cap30），那就不降。
  let probe = 0, pmin = 99;
  function adapt(dt) {
    if (q.q || (E.skipRender && !probe)) return;        // 有纸盖着（停画）的时候不调档
    if (warm > 0) { warm -= dt; return; }               // 刚打开那两秒在编译着色器，不算慢
    if (probe) { if (probe <= 3) pmin = Math.min(pmin, dt * 1000); if (--probe === 0) { E.probing = false; if (pmin > 27) E.cap30 = true; else if (ql > 0) { ql--; resize(); } slow = 0; } return; }
    ms += (dt * 1000 - ms) * .08;
    if (ms > (E.cap30 ? 45 : 30)) { slow += dt; fast = 0; } else if (ms < 13.5) { fast += dt; slow = 0; } else { slow = fast = 0; }
    if (slow > 1.2 && ql > 0) { slow = 0; if (!E.probed && ms < 38) { E.probed = true; probe = 6; pmin = 99; E.probing = true; } else { ql--; resize(); } }
    if (!low && fast > 6 && ql < QL.length - 1 && !E.capped) { ql++; fast = 0; resize(); E.ups = (E.ups || 0) + 1; if (E.ups > 3) E.capped = true; }
  }

  // ---- 走 ----
  E.go = i => { i = clamp(Math.round(i), 0, STOPS.length - 1); const at = Math.round(E.k);
    if (E.moving || i === at) return false; if (Math.abs(i - at) > 1) return E.jump(i);
    E.from = at; E.to = i; E.tau = 0; E.moving = true; E.dir = Math.sign(i - at); emit('leave', at, i); return true; };
  E.jump = (i, quiet) => { i = clamp(Math.round(i), 0, STOPS.length - 1); if (E.moving) return false; const at = Math.round(E.k); if (i === at && !quiet) return false;
    if (quiet) { E.k = i; E.dir = 0; E.settle = 3; emit('arrive', i, at, true); return true; }
    E.fade = { t: 0, to: i, from: at }; emit('leave', at, i); return true; };
  E.stop = () => Math.round(E.k);
  // 走近一样东西。已经在看别的东西时，镜头从那里平着移过去，不跳
  const aim = (o, g) => { const p = o.cam, c = o.look; g.pos.set(p[0], (o.abs ? 0 : H(p[0], p[2])) + p[1], p[2]); g.quat.setFromRotationMatrix(m4.lookAt(g.pos, tmp.set(c[0], c[1], c[2]), UP)); g.fov = Math.min(84, (o.fov || 30) * (portrait ? (o.pk ?? 1.55) : 1)); g.sr = o.sr || 5; g.sd = o.sd || 2.5; return g; };
  const settleOn = () => { focus.pos.copy(goal.pos); focus.quat.copy(goal.quat); focus.fov = goal.fov; focus.sr = goal.sr; focus.sd = goal.sd; };
  E.focus = o => { path = null; if (!o) { focus.on = 0; return; } aim(o, goal); if (focus.f < .03 || E.reduced) settleOn(); focus.on = 1; };
  // 沿着几个点走过去（上下阁楼的楼梯）：脚下走一条平滑的线，头跟着转
  E.walkTo = (list, sec, done) => { if (E.reduced || E.skipRender && !E.walkTest) { E.focus(list[list.length - 1]); done && done(); return; }
    const g = list.map(o => aim(o, { pos: new THREE.Vector3(), quat: new THREE.Quaternion() })), q0 = cam.quaternion.clone().premultiply(new THREE.Quaternion().setFromAxisAngle(UP, lookA.x * .075 + panA));
    path = { c: new THREE.CatmullRomCurve3([cam.position.clone(), ...g.map(x => x.pos)], false, 'centripetal'), q: [q0, ...g.map(x => x.quat)], f: [cam.fov, ...g.map(x => x.fov)], end: g[g.length - 1], t: 0, sec, done }; aim(list[list.length - 1], goal); focus.on = 1; focus.f = 1; focus.pos.copy(cam.position); focus.quat.copy(q0); focus.fov = cam.fov; };
  E.project = (p, out) => { tmp.set(p[0], p[1], p[2]).project(cam); out.x = (tmp.x * .5 + .5) * E.w; out.y = (-tmp.y * .5 + .5) * E.h; out.z = tmp.z; return out; };
  E.fadeColor = R.F.uFadeC.value;

  // 天气自己慢慢变：几个钟头换一种，同一时刻来的人看到的是同一片天
  const n1 = x => { const i = Math.floor(x), f = x - i, hh = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); }, u = f * f * (3 - 2 * f); return hh(i) * (1 - u) + hh(i + 1) * u; };
  const WXK = [.52, .60, .46, .42], FIX = { clear: [0, 0, 0], cloud: [.9, 0, 0], rain: [1, .8, .1], snow: [1, .85, .1], fog: [.5, 0, 1] };
  E.wx = { cloud: 0, rain: 0, fog: 0 }; let wx0 = false, snowK = 0; const vegK = new THREE.Vector3(1, 1, 1), vegT = new THREE.Vector3();
  function weather(dt, si) {
    let c, r, f; const fx = FIX[E.sky.wx] || (CK.fair && Math.abs(CK.ms - CK.fair) < 24e5 ? FIX.clear : null);          // 刚进来的四十分钟天是晴的，极光看得见
    if (fx) [c, r, f] = fx; else { const tt = CK.ms / 3.6e6 / (CK.mode === 'year' ? 168 : 1) + si * 41, a = n1(tt / 2.6) * .7 + n1(tt * 1.7) * .3, k0 = WXK[si];
      c = clamp((a - k0) / .14); r = clamp((a - k0 - .15) / .1) * (.55 + .45 * n1(tt * 9)); f = (si >= 2 ? 1 : .4) * clamp((n1(tt / 3.1 + 77) - .66) / .12); }
    const k = wx0 ? 1 - Math.exp(-dt * (CK.mode === 'day' || CK.mode === 'year' ? 1.6 : .5)) : 1; wx0 = true; E.wx.cloud += (c - E.wx.cloud) * k; E.wx.rain += (r - E.wx.rain) * k; E.wx.fog += (f - E.wx.fog) * k;
  }
  function frame(dt) {
    dt = Math.min(dt, .05); E.t += dt; const t = E.t; U.uTime.value = t;
    // 位置
    if (E.moving) { const L = rail.legs[Math.min(E.from, E.to)]; E.tau += dt / (E.reduced ? .6 : L.dur * (E.dir < 0 && !L.fade && !L.near ? 1.18 : 1)); const e = ease(clamp(E.tau)); E.k = Math.max(0, E.from + (E.to - E.from) * e);
      if (E.tau >= 1) { E.k = E.to; E.moving = false; emit('arrive', E.to, E.from, false); } }
    let fade = 0;
    if (E.fade) { const f = E.fade; f.t += dt / (E.reduced ? .3 : .9); if (f.t >= 1 && !f.done) { f.done = true; E.k = f.to; E.dir = 0; E.settle = 3; emit('arrive', f.to, f.from, true); } if (f.t >= 2) E.fade = null; fade = f.t < 1 ? sm(0, 1, f.t) : 1 - sm(1, 2, f.t); E.fadeColor.set(now.dark > .35 ? '#0d1730' : '#e9d2b4'); }
    if (E.turn) { const f = E.turn; f.t += dt / .55; if (f.t >= 1 && !f.done) { f.done = true; E.setTime({ season: f.to }); snowK = SEASONS[f.to].snow; vegK.set(...SEASONS[f.to].veg); emit('season', f.to); } if (f.t >= 2) E.turn = null; fade = Math.max(fade, f.t < 1 ? sm(0, 1, f.t) : 1 - sm(1, 2, f.t)); E.fadeColor.set('#f1ede4'); }
    rail.pose(E.k, P, E.moving ? E.dir : 0);
    const i = Math.max(0, Math.floor(E.k + 1e-9)), lt = Math.max(0, E.k - i), leg = rail.legs[Math.min(i, rail.legs.length - 1)];
    if (lt > 0 && leg.fade) { fade = Math.max(fade, 1 - clamp(Math.abs(lt - .5) / .24)); E.fadeColor.set(now.dark > .35 ? '#0c1630' : '#e9d2b4'); }
    fadeIn = Math.max(0, fadeIn - dt / 2.4); if (fadeIn > 0 && E.started) { fade = Math.max(fade, sm(0, 1, fadeIn)); if (fadeIn > .02) E.fadeColor.set(now.dark > .35 ? '#0f1c30' : '#ecd9bd'); } else if (!E.started) { fade = 1; fadeIn = 1; E.fadeColor.set(now.dark > .35 ? '#0f1c30' : '#ecd9bd'); }
    { const d = Math.abs(cam.position.z + .2), near = cam.position.x > 9.2 && cam.position.x < 10.7 && cam.position.y < 5 ? clamp(1 - d / .55) : 0; if (near > 0 && E.moving) { fade = Math.max(fade, near * near * (3 - 2 * near) * .96); E.fadeColor.set('#ffd9a6'); } }   // 跨门槛的一瞬：暖光漫上来，再落下去就是屋里
    R.F.uFade.value = fade;
    // 走路时身体轻轻起伏；坐船时跟着水晃
    const env = E.moving && !leg.fade ? Math.sin(Math.PI * clamp(E.tau)) : 0, inBoat = E.k > DOCK + .46 && E.k < TOWN + .33;
    walk += dt * 9.2 * env; let by = 0, roll = 0;
    if (!E.reduced) { if (inBoat) { by = Math.sin(t * 1.1) * .015; roll = Math.sin(t * .93) * .012; } else { by = Math.sin(walk) * .026 * env; roll = Math.sin(walk * .5) * .0045 * env; } }
    // 靠近看一样东西
    if (path) { const w = path, n = w.q.length - 1; w.t = Math.min(1, w.t + dt / w.sec); const u = w.t * w.t * (3 - 2 * w.t), s = Math.min(n - 1e-6, u * n), i = Math.floor(s), k = s - i, kk = k * k * (3 - 2 * k); w.c.getPoint(u, focus.pos); focus.pos.y += Math.sin(w.t * w.sec * 8.4) * .016 * Math.sin(Math.PI * w.t); focus.quat.slerpQuaternions(w.q[i], w.q[i + 1], kk); focus.fov = w.f[i] + (w.f[i + 1] - w.f[i]) * kk; focus.sr = 14; focus.sd = 8; if (w.t >= 1) { path = null; w.done && w.done(); } }
    else if (focus.on) { const g = 1 - Math.exp(-dt * 3.4); focus.pos.lerp(goal.pos, g); focus.quat.slerp(goal.quat, g); focus.fov += (goal.fov - focus.fov) * g; focus.sr += (goal.sr - focus.sr) * g; focus.sd += (goal.sd - focus.sd) * g; }
    focus.f += ((focus.on ? 1 : 0) - focus.f) * (1 - Math.exp(-dt * (E.reduced ? 30 : 3.2))); const f = ease(clamp(focus.f));
    cam.position.copy(P.pos); cam.position.y += by; cam.quaternion.copy(P.quat); let fov = P.fov, sr = P.sr, sd = P.sd;
    if (f > .001) { cam.position.lerp(focus.pos, f); cam.quaternion.slerp(focus.quat, f); fov += (focus.fov - fov) * f; sr += (focus.sr - sr) * f; sd += (focus.sd - sd) * f; }
    // 眼睛跟着鼠标稍微转一点
    const amt = E.reduced ? 0 : (1 - f * .6) * (E.moving ? .35 : 1) * (E.lookScale ?? 1); lookA.x += (E.pointer.x * amt - lookA.x) * (1 - Math.exp(-dt * 2.2)); lookA.y += (E.pointer.y * amt - lookA.y) * (1 - Math.exp(-dt * 2.2));
    panA += (E.pointer.x * (E.panRange || 0) * (1 - f) * ((E.lookScale ?? 1) >= 1 && !E.moving ? 1 : 0) - panA) * (1 - Math.exp(-dt * 2.4));
    cam.quaternion.premultiply(qy.setFromAxisAngle(UP, -lookA.x * .075 - panA)); cam.rotateX(lookA.y * (.04 + (E.panRange ? .1 : 0))); cam.rotateZ(roll);
    if (cam.fov !== fov) { cam.fov = fov; } cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    SKY.uOver.value += ((E.over || 0) - SKY.uOver.value) * (1 - Math.exp(-dt * .8));      // 躺在客房床上时，极光漫过头顶
    // 天色：钟、季节、天气
    E.vnow(); const si = E.season(), hr = E.hour(); weather(dt, si); setClockF(hr, E.seasonF(), E.wx);
    if (CK.off && E.sky.age == null) { const dd = Math.floor((CK.ms - new Date().getTimezoneOffset() * 6e4) / 864e5), ag = CK.mode === 'year' ? .35 : ((Math.sin(dd * 12.9898) * 43758.5453) % 1 + 1) % 1; U.uSnowAge.value += (ag - U.uSnowAge.value) * (E.wx1 ? 1 - Math.exp(-dt * .6) : 1); }
    const snapW = !E.wx1; E.wx1 = true;      // 刚打开的第一帧：雪和草直接是这个季节该有的样子，不要从没有雪慢慢长出来
    snowK = snapW ? now.snow : snowK + (now.snow - snowK) * (1 - Math.exp(-dt * .8)); U.uSnow.value = snowK; if (snowK > .01) { const g = U.uGnd.value, q = U.uSunCol.value, k = U.uSkyUp.value, e = Math.max(0, U.uSunDir.value.y) * .6, w = snowK * .8; g.r += ((k.r + q.r * e) * .48 - g.r) * w; g.g += ((k.g + q.g * e) * .49 - g.g) * w; g.b += ((k.b + q.b * e) * .52 - g.b) * w; }   /* 雪地往上反的光：屋檐底下、石头底下不会发黑 */ vegK.lerp(vegT.set(...(now.veg || SEASONS[si].veg)), snapW ? 1 : 1 - Math.exp(-dt * .8)); U.uVeg.value.copy(vegK); U.uWind.value = now.wind;
    // 屋里比外壳大：从门口跨进外壳就算进屋，之后在大屋范围里都算在屋里；出了大屋才算出来
    const cp = cam.position, RB = RM.box, inExt = cp.x > 4.2 && cp.x < 13.8 && cp.z > -5.8 && cp.z < -.2 && cp.y < 7, inBig = cp.x > RB[0] && cp.x < RB[1] && cp.z > RB[2] && cp.z < RB[3] && cp.y < 9;
    if (inExt) E.indoor = 1; else if (!inBig) E.indoor = 0; const inside = E.indoor ? 1 : 0; E.inside = (E.inside || 0) + (inside - (E.inside || 0)) * (1 - Math.exp(-dt * 3.5));
    ROOM.uOut.value = 1 - inside; W.flowers.tick(); W.home.showShell(!inside); for (const m of [W.home.doorMat, W.home.doorIn]) { const d = m?.uniforms; if (d) { d.uSat.value = 1 - (m === W.home.doorIn ? .36 : .42) * E.inside; d.uTint.value.setScalar(1 - .30 * E.inside); } } if (W.grass?.roofMesh) W.grass.roofMesh.visible = !inside; if (inside) { U.uCutB.value.set(RB[0] + .03, RB[1] - .03, RB[2] + .03, RB[3] - .02); U.uCutY.value.set(2.3, 9); } else { U.uCutB.value.set(4.31, 13.69, -5.69, -.31); U.uCutY.value.set(2.5, 4.8); }
    wxP.material.uniforms.uBox.value.set(...(inside ? [RB[0], RB[1], RB[2], RB[3]] : [4.25, 13.75, -5.75, -.25])); wxP.material.uniforms.uRoofIn.value.set(RM.roof[0], RM.roof[1], RM.roof[2], inside ? 1 : 0);
    { const z = asleep(), RP = W.room.parts; if (RP.glowin) RP.glowin.material.uniforms.uK.value = 2.0 * (1 - .55 * z); if (RP.laptop) RP.laptop.material.uniforms.uK.value = 1.6 * (1 - .9 * z); if (W.room.screens.k) W.room.screens.k.value = 1 - .92 * z; E.dimK = (E.dimK || 0) + ((E.dim || 0) - (E.dimK || 0)) * Math.min(1, dt * 2.2); ROOM.uLampK.value = (1 - .32 * z) * (1 - .62 * E.dimK);
      /* 主灯：来客自己拨过开关就听来客的；没拨过，阿鱼睡着的那几个钟头关着，其余时候开着 */ { const want = E.mainUser == null ? 1 - z : +E.mainUser; E.mainK = E.mainK == null ? want : E.mainK + (want - E.mainK) * Math.min(1, dt * 7); const mk = E.mainK * (1 - .85 * E.dimK); ROOM.uMainK.value = mk; if (RP.glowmain) RP.glowmain.material.uniforms.uK.value = .06 + 2.6 * mk; } if (RP.glowin) RP.glowin.material.uniforms.uK.value *= 1 - .7 * E.dimK; }
    U.uDay.value = clamp((U.uSunCol.value.r - 1.2) / 1.8) * (1 - snowK); R.TH.value = .55 * U.uDay.value * clamp((U.uSunDir.value.y - .08) / .1); R.F.uE.value = now.exp * (1 + .06 * E.inside); R.F.uGr.value = E.inside; U.uFogP.value.x *= 1 - .8 * E.inside;   /* 在屋里往外看：雾淡一些，湖对岸的山看得清 */ GLOW.value = .75 + .35 * clamp((now.lamp - .75) / 2.2); flies.material.uniforms.uN.value = sm(.03, .5, now.star) * (si < 2 ? 1 : 0);
    // 从外面看，窗里是一间算出来的小暖房间（真的屋里比外壳大，不能直接露出来）
    const far = sm(15, 24, Math.hypot(cp.x - 9, cp.z + 3)) * (1 - inside), HP = W.home.parts, peek = !inside && far < .995 && cp.z > -.15;      // 站在门前这一边，才从门洞里看见真的屋里
    HP.backing.visible = HP.glass.visible = !inside; if (HP.doorglass) HP.doorglass.visible = !inside; W.home.doorV.value = peek ? 1 : 0; W.home.snowcap.visible = !inside && snowK > .02; W.room.visible = !!inside || peek; W.room.screens.visible = W.room.prints.visible = !!inside; W.room.parts.stovefire.visible = si !== 1; smoke.visible = si !== 1;
    wxP.material.uniforms.uAmt.value = E.wx.rain; wxP.material.uniforms.uSnowP.value = now.snow; wxP.visible = E.wx.rain > .01;
    cam.getWorldDirection(fwd); R.shadow.c.copy(cam.position).addScaledVector(fwd, sd); R.shadow.r = sr;
    X.PX.value = R.r.domElement.height * cam.projectionMatrix.elements[5] / 2; ROOM.uPx.value = X.PX.value;
    if (E.cast?.ayu?.parts) for (const m of Object.values(E.cast.ayu.parts)) if (!/^(eye|pupil)/.test(m.name)) m.material.uniforms?.uTone?.value.set(1 - .05 * E.inside, 1 + .10 * E.inside, 1 + .38 * E.inside);      // 阿鱼的脸也一样：暖灯底下收一点橘色，还是皮肤的颜色
    if (E.cast?.cat) for (const m of Object.values(E.cast.cat.parts)) if (!/^(eye|pupil)/.test(m.name)) m.material.uniforms.uTone?.value.set(1 - .30 * E.inside, 1 - .10 * E.inside, 1 + .26 * E.inside);      // 求求是灰虎斑：屋里的暖灯会把她照成橘的，毛色往冷里收回来
    if (E.moving && !inBoat && !leg.fade && now.snow > .5) { const px = P.pos.x, pz = P.pos.z, gy = H(px, pz), d = Math.hypot(px - trackP.x, pz - trackP.z);
      if (d > 4) trackP.set(px, 0, pz); else if (d > .02) { trackD += d; const dx = (px - trackP.x) / d, dz = (pz - trackP.z) / d; trackP.set(px, 0, pz);
        if (trackD > .6 && Math.abs(P.pos.y - gy - 1.5) < .45 && !(px > 3.6 && px < 14.4 && pz > -6.4 && pz < 1.5)) { trackD = 0; trackS = -trackS; tracks.add(px + dz * .12 * trackS, pz - dx * .12 * trackS, Math.atan2(dx, dz) + trackS * .08, 1.05); } } } else trackP.x = 1e9;
    X.updateLamps(tmp.copy(cam.position).addScaledVector(fwd, Math.min(sd, 5)), t);
    // 露天电影：天黑了才开机
    if (E.tv2) { const indoor = E.k > HOME - .75 && E.k < SEAT + .5; if (indoor && !E.indoorSeen) { E.indoorSeen = 1; filmStills(); } runTV(indoor); const z = 1 - asleep(), want = E.tvPlay ? 1 : .6 * z, v = E.tv2.material.uniforms.uOn; v.value += (want - v.value) * Math.min(1, dt * 3); E.tvL.i = E.tvPlay ? 2.0 : .8 * z; E.tvL.c.set(E.tvPlay ? '#a9c8ff' : '#ffb486'); if (E.film) E.film.lvl = E.dim ? 0 : .62 * z; }      // 电视开着落日飞车，幕布上映着淡淡的一幅；阿鱼睡了就都关掉
    const show = sm(.04, .3, now.star) * (E.cinemaOff ? .25 : 1); cloth.material.uniforms.uOn.value = show; beam.material.uniforms.uOn.value = show; scrL.i = 3.2 * show; cloth.tick(dt);
    river.mat.uniforms.uOn.value = sm(1.0, 1.7, now.lamp); river.tick(t); bob.tick(t); if (E.tv) { E.tv.tick(dt); E.tv2.tick(dt); E.film.tick(dt); } if (E.prints) E.prints.forEach(p => p.tick(t));
    cast.update(dt, t, { k: E.k, cam: cam.position, pointer: E.pointer, dir: E.dir, h: hr, season: si, to: E.moving ? E.to : Math.round(E.k), indoor: E.indoor });
    if (E.settle) { E.settle--; cast.settle(); }
    emit('frame', dt, t);
    if (!E.skipRender && !E.probing) R.render(scene, cam, water);
  }
  E.frame = frame;
  let last = 0, raf = 0;
  const loop = ts => { raf = requestAnimationFrame(loop); const dt = last ? (ts - last) / 1000 : .016; last = ts; if (document.hidden) return; adapt(Math.min(dt, .1)); frame(dt); };
  E.start = () => { E.started = true; if (E.arrival) fadeIn = 0;       // 第一次进来：等的时候盖着的就是这一眼的照片，直接淡到活的画面
    if (!raf && !q.still) raf = requestAnimationFrame(loop); };
  E.preview = () => { if (!raf && !q.still) raf = requestAnimationFrame(loop); };
  E.quality = () => ({ ql, ms: Math.round(ms), low });
  await later; step(); progress(1);
  return E;
}
