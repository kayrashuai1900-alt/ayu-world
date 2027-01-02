// 手记本：摊在桌上的实物。桌子、本子、灯光是渲染好的底图（tools/plate_note.py），字按纸的四个角贴上去。
// 横屏一次两页，翻页是九帧透明图；竖屏一次一页。
import { h, svg, quadMatrix } from './dom.js';
import * as C from '../content.js';
const { t } = C, DIR = 'img/note/';
// 纸的四角和桌上东西的位置，占底图宽高的比例；由 `plate_note.py quad / pquad` 量出来
const LAND = { ar: 1.6, w: 600, h: 762, q: [[[.19721, .20477], [.5, .20477], [.5, .85271], [.1657, .85271]], [[.5, .20477], [.80279, .20477], [.8343, .85271], [.5, .85271]]] };
const LQ = [[.03764, .26737], [.97485, .26737], [1.00466, .92624], [.00862, .92624]];
const PORT = { ar: .5, w: 400, h: 562, q: [LQ, [[1 - LQ[1][0], LQ[1][1]], [1 - LQ[0][0], LQ[0][1]], [1 - LQ[3][0], LQ[3][1]], [1 - LQ[2][0], LQ[2][1]]]] };
const FLIPS = 9, FLIP_MS = 600;
const load = src => { const i = new Image(); i.decoding = 'async'; i.alt = ''; i.src = src; return i; };
// 底图上本子和物件的轮廓。套上它，桌面就没了，身后是真的屋子
const cut = (im, src, done) => { const m = new Image(), u = src.replace('.webp', '.m.webp'); im.style.opacity = 0; m.onload = () => { im.style.webkitMaskImage = im.style.maskImage = 'url(' + u + ')'; im.style.opacity = ''; done && done(u); }; m.onerror = () => { im.style.opacity = ''; }; m.src = u; return im; };

export function openNotebook(T, ui, at = 0) {
  const N = C.NOTEBOOK, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const under = '<path d="M2 6C40 2 88 8 130 4s70 1 88 0" pathLength="1"/>';
  const leaf = (n, cls, ...kids) => h('div.pg' + cls, { 'data-n': n }, ...kids);
  const make = [
    () => leaf(0, '.front', h('h2', { text: t(N.title) }), h('i.under', { html: svg(under, { vb: '0 0 220 10', w: 220, sw: 2 }) }), h('p.big', { text: t(N.first) })),
    () => leaf(1, '', h('p', { text: t(N.intro) })),
    ...N.pages.map((p, i) => () => leaf(i + 2, '', h('p.when', { text: t(p.h) }), h('h3', { text: t(p.s) }), h('p', { text: t(p.p) }), p.end ? h('p.end', { text: t(p.end) }) : null, p.link ? h('p.aside', { text: t(p.link) }) : null)),
    () => leaf(9, '', h('h3', { text: t(C.WANT.q1) }), h('p', { text: t(C.WANT.a1) })),
  ];
  // 桌上能伸手拿的东西：页码 → 位置（横屏、竖屏）和它带去的地方；看完放下会回到这一页
  const PROPS = [
    { n: 4, land: [.1054, .27, .13, .24], port: [.5, .13, .34, .2], label: C.DESK.draft, go: T.drafts },
    { n: 6, land: [.1105, .2727, .13, .2], port: [.31, .15, .34, .15], label: C.CROSS.sign, go: T.sign },
    { n: 7, land: [.9038, .2755, .15, .2], port: [.5, .15, .5, .17], label: C.DESK.radio, go: T.radio },
    { n: 9, land: [.9109, .4172, .15, .16], port: [.5, .15, .5, .15], label: C.DAWN.write, go: () => T.letter(0) },
  ];
  let G, land, i = at, busy = false, cur = [];                                             // i 是页码（0 起），横屏总是偶数
  const bgs = h('div.bgs'), flips = h('div.flips', { 'aria-hidden': 'true' }), pages = h('div.pgs'), hot = h('div.props'), plate = h('div.plate', {}, bgs, pages, flips, hot);
  const prevB = h('button.turn.prev', { type: 'button', 'aria-label': t(C.UI.prev), html: svg('<path d="M15 5l-7 7 7 7"/>'), onclick: () => go(-1) }), nextB = h('button.turn.next', { type: 'button', 'aria-label': t(C.UI.next), html: svg('<path d="M9 5l7 7-7 7"/>'), onclick: () => go(1) }), count = h('span.count', { 'aria-live': 'polite' });
  const el = h('section.nb', { 'aria-label': t(C.DESK.note) }, plate, h('div.turns', {}, prevB, count, nextB));
  const step = () => land ? 2 : 1, plates = {}, src = n => DIR + (land ? 'spread' + (n >> 1) : 'port' + n) + '.webp', bg = n => plates[src(n)] ||= cut(load(src(n)), src(n), u => { el.classList.add('held'); flips.style.webkitMaskImage = flips.style.maskImage = 'url(' + u + ')'; });
  let frames = [];

  function fit() {                                                                         // 底图铺满屏幕，本子始终完整
    const vw = innerWidth, vh = innerHeight, was = land; land = vw / vh > .95; G = land ? LAND : PORT;
    const W = land ? Math.min(Math.max(vw, vh * G.ar), vh * 2.16) : Math.min(Math.max(vw, vh * G.ar), (vh - 110) * .76), H = W / G.ar, y = Math.min(0, Math.max(vh - H, vh / 2 - H * (land ? .53 : .56)));
    plate.style.cssText = `width:${W}px;height:${H}px;left:${(vw - W) / 2}px;top:${y}px`; plate._w = W; plate._h = H; bgs.classList.toggle('soft', W < vw - 1);
    if (was !== land) { if (land) i -= i % 2; frames = land && !calm ? Array.from({ length: FLIPS }, (_, k) => load(DIR + 'flip' + k + '.webp')) : []; flips.replaceChildren(...frames); cur = []; pages.replaceChildren(); show(); } else cur.forEach((p, s) => p && place(p, s));
  }
  function place(p, s) { const q = G.q[land ? s : p._n % 2].map(([x, y]) => [x * plate._w, y * plate._h]); p.style.width = G.w + 'px'; p.style.height = G.h + 'px'; p.style.transform = quadMatrix(G.w, G.h, q); }
  function put(s, n) {                                                                     // 把第 n 页贴到第 s 面
    const p = make[n](); p._n = n; p.classList.add(n % 2 ? 'r' : 'l'); cur[s]?.remove(); cur[s] = p; pages.append(p); place(p, s);
    for (let f = land ? 24 : 17; f > 12 && p.scrollHeight > G.h + 1; f -= .5) p.style.fontSize = f + 'px';
  }
  function ground(n, ms) { const im = bg(n); if (bgs.lastElementChild === im) return; const old = [...bgs.children]; im.className = ''; bgs.append(im); if (old.length && ms) { im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: 'ease' }).finished.then(() => old.forEach(o => o !== bgs.lastElementChild && o.remove())).catch(() => { }); } else old.forEach(o => o.remove()); }
  function tools() {
    prevB.disabled = i === 0; nextB.disabled = i + step() >= make.length; count.textContent = (i / step() + 1) + ' / ' + make.length / step();
    hot.replaceChildren(...PROPS.filter(p => p.n >= i && p.n < i + step()).map(p => { const [x, y, w, hh] = land ? p.land : p.port; return h('button.prop', { type: 'button', style: { left: x * 100 + '%', top: y * 100 + '%', width: w * 100 + '%', height: hh * 100 + '%' }, onclick: () => { const back = i; p.go(); if (ui.open) ui.open.back = () => openNotebook(T, ui, back); } }, h('span', { text: t(p.label) })); }));
    [i + step(), i - step()].forEach(n => { if (n >= 0 && n < make.length) bg(n); });
  }
  function show() { ground(i, 0); put(0, i); if (land) put(1, i + 1); tools(); }
  async function go(d) {
    const j = i + d * step(); if (busy || j < 0 || j >= make.length) return; busy = true; i = j;
    if (land && frames.length && frames.every(f => f.complete && f.naturalWidth)) {        // 先换掉被掀开的那面，纸落下后再换另一面
      const first = d > 0 ? 1 : 0; put(first, i + first); ground(i, FLIP_MS); hot.replaceChildren(); const t0 = performance.now(); let last = -1;
      await new Promise(done => { const tick = now => { const u = Math.min(1, (now - t0) / FLIP_MS), e = u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u), k = Math.min(FLIPS - 1, Math.max(0, Math.floor(e * FLIPS))), f = d > 0 ? k : FLIPS - 1 - k; if (f !== last) { if (last >= 0) frames[last].style.visibility = 'hidden'; frames[f].style.visibility = 'visible'; last = f; } u < 1 && el.isConnected ? requestAnimationFrame(tick) : done(); }; requestAnimationFrame(tick); });
      if (!land) { busy = false; return; } put(1 - first, i + 1 - first); if (last >= 0) frames[last].style.visibility = 'hidden';
    } else { ground(i, calm ? 0 : 320); put(0, i); if (land) put(1, i + 1); if (!calm) cur.forEach(p => p?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320 })); }
    tools(); busy = false;
  }
  pages.addEventListener('click', e => { if (e.target.closest('button,a') || String(getSelection())) return; const p = e.target.closest('.pg'); if (p) go(!land || p.classList.contains('r') ? 1 : -1); });
  let sx = null; el.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true }); el.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }, { passive: true });
  const keys = e => { if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(1); } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1); } };
  addEventListener('resize', fit);
  ui.show(el, { keys, cls: 'desk', first: '.next', sticky: true, onClose: () => removeEventListener('resize', fit) }); fit(); el.go = go; return el;
}
