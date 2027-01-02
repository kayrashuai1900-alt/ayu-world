// 拿起来看的东西，回到最早那种样子：纸、相片、木牌直接浮在世界前面，身后还是那间屋子，不铺桌面。
import { h, svg, wait, store, copyText } from './dom.js';
import * as C from '../content.js';
import { STORY } from '../story.js';
import { CONTACT } from '../contact.js';
const { t } = C;

export function glassThings(E, ui, T) {
  const narrow = () => innerWidth < 761;
  const P = (ps, cls) => ps.map(p => h('p' + (cls ? '.' + cls : ''), { text: t(p) }));
  const print = (src, alt, cap, o = {}) => h('figure.print' + (o.cls ? '.' + o.cls : ''), { style: o.r != null ? { '--r': o.r + 'deg' } : null, ...(o.on ? { onclick: o.on, tabindex: 0, role: 'button', onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); o.on(e); } } } : {}) }, h('img', { src, alt: t(alt), loading: 'lazy', draggable: 'false' }), cap ? h('figcaption', { text: t(cap) }) : null);
  const qr = url => { try { const q = window.qrcode(0, 'M'); q.addData(url); q.make(); return h('div.qr', { html: q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }), role: 'img', 'aria-label': 'QR' }); } catch (e) { return null; } };
  const out = (label, href, cls = 'btn', on) => h('a.' + cls.replace(/ /g, '.'), { href, target: '_blank', rel: 'noopener', onclick: on }, t(label));
  const mail = () => T.mail(), socials = (...a) => T.socials(...a);
  T.sign = () => {
    const tell = h('div.tell', { 'aria-live': 'polite' }, h('h2', { text: t(C.CROSS.sign) }), h('p', { text: t(C.CROSS.signHint) }));
    const planks = C.PLACES.map(p => h('button.plank', { type: 'button', 'aria-pressed': 'false', onclick: e => { planks.forEach(b => b.setAttribute('aria-pressed', b === e.currentTarget)); tell.replaceChildren(h('h2', { text: t(p[0]) }), h('p', { text: t(p[1]) })); } }, t(p[0])));
    ui.show(h('section.sign', { 'aria-label': t(C.CROSS.sign) }, h('div.planks', {}, planks), tell), { focus: { cam: [8.9, 1.7, 35.2], look: [5.35, 5.95, 31.17], fov: 30 }, first: '.plank' });
  };
  T.stand = () => {
    const tags = C.TOOLS.map((o, i) => h('button.tag', { type: 'button', style: { '--r': [-2.5, 1.5, -1][i] + 'deg' }, onclick: () => T.tool(o) }, h('b', { text: t(o.name) }), h('span', { text: t(o.note) })));
    ui.show(h('section.stall', {}, h('p', { text: t(C.CROSS.standLine) }), h('div.tags', {}, tags)), { focus: { cam: [12.3, 1.5, 36.6], look: [13.4, 5.2, 33.6], fov: 32 }, first: '.tag' });
  };
  T.dog = () => ui.show(h('section.told', {}, print('img/pets/xiduo-puppy.webp', C.PETS.items[1].alt, C.CROSS.dog), h('div.words', {}, h('h2', { text: t(C.CROSS.dog) }), P(C.CROSS.dogLines))), {});

  T.notebook = at => { store.see('book'); const N = C.NOTEBOOK;
    const leaves = [h('div.leaf.front', {}, h('h2', { text: t(N.title) }), h('p.big', { text: t(N.first) })), h('div.leaf', {}, h('p', { text: t(N.intro) })),
      ...N.pages.map(p => h('div.leaf', {}, h('p.when', { text: t(p.h) }), h('h3', { text: t(p.s) }), h('p', { text: t(p.p) }), p.end ? h('p.end', { text: t(p.end) }) : null, p.link ? h('p.aside', { text: t(p.link) }) : null)),
      h('div.leaf', {}, h('h3', { text: t(C.WANT.q1) }), h('p', { text: t(C.WANT.a1) }), h('p', {}, h('button.btn', { type: 'button', onclick: () => T.letter(0) }, t(C.DAWN.write))))];
    const per = narrow() ? 1 : 2, pg = ui.pager(leaves, { per, cls: 'book' }); if (at > 0) pg.to(Math.floor((at + 1) / per)); ui.show(pg, { keys: pg.keys, first: '.next' });   // at：从第几页手记翻开（1 是第一页）
  };
  T.drafts = () => { store.see('cat'); const K = C.CAT; let mew = 0, eyes = null, live = null;
    const ink = s => h('div.ink', {}, s.ink.map(p => h('p', { html: t(p) })));
    const sheets = K.sheets.map((s, i) => {
      const r = [-1, .8, -.6, 1, 0, -.8, 0][i];
      if (s.k === 'tale') return h('article.sheet.tale', { tabindex: 0 }, h('h2', { text: STORY[0] }), STORY.slice(1).map(p => h('p', { text: p })));
      if (s.k === 'last') return h('div.sheet.last', {}, print(s.img, s.alt), h('p.years', { text: t(s.years) }), h('p.stay', { text: t(s.stay) }));
      let old;
      if (s.k === 'cover') old = h('div.old', {}, h('figure.print.main', { style: { '--r': '-1.6deg', padding: '7% 0', width: '100%', position: 'relative' } }, h('img', { src: s.img, alt: t(s.alt), style: { width: '100%', maxHeight: 'none' } }), h('span.tape', { style: { left: '47.6%', top: '62%', transform: 'rotate(-2deg)' }, text: t(K.tapeA) }), h('span.tape', { style: { left: '47.6%', top: '72.5%', transform: 'rotate(1deg)' }, text: t(K.tapeB) })));
      else if (s.k === 'cat') old = h('div.old', {}, print(s.img, s.alt, s.cap, { r: -2.4 }));
      else if (s.k === 'draft') old = h('div.old', {}, print(s.img, s.alt, null, { cls: 'main', on: () => T.zoom(s.img, s.alt) }), h('div.cards', {}, s.cards.map(c => print(c[0], c[1], null, { on: () => T.zoom(c[0], c[1]) }))), h('p.credit', { text: t(K.credit) }));
      else if (s.k === 'eyes') { const bub = h('p.mew', { 'aria-live': 'polite' });
        live = h('button.print.live', { type: 'button', 'aria-label': t(s.alt), onclick: () => { bub.textContent = t(s.say[mew++ % s.say.length]); bub.classList.add('on'); clearTimeout(bub.tm); bub.tm = setTimeout(() => bub.classList.remove('on'), 3200); } }, h('img', { src: s.img, alt: '' }),
          h('span', { html: '<svg viewBox="0 0 905 1192" aria-hidden="true"><g>' + (s.eyes || [[351, 564], [529, 564]]).map((e, i) => { const [rx, ry] = s.er || [16, 33]; return `<g><ellipse cx="${e[0]}" cy="${e[1]}" rx="${rx}" ry="${ry}"/><circle cx="${e[0] + (i ? -1 : 1) * rx * .6}" cy="${e[1] - 2}" r="${rx * .32}"/></g>`; }).join('') + '</g></svg>' }));
        eyes = [...live.querySelectorAll('g g')]; old = h('div.old', {}, live, bub); }
      else if (s.k === 'after') old = h('div.old', {}, s.imgs.map((m, j) => print(m[0], m[1], j ? s.cap : null)));
      return h('div.sheet.' + s.k, { style: { '--r': r + 'deg' } }, old, ink(s));
    });
    const move = e => { if (!live || !live.isConnected) return; const b = live.getBoundingClientRect(), s = 905 / b.width, es = K.sheets.find(x => x.k === 'eyes'), cs = es.eyes || [[351, 564], [529, 564]], mx = es.er ? 6 : 9, my = es.er ? 5 : 14;
      eyes.forEach((g, i) => { const dx = (e.clientX - b.left) * s - cs[i][0], dy = (e.clientY - b.top) * s - cs[i][1], d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260); g.style.transform = `translate(${(dx / d * mx * k).toFixed(1)}px,${(dy / d * my * k).toFixed(1)}px)`; }); };
    addEventListener('pointermove', move);
    const skip = h('button.link', { type: 'button', style: { color: 'var(--lit)', textShadow: 'var(--halo)' }, onclick: () => pg.to(5) }, t(K.skip));
    const pg = ui.pager(sheets, { cls: 'pile', onTurn: i => { skip.hidden = i !== 4; } }); pg.querySelector('.turns').append(skip);
    ui.show(pg, { keys: pg.keys, first: '.next', closeLabel: K.shut, onClose: () => removeEventListener('pointermove', move) });
  };
  T.sketch = () => { const S = C.SKETCH;
    const leaves = [h('div.quote', {}, h('h2', { text: t(S.title) }), h('p.sub', { text: t(S.sub) })), ...S.quotes.map(q => h('div.quote', {}, h('blockquote', { text: '“' + t(q[0]) + '”' }), h('cite', { text: t(q[1]) }))),
      h('div.quote', {}, h('h2', { text: t(S.rulesTitle) }), h('ul', {}, S.rules.map(r => h('li', { text: t(r) }))), h('div', {}, P(S.facts, 'sub')))];
    const pg = ui.pager(leaves, { cls: 'sketch' }); ui.show(pg, { keys: pg.keys, first: '.next' });
  };
  T.want = () => { const W = C.WANT;
    ui.show(h('section.note', {}, h('h3', { text: t(W.q1) }), h('p', { text: t(W.a1) }), h('h3', { text: t(W.q2) }), h('p', { text: t(W.a2) }), h('h3', { text: t(W.q3) }), h('p', { text: t(W.a3) }),
      h('div.row', {}, h('button.btn', { type: 'button', onclick: () => T.letter(0) }, t(C.DAWN.write)), h('button.btn.line', { type: 'button', onclick: () => T.card() }, t(C.CARD.open)))), { first: '.btn' }); };
  T.radio = () => { const S = C.SONGS;
    ui.show(h('section.radio', {}, h('h2', { text: t(S.title) }), h('p', { text: t(S.hint) }), h('ol', {}, S.list.map(([n, a]) => h('li', {}, h('a', { href: 'https://music.163.com/#/search/m/?s=' + encodeURIComponent(n + ' ' + a) + '&type=1', target: '_blank', rel: 'noopener' }, n, h('span', { text: a })))))), { first: 'a' }); };
  T.photos = () => ui.show(h('section.pegs', { 'aria-label': t(C.PETS.title) }, C.PETS.items.map((p, i) => print(p.img, p.alt, p.name, { cls: p.wide ? 'wide' : '', r: [-3, 2, -1.5, 2.5][i], on: () => p.lines ? T.dog() : T.zoom(p.img, p.alt) }))), {});

  const caughtView = (it, more) => h('section.catch', {}, print(it.img, it.alt, null, { on: () => T.zoom(it.img, it.alt) }), h('div.words', {}, h('h2', { text: t(it.title) }), it.lines ? P(it.lines) : null, more));
  T.caught = i => { const F = C.FISH, it = F.items[i], last = i >= F.items.length - 1;
    ui.show(caughtView(it, h('div.row', {}, last ? null : h('button.btn', { type: 'button', onclick: () => T.fish() }, t(F.again)), h('button.btn' + (last ? '' : '.line'), { type: 'button', onclick: () => T.album() }, t(last ? F.album : F.all)))), { first: '.btn' }); };
  T.album = () => { const F = C.FISH; store.set('fish', F.items.length);
    ui.show(h('section.album', {}, h('h2', { text: t(F.album) }), h('div.grid', {}, F.items.map((it, i) => print(it.img, it.alt, it.title, { r: [-2, 1.5, -1, 2, -1.5, 1][i], on: () => ui.show(caughtView(it, h('div.row', {}, h('button.btn.line', { type: 'button', onclick: () => T.album() }, t(F.album)))), {}) })))), {}); };

  T.town = () => { store.see('town'); const W = C.TOWN; const shots = W.shots.map((s, i) => print(s[0], s[1])); const box = h('div.shots', {}, shots);
    const lay = () => shots.forEach((el, i) => { el.style.transform = `translate(${i * 14}px,${i * -10}px) rotate(${[-3, 1.5, 5][i]}deg)`; el.style.zIndex = 3 - i; el.style.opacity = 1 - i * .12; });
    box.onclick = () => { const f = shots.shift(); shots.push(f); lay(); }; lay();
    ui.show(h('section.town', {}, box, h('div.words', {}, h('h2', { text: t(W.title) }), h('p', { text: t(W.real) }), h('p', { text: t(W.twoD) }), h('p', { text: t(W.felt) }),
      h('div.row', {}, out(W.play3, CONTACT.townFelt), out(W.play2, CONTACT.town2D, 'line')), h('div.go', {}, qr(CONTACT.town2D), h('div.col', {}, h('span.scanw', { text: t(W.scan) }), h('small', { text: t(W.phone) }))))), { first: '.btn' }); };
  T.tv = () => { const G = C.GAMES;
    ui.show(h('section.tvp', {}, h('div.screen', {}, h('img', { src: 'img/tv/rally-title.webp', alt: t(G.tv) })), h('div.words', {}, h('h2', { text: t(G.tv) }), P(G.hi.slice(1)), h('p', { text: t(G.drive) }), h('p.keys', { text: t(G.controls) }),
      h('div.go', {}, qr(CONTACT.rally), h('div.col', {}, out(G.play, CONTACT.rally, 'btn', () => store.see('rally')), h('small.scanw', { text: t(G.scan) }))))), { first: '.btn' }); };
  T.squish = () => { const G = C.GAMES; const blob = h('button.blob', { type: 'button', 'aria-label': t(G.squish) }); const inn = () => blob.classList.add('in'), up = () => blob.classList.remove('in');
    blob.addEventListener('pointerdown', inn); ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => blob.addEventListener(n, up)); blob.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { inn(); setTimeout(up, 160); } });
    ui.show(h('section.squish', {}, h('p', { text: t(G.squishLine) }), blob, out(G.playSquish, CONTACT.squish, 'btn', () => store.see('squish'))), { first: '.blob' }); };

  T.card = () => { const K = C.CARD;
    ui.show(h('article.card', {}, h('h2', { text: t(K.head) }), h('p.sub', { text: t(K.sub) }), h('p.one', { text: t(K.one) }), h('dl', {}, K.rows.map(r => [h('dt', { text: t(r[0]) }), h('dd', { text: t(r[1]) })])),
      h('div.foot', {}, mail(), socials()), h('div.foot', {}, h('button.btn', { type: 'button', onclick: () => T.letter(0) }, t(C.DAWN.write)), h('button.link', { type: 'button', onclick: () => ui.close() }, t(K.walk)))), { first: '.btn', cls: 'center' }); };
  T.postcard = () => { const D = C.DAWN; let url = '';
    try { E.focus(null); const sk = E.skipRender; E.skipRender = false; E.frame(0); E.skipRender = sk; const src = E.R.r.domElement, w = 1500, hh = 1000, c = h('canvas', { width: w, height: hh }), g = c.getContext('2d'), s = Math.max(w / src.width, hh / src.height), dw = src.width * s, dh = src.height * s; g.drawImage(src, (w - dw) / 2, (hh - dh) / 2, dw, dh); url = c.toDataURL('image/jpeg', .9); } catch (e) { }
    const d = new Date(), date = C.getLang() === 'en' ? d.toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' }) : `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`;
    let framed = true; try { framed = window.top !== window; } catch (e) { } const coarse = framed || matchMedia('(pointer:coarse)').matches;   // 嵌在别的页面里时浏览器不让下载
    ui.show(h('div.postwrap', {}, h('figure.post', {}, url ? h('img', { src: url, alt: t(D.card) }) : null, h('div.back', {}, h('div', {}, t(C.SAY.bye), h('small', { text: date + '　' + t(D.from) })), h('span.stamp', { text: t(D.from) }))),
      h('div.postrow', {}, url && !coarse ? h('a.btn', { href: url, download: 'ayu-world.jpg' }, t(D.save)) : url ? h('span', { class: 'hand', style: { fontSize: '18px' }, text: t(D.hold) }) : null, h('button.btn', { type: 'button', onclick: () => T.letter(3) }, t(D.write)))), { first: '.btn' });
  };
}
