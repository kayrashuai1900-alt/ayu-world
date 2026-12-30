// 发动机：搭世界、走路、推时间、每帧画一遍
import * as THREE from '../vendor/three.module.js';
import { U } from './world/glsl.js';
import { setTime, now } from './world/time.js';
import { buildWorld, STEPS } from './world/index.js';
import { makeRenderer } from './render.js';
import { GLOW } from './world/props.js';
import { makeRail, STOPS } from './route.js';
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
  const { scene, water, info, H } = W, I = info.home, L = info.land, TW = info.town;
  const E = { W, R, THREE, U, now, STOPS, k: 0, from: 0, to: 0, tau: 0, moving: false, dir: 0, t: 0, flags: {}, pointer: { x: 0, y: 0 }, listeners: {}, low, reduced: matchMedia('(prefers-reduced-motion:reduce)').matches };
  E.on = (n, f) => { (E.listeners[n] ||= []).push(f); return E; };
  const emit = (n, ...a) => (E.listeners[n] || []).forEach(f => f(...a));

  // ---- 镜头 ----
  const cam = new THREE.PerspectiveCamera(40, 1, .08, 6000); E.camera = cam;
  let portrait = innerHeight > innerWidth * 1.05, rail = makeRail(H, portrait); E.rail = rail;
  const P = { pos: new THREE.Vector3(), quat: new THREE.Quaternion(), fov: 40, sr: 20, sd: 10, speed: 0 };
  const focus = { on: 0, f: 0, pos: new THREE.Vector3(), quat: new THREE.Quaternion(), fov: 30, sr: 6, sd: 3 };
  const lookA = { x: 0, y: 0 }, fwd = new THREE.Vector3(), tmp = new THREE.Vector3(), qy = new THREE.Quaternion(), m4 = new THREE.Matrix4(), UP = new THREE.Vector3(0, 1, 0);
  let walk = 0, fadeIn = 1;

  // ---- 世界里的小东西 ----
  const cast = makeCast(W, rail); E.cast = cast;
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
    const tp = [-4.02, I.table[1] + .762, -.22]; E.paperAt = tp; const pa = slab(tp, .21, .30, .003, '#fbf7ec', 0); pa.rotation.y = I.table[3] + .5; const pen = slab([tp[0] + .16, tp[1], tp[2] + .1], .012, .15, .012, '#24408f', 0); pen.rotation.y = I.table[3] + 1.0; }
  W.land.letterMat.uniforms.uUp.value = .22;
  // 灯
  const always = s => .35 + .65 * s, dark = s => sm(.25, .6, s);
  X.lamp(I.lamps.door, '#ffb168', 5.5, 9, { f: .04 }); X.lamp(I.lamps.porch, '#ffb168', 5, 8, { f: .04 }); X.lamp(I.lamps.pole, '#ffb168', 4, 7, { f: .05 });
  X.lamp([7.2, 3.7, .7], '#ffc47e', 3.2, 8); X.lamp([9, 3.7, -6.6], '#ffc47e', 3.2, 9); X.lamp([3.4, 3.6, -3.2], '#ffc47e', 2.2, 5);
  const fireL = X.lamp([fc[0], fc[1] + .55, fc[2]], '#ff8336', 7.5, 9, { f: .28, on: always, k: .3 });
  X.lamp([I.table[0], I.table[1] + 1.05, I.table[2]], '#ffb060', 3.4, 5.5, { f: .12, on: dark });
  X.lamp([-.3, 4.2, -2.6], '#ffc070', 2.6, 7, { on: dark }); X.lamp([-4.9, 4.1, -1.0], '#ffc070', 3.2, 7.5, { on: dark }); X.lamp([-7.9, 4.2, -.6], '#ffc070', 2.4, 7, { on: dark });
  X.lamp(L.desklamp, '#ffc988', 4.6, 6.5, { on: s => .2 + .8 * s, k: .6 }); X.lamp(L.docklamp, '#ffb764', 5, 8, { f: .12 });
  const tvL = X.lamp([L.screen[0] + .5, L.screen[1], L.screen[2] + .45], '#a9c8ff', 2.4, 4.5, { f: .25, on: dark });
  const scrL = X.lamp([L.film[0] + 1.6, L.film[1] - .6, L.film[2] + .4], '#cfdcff', 0, 10, { on: () => 1, k: .25 });
  TW.light.forEach(p => X.lamp(p, '#ffa55a', 3.0, 5.5, { f: .1, on: dark, k: .7 }));
  // 电视、照片、牌子：要图要字，慢一点没关系
  const later = (async () => {
    const tex = await Promise.all(['rally-title', 'rally-start', 'rally-garage'].map(n => X.loadTexture('img/tv/' + n + '.webp'))); const tv = X.makeTV(L.screen, tex); scene.add(tv); E.tv = tv;
    const ph = ['qiuqiu-hat', 'xiduo-puppy', 'qiuqiu-bath', 'xiduo-birthday'], at = [0, 1, 3, 4]; E.prints = [];
    for (let i = 0; i < ph.length; i++) { const img = await X.loadImage('img/pets/' + ph[i] + '.webp'), wide = i === 3; const pr = X.makePrint(X.cardTexture(img, wide ? { w: 640, h: 512 } : {}), wide ? .30 : .22, wide ? .24 : .275, L.photoline[at[i]]); pr.rotation.y = -.09; scene.add(pr); E.prints.push(pr); }
  })().catch(e => console.warn(e));
  E.signs = [];
  E.writeSigns = async (names, stand, town) => {
    try { await document.fonts.load('500 40px Yozai', names.join('') + stand + town); } catch (e) { }
    if (!E.signs.length) {
      L.sign.forEach((a, i) => { for (const s of [1, -1]) { const d = X.textDecal(a[4] * .92, a[5] * .9, { align: s > 0 ? 'left' : 'right' }); d.position.set(a[0] + Math.sin(a[3]) * .0165 * s, a[1], a[2] + Math.cos(a[3]) * .0165 * s); d.rotation.set(0, a[3] + (s < 0 ? Math.PI : 0), Math.atan(a[6]) * s, 'YXZ'); d.idx = i; scene.add(d); E.signs.push(d); } });
      const ss = L.standsign, sd = X.textDecal(1.2, .2, { color: '#4a3828' }); sd.position.set(ss[0] + Math.sin(ss[3]) * .004, ss[1], ss[2] + Math.cos(ss[3]) * .004); sd.rotation.y = ss[3]; scene.add(sd); E.standSign = sd;
      const ts = TW.sign, td = X.textDecal(.48, .09, { color: '#7a2f26', px: 64 }); td.position.set(ts[0] + Math.sin(ts[3]) * .003, ts[1], ts[2] + Math.cos(ts[3]) * .003); td.rotation.y = ts[3]; scene.add(td); E.townSign = td;
    }
    E.signs.forEach(d => d.write(names[d.idx] || '')); E.standSign.write(stand); E.townSign.write(town);
  };
  step();

  // ---- 画面大小和画质 ----
  const QL = [{ d: .75, g: .3 }, { d: 1, g: .5 }, { d: 1.25, g: .75 }, { d: 1.5, g: 1 }, { d: 2, g: 1 }];
  let ql = low ? 1 : 2, ms = 16, slow = 0, fast = 0; if (q.q === 'high') ql = 3; if (q.ql != null) ql = +q.ql;
  function resize() {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight, p = h > w * 1.05;
    if (p !== portrait) { portrait = p; rail = makeRail(H, portrait); E.rail = rail; cast.rail = rail; }
    const dpr = Math.min(QL[ql].d, Math.max(1, devicePixelRatio || 1) * (QL[ql].d < 1 ? QL[ql].d : 1));
    R.size(w, h, dpr); cam.aspect = w / h; W.grass.quality(QL[ql].g); E.w = w; E.h = h; E.portrait = portrait;
  }
  addEventListener('resize', resize); resize();
  function adapt(dt) {
    if (q.q || E.frozen) return; ms += (dt * 1000 - ms) * .08;
    if (ms > 30) { slow += dt; fast = 0; } else if (ms < 13.5) { fast += dt; slow = 0; } else { slow = fast = 0; }
    if (slow > 1.2 && ql > 0) { ql--; slow = 0; resize(); } if (fast > 6 && ql < QL.length - 1 && !E.capped) { ql++; fast = 0; resize(); E.ups = (E.ups || 0) + 1; if (E.ups > 3) E.capped = true; }
  }

  // ---- 走 ----
  E.go = i => { i = clamp(Math.round(i), 0, STOPS.length - 1); const at = Math.round(E.k);
    if (E.moving || i === at) return false; if (Math.abs(i - at) > 1) return E.jump(i);
    E.from = at; E.to = i; E.tau = 0; E.moving = true; E.dir = Math.sign(i - at); emit('leave', at, i); return true; };
  E.jump = (i, quiet) => { i = clamp(Math.round(i), 0, STOPS.length - 1); if (E.moving) return false; const at = Math.round(E.k); if (i === at && !quiet) return false;
    if (quiet) { E.k = i; E.dir = 0; emit('arrive', i, at, true); return true; }
    E.fade = { t: 0, to: i, from: at }; emit('leave', at, i); return true; };
  E.stop = () => Math.round(E.k);
  E.focus = (o) => { if (!o) { focus.on = 0; return; } const p = o.cam, c = o.look; focus.pos.set(p[0], (o.abs ? 0 : H(p[0], p[2])) + p[1], p[2]); focus.quat.setFromRotationMatrix(m4.lookAt(focus.pos, tmp.set(c[0], c[1], c[2]), UP)); focus.fov = Math.min(84, (o.fov || 30) * (portrait ? (o.pk ?? 1.55) : 1)); focus.sr = o.sr || 5; focus.sd = o.sd || 2.5; focus.on = 1; };
  E.project = (p, out) => { tmp.set(p[0], p[1], p[2]).project(cam); out.x = (tmp.x * .5 + .5) * E.w; out.y = (-tmp.y * .5 + .5) * E.h; out.z = tmp.z; return out; };
  E.fadeColor = R.F.uFadeC.value;

  function frame(dt) {
    dt = Math.min(dt, .05); E.t += dt; const t = E.t; U.uTime.value = t;
    // 位置
    if (E.moving) { const L = rail.legs[Math.min(E.from, E.to)]; E.tau += dt / (E.reduced ? .6 : L.dur); const e = ease(clamp(E.tau)); E.k = E.from + (E.to - E.from) * e;
      if (E.tau >= 1) { E.k = E.to; E.moving = false; emit('arrive', E.to, E.from, false); } }
    let fade = 0;
    if (E.fade) { const f = E.fade; f.t += dt / (E.reduced ? .3 : .9); if (f.t >= 1 && !f.done) { f.done = true; E.k = f.to; E.dir = 0; emit('arrive', f.to, f.from, true); } if (f.t >= 2) E.fade = null; fade = f.t < 1 ? sm(0, 1, f.t) : 1 - sm(1, 2, f.t); E.fadeColor.set(now.k > 6 ? '#0d1730' : '#e9d2b4'); }
    rail.pose(E.k, P);
    const i = Math.floor(E.k), lt = E.k - i, leg = rail.legs[Math.min(i, rail.legs.length - 1)];
    if (lt > 0 && leg.fade) { fade = Math.max(fade, 1 - clamp(Math.abs(lt - .5) / .24)); E.fadeColor.set('#0c1630'); }
    fadeIn = Math.max(0, fadeIn - dt / 2.4); if (fadeIn > 0 && E.started) { fade = Math.max(fade, sm(0, 1, fadeIn)); if (fadeIn > .02) E.fadeColor.set('#ecd9bd'); } else if (!E.started) { fade = 1; fadeIn = 1; E.fadeColor.set('#ecd9bd'); }
    R.F.uFade.value = fade;
    // 走路时身体轻轻起伏；坐船时跟着水晃
    const env = E.moving && !leg.fade ? Math.sin(Math.PI * clamp(E.tau)) : 0, inBoat = E.k > 5.46 && E.k < 6.52;
    walk += dt * 9.2 * env; let by = 0, roll = 0;
    if (!E.reduced) { if (inBoat) { by = Math.sin(t * 1.1) * .015; roll = Math.sin(t * .93) * .012; } else { by = Math.sin(walk) * .026 * env; roll = Math.sin(walk * .5) * .0045 * env; } }
    // 靠近看一样东西
    focus.f += ((focus.on ? 1 : 0) - focus.f) * (1 - Math.exp(-dt * (E.reduced ? 30 : 3.2))); const f = ease(clamp(focus.f));
    cam.position.copy(P.pos); cam.position.y += by; cam.quaternion.copy(P.quat); let fov = P.fov, sr = P.sr, sd = P.sd;
    if (f > .001) { cam.position.lerp(focus.pos, f); cam.quaternion.slerp(focus.quat, f); fov += (focus.fov - fov) * f; sr += (focus.sr - sr) * f; sd += (focus.sd - sd) * f; }
    // 眼睛跟着鼠标稍微转一点
    const amt = E.reduced ? 0 : (1 - f * .6) * (E.moving ? .35 : 1) * (E.lookScale ?? 1); lookA.x += (E.pointer.x * amt - lookA.x) * (1 - Math.exp(-dt * 2.2)); lookA.y += (E.pointer.y * amt - lookA.y) * (1 - Math.exp(-dt * 2.2));
    cam.quaternion.premultiply(qy.setFromAxisAngle(UP, -lookA.x * .075)); cam.rotateX(lookA.y * .04); cam.rotateZ(roll);
    if (cam.fov !== fov) { cam.fov = fov; } cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    // 天色
    setTime(E.k); R.F.uE.value = now.exp; GLOW.value = .75 + .35 * clamp((now.lamp - .75) / 2.2); flies.material.uniforms.uN.value = sm(.03, .5, now.star) * (now.k < 9.6 ? 1 : 0);
    cam.getWorldDirection(fwd); R.shadow.c.copy(cam.position).addScaledVector(fwd, sd); R.shadow.r = sr;
    X.PX.value = R.r.domElement.height * cam.projectionMatrix.elements[5] / 2;
    X.updateLamps(tmp.copy(cam.position).addScaledVector(fwd, Math.min(sd, 5)), t);
    // 露天电影：天黑了才开机
    const show = sm(6.4, 7.6, E.k) * (E.k < 9.5 ? 1 : 0) * (E.cinemaOff ? .25 : 1); cloth.material.uniforms.uOn.value = show; beam.material.uniforms.uOn.value = show * (E.k > 7.2 ? 1 : .4); scrL.i = 3.2 * show; cloth.tick(dt);
    river.mat.uniforms.uOn.value = sm(4.6, 6, E.k); river.tick(t); bob.tick(t); if (E.tv) E.tv.tick(dt); if (E.prints) E.prints.forEach(p => p.tick(t));
    cast.update(dt, t, { k: E.k, cam: cam.position, pointer: E.pointer, dir: E.dir });
    emit('frame', dt, t);
    if (!E.skipRender) R.render(scene, cam, water);
  }
  E.frame = frame;
  let last = 0, raf = 0;
  const loop = ts => { raf = requestAnimationFrame(loop); const dt = last ? (ts - last) / 1000 : .016; last = ts; if (document.hidden) return; adapt(Math.min(dt, .1)); frame(dt); };
  E.start = () => { E.started = true; if (!raf && !q.still) raf = requestAnimationFrame(loop); };
  E.preview = () => { if (!raf && !q.still) raf = requestAnimationFrame(loop); };
  E.quality = () => ({ ql, ms: Math.round(ms), low });
  await later; step(); progress(1);
  return E;
}
