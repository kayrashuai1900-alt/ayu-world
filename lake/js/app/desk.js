// 书桌上的东西：旧稿、速写本、便签、七本书、收音机、绳子上的照片。每一样都是桌上的实物（plate.js）。
import { h, svg, store } from './dom.js';
import * as C from '../content.js';
import { STORY } from '../story.js';
import { openPlate } from './plate.js';
const { t } = C;
const DESK = '#24170f';

// 底下那排翻页的按钮：上一张、第几张、下一张
export function pager(n, at, go) {
  const prev = h('button.turn.prev', { type: 'button', 'aria-label': t(C.UI.prev), html: svg('<path d="M15 5l-7 7 7 7"/>'), onclick: () => go(-1) }), next = h('button.turn.next', { type: 'button', 'aria-label': t(C.UI.next), html: svg('<path d="M9 5l7 7-7 7"/>'), onclick: () => go(1) }), count = h('span.count', { 'aria-live': 'polite' });
  const el = h('div.turns', {}, prev, count, next); el.sync = () => { const i = at(); prev.disabled = i === 0; next.disabled = i >= n - 1; count.textContent = (i + 1) + ' / ' + n; }; el.sync();
  el.keys = e => { if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(1); } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1); } };
  el.swipe = node => { let sx = null; node.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true }); node.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }, { passive: true }); };
  return el;
}

export function deskThings(T, { ui, print }) {
  // ---------- 一叠 2020 年的旧稿：求求和疆小喵 ----------
  T.drafts = at => { store.see('cat'); const K = C.CAT, n = K.sheets.length, st = { i: at > 0 ? at : 0 }; let mew = 0, eyes = [], live = null, ctx;
    const ink = s => h('div.ink', {}, s.ink.map(p => h('p', { html: t(p) })));
    const look = (src, alt) => T.zoom(src, alt);
    const sheet = i => { const s = K.sheets[i]; live = null;
      if (s.k === 'tale') return h('article.sheet.tale', { tabindex: 0 }, h('h2', { text: STORY[0] }), STORY.slice(1).map(p => h('p', { text: p })));
      if (s.k === 'last') return h('div.sheet.last', {}, print(s.img, s.alt), h('p.years', { text: t(s.years) }), h('p.stay', { text: t(s.stay) }));
      let old;
      if (s.k === 'cover') old = h('div.old', {}, h('figure.print.main', {}, h('img', { src: s.img, alt: t(s.alt) }), h('span.tape', { style: { left: '47.6%', top: '62%', transform: 'rotate(-2deg)' }, text: t(K.tapeA) }), h('span.tape', { style: { left: '47.6%', top: '72.5%', transform: 'rotate(1deg)' }, text: t(K.tapeB) })));
      else if (s.k === 'cat') old = h('div.old', {}, print(s.img, s.alt, s.cap, { r: -2.4 }));
      else if (s.k === 'draft') old = h('div.old', {}, print(s.img, s.alt, null, { cls: 'main', on: () => look(s.img, s.alt) }), h('div.cards', {}, s.cards.map(c => print(c[0], c[1], null, { on: () => look(c[0], c[1]) }))), h('p.credit', { text: t(K.credit) }));
      else if (s.k === 'eyes') { const bub = h('p.mew', { 'aria-live': 'polite' });
        live = h('button.print.live', { type: 'button', 'aria-label': t(s.alt), onclick: () => { bub.textContent = t(s.say[mew++ % s.say.length]); bub.classList.add('on'); clearTimeout(bub.tm); bub.tm = setTimeout(() => bub.classList.remove('on'), 3200); } }, h('img', { src: s.img, alt: '' }),
          h('span', { html: '<svg viewBox="0 0 905 1192" aria-hidden="true"><g>' + (s.eyes || [[351, 564], [529, 564]]).map((e, i) => { const [rx, ry] = s.er || [16, 33]; return `<g><ellipse cx="${e[0]}" cy="${e[1]}" rx="${rx}" ry="${ry}"/><circle cx="${e[0] + (i ? -1 : 1) * rx * .6}" cy="${e[1] - 2}" r="${rx * .32}"/></g>`; }).join('') + '</g></svg>' }));
        eyes = [...live.querySelectorAll('g g')]; old = h('div.old', {}, live, bub); }
      else if (s.k === 'after') old = h('div.old', {}, s.imgs.map((m, j) => print(m[0], m[1], j ? s.cap : null)));
      return h('div.sheet.' + s.k, {}, old, ink(s));
    };
    const move = e => { if (!live || !live.isConnected) return; const b = live.getBoundingClientRect(), s = 905 / b.width, es = K.sheets.find(x => x.k === 'eyes'), cs = es.eyes || [[351, 564], [529, 564]], mx = es.er ? 6 : 9, my = es.er ? 5 : 14;      // 原稿上的猫，眼睛跟着你
      eyes.forEach((g, i) => { const dx = (e.clientX - b.left) * s - cs[i][0], dy = (e.clientY - b.top) * s - cs[i][1], d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260); g.style.transform = `translate(${(dx / d * mx * k).toFixed(1)}px,${(dy / d * my * k).toFixed(1)}px)`; }); };
    const to = (j, how) => { j = Math.max(0, Math.min(n - 1, j)); if (j === st.i) return; how ||= j > st.i ? 'slide' : 'back'; st.i = j; ctx.set('sheet', how); bar.sync(); skip.hidden = j !== 4; };
    const bar = pager(n, () => st.i, d => to(st.i + d)), skip = h('button.link.lit', { type: 'button', hidden: st.i !== 4, onclick: () => to(5) }, t(K.skip)); bar.append(skip);
    addEventListener('pointermove', move);
    ctx = openPlate(ui, { id: 'drafts', label: t(K.title), tint: DESK, state: st, again: s => T.drafts(s.i), surf: { sheet: { w: { land: 1000, port: 430 }, fit: false, make: () => sheet(st.i) } },
      bar, keys: bar.keys, first: '.next', closeLabel: K.shut, onClose: () => removeEventListener('pointermove', move) }); bar.swipe(ctx.el);
  };

  // ---------- 速写本：做东西时说过的话 ----------
  T.sketch = at => { const S = C.SKETCH, st = { i: at > 0 ? at : 0 }; let ctx;
    const leaves = [() => h('div.leaf.front', {}, h('h2', { text: t(S.title) }), h('p.sub', { text: t(S.sub) })), ...S.quotes.map(q => () => h('div.leaf', {}, h('blockquote', { text: '“' + t(q[0]) + '”' }), h('cite', { text: t(q[1]) }))),
      () => h('div.leaf.rules', {}, h('h2', { text: t(S.rulesTitle) }), h('ul', {}, S.rules.map(r => h('li', { text: t(r) }))), S.facts.map(p => h('p.sub', { text: t(p) })))];
    const to = j => { j = Math.max(0, Math.min(leaves.length - 1, j)); if (j === st.i) return; const how = j > st.i ? 'slide' : 'back'; st.i = j; ctx.set('page', how); bar.sync(); };
    const bar = pager(leaves.length, () => st.i, d => to(st.i + d));
    ctx = openPlate(ui, { id: 'sketch', label: t(C.DESK.sketch), tint: DESK, state: st, surf: { page: { w: { land: 760, port: 400 }, make: () => leaves[st.i]() } }, bar, keys: bar.keys, first: '.next' }); bar.swipe(ctx.el);
    ctx.S.page?.addEventListener('click', e => { if (!String(getSelection())) to(st.i + (e.offsetX < e.currentTarget.clientWidth * .3 ? -1 : 1)); });
  };

  // ---------- 便签：在找什么 ----------
  T.want = () => { const W = C.WANT; let ctx;
    ctx = openPlate(ui, { id: 'want', label: t(C.DESK.want), tint: DESK, again: () => T.want(),
      surf: { note: { w: { land: 470, port: 400 }, make: () => [h('h3', { text: t(W.q1) }), h('p', { text: t(W.a1) }), h('h3', { text: t(W.q2) }), h('p', { text: t(W.a2) }), h('h3', { text: t(W.q3) }), h('p', { text: t(W.a3) })] } },
      bar: [h('button.btn', { type: 'button', onclick: () => ctx.leave(() => T.letter(0)) }, t(C.DAWN.write)), h('button.btn.line.lit', { type: 'button', onclick: () => ctx.leave(() => T.card()) }, t(C.CARD.open))], first: '.btn' });
  };

  // ---------- 在读的七本书 ----------
  T.books = () => { const B = C.BOOKS, all = [...B.psy, ...B.me], surf = {};
    all.forEach((b, i) => { surf['b' + i] = { top: true, w: { land: 84, port: 420 }, cls: 'bk', min: 9, make: () => h('span', { lang: t(['zh', 'en']), text: t(b) }) }; });
    surf.a = { w: { land: 380, port: 400 }, cls: 'lbl', make: () => h('p', { text: t(B.a) }) }; surf.b = { w: { land: 400, port: 440 }, cls: 'lbl', make: () => h('p', { text: t(B.b) }) };
    openPlate(ui, { id: 'books', label: t(C.DESK.books), tint: '#1c120c', surf, bar: h('p.cap', { text: t(B.foot) }) });
  };

  // ---------- 收音机 ----------
  T.radio = () => { const S = C.SONGS;
    openPlate(ui, { id: 'radio', label: t(C.DESK.radio), tint: DESK, first: 'a', keep: ['radio'],
      surf: { list: { w: { land: 440, port: 400 }, make: () => [h('h2', { text: t(S.title) }), h('p.hint', { text: t(S.hint) }), h('ol', {}, S.list.map(([n, a]) => h('li', {}, h('a', { href: 'https://music.163.com/#/search/m/?s=' + encodeURIComponent(n + ' ' + a) + '&type=1', target: '_blank', rel: 'noopener' }, h('b', { text: n }), h('span', { text: a })))))] } } });
  };

  // ---------- 绳子上的照片 ----------
  T.photos = () => { const surf = {}; let ctx;
    C.PETS.items.forEach((p, i) => { surf['p' + i] = { w: 260, fit: false, cls: 'pola', make: () => h('button', { type: 'button', onclick: () => p.lines ? ctx.leave(() => T.dog()) : T.zoom(p.img, p.alt) }, h('img', { src: p.img, alt: t(p.alt), draggable: 'false' }), h('span', { text: t(p.name) })) }; });
    ctx = openPlate(ui, { id: 'photos', label: t(C.PETS.title), tint: '#2a1b12', surf, again: () => T.photos(), first: '.pola button' });
  };
}
