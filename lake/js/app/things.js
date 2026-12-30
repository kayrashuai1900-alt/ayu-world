// 世界里能拿起来看的东西。每一样有自己的样子：木牌、手记本、旧稿、相纸、胶片、信纸。
import { h, svg, wait, store, copyText, quadMatrix } from './dom.js';
import * as C from '../content.js';
import { STORY } from '../story.js';
import { CONTACT } from '../contact.js';
import { loadTexture } from '../world/extras.js';
const { t } = C;

export function makeThings(E, ui) {
  const L = E.W.info.land, T = {};
  const narrow = () => innerWidth < 761;
  const P = (ps, cls) => ps.map(p => h('p' + (cls ? '.' + cls : ''), { text: t(p) }));
  const print = (src, alt, cap, o = {}) => h('figure.print' + (o.cls ? '.' + o.cls : ''), { style: o.r != null ? { '--r': o.r + 'deg' } : null, ...(o.on ? { onclick: o.on, tabindex: 0, role: 'button', onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); o.on(e); } } } : {}) }, h('img', { src, alt: t(alt), loading: 'lazy', draggable: 'false' }), cap ? h('figcaption', { text: t(cap) }) : null);
  const qr = url => { try { const q = window.qrcode(0, 'M'); q.addData(url); q.make(); return h('div.qr', { html: q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }), role: 'img', 'aria-label': 'QR' }); } catch (e) { return null; } };
  const out = (label, href, cls = 'btn', on) => h('a.' + cls.replace(/ /g, '.'), { href, target: '_blank', rel: 'noopener', onclick: on }, t(label));
  const mail = () => { const b = h('button', { type: 'button', onclick: async () => { if (await copyText(CONTACT.email)) { b.textContent = t(C.UI.copied); setTimeout(() => b.textContent = t(C.UI.copy), 1600); } } }, t(C.UI.copy)); return h('span.mail', {}, h('span', { text: CONTACT.email }), b); };
  const socials = (cls = 'link') => CONTACT.links.map(([n, u]) => out(n, u, cls));
  T.zoom = (src, alt) => ui.show(h('img.zoom', { src, alt: t(alt), onclick: () => ui.close() }), { cls: 'center' });

  // ---------- 路口 ----------
  T.sign = () => {
    const tell = h('div.tell', { 'aria-live': 'polite' }, h('h2', { text: t(C.CROSS.sign) }), h('p', { text: t(C.CROSS.signHint) }));
    const planks = C.PLACES.map(p => h('button.plank', { type: 'button', 'aria-pressed': 'false', onclick: e => { planks.forEach(b => b.setAttribute('aria-pressed', b === e.currentTarget)); tell.replaceChildren(h('h2', { text: t(p[0]) }), h('p', { text: t(p[1]) })); } }, t(p[0])));
    ui.show(h('section.sign', { 'aria-label': t(C.CROSS.sign) }, h('div.planks', {}, planks), tell), { focus: { cam: [8.9, 1.7, 35.2], look: [5.35, 5.95, 31.17], fov: 30 }, first: '.plank' });
  };
  T.stand = () => {
    const tags = C.TOOLS.map((o, i) => h('button.tag', { type: 'button', style: { '--r': [-2.5, 1.5, -1][i] + 'deg' }, onclick: () => T.tool(o) }, h('b', { text: t(o.name) }), h('span', { text: t(o.note) })));
    ui.show(h('section.stall', {}, h('p', { text: t(C.CROSS.standLine) }), h('div.tags', {}, tags)), { focus: { cam: [12.3, 1.5, 36.6], look: [13.4, 5.2, 33.6], fov: 32 }, first: '.tag' });
  };
  T.tool = o => { store.see('tool');
    ui.show(h('section.toolbox', {}, h('header', {}, h('span', { text: t(o.name) }), out(C.UI.newTab, o.file, 'link')), h('iframe', { src: o.file, title: t(o.name), loading: 'lazy' })), { freeze: true, onClose: () => setTimeout(() => { if (!ui.open && E.stop() === 1) T.stand(); }, 0) }); };
  T.dog = () => ui.show(h('section.told', {}, print('img/pets/xiduo-puppy.webp', C.PETS.items[1].alt, C.CROSS.dog), h('div.words', {}, h('h2', { text: t(C.CROSS.dog) }), P(C.CROSS.dogLines))), {});

  // ---------- 书桌 ----------
  T.notebook = () => { store.see('book'); const N = C.NOTEBOOK;
    const leaves = [h('div.leaf.front', {}, h('h2', { text: t(N.title) }), h('p.big', { text: t(N.first) })), h('div.leaf', {}, h('p', { text: t(N.intro) })),
      ...N.pages.map(p => h('div.leaf', {}, h('p.when', { text: t(p.h) }), h('h3', { text: t(p.s) }), h('p', { text: t(p.p) }), p.end ? h('p.end', { text: t(p.end) }) : null, p.link ? h('p.aside', { text: t(p.link) }) : null)),
      h('div.leaf', {}, h('h3', { text: t(C.WANT.q1) }), h('p', { text: t(C.WANT.a1) }), h('p', {}, h('button.btn', { type: 'button', onclick: () => T.letter(0) }, t(C.DAWN.write))))];
    const pg = ui.pager(leaves, { per: narrow() ? 1 : 2, cls: 'book' }); ui.show(pg, { keys: pg.keys, first: '.next' });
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
          h('span', { html: '<svg viewBox="0 0 905 1192" aria-hidden="true"><g><g><ellipse cx="351" cy="564" rx="16" ry="33"/><circle cx="361" cy="562" r="9"/></g><g><ellipse cx="529" cy="564" rx="16" ry="33"/><circle cx="520" cy="562" r="9"/></g></g></svg>' }));
        eyes = [...live.querySelectorAll('g g')]; old = h('div.old', {}, live, bub); }
      else if (s.k === 'after') old = h('div.old', {}, s.imgs.map((m, j) => print(m[0], m[1], j ? s.cap : null)));
      return h('div.sheet.' + s.k, { style: { '--r': r + 'deg' } }, old, ink(s));
    });
    const move = e => { if (!live || !live.isConnected) return; const b = live.getBoundingClientRect(), s = 905 / b.width, cs = [[351, 564], [529, 564]];
      eyes.forEach((g, i) => { const dx = (e.clientX - b.left) * s - cs[i][0], dy = (e.clientY - b.top) * s - cs[i][1], d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260); g.style.transform = `translate(${(dx / d * 9 * k).toFixed(1)}px,${(dy / d * 14 * k).toFixed(1)}px)`; }); };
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
  T.books = () => { const B = C.BOOKS, cols = ['#3f6271', '#8a5a3c', '#55705a', '#b0503c', '#2f3550', '#93713a', '#6c4a5e'], hs = [270, 246, 284, 256, 292, 238, 274], ws = [62, 54, 66, 70, 56, 76, 52];
    const spine = (b, i) => h('span.spine', { lang: t(['zh', 'en']), style: { '--c': cols[i], '--h': hs[i] + 'px', '--w': ws[i] + 'px' }, text: t(b) });
    ui.show(h('section.shelf', {}, h('p', { text: t(B.a) }), h('div.spines', {}, B.psy.map((b, i) => spine(b, i)), h('i.gap'), B.me.map((b, i) => spine(b, i + 3))), h('p', { text: t(B.b), style: { textAlign: 'right' } }), h('p', { text: t(B.foot), style: { opacity: .8, fontSize: '18px' } })), {}); };
  T.radio = () => { const S = C.SONGS;
    ui.show(h('section.radio', {}, h('h2', { text: t(S.title) }), h('p', { text: t(S.hint) }), h('ol', {}, S.list.map(([n, a]) => h('li', {}, h('a', { href: 'https://music.163.com/#/search/m/?s=' + encodeURIComponent(n + ' ' + a) + '&type=1', target: '_blank', rel: 'noopener' }, n, h('span', { text: a })))))), { first: 'a' }); };
  T.photos = () => ui.show(h('section.pegs', { 'aria-label': t(C.PETS.title) }, C.PETS.items.map((p, i) => print(p.img, p.alt, p.name, { cls: p.wide ? 'wide' : '', r: [-3, 2, -1.5, 2.5][i], on: () => p.lines ? T.dog() : T.zoom(p.img, p.alt) }))), {});

  // ---------- 码头：钓鱼 ----------
  T.fish = () => { const F = C.FISH, bob = E.bobber; let state = 'idle', tm = 0, run = 0; const n = () => Math.min(F.items.length, store.get('fish') || 0);
    const msg = h('p', { 'aria-live': 'polite' }), main = h('button.btn', { type: 'button' }), all = h('button.btn.line', { type: 'button', style: { color: 'var(--lit)' }, onclick: () => T.album() }, t(F.all));
    const set = s => { state = s; main.classList.toggle('hit', s === 'bite'); main.textContent = t(s === 'bite' ? F.bite : s === 'wait' ? F.wait : n() >= F.items.length ? F.album : F.cast); main.disabled = s === 'wait'; if (s === 'idle') msg.textContent = n() >= F.items.length ? t(F.done) : ''; };
    const ring = s => { try { E.W.water.ring(bob.at.x, bob.at.z, s); } catch (e) { } };
    const cast = async () => { const r = ++run; set('wait'); msg.textContent = ''; bob.dip = 1; ring(.5); await wait(350); bob.dip = 0; await wait(E.q?.fast ? 300 : 1600 + Math.random() * 2400); if (r !== run) return; set('bite'); bob.dip = 1; ring(1); tm = setTimeout(() => { if (r !== run || state !== 'bite') return; bob.dip = 0; msg.textContent = t(F.missed); set('wait'); setTimeout(() => { if (r === run) cast(); }, 900); }, 2200); };
    main.onclick = () => { if (state === 'idle') { if (n() >= F.items.length) return T.album(); cast(); } else if (state === 'bite') { clearTimeout(tm); run++; bob.dip = 0; ring(1.4); const i = n(); store.set('fish', i + 1); T.caught(i); } };
    set('idle');
    ui.show(h('section.reel', {}, msg, h('div.row', {}, main, all)), { clear: true, sticky: true, focus: { cam: [2.25, 1.7, -30.0], abs: 1, look: [1.15, .3, -35.6], fov: 33 }, first: '.btn', onClose: () => { run++; clearTimeout(tm); bob.dip = 0; } });
  };
  const caughtView = (it, more) => h('section.catch', {}, print(it.img, it.alt, null, { on: () => T.zoom(it.img, it.alt) }), h('div.words', {}, h('h2', { text: t(it.title) }), it.lines ? P(it.lines) : null, more));
  T.caught = i => { const F = C.FISH, it = F.items[i], last = i >= F.items.length - 1;
    ui.show(caughtView(it, h('div.row', {}, last ? null : h('button.btn', { type: 'button', onclick: () => T.fish() }, t(F.again)), h('button.btn' + (last ? '' : '.line'), { type: 'button', onclick: () => T.album() }, t(last ? F.album : F.all)))), { first: '.btn' }); };
  T.album = () => { const F = C.FISH; store.set('fish', F.items.length);
    ui.show(h('section.album', {}, h('h2', { text: t(F.album) }), h('div.grid', {}, F.items.map((it, i) => print(it.img, it.alt, it.title, { r: [-2, 1.5, -1, 2, -1.5, 1][i], on: () => ui.show(caughtView(it, h('div.row', {}, h('button.btn.line', { type: 'button', onclick: () => T.album() }, t(F.album)))), {}) })))), {}); };

  // ---------- 苏七镇、游戏角 ----------
  T.town = () => { store.see('town'); const W = C.TOWN; const shots = W.shots.map((s, i) => print(s[0], s[1])); const box = h('div.shots', {}, shots);
    const lay = () => shots.forEach((el, i) => { el.style.transform = `translate(${i * 14}px,${i * -10}px) rotate(${[-3, 1.5, 5][i]}deg)`; el.style.zIndex = 3 - i; el.style.opacity = 1 - i * .12; });
    box.onclick = () => { const f = shots.shift(); shots.push(f); lay(); }; lay();
    ui.show(h('section.town', {}, box, h('div.words', {}, h('h2', { text: t(W.title) }), h('p', { text: t(W.real) }), h('p', { text: t(W.twoD) }), h('p', { text: t(W.felt) }),
      h('div.go', {}, qr(CONTACT.town2D), h('div.col', {}, h('span', { text: t(W.scan) }), out(W.play, CONTACT.town2D), h('small', { text: t(W.phone) }))))), { first: '.btn' }); };
  T.tv = () => { const G = C.GAMES;
    ui.show(h('section.tvp', {}, h('div.screen', {}, h('img', { src: 'img/tv/rally-title.webp', alt: t(G.tv) })), h('div.words', {}, h('h2', { text: t(G.tv) }), P(G.hi.slice(1)), h('p', { text: t(G.drive) }), h('p.keys', { text: t(G.controls) }),
      h('div.go', {}, qr(CONTACT.rally), h('div.col', {}, out(G.play, CONTACT.rally, 'btn', () => store.see('rally')), h('small', { text: t(G.scan) }))))), { first: '.btn' }); };
  T.squish = () => { const G = C.GAMES; const blob = h('button.blob', { type: 'button', 'aria-label': t(G.squish) }); const inn = () => blob.classList.add('in'), up = () => blob.classList.remove('in');
    blob.addEventListener('pointerdown', inn); ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => blob.addEventListener(n, up)); blob.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { inn(); setTimeout(up, 160); } });
    ui.show(h('section.squish', {}, h('p', { text: t(G.squishLine) }), blob, out(G.playSquish, CONTACT.squish, 'btn', () => store.see('squish'))), { first: '.blob' }); };

  // ---------- 电影院 ----------
  T.cinema = () => { const K = C.CINEMA, N = window.AyuFilmNotes || []; let si = Math.min(N.length - 1, store.get('season') || 0), ep = null, video = null; store.see('film');
    const tabs = h('div.tabs', { role: 'tablist' }, K.seasons.map((s, i) => h('button', { type: 'button', role: 'tab', onclick: () => season(i) }, t(s)))), head = h('div.head'), strip = h('div.strip'), now = h('div.now', { 'aria-live': 'polite' });
    const el = h('section.cine', {}, tabs, head, strip, now, h('p.fine', { text: t(K.notice) + (C.getLang() === 'en' ? ' ' + t(K.zhOnly) : '') }));
    const f = L.film, ax = [Math.cos(f[3]), -Math.sin(f[3])], cs = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([a, b]) => [f[0] + ax[0] * a * f[4] / 2, f[1] + b * f[5] / 2, f[2] + ax[1] * a * f[4] / 2]), pt = { x: 0, y: 0, z: 0 };
    const tall = innerHeight > innerWidth * 1.05 || narrow();          // 竖屏：幕布在上，片单在下；横屏：幕布在左，片单在右
    const wide = tall ? { cam: [-18.6, 1.6, 4.25], look: [f[0], .7, f[2]], fov: 68, pk: 1 } : { cam: [-18.6, 1.6, 4.25], look: [f[0] + 1.21, f[1] - .1, f[2] - 2.85], fov: 44 }, close = tall ? { cam: [-18.6, 1.6, 4.25], look: [f[0], f[1] - 1.0, f[2]], fov: 56, pk: 1 } : wide;
    const stop = () => { if (video) { video.pause(); video.remove(); video = null; ui.onFrame = null; el.classList.remove('playing'); if (tall) { tabs.hidden = head.hidden = strip.hidden = false; E.focus(wide); } } };
    const cover = e => 'img/reel/' + e.code.toLowerCase() + '.webp';
    function season(i) { si = i; store.set('season', i); stop(); const s = N[i]; [...tabs.children].forEach((b, j) => b.setAttribute('aria-selected', j === i));
      head.replaceChildren(h('h2', { text: s.heading }), h('p', { text: s.note }), ...(s.notice ? [h('small', { text: s.notice })] : []));
      strip.replaceChildren(...s.episodes.map(e => h('button.frame', { type: 'button', 'aria-pressed': 'false', onclick: () => pick(e) }, h('img', { src: cover(e), alt: '', loading: 'lazy' }), h('b', { text: e.code }), h('span', { text: e.title })))); strip.scrollLeft = 0; pick(null); }
    function pick(e) { stop(); ep = e; const s = N[si]; [...strip.children].forEach((b, j) => b.setAttribute('aria-pressed', s.episodes[j] === e));
      if (!e) { now.replaceChildren(h('p.q', { text: t(K.wall) })); return; }
      loadTexture(cover(e)).then(tex => { if (ep === e) E.cloth.show(tex); }).catch(() => { });
      const i = s.episodes.indexOf(e), nx = s.episodes[i + 1] || (N[si + 1] && N[si + 1].episodes[0]);
      now.replaceChildren(h('div', {}, h('h3', { text: e.title }), h('p', { text: e.summary }), e.question ? h('p.q', { text: t(K.ask) + '：' + e.question }) : null),
        h('div.acts', {}, h('button.btn', { type: 'button', onclick: () => play(e) }, t(K.play), e.duration ? ' ' + e.duration : ''), nx ? h('button.link', { type: 'button', onclick: () => { if (!s.episodes[i + 1]) season(si + 1); pick(nx); ui.handlers.ke?.(C.SAY.keNext); } }, t(K.nextEp)) : null)); }
    function play(e) { stop(); const url = CONTACT.contentBase + 'films/' + e.code.toLowerCase() + '.mp4'; video = h('video', { id: 'film', src: url, controls: true, playsinline: true, preload: 'metadata', poster: cover(e), width: 360, height: 480 }); const v = video;
      const fail = () => { if (video !== v) return; stop(); now.append(h('p.fail', {}, t(K.fail) + ' ', out(K.openFilm, url, 'link'))); };
      v.addEventListener('error', fail); v.addEventListener('ended', () => { if (video === v) { stop(); ui.handlers.ke?.(C.SAY.keNext); } }); document.body.append(v);
      el.classList.add('playing'); if (tall) { tabs.hidden = head.hidden = strip.hidden = true; E.focus(close); }
      ui.onFrame = () => { const q = cs.map(c => { E.project(c, pt); return [pt.x, pt.y]; }), m = pt.z < 1 && quadMatrix(360, 480, q); if (m) v.style.transform = m; };
      const pr = v.play(); if (pr && pr.catch) pr.catch(() => { }); setTimeout(() => { if (video === v && v.readyState === 0 && v.networkState === 3) fail(); }, 4000); }
    season(si);
    ui.show(el, { clear: true, cls: tall ? 'under' : 'side', sticky: true, focus: wide, first: '.frame', onClose: () => { stop(); ui.onFrame = null; } });
  };

  // ---------- 信、名片、明信片 ----------
  T.letter = (why = 3) => { const M = C.LETTER; let busy = false;
    const state = h('p.state', { role: 'status', hidden: true }), body = h('textarea', { name: 'body', maxlength: 2000, required: true, 'aria-label': t(M.body), placeholder: t(M.body) }), name = h('input', { type: 'text', name: 'name', maxlength: 60, autocomplete: 'name' }), contact = h('input', { type: 'text', name: 'contact', maxlength: 120 }), trap = h('input', { type: 'text', name: 'website', tabindex: -1, autocomplete: 'off' }), send = h('button.btn', { type: 'submit' }, t(M.send));
    const whys = M.whys.map((w, i) => h('label', {}, h('input', { type: 'radio', name: 'why', value: t(w), checked: i === why }), t(w)));
    const say = (txt, bad, withMail) => { state.hidden = false; state.classList.toggle('bad', !!bad); state.replaceChildren(t(txt), ' ', withMail ? mail() : ''); };
    const form = h('form.letter', { novalidate: true, onsubmit: async e => { e.preventDefault(); if (busy) return; const text = body.value.trim(); if (!text) { say(M.empty, true); body.focus(); return; }
      if (!CONTACT.messageURL) { say(M.preview, false, true); return; }
      busy = true; send.textContent = t(M.sending); const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 15000);
      try { const r = await fetch(CONTACT.messageURL, { method: 'POST', credentials: 'omit', headers: { 'content-type': 'application/json' }, signal: ctl.signal, body: JSON.stringify({ purpose: form.why.value, message: text, name: name.value.trim(), contact: contact.value.trim(), website: trap.value, lang: C.getLang(), from: 'lake' }) });
        const j = r.ok ? await r.json().catch(() => null) : null; if (r.status === 429) say(M.busy, true); else if (r.ok && j && j.ok) { say(M.ok); form.classList.add('sent'); body.value = ''; store.set('draft', null); } else say(M.fail, true, true);
      } catch (err) { say(M.fail, true, true); } finally { clearTimeout(tm); busy = false; send.textContent = t(M.send); } } },
      h('h2', { text: t(M.to) }), h('fieldset', {}, h('legend', { text: t(M.why) }), h('div.whys', {}, whys)), body,
      h('div.two', {}, h('label', {}, h('span', { text: t(M.name) }), name), h('label', {}, h('span', { text: t(M.contact) }), contact)), h('div.trap', { 'aria-hidden': 'true' }, trap),
      h('div.foot', {}, send, h('a.link', { href: 'mailto:' + CONTACT.email, style: { fontSize: '16px' } }, t(M.mailto))), state);
    const d = store.get('draft'); if (d && typeof d === 'object') { body.value = d.body || ''; name.value = d.name || ''; contact.value = d.contact || ''; }      // 没寄出的信，下次打开还在
    form.addEventListener('input', () => store.set('draft', { body: body.value.slice(0, 2000), name: name.value, contact: contact.value }));
    ui.show(form, { first: 'textarea', sticky: true });
  };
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
  T.mapExtra = () => h('div.more', {}, h('button.link', { type: 'button', onclick: () => T.card() }, t(C.UI.resume)), h('button.link', { type: 'button', onclick: () => T.letter(3) }, t(C.DAWN.write)));
  T.socials = socials; T.mail = mail;
  return T;
}
