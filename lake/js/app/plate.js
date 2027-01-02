// 实物底图：桌子、纸、灯光是渲染好的照片（tools/plates.py），字和图按纸的四个角贴上去。
// 一个场景有横竖两张底图；屏幕再怪，纸也始终完整地留在画面里。
import { h, quadMatrix } from './dom.js';
import { PLATES } from './plate-data.js';
const DIR = 'img/plate/';
export const viewNow = () => innerWidth / innerHeight > .95 ? 'land' : 'port';
export const plateSrc = (id, view = viewNow()) => DIR + id + '.' + view + '.webp';
const seen = {};
export const maskSrc = (id, view = viewNow()) => DIR + id + '.' + view + '.m.webp';   // 这张底图上东西的轮廓：桌面不要，只留纸和物件，身后换成真的屋子
export const warm = (...ids) => ids.forEach(id => { for (const s of [plateSrc(id), maskSrc(id)]) if (!seen[s] && PLATES[id]) { const i = new Image(); i.decoding = 'async'; i.src = s; seen[s] = i; } });   // 提前取底图，点开时不用等

// spec: { id, label, tint, surf: { 名字: { w, cls, make(ctx), top, fit, min } }, props: { 名字: { label, on } }, bar, keys, first, onClose, again, state }
export function openPlate(ui, spec) {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const bg = h('img', { alt: '', draggable: 'false' }), bgs = h('div.bgs', {}, bg), mul = h('div.sfs.mul'), top = h('div.sfs.top'), sprs = h('div.sprs'), hot = h('div.props'), plate = h('div.plate', {}, bgs, sprs, mul, top, hot);
  const bar = spec.bar ? h('div.bar', {}, spec.bar) : null, el = h('section.pl.pl-' + spec.id, { 'aria-label': spec.label || null, style: spec.tint ? { background: spec.tint } : null }, plate, bar);
  const S = {}, ctx = { el, plate, S, state: spec.state || {}, view: null, calm,
    // 换掉一张纸上的内容（翻下一张、选了别的）
    set(name, how) { const e = S[name]; if (!e) return; e.style.fontSize = ''; e.replaceChildren(...[e._sp.make(ctx)].flat(9).filter(Boolean)); shrink(e); if (how && !calm) e.animate(how === 'slide' ? [{ opacity: 0, translate: '5% 0' }, { opacity: 1, translate: '0 0' }] : how === 'back' ? [{ opacity: 0, translate: '-5% 0' }, { opacity: 1, translate: '0 0' }] : [{ opacity: 0 }, { opacity: 1 }], { duration: 340, easing: 'cubic-bezier(.2,.8,.2,1)' }); },
    redraw() { for (const k in S) ctx.set(k); },
    // 从这里去看别的东西；看完放下会回到这里
    leave(go) { const before = ui.open?.back; go(); if (ui.open && ui.open.el !== el && spec.again) ui.open.back = () => { spec.again(ctx.state); if (ui.open && before) ui.open.back = before; }; },
    close: () => ui.close(),
  };
  function shrink(e) { if (e._sp.fit === false) return; let f = parseFloat(getComputedStyle(e).fontSize); const min = e._sp.min || 11; while (f > min && (e.scrollHeight > e._h + 1 || e.scrollWidth > e._w + 1)) { f -= .5; e.style.fontSize = f + 'px'; } }
  function build() {
    const G = PLATES[spec.id][ctx.view]; ctx.G = G; plate.classList.remove('in'); bg.src = plateSrc(spec.id, ctx.view);
    const mk = maskSrc(spec.id, ctx.view), mi = new Image(); let n = 0; const ready = () => { if (++n >= 2) plate.classList.add('in'); }, cut = () => { bg.style.webkitMaskImage = bg.style.maskImage = 'url(' + mk + ')'; el.classList.add('held'); ready(); };
    mi.onload = cut; mi.onerror = ready; mi.src = mk; if (bg.complete && bg.naturalWidth) ready(); else bg.onload = ready; setTimeout(() => { n = 2; plate.classList.add('in'); }, 2200);
    for (const k in S) delete S[k]; mul.replaceChildren(); top.replaceChildren(); el.dataset.view = ctx.view;
    for (const name in spec.surf) { const sp = spec.surf[name]; if (!G.q[name]) continue; const w = typeof sp.w === 'object' ? sp.w[ctx.view] : sp.w || 600, hh = Math.round(w / G.a[name]);
      const e = h('div.sf.sf-' + name + (sp.cls ? '.' + sp.cls.replace(/ /g, '.') : ''), { style: { width: w + 'px', height: hh + 'px' } }); e._w = w; e._h = hh; e._sp = sp; (sp.top ? top : mul).append(e); S[name] = e; }
    hot.replaceChildren(...Object.entries(spec.props || {}).filter(([k, p]) => G.p[k] && !(p.only && p.only !== ctx.view)).map(([k, p]) => { const [x, y, r] = G.p[k]; return h('button.prop', { type: 'button', style: { left: x * 100 + '%', top: y * 100 + '%', width: r * 200 + '%', height: r * 200 * G.ar + '%' }, onclick: () => p.on(ctx) }, h('span', { text: p.label })); }));
    // 能单独动的小件：底图里只有它的影子，它自己是一张透明的图，叠在原位
    sprs.replaceChildren(...Object.entries(spec.sprites || {}).filter(([k]) => G.s?.[k]).map(([k, sp]) => { const [x0, y0, x1, y1] = G.s[k], o = G.p[k] || [(x0 + x1) / 2, (y0 + y1) / 2];
      const e = h(sp.tag || 'button', { type: sp.tag ? null : 'button', class: 'spr spr-' + k, 'aria-label': sp.label || null, style: { left: x0 * 100 + '%', top: y0 * 100 + '%', width: (x1 - x0) * 100 + '%', height: (y1 - y0) * 100 + '%', transformOrigin: `${(o[0] - x0) / (x1 - x0) * 100}% ${(o[1] - y0) / (y1 - y0) * 100}%` } }, h('img', { src: DIR + spec.id + '.' + ctx.view + '.' + k + '.webp', alt: '', draggable: 'false' })); sp.made?.(e, ctx); return e; }));
    ctx.redraw(); spec.built?.(ctx);
  }
  function fit() {
    const v = viewNow(); if (v !== ctx.view) { ctx.view = v; build(); } const G = ctx.G, vw = innerWidth, vh = innerHeight;
    let x0 = 1, y0 = 1, x1 = 0, y1 = 0; const add = (x, y) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); };
    for (const k in S) G.q[k].forEach(p => add(p[0], p[1])); for (const k in spec.props || {}) if (G.p[k] && spec.props[k].keep !== false) { const [x, y, r] = G.p[k]; add(x - r, y - r * G.ar); add(x + r, y + r * G.ar); }
    for (const k of spec.keep || []) if (G.p[k]) { const [x, y, r] = G.p[k]; add(x - r, y - r * G.ar); add(x + r, y + r * G.ar); }   // 不能点、但要留在画面里的东西
    for (const k in spec.sprites || {}) if (G.s?.[k]) { const r = G.s[k]; add(r[0], r[1]); add(r[2], r[3]); }
    if (x1 <= x0) { x0 = .2; x1 = .8; y0 = .2; y1 = .8; }
    const mt = vh < 520 ? 8 : 50, mb = bar ? bar.offsetHeight + (vh < 520 ? 10 : 18) : 12, mx = 10, cover = Math.max(vw, vh * G.ar);
    const W = Math.min(cover, (vw - 2 * mx) / (x1 - x0), (vh - mt - mb) * G.ar / (y1 - y0)), H = W / G.ar, cl = (v, lo) => lo <= 0 ? Math.min(0, Math.max(lo, v)) : v;   // 底图比屏幕大就不露边；比屏幕小就让纸待在正中
    const left = cl(vw / 2 - (x0 + x1) / 2 * W, vw - W), topY = cl((mt + vh - mb) / 2 - (y0 + y1) / 2 * H, vh - H - (bar ? mb - 12 : 0));   // 纸不能压在底下那排按钮上，宁可让底图往上让一点
    plate.style.cssText = `width:${W}px;height:${H}px;left:${left}px;top:${topY}px`; bgs.style.setProperty('--mx', W < vw - 1 ? '9%' : '0%'); bgs.style.setProperty('--my', H < vh - 1 || topY + H < vh - 1 ? '7%' : '0%');
    for (const k in S) { const e = S[k]; e.style.transform = quadMatrix(e._w, e._h, G.q[k].map(([x, y]) => [x * W, y * H])); }
  }
  addEventListener('resize', fit);
  ui.show(el, { keys: spec.keys && (e => spec.keys(e, ctx)), focus: spec.focus, cls: 'desk', first: spec.first, sticky: true, freeze: true, closeLabel: spec.closeLabel, onClose: () => { removeEventListener('resize', fit); spec.onClose?.(ctx); } });
  if (ui.open) ui.open.el = el; fit(); document.fonts?.ready.then(() => { if (el.isConnected) { for (const k in S) { S[k].style.fontSize = ''; shrink(S[k]); } } });
  return ctx;
}
