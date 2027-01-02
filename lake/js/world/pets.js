// 求求和喜多：在屋里自己找地方待，照地上那张图绕着家具走；脚按走过的距离迈步，踩住地的时候不滑
import * as THREE from '../../vendor/three.module.js';

export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const e3 = new THREE.Euler(), q4 = new THREE.Quaternion();
const frac = x => x - Math.floor(x), rnd = (a, b) => a + Math.random() * (b - a);

export function poser(toy) {                       // 每根骨头一个目标角度，慢慢靠过去，动作就不会跳
  const tgt = {}; for (const n in toy.bones) tgt[n] = [0, 0, 0];
  return { tgt, set(n, x = 0, y = 0, z = 0) { const a = tgt[n]; a[0] = x; a[1] = y; a[2] = z; }, add(n, x = 0, y = 0, z = 0) { const a = tgt[n]; a[0] += x; a[1] += y; a[2] += z; },
    clear() { for (const n in tgt) { const a = tgt[n]; a[0] = a[1] = a[2] = 0; } },
    apply(dt, k = 9, fast = null, kf = 30) { const f = 1 - Math.exp(-dt * k), ff = 1 - Math.exp(-dt * kf); for (const n in tgt) { const a = tgt[n]; q4.setFromEuler(e3.set(a[0], a[1], a[2], 'YXZ')); toy.bones[n].quaternion.slerp(q4, fast && fast[n] ? ff : f); } } };
}
export function blinker(toy, lo = 2.6, hi = 5.5) { let next = lo, shut = 0; return (dt, force) => { next -= dt; if (next < 0) { shut = .13; next = lo + Math.random() * (hi - lo); } shut -= dt; toy.blink(force || shut > 0); }; }

// ---- 地上哪里能走 ----
export function makeNav(d) {
  const { x0, z0, cell, w, h } = d, raw = new Uint8Array(w * h), grids = {};
  d.rows.forEach((r, j) => { for (let i = 0; i < w; i++) raw[j * w + i] = r.charCodeAt(i) === 49 ? 1 : 0; });
  const grid = r => { if (grids[r]) return grids[r]; const g = new Uint8Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (raw[j * w + i]) for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) { if (a * a + b * b > r * r + 1) continue; const x = i + a, y = j + b; if (x >= 0 && y >= 0 && x < w && y < h) g[y * w + x] = 1; }
    return grids[r] = g; };
  const ci = x => clamp(Math.floor((x - x0) / cell), 0, w - 1), cj = z => clamp(Math.floor((z - z0) / cell), 0, h - 1);
  const cx = i => x0 + (i + .5) * cell, cz = j => z0 + (j + .5) * cell;
  function nearest(g, i, j) { if (!g[j * w + i]) return [i, j]; for (let r = 1; r < 16; r++) { let best = null, bd = 1e9; for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) { if (Math.max(Math.abs(a), Math.abs(b)) !== r) continue; const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= w || y >= h || g[y * w + x]) continue; const dd = a * a + b * b; if (dd < bd) { bd = dd; best = [x, y]; } } if (best) return best; } return null; }
  function los(g, ax, az, bx, bz) { const n = Math.ceil(Math.hypot(bx - ax, bz - az) / (cell * .45)); for (let k = 0; k <= n; k++) { const t = n ? k / n : 0; if (g[cj(az + (bz - az) * t) * w + ci(ax + (bx - ax) * t)]) return false; } return true; }
  function path(a, b, r = 1) {                     // 从 a 走到 b（都是 [x, z]），返回折线；走不通就直接过去
    const g = grid(r), s = nearest(g, ci(a[0]), cj(a[1])), e = nearest(g, ci(b[0]), cj(b[1])); if (!s || !e) return [a, b];
    const N = w * h, cost = new Float32Array(N).fill(1e9), came = new Int32Array(N).fill(-1), done = new Uint8Array(N), heap = []; const si = s[1] * w + s[0], ei = e[1] * w + e[0];
    const push = (i, f) => { heap.push([f, i]); let c = heap.length - 1; while (c > 0) { const p = (c - 1) >> 1; if (heap[p][0] <= heap[c][0]) break; [heap[p], heap[c]] = [heap[c], heap[p]]; c = p; } };
    const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let c = 0; for (;;) { const a1 = c * 2 + 1, b1 = a1 + 1; let m = c; if (a1 < heap.length && heap[a1][0] < heap[m][0]) m = a1; if (b1 < heap.length && heap[b1][0] < heap[m][0]) m = b1; if (m === c) break; [heap[m], heap[c]] = [heap[c], heap[m]]; c = m; } } return t; };
    const hx = i => Math.hypot((i % w) - e[0], Math.floor(i / w) - e[1]); cost[si] = 0; push(si, hx(si)); let found = false;
    while (heap.length) { const [, i] = pop(); if (done[i]) continue; done[i] = 1; if (i === ei) { found = true; break; } const x = i % w, y = (i - x) / w;
      for (let b2 = -1; b2 <= 1; b2++) for (let a2 = -1; a2 <= 1; a2++) { if (!a2 && !b2) continue; const nx = x + a2, ny = y + b2; if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue; const ni = ny * w + nx; if (g[ni] || done[ni]) continue; if (a2 && b2 && (g[y * w + nx] || g[ny * w + x])) continue;
        const c = cost[i] + (a2 && b2 ? 1.414 : 1) + (grid(r + 2)[ni] ? .6 : 0); if (c < cost[ni]) { cost[ni] = c; came[ni] = i; push(ni, c + hx(ni)); } } }
    if (!found) return [a, b];
    const cells = []; for (let i = ei; i >= 0; i = came[i]) cells.push([cx(i % w), cz(Math.floor(i / w))]); cells.reverse();
    const out = [cells[0]]; let i = 0; while (i < cells.length - 1) { let j = cells.length - 1; while (j > i + 1 && !los(g, cells[i][0], cells[i][1], cells[j][0], cells[j][1])) j--; out.push(cells[j]); i = j; }
    if (Math.hypot(out[0][0] - a[0], out[0][1] - a[1]) > .02) out.unshift(a); else out[0] = a; out.push(b); return out; }
  return { path, free: (x, z, r = 1) => !grid(r)[cj(z) * w + ci(x)] };
}

// ---- 四条腿怎么迈：脚落地的那一段，脚往后退的距离正好等于身子往前走的距离 ----
const OFF_WALK = { fl: 0, fr: .5, bl: .75, br: .25 }, OFF_TROT = { fl: 0, fr: .5, bl: .5, br: 0 };
export function quadGait(g, p, ds, v, o) {         // g: { ph, tr }；p: poser；ds: 这一帧走了多远；o: { leg, smin, smax, k, duty, trotV, bend }
  const S = clamp(v * o.k, o.smin, o.smax), duty = clamp(o.duty - v * .07, o.dmin || .32, o.duty); g.ph = frac(g.ph + ds * duty / S); g.tr += ((v > o.trotV ? 1 : 0) - g.tr) * .08;
  const A = sm(.02, .14, v); let ext = 0;
  for (const n of ['fl', 'fr', 'bl', 'br']) { const u = frac(g.ph + OFF_WALK[n] + (OFF_TROT[n] - OFF_WALK[n]) * g.tr); let x, lift = 0;
    if (u < duty) x = S * (.5 - u / duty); else { const w = (u - duty) / (1 - duty); x = S * (-.5 + w * w * (3 - 2 * w)); lift = Math.sin(Math.PI * w); }
    const th = Math.asin(clamp(x * A / o.leg, -.85, .85)); ext = Math.max(ext, 1 - Math.cos(th)); const front = n[0] === 'f', b = lift * o.bend * A * (.45 + .55 * S / o.smax);
    p.set(n, -th - (front ? 0 : b * .25)); p.set(n + 'p', front ? b : -b * .7); }
  return { bob: -o.leg * ext * .5 + Math.abs(Math.sin(g.ph * Math.PI * 4)) * .006 * A * (1 + g.tr), sway: Math.sin(g.ph * Math.PI * 2) * .035 * A, S, A };
}

// ---- 朝着面对的方向走：先转身，再迈步，快到了慢下来 ----
export function stepToward(st, tx, tz, dt, o) {     // st: { p, yaw, v }；返回这一帧走了多远
  const dx = tx - st.p.x, dz = tz - st.p.z, dist = Math.hypot(dx, dz); if (dist < (o.stop || .03)) { st.v += (0 - st.v) * (1 - Math.exp(-dt * 12)); return 0; }
  const want = Math.atan2(dx, dz), off = wrap(want - st.yaw); st.yaw += clamp(off, -o.turn * dt, o.turn * dt);
  const al = sm(1.25, .3, Math.abs(off)), wantV = Math.min(o.speed, o.final ? Math.max(.12, dist * (o.brake || 3)) : o.speed) * al; st.v += (wantV - st.v) * (1 - Math.exp(-dt * (o.acc || 6)));
  const step = Math.min(dist, st.v * dt); st.p.x += Math.sin(st.yaw) * step; st.p.z += Math.cos(st.yaw) * step; return step;
}

// ---- 一只在屋里自己待着的动物：歇着，过一阵换个地方；高的地方跳上去 ----
export function roamer(nav, o) {                    // o: { r, speed, turn, F, spots: { 名字: { p, yaw, pose, stay, via, w, when } } }
  const st = { p: new THREE.Vector3(), yaw: 0, v: 0, ds: 0, mode: 'rest', at: null, to: null, left: 0, restT: 0, path: null, pi: 0, hops: null, hi: 0, hk: 0, hopA: new THREE.Vector3(), air: 0, crouch: 0, turning: 0 };
  const S = o.spots, v3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);
  function put(name) { const s = S[name]; st.p.set(...s.p); st.yaw = s.yaw ?? st.yaw; st.mode = 'rest'; st.at = name; st.to = null; st.left = rnd(...(s.stay || [20, 40])); st.restT = 9; st.v = 0; st.air = 0; }
  function place(x, y, z, yaw) { st.p.set(x, y, z); st.yaw = yaw; st.mode = 'rest'; st.at = null; st.left = 0; st.v = 0; st.restT = 0; }
  function walkTo(target) { const s = S[target], f = s.via ? s.via[0] : s.p; st.path = nav.path([st.p.x, st.p.z], [f[0], f[2]], o.r); st.pi = 1; st.mode = 'walk'; }
  function hop(list, then) { st.hops = list.map(v3); st.hi = 0; st.hk = 0; st.hopA.copy(st.p); st.mode = 'hop'; st.then = then; st.crouch = .28; }
  function go(name) { if (!S[name] || name === st.at && st.mode === 'rest') return; st.to = name; const cur = S[st.at];
    if (st.mode === 'rest' && cur && cur.via) hop([...cur.via].reverse(), 'walk'); else if (st.mode !== 'hop') walkTo(name); else st.then = 'walk'; st.at = null; }
  function pick(ctx) { const c = Object.keys(S).filter(n => n !== st.at && (S[n].w ?? 1) > 0 && (!S[n].when || S[n].when(ctx))); if (!c.length) return null; let tot = 0; for (const n of c) tot += (typeof S[n].w === 'function' ? S[n].w(ctx) : S[n].w ?? 1);
    let r = Math.random() * tot; for (const n of c) { r -= (typeof S[n].w === 'function' ? S[n].w(ctx) : S[n].w ?? 1); if (r <= 0) return n; } return c[0]; }
  function update(dt, ctx) { st.ds = 0; st.air = Math.max(0, st.air - dt * 4);
    if (st.mode === 'rest') { st.restT += dt; st.left -= dt; const s = S[st.at]; if (s) st.p.y += (s.p[1] - st.p.y) * (1 - Math.exp(-dt * 7)); if (s && s.yaw != null) { const d = wrap(s.yaw - st.yaw); st.turning = Math.abs(d) > .05 ? 1 : 0; st.yaw += clamp(d, -o.turn * .6 * dt, o.turn * .6 * dt); }
      if (st.left <= 0 && !(ctx && ctx.hold)) { const n = pick(ctx); if (n) go(n); else st.left = 10; } }
    else if (st.mode === 'walk') { const pts = st.path, last = st.pi >= pts.length - 1, q = pts[Math.min(st.pi, pts.length - 1)];
      st.ds = stepToward(st, q[0], q[1], dt, { speed: o.speed * (ctx && ctx.hurry ? 1.6 : 1), turn: o.turn, final: last, stop: last ? .035 : .12 }); st.p.y += (o.F - st.p.y) * (1 - Math.exp(-dt * 10));
      if (Math.hypot(q[0] - st.p.x, q[1] - st.p.z) < (last ? .04 : .13)) { if (!last) st.pi++; else { const s = S[st.to]; if (s && s.via) hop([...s.via.slice(1), s.p], 'rest'); else arrive(); } } }
    else if (st.mode === 'hop') { const b = st.hops[st.hi], a = st.hopA, d = Math.hypot(b.x - a.x, b.z - a.z), want = Math.atan2(b.x - a.x, b.z - a.z); if (d > .05) st.yaw += clamp(wrap(want - st.yaw), -7 * dt, 7 * dt);
      if (st.crouch > 0) { st.crouch -= dt; return; }
      const dur = .34 + d * .22 + Math.abs(b.y - a.y) * .12; st.hk += dt / dur; const k = Math.min(1, st.hk), e = k * k * (3 - 2 * k); st.p.lerpVectors(a, b, e); st.p.y = a.y + (b.y - a.y) * e + Math.sin(Math.PI * k) * (.10 + Math.abs(b.y - a.y) * .28); st.air = 1;
      if (k >= 1) { st.p.copy(b); st.hopA.copy(b); st.hi++; st.hk = 0; st.crouch = .12; if (st.hi >= st.hops.length) { st.hops = null; if (st.then === 'walk' && st.to) walkTo(st.to); else arrive(); } } }
  }
  function arrive() { const n = st.to, s = S[n]; st.mode = 'rest'; st.at = n; st.to = null; st.restT = 0; st.v = 0; if (s) st.left = rnd(...(s.stay || [20, 40])); }
  return { st, S, put, place, go, update, pose: () => st.mode === 'rest' ? (S[st.at] ? S[st.at].pose : 'stand') : st.mode };
}
