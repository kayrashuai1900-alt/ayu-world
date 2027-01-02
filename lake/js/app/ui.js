// 画面上那一层：字幕、能点的东西、说话的气泡、往前走、拿起来看的东西。
// 阿鱼 2027-01-01 定的：字要少、要小、要透明。平时只有左上角的「冬 ｜ 01:36」，别的点了或者靠近了才出来
import { h, $, svg, wait, store } from './dom.js';
import { t, UI, STOPS, MAPT } from '../content.js';

export function makeUI(E) {
  const root = document.documentElement, cap = $('#cap'), hots = $('#hots'), says = $('#says'), picks = $('#picks'), thing = $('#thing'), fwd = $('#fwd'), back = $('#back'), hint = $('#hint'), side = $('#side'), ways = $('#ways'), clock = $('#time');
  const ui = { open: null, busy: false, handlers: {} };
  const v2 = { x: 0, y: 0, z: 0 };

  // ---------- 字幕 ----------
  let capRun = 0, stirT = 0, stirN = 0; const stir = () => { stirT = performance.now() + 700; stirN = 4; };      // 字幕、选项、标签一变，紧接着的几帧都重新量一遍位置，免得刚出现时叠在一起
  const readT = s => 2600 + s.length * (/[\u4e00-\u9fff]/.test(s) ? 150 : 52);                                   // 读完一句要多久
  // me：阿鱼在说话，加引号；这一趟的头一句写明是谁说的，后面就不用再写了
  let named = false; const voice = (s, me) => { if (!me) return [s]; const n = named ? null : t(['阿鱼', 'Ayu']), c = t(['：', ':']); named = true; return [n, n && h('i.co', { text: c }), (n && c === ':' ? ' ' : '') + '“' + s + '”']; };
  ui.caption = async (lines, { seq = lines.length > 2, gap = 3400, keep, me } = {}) => {                             // 说完停一会儿自己退掉；keep：一直留着（拿近看东西时的那句说明）
    const run = ++capRun; cap.replaceChildren(); cap.classList.toggle('seq', seq);
    for (let i = 0; i < lines.length; i++) {
      if (run !== capRun) return; const p = h('p', {}, voice(t(lines[i]), me));
      if (seq) { const old = cap.firstChild; if (old) { old.classList.remove('on'); setTimeout(() => old.remove(), 700); await wait(E.reduced ? 0 : 500); if (run !== capRun) return; } }
      cap.append(p); p.offsetWidth; p.classList.add('on'); stir();
      if (i < lines.length - 1) await wait(seq ? gap + t(lines[i]).length * 55 : 1500);
    }
    if (keep || !lines.length) return; await wait(2200 + (seq ? readT(t(lines[lines.length - 1])) : lines.reduce((a, l) => a + readT(t(l)), 0))); if (run === capRun) ui.clearCaption();
  };
  ui.clearCaption = () => { capRun++; [...cap.children].forEach(p => { p.classList.remove('on'); setTimeout(() => p.remove(), 600); }); };

  // ---------- 能点的东西：跟着世界里的位置走 ----------
  // 平时只是很淡的小点；鼠标靠近，点亮起来，最近那一件的名字才浮出来（阿鱼：「靠近了再出现，透明度高一点」）。
  // 手机没有鼠标：手指按着的地方算鼠标；松开以后，靠画面中间的那一件出名字
  const coarse = matchMedia('(pointer:coarse)').matches, canvas = $('#c'); let hotList = [], calm = false; ui.calm = on => { calm = on; };
  const cls = b => { const c = 'hot' + (b.use ? ' ' + b.use : '') + (b.far ? ' far' : '') + (b.on ? ' lit' : ''); if (b.className !== c) b.className = c; };
  // 两个亮点挨得近时，按离手指（鼠标）最近的那个算
  const nearest = (e, b) => { if (e.target.tagName !== 'I' || b.px == null || !(e.clientX || e.clientY)) return b; let q = b, bd = Math.hypot(b.px - e.clientX, b.py - e.clientY); for (const c of hotList) if (!c.hidden && c.px != null) { const d = Math.hypot(c.px - e.clientX, c.py - e.clientY); if (d < bd) { bd = d; q = c; } } return q; };
  ui.hots = list => { hots.replaceChildren(); hotList = (list || []).map(o => { const b = h('button.hot' + (o.side ? '.' + o.side : ''), { type: 'button', onclick: e => { e.stopPropagation(); const q = nearest(e, b); q.o.go(q); } }, h('i'), h('span', { text: t(o.label) })); b.o = o; b.use = o.side || ''; hots.append(b); b.lw = b.lastChild.offsetWidth + 12; return b; }); stir(); placeHots(); };
  // 点东西本身也行，不用正好点在小点上
  const REACH = coarse ? 58 : 76, aim = (x, y) => { let q = null, bd = REACH; for (const b of hotList) if (!b.hidden && b.px != null) { const d = Math.hypot(b.px - x, b.py - y); if (d < bd) { bd = d; q = b; } } return q; };
  addEventListener('click', e => { if (e.target !== canvas || ui.open || E.moving || E.fade) return; const b = aim(e.clientX, e.clientY); if (b) b.o.go(b); });
  // 标签互相压着的时候换个方向：先试它自己的方向，再试别的几面，还不行就往上往下错开几行，用一根细线连着；出屏的往里挪
  const SIDES = [['t', 0], ['b', 0], ['l', 0], ['', 0], ['t', -1], ['b', 1], ['t', -2], ['b', 2], ['t', -3], ['b', 3], ['t', -4], ['b', 4]], FH = 26;
  const rectOf = (x, y, w, sd, k, dx) => sd === 't' ? [x - w / 2 + dx, y - 20 - FH + k * FH, x + w / 2 + dx, y - 20 + k * FH] : sd === 'b' ? [x - w / 2 + dx, y + 20 + k * FH, x + w / 2 + dx, y + 20 + FH + k * FH] : sd === 'l' ? [x - 31 - w, y - 13, x - 31, y + 13] : [x + 31, y - 13, x + 31 + w, y + 13];
  const hit = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0]) + 8) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]) + 1) * (a[2] > b[0] - 8 && b[2] > a[0] - 8 && a[3] > b[1] - 1 && b[3] > a[1] - 1 ? 1 : 0);
  let boxes = [], says_ = [], boxT = 0;
  function untangle(all, taken) {
    const dots = all.map(o => [o.x - 12, o.y - 12, o.x + 12, o.y + 12]), list = all.filter(o => o.b.on);
    list.forEach((o, i) => { let best = null, bc = 1e9;
      for (const [sd, k] of SIDES) { const dx = sd === 't' || sd === 'b' ? Math.max(8 + o.w / 2 - o.x, 0) + Math.min(E.w - 8 - o.w / 2 - o.x, 0) : 0, r = rectOf(o.x, o.y, o.w, sd, k, dx), key = sd + k; let c = (sd === o.sd && !k ? 0 : 24 + Math.abs(k) * 34) + Math.abs(dx) * .5 - (o.b.key === key ? 22 : 0);
        for (const q of taken) c += hit(r, q); dots.forEach((d, j) => { if (all[j] !== o) c += hit(r, d); });
        if (k) { const lx = o.x, a = k < 0 ? r[3] : o.y + 12, b = k < 0 ? o.y - 12 : r[1]; for (const q of taken) c += hit([lx - 1, a, lx + 1, b], q) * .6; }       // 连线也别穿过别的字
        c += 40 * (Math.max(0, 4 - r[0]) + Math.max(0, r[2] - E.w + 4) + Math.max(0, 52 - r[1]) + Math.max(0, r[3] - E.h + 8));
        if (c < bc) { bc = c; best = [sd, k, r, key, dx]; } }
      const [sd, k, r, key, dx] = best, b = o.b, sp = b.lastChild; taken.push(r); if (b.key !== key) { b.key = key; b.use = sd; b.far = !!k; cls(b); sp.style.setProperty('--ld', Math.abs(k) * FH + 'px'); }
      const tf = k || dx ? `translate(${dx.toFixed(0)}px,${k * FH}px)` : ''; if (b.tf !== tf) { b.tf = tf; sp.style.transform = tf; sp.style.setProperty('--dx', -dx.toFixed(0) + 'px'); } });
  }
  function placeHots() {
    const off = ui.open || E.moving || E.fade;
    hots.classList.toggle('off', !!off);
    const shown = [], now = performance.now(); if (now - boxT > 350 || now < stirT || stirN > 0) { boxT = now; stirN--; boxes = [picks, cap, ways, clock].filter(e => e.childElementCount && getComputedStyle(e).opacity > .1).map(e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }).filter(r => r[2] - r[0] > 4); says_ = [...says.children].filter(e => e.classList.contains('on')).map(e => { const r = e.getBoundingClientRect(); return [r.left - 4, r.top - 4, r.right + 4, r.bottom + 12]; }); } const taken = [...boxes, ...says_], under = (x, y) => says_.some(r => x > r[0] && x < r[2] && y > r[1] && y < r[3]);
    for (const b of hotList) { const p = typeof b.o.at === 'function' ? b.o.at() : b.o.at; if (!p) { b.hidden = true; continue; } E.project(p, v2);
      let out = v2.z > 1 || v2.x < 20 || v2.x > E.w - 20 || v2.y < 56 || v2.y > E.h - 20;
      if (!out && under(v2.x, v2.y)) out = true;            // 被说话的气泡盖着的，先收起来
      b.hidden = out; b.px = out ? null : v2.x; b.py = v2.y; if (!out) { b.style.transform = `translate(${v2.x.toFixed(1)}px,${v2.y.toFixed(1)}px)`; shown.push({ b, x: v2.x, y: v2.y, w: b.lw, sd: b.o.side || '', d: ui.px != null ? Math.hypot(v2.x - ui.px, v2.y - ui.py) : coarse ? Math.hypot((v2.x - E.w / 2) * .9, v2.y - E.h * .44) : 1e9 }); } }
    // 名字：离鼠标最近的那一件，再加一件挨得很近的；键盘停着的。小点：越近越亮
    let a1 = null, a2 = null; for (const s of shown) { if (!a1 || s.d < a1.d) { a2 = a1; a1 = s; } else if (!a2 || s.d < a2.d) a2 = s; } const mid = coarse && ui.px == null;
    for (const s of shown) { const b = s.b, on = document.activeElement === b && !coarse || !calm && (s === a1 && s.d < (mid ? 1e6 : b.on ? 150 : 125) || s === a2 && !mid && s.d < (b.on ? 80 : 62));
      if (b.on !== on) { b.on = on; cls(b); } const o = (calm ? .16 : on ? 1 : mid ? .4 : .28 + .6 * Math.max(0, 1 - s.d / 260)).toFixed(1); if (b.o2 !== o) { b.o2 = o; b.firstChild.style.opacity = o; } }
    const cur = !off && !coarse && a1 && a1.d < REACH ? 'pointer' : ''; if (canvas.style.cursor !== cur) canvas.style.cursor = cur;
    untangle(shown, taken);
    for (const s of sayList) { const p = s.at(); E.project(p, v2); const x = Math.max(s.w / 2 + 12, Math.min(E.w - s.w / 2 - 12, v2.x)), y = Math.max(s.hh + (E.w < 700 ? 148 : 108), Math.min(E.h - 80, v2.y)); s.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; s.el.style.setProperty('--tail', (v2.x - x).toFixed(1) + 'px'); }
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
  // 来客可以选的：正等着人选的一排放在底下正中，这时「往前走」先让开；list.side 是顺手的去处，和「往前走」排在同一行
  ui.picks = list => { const s = !!(list && list.side), on = !!(list && list.length && !s); picks.replaceChildren(); side.replaceChildren(); root.classList.toggle('choosing', on); stir(); if (!list) return;
    list.forEach((o, i) => (s ? side : picks).append(h((o.href ? 'a' : 'button') + (s ? '.way' : '.pick'), { type: o.href ? null : 'button', href: o.href, target: o.href ? '_blank' : null, rel: o.href ? 'noopener' : null, style: { animationDelay: i * 90 + 'ms' }, 'aria-pressed': o.on == null ? null : String(!!o.on), onclick: () => o.go && o.go() }, t(o.label)))); };

  // 手机键盘弹出来的时候，把打开的页往上抬，别让输入框躲在键盘后面
  if (window.visualViewport) { const vv = visualViewport, fit = () => { const kb = Math.max(0, innerHeight - vv.height - vv.offsetTop); root.style.setProperty('--kb', (kb > 80 ? Math.round(kb) : 0) + 'px'); }; vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }

  // ---------- 往前走 ----------
  const typing = e => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
  let coolUntil = 0, acc = 0, accT = 0;
  ui.hint = on => hint.classList.toggle('gone', !on);
  ui.walk = dir => { if (ui.open || ui.busy || E.moving || E.fade || performance.now() < coolUntil) return false; const i = E.stop() + dir; if (i < 0) return false;
    ui.hint(false); if (!store.get('walked')) store.set('walked', 1); if (i >= STOPS.length) { ui.handlers.again?.(); return true; } ui.handlers.gesture?.(); return E.go(i); };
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
  addEventListener('pointerout', e => { if (e.pointerType !== 'touch' && !e.relatedTarget) ui.px = null; }, { passive: true });
  let lift = 0; const finger = e => { const c = e.touches[0]; if (c) { clearTimeout(lift); ui.px = c.clientX; ui.py = c.clientY; } }; addEventListener('touchstart', finger, { passive: true }); addEventListener('touchmove', finger, { passive: true });
  for (const n of ['touchend', 'touchcancel']) addEventListener(n, () => { clearTimeout(lift); lift = setTimeout(() => { ui.px = null; }, 1800); }, { passive: true });

  ui.place = i => { const s = STOPS[i]; ui.here = t(s.name);
    const last = i === STOPS.length - 1; fwd.firstChild.textContent = t(last ? UI.again : s.fwd || UI.walk); back.hidden = i === 0; back.textContent = t(s.back || UI.back); root.dataset.stop = s.id; };
  ui.moving = on => { root.classList.toggle('moving', on); };

  // ---------- 拿起来看的东西 ----------
  // node：内容；o.focus：镜头凑近到哪；o.freeze：停下世界的画面（放影片、开小游戏时省电）；o.clear：不压暗，世界还看得见
  ui.show = (node, o = {}) => {
    if (ui.open) ui.close(true); const prev = document.activeElement;
    const x = h('button.x', { type: 'button', 'aria-label': t(o.closeLabel || UI.close), onclick: () => ui.close() }, h('span', { text: t(o.closeLabel || UI.close) }), h('i', { html: svg('<path d="M6 6l12 12M18 6L6 18"/>', { w: 18 }) }));
    thing.replaceChildren(node, x); thing.className = 'thing ' + (o.cls || '') + (o.clear ? ' clear' : ''); thing.hidden = false; thing.offsetWidth; thing.classList.add('on');
    thing.onclick = e => { if (e.target === thing && !o.sticky) ui.close(); };
    ui.open = { o, prev, keys: o.keys }; root.classList.add('holding'); if (o.focus) E.focus(o.focus); E.lookScale = o.clear ? .5 : .2; if (o.freeze) setTimeout(() => { if (ui.open && ui.open.o === o) E.skipRender = true; }, 900);
    let f = o.first ? node.querySelector(o.first) : x; if (f && /^(INPUT|TEXTAREA)$/.test(f.tagName) && matchMedia('(pointer:coarse)').matches) f = x;       // 手机上不自动弹键盘，先让人看清楚
    setTimeout(() => f && f.focus({ preventScroll: true }), 60); placeHots(); return node;
  };
  ui.close = quick => { document.querySelectorAll('.zoomer').forEach(z => z.remove()); if (!ui.open) return; const { o, prev, back } = ui.open; ui.open = null; E.skipRender = false; E.lookScale = 1; if (o.focus && !o.keepFocus) E.focus(null); root.classList.remove('holding'); thing.classList.remove('on');
    const done = () => { if (!ui.open) { thing.hidden = true; thing.replaceChildren(); } }; if (quick) done(); else setTimeout(done, 380);
    o.onClose?.(); if (!quick && prev && prev.isConnected) prev.focus({ preventScroll: true }); placeHots(); if (!quick) back?.(); };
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
  ui.map = (extra) => {                  // 透明的，浮在当前的画面上（阿鱼更喜欢最早那种）
    const at = E.stop(); const list = h('ol.road', { style: { '--n': STOPS.length } }, STOPS.map((s, i) => h('li', { class: i === at ? 'here' : i < at ? 'done' : '' }, h('button', { type: 'button', 'aria-current': i === at ? 'step' : null, onclick: () => { ui.close(true); if (i !== at) { ui.handlers.gesture?.(); E.jump(i); } } }, h('i'), h('span', { text: t(s.name) }), i === at ? h('em', { text: t(MAPT.here) }) : null))));
    ui.show(h('section.mapp', { 'aria-label': t(MAPT.title) }, h('h2', { text: t(MAPT.title) }), list, extra || null), { cls: 'center', first: '.here button' });
  };
  ui.relabel = () => { $('#quick').textContent = t(UI.resume); $('#lang').textContent = t(UI.lang); $('#lang').setAttribute('aria-label', t(UI.langLabel)); document.documentElement.lang = t(['zh-CN', 'en']); document.title = t(UI.title); ui.place(E.stop()); };
  return ui;
}
