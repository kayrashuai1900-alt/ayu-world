// 屋里和天亮后的东西：游戏角的电视和捏捏乐，名片，明信片。都是实物底图（plate.js）。
import { h, store } from './dom.js';
import * as C from '../content.js';
import { CONTACT } from '../contact.js';
import { openPlate } from './plate.js';
const { t } = C;

export function indoorThings(T, { E, ui, qr, out, mail, socials }) {
  // ---------- 电视：落日飞车 ----------
  T.tv = () => { const G = C.GAMES, shots = ['img/tv/rally-title.webp', 'img/tv/rally-start.webp', 'img/tv/rally-garage.webp'], st = { i: 0 }; let ctx;
    ctx = openPlate(ui, { id: 'tv', label: t(G.tv), tint: '#151019', state: st, first: '.bar .btn', bar: [out(G.play, CONTACT.rally, 'btn', () => store.see('rally')), h('span.cap.small', { text: t(G.controls) })], surf: {
      screen: { top: true, w: 480, fit: false, cls: 'crt', make: () => h('button', { type: 'button', 'aria-label': t(G.tv), onclick: () => { st.i = (st.i + 1) % shots.length; ctx.set('screen', 'fade'); } }, h('img', { src: shots[st.i], alt: t(G.tv), draggable: 'false' })) },
      words: { w: { land: 440, port: 460 }, cls: 'words', make: () => [h('h2', { text: t(G.tv) }), G.hi.slice(1).map(l => h('p', { text: t(l) })), h('p', { text: t(G.drive) }), h('div.scan', {}, qr(CONTACT.rally), h('span', { text: t(G.scan) }))] } } });
  };

  // ---------- 捏捏乐 ----------
  T.squish = () => { const G = C.GAMES;
    openPlate(ui, { id: 'squish', label: t(G.squish), tint: '#151019', first: '.spr', bar: [out(G.playSquish, CONTACT.squish, 'btn', () => store.see('squish'))],
      sprites: { blob: { label: t(G.squish), made: e => { const inn = () => e.classList.add('in'), up = () => e.classList.remove('in'); e.addEventListener('pointerdown', inn); ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => e.addEventListener(n, up)); e.addEventListener('keydown', ev => { if (ev.key === ' ' || ev.key === 'Enter') { inn(); setTimeout(up, 160); } }); } } },
      surf: { line: { w: { land: 320, port: 340 }, cls: 'ktag plain', make: () => h('p', { text: t(G.squishLine) }) } } });
  };

  // ---------- 一页名片 ----------
  T.card = () => { const K = C.CARD; let ctx;
    ctx = openPlate(ui, { id: 'namecard', label: t(C.UI.resume), tint: '#2a1b12', again: () => T.card(), first: '.bar .btn',
      bar: [h('button.btn', { type: 'button', onclick: () => ctx.leave(() => T.letter(0)) }, t(C.DAWN.write)), h('button.link.lit', { type: 'button', onclick: () => ui.close() }, t(K.walk))],
      surf: { card: { w: { land: 940, port: 420 }, cls: 'ncard', make: () => [h('div.who', {}, h('h2', { text: t(K.head) }), h('p.sub', { text: t(K.sub) }), h('p.one', { text: t(K.one) }), h('div.reach', {}, mail(), socials())), h('dl', {}, K.rows.map(r => [h('dt', { text: t(r[0]) }), h('dd', { text: t(r[1]) })]))] } } });
  };

  // ---------- 天亮时的明信片 ----------
  T.postcard = () => { const D = C.DAWN; let url = '', ctx;
    try { E.focus(null); const sk = E.skipRender; E.skipRender = false; E.frame(0); E.skipRender = sk; const src = E.R.r.domElement, w = 1500, hh = 1000, c = h('canvas', { width: w, height: hh }), g = c.getContext('2d'), s = Math.max(w / src.width, hh / src.height), dw = src.width * s, dh = src.height * s; g.drawImage(src, (w - dw) / 2, (hh - dh) / 2, dw, dh); url = c.toDataURL('image/jpeg', .9); } catch (e) { }
    const d = new Date(), date = C.getLang() === 'en' ? d.toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' }) : `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`;
    let framed = true; try { framed = window.top !== window; } catch (e) { } const coarse = framed || matchMedia('(pointer:coarse)').matches;   // 嵌在别的页面里时浏览器不让下载
    ctx = openPlate(ui, { id: 'postcard', label: t(D.card), tint: '#2a1b12', again: () => T.postcard(), first: '.bar .btn',
      bar: [url && !coarse ? h('a.btn', { href: url, download: 'ayu-world.jpg' }, t(D.save)) : url ? h('span.cap.small', { text: t(D.hold) }) : null, h('button.btn', { type: 'button', onclick: () => ctx.leave(() => T.letter(3)) }, t(D.write))],
      surf: { front: { w: 600, fit: false, cls: 'pfront', make: () => url ? h('img', { src: url, alt: t(D.card) }) : null },
        back: { w: 600, cls: 'pback', make: () => [h('p.bye', { text: t(C.SAY.bye) }), h('p.date', { text: date + '　' + t(D.from) }), h('span.stamp', { text: t(D.from) }), h('i.rule')] } } });
  };
}
