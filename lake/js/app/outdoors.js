// 屋外的东西：路口的路牌和小摊、喜多，码头上钓起来的回忆，苏七镇。都是实物底图（plate.js）。
import { h, store } from './dom.js';
import * as C from '../content.js';
import { CONTACT } from '../contact.js';
import { openPlate } from './plate.js';
const { t } = C;
const pola = (img, alt, cap, on, cls = '') => h('button' + cls, { type: 'button', onclick: on }, h('img', { src: img, alt: t(alt), draggable: 'false' }), cap ? h('span', { text: t(cap) }) : null);

export function outdoorThings(T, { E, ui, qr, out }) {
  // ---------- 路牌：去过的地方 ----------
  T.sign = at => { const st = { i: at > 0 ? at : 0 }, surf = {}; let ctx;
    const pick = i => { if (i === st.i) return; st.i = i; ctx.redraw(); };
    C.PLACES.forEach((p, i) => { surf['pl' + i] = { w: { land: 300, port: 260 }, cls: 'board', min: 14, make: () => h('button', { type: 'button', 'aria-pressed': String(i === st.i), onclick: () => pick(i) }, t(p[0])) }; });
    surf.story = { w: { land: 400, port: 520 }, cls: 'story', make: () => { const p = C.PLACES[st.i]; return [h('h2', { text: t(p[0]) }), h('p', { text: t(p[1]) }), p[2] ? h('p.more', { text: t(p[2]) }) : null, h('p.hint', { text: t(C.CROSS.signHint) })]; } };
    ctx = openPlate(ui, { id: 'sign', label: t(C.CROSS.sign), tint: '#2a2440', state: st, surf, first: '.board button', focus: { cam: [8.9, 1.7, 35.2], look: [5.35, 5.95, 31.17], fov: 30 },
      keys: e => { const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0; if (d) { e.preventDefault(); pick((st.i + d + C.PLACES.length) % C.PLACES.length); ctx.S['pl' + st.i]?.querySelector('button')?.focus(); } } });
    ctx.S.story?.setAttribute('aria-live', 'polite');
  };

  // ---------- 小摊：三个小工具 ----------
  T.stand = () => { const surf = {};
    C.TOOLS.forEach((o, i) => { surf['t' + i] = { w: { land: 330, port: 260 }, cls: 'ktag', make: () => h('button', { type: 'button', onclick: () => T.tool(o) }, h('b', { text: t(o.name) }), h('span', { text: t(o.note) })) }; });
    openPlate(ui, { id: 'stand', label: t(C.CROSS.stand), tint: '#2a1b10', surf, focus: { cam: [12.3, 1.5, 36.6], look: [13.4, 5.2, 33.6], fov: 32 }, bar: h('p.cap', { text: t(C.CROSS.standLine) }), first: '.ktag button' });
  };

  // ---------- 喜多 ----------
  T.dog = () => { const p = C.PETS.items[1]; let ctx;
    ctx = openPlate(ui, { id: 'dog', label: t(C.CROSS.dog), tint: '#2a1b10', again: () => T.dog(), surf: {
      photo: { w: 300, fit: false, cls: 'pola', make: () => pola('img/pets/xiduo-puppy.webp', p.alt, C.CROSS.dog, () => T.zoom('img/pets/xiduo-puppy.webp', p.alt)) },
      words: { w: { land: 440, port: 420 }, cls: 'words', make: () => [h('h2', { text: t(C.CROSS.dog) }), C.CROSS.dogLines.map(l => h('p', { text: t(l) }))] } } });
  };

  // ---------- 码头：钓上来的一样，和全部 ----------
  T.caught = (i, fromAlbum) => { const F = C.FISH, it = F.items[i], last = i >= F.items.length - 1; let ctx;
    const bar = fromAlbum ? [h('button.btn.line', { type: 'button', onclick: () => T.album() }, t(F.album))] : [last ? null : h('button.btn', { type: 'button', onclick: () => T.fish() }, t(F.again)), h('button.btn' + (last ? '' : '.line'), { type: 'button', onclick: () => T.album() }, t(last ? F.album : F.all))];
    ctx = openPlate(ui, { id: 'catch', label: t(it.title), tint: '#1a2030', again: () => T.caught(i, fromAlbum), bar, first: '.bar .btn', surf: {
      photo: { w: 420, fit: false, cls: 'pic', make: () => pola(it.img, it.alt, null, () => T.zoom(it.img, it.alt)) },
      note: { w: { land: 420, port: 420 }, cls: 'words', make: () => [h('h2', { text: t(it.title) }), (it.lines || []).map(l => h('p', { text: t(l) }))] } } });
  };
  T.album = () => { const F = C.FISH, surf = {}; let ctx; store.set('fish', F.items.length);
    F.items.forEach((it, i) => { surf['f' + i] = { w: 300, cls: 'pola small', min: 13, make: () => pola(it.img, it.alt, it.title, () => ctx.leave(() => T.caught(i, true))) }; });
    ctx = openPlate(ui, { id: 'album', label: t(F.album), tint: '#1a2030', surf, again: () => T.album(), bar: h('p.cap', { text: t(F.album) }), first: '.pola button' });
  };

  // ---------- 苏七镇 ----------
  T.town = () => { store.see('town'); const W = C.TOWN, st = { i: 0 }; let ctx;
    ctx = openPlate(ui, { id: 'town', label: t(W.title), tint: '#151b2c', state: st, first: '.bar .btn', bar: [out(W.play, CONTACT.town2D), h('span.cap.small', { text: t(W.phone) })], surf: {
      shot: { w: 300, fit: false, cls: 'pic shot', make: () => { const s = W.shots[st.i % W.shots.length]; return pola(s[0], s[1], null, () => { st.i++; ctx.set('shot', 'fade'); }); } },
      words: { w: { land: 500, port: 430 }, cls: 'words', make: () => [h('h2', { text: t(W.title) }), h('p', { text: t(W.real) }), h('p', { text: t(W.twoD) }), h('p', { text: t(W.felt) }), h('div.scan', {}, qr(CONTACT.town2D), h('span', { text: t(W.scan) }))] } } });
  };
}
