// 画面上那一层：字幕、能点的东西、说话的气泡、往前走、拿起来看的东西
import { h, $, svg, wait } from './dom.js';
import { t, UI, STOPS, MAPT } from '../content.js';

export function makeUI(E) {
  const root = document.documentElement, cap = $('#cap'), hots = $('#hots'), says = $('#says'), picks = $('#picks'), thing = $('#thing'), fwd = $('#fwd'), back = $('#back'), hint = $('#hint'), where = $('#where');
  const ui = { open: null, busy: false, handlers: {} };
  const v2 = { x: 0, y: 0, z: 0 };

  // ---------- 字幕 ----------
  let capRun = 0;
  ui.caption = async (lines, { seq = lines.length > 2, gap = 3400 } = {}) => {
    const run = ++capRun; cap.replaceChildren(); cap.classList.toggle('seq', seq);
    for (let i = 0; i < lines.length; i++) {
      if (run !== capRun) return; const p = h('p', { text: t(lines[i]) });
      if (seq) { const old = cap.firstChild; if (old) { old.classList.remove('on'); setTimeout(() => old.remove(), 700); await wait(E.reduced ? 0 : 500); if (run !== capRun) return; } }
      cap.append(p); p.offsetWidth; p.classList.add('on');
      if (i < lines.length - 1) await wait(seq ? gap + t(lines[i]).length * 55 : 1500);
    }
  };
  ui.clearCaption = () => { capRun++; [...cap.children].forEach(p => { p.classList.remove('on'); setTimeout(() => p.remove(), 600); }); };

  // ---------- 能点的东西：跟着世界里的位置走 ----------
  let hotList = [];
  ui.hots = list => { hots.replaceChildren(); hotList = (list || []).map(o => { const b = h('button.hot' + (o.side ? '.' + o.side : ''), { type: 'button', onclick: e => { e.stopPropagation(); o.go(b); } }, h('i'), h('span', { text: t(o.label) })); b.o = o; hots.append(b); b.lw = b.lastChild.offsetWidth + 12; return b; }); placeHots(); };
  function placeHots() {
    const off = ui.open || E.moving || E.fade;
    hots.classList.toggle('off', !!off);
    for (const b of hotList) { const p = typeof b.o.at === 'function' ? b.o.at() : b.o.at; if (!p) { b.hidden = true; continue; } E.project(p, v2);
      const out = v2.z > 1 || v2.x < 20 || v2.x > E.w - 20 || v2.y < 56 || v2.y > E.h - 20; b.hidden = out; if (!out) { const sd = b.o.side || '', half = b.lw / 2; let use = sd; if ((sd === 't' || sd === 'b') && v2.x < half + 6) use = ''; else if ((sd === 't' || sd === 'b') && v2.x > E.w - half - 6) use = 'l'; else if (sd === '' && v2.x + 26 + b.lw > E.w - 4) use = 'l'; else if (sd === 'l' && v2.x - 26 - b.lw < 4) use = ''; if (b.use !== use) { b.use = use; b.className = 'hot' + (use ? ' ' + use : ''); } } if (!out) b.style.transform = `translate(${v2.x.toFixed(1)}px,${v2.y.toFixed(1)}px)`; }
    for (const s of sayList) { const p = s.at(); E.project(p, v2); const x = Math.max(s.w / 2 + 12, Math.min(E.w - s.w / 2 - 12, v2.x)), y = Math.max(s.hh + 104, Math.min(E.h - 80, v2.y)); s.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; s.el.style.setProperty('--tail', (v2.x - x).toFixed(1) + 'px'); }
    if (ui.onFrame) ui.onFrame();
  }
  E.on('frame', placeHots);

  // ---------- 说话 ----------
  let sayList = [], sayRun = 0;
  ui.say = async (at, text, { ms, who } = {}) => {
    const run = ++sayRun; ui.hush(true); const str = t(text);
    const el = h('div.say', { role: 'status' }, who ? h('b', { text: t(who) }) : null, h('p', { text: str })); says.append(el);
    const s = { el, at, w: 0, hh: 0 }; sayList = [s]; s.w = el.offsetWidth; s.hh = el.offsetHeight; placeHots(); el.classList.add('on');
    await wait(ms ?? Math.max(2200, 1100 + str.length * (/[a-z]/i.test(str[0]) ? 55 : 150))); return run === sayRun;
  };
  ui.hush = keep => { if (!keep) sayRun++; for (const s of sayList) { const el = s.el; el.classList.remove('on'); setTimeout(() => el.remove(), 400); } sayList = []; };
  // 来客可以选的回答
  ui.picks = (list, title) => { picks.replaceChildren(); if (!list) return; if (title) picks.append(h('p', { text: t(title) }));
    list.forEach((o, i) => picks.append(h(o.href ? 'a.pick' : 'button.pick', { type: o.href ? null : 'button', href: o.href, target: o.href ? '_blank' : null, rel: o.href ? 'noopener' : null, style: { animationDelay: i * 90 + 'ms' }, onclick: () => o.go && o.go() }, t(o.label)))); };

  // ---------- 往前走 ----------
  const typing = e => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
  let coolUntil = 0, acc = 0, accT = 0;
  ui.walk = dir => { if (ui.open || ui.busy || E.moving || E.fade || performance.now() < coolUntil) return false; const i = E.stop() + dir; if (i < 0) return false;
    hint.classList.add('gone'); if (i >= STOPS.length) { ui.handlers.again?.(); return true; } ui.handlers.gesture?.(); return E.go(i); };
  fwd.onclick = () => ui.walk(1); back.onclick = () => ui.walk(-1);
  addEventListener('wheel', e => { if (ui.open) return; const now = performance.now(); if (now - accT > 260) acc = 0; accT = now; acc += e.deltaY; if (Math.abs(acc) > 46) { const d = Math.sign(acc); acc = 0; if (ui.walk(d)) coolUntil = now + 500; } }, { passive: true });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (ui.open) ui.close(); else ui.handlers.escape?.(); return; }
    if (typing(e) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (ui.open) { if (ui.open.keys) ui.open.keys(e); return; }
    const onBtn = e.target.closest && e.target.closest('button,a');
    if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key) || (e.key === ' ' && !onBtn)) { e.preventDefault(); ui.walk(1); }
    else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); ui.walk(-1); }
  });
  let ts = null;
  addEventListener('touchstart', e => { ts = e.touches.length === 1 && !ui.open && !e.target.closest('button,a,input,textarea') ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
  addEventListener('touchend', e => { if (!ts) return; const c = e.changedTouches[0], dx = c.clientX - ts.x, dy = c.clientY - ts.y; ts = null; if (Math.abs(dy) > 46 && Math.abs(dy) > Math.abs(dx) * 1.2) ui.walk(dy < 0 ? 1 : -1); }, { passive: true });
  addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; E.pointer.x = e.clientX / innerWidth * 2 - 1; E.pointer.y = -(e.clientY / innerHeight * 2 - 1); ui.px = e.clientX; ui.py = e.clientY; }, { passive: true });

  // ---------- 左上角：几点了，在哪儿 ----------
  ui.place = i => { const s = STOPS[i]; where.replaceChildren(h('b', { text: s.clock }), h('span', { text: t(s.name) })); where.setAttribute('aria-label', t(UI.map) + '：' + s.clock + ' ' + t(s.name));
    const last = i === STOPS.length - 1; fwd.firstChild.textContent = t(last ? UI.again : UI.walk); back.hidden = i === 0; back.textContent = t(UI.back); root.dataset.stop = s.id; root.classList.toggle('night', i >= 5 && i <= 9); };
  ui.moving = on => { root.classList.toggle('moving', on); };
  where.onclick = () => ui.handlers.map?.();

  // ---------- 拿起来看的东西 ----------
  // node：内容；o.focus：镜头凑近到哪；o.freeze：停下世界的画面（放影片、开小游戏时省电）；o.clear：不压暗，世界还看得见
  ui.show = (node, o = {}) => {
    if (ui.open) ui.close(true); const prev = document.activeElement;
    const x = h('button.x', { type: 'button', 'aria-label': t(o.closeLabel || UI.close), onclick: () => ui.close() }, h('span', { text: t(o.closeLabel || UI.close) }), h('i', { html: svg('<path d="M6 6l12 12M18 6L6 18"/>', { w: 18 }) }));
    thing.replaceChildren(node, x); thing.className = 'thing ' + (o.cls || '') + (o.clear ? ' clear' : ''); thing.hidden = false; thing.offsetWidth; thing.classList.add('on');
    thing.onclick = e => { if (e.target === thing && !o.sticky) ui.close(); };
    ui.open = { o, prev, keys: o.keys }; root.classList.add('holding'); if (o.focus) E.focus(o.focus); E.lookScale = o.clear ? .5 : .2; if (o.freeze) setTimeout(() => { if (ui.open && ui.open.o === o) E.skipRender = true; }, 900);
    const f = o.first ? node.querySelector(o.first) : x; setTimeout(() => f && f.focus({ preventScroll: true }), 60); placeHots(); return node;
  };
  ui.close = quick => { if (!ui.open) return; const { o, prev } = ui.open; ui.open = null; E.skipRender = false; E.lookScale = 1; if (o.focus && !o.keepFocus) E.focus(null); root.classList.remove('holding'); thing.classList.remove('on');
    const done = () => { if (!ui.open) { thing.hidden = true; thing.replaceChildren(); } }; if (quick) done(); else setTimeout(done, 380);
    o.onClose?.(); if (!quick && prev && prev.isConnected) prev.focus({ preventScroll: true }); placeHots(); };
  // 一叠可以翻的东西：一次看 per 张
  ui.pager = (leaves, { per = 1, cls = '', onTurn } = {}) => {
    let i = 0; const stage = h('div.leaves'), prevB = h('button.turn.prev', { type: 'button', 'aria-label': t(UI.prev), html: svg('<path d="M15 5l-7 7 7 7"/>') }), nextB = h('button.turn.next', { type: 'button', 'aria-label': t(UI.next), html: svg('<path d="M9 5l7 7-7 7"/>') }), count = h('span.count');
    const el = h('div.pager.' + (cls || 'plain'), {}, stage, h('div.turns', {}, prevB, count, nextB));
    const n = () => Math.ceil(leaves.length / per);
    const draw = dir => { stage.replaceChildren(...leaves.slice(i * per, i * per + per)); stage.dataset.dir = dir || ''; stage.classList.remove('flip'); stage.offsetWidth; stage.classList.add('flip'); prevB.disabled = i === 0; nextB.disabled = i >= n() - 1; count.textContent = (i + 1) + ' / ' + n(); onTurn?.(i, leaves[i * per]); };
    el.go = d => { const j = Math.max(0, Math.min(n() - 1, i + d)); if (j !== i) { i = j; draw(d > 0 ? 'f' : 'b'); } }; el.to = j => { i = Math.max(0, Math.min(n() - 1, j)); draw(''); }; el.setPer = p => { if (p !== per) { const first = i * per; per = p; i = Math.floor(first / per); draw(''); } };
    prevB.onclick = () => el.go(-1); nextB.onclick = () => el.go(1);
    el.keys = e => { if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); el.go(1); } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); el.go(-1); } };
    let sx = null; el.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true }); el.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) el.go(dx < 0 ? 1 : -1); }, { passive: true });
    draw(''); return el;
  };

  // ---------- 地图：从傍晚到天亮 ----------
  ui.map = (extra) => {
    const at = E.stop(); const list = h('ol.road', {}, STOPS.map((s, i) => h('li', { class: i === at ? 'here' : i < at ? 'done' : '' }, h('button', { type: 'button', 'aria-current': i === at ? 'step' : null, onclick: () => { ui.close(true); if (i !== at) { ui.handlers.gesture?.(); E.jump(i); } } }, h('i'), h('b', { text: s.clock }), h('span', { text: t(s.name) }), i === at ? h('em', { text: t(MAPT.here) }) : null))));
    ui.show(h('section.mapp', { 'aria-label': t(MAPT.title) }, h('h2', { text: t(MAPT.title) }), list, extra || null), { cls: 'center' });
  };
  ui.relabel = () => { $('#quick').textContent = t(UI.resume); $('#lang').textContent = t(UI.lang); $('#lang').setAttribute('aria-label', t(UI.langLabel)); hint.textContent = t(matchMedia('(pointer:coarse)').matches ? UI.hintTouch : UI.hintKeys); document.documentElement.lang = t(['zh-CN', 'en']); document.title = t(UI.title); ui.place(E.stop()); };
  return ui;
}
