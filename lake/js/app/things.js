// 世界里能拿起来看的东西。每一样有自己的样子：木牌、手记本、旧稿、相纸、胶片、信纸。
import { h, svg, wait, store, copyText, quadMatrix } from './dom.js';
import * as C from '../content.js';
import { STORY } from '../story.js';
import { CONTACT } from '../contact.js';
import { loadTexture } from '../world/extras.js';
import { openNotebook } from './notebook.js';
import { deskThings } from './desk.js';
import { outdoorThings } from './outdoors.js';
import { indoorThings } from './indoors.js';
import { openPlate } from './plate.js';
import { glassThings } from './glass.js';
import { libraryThings } from './library.js';
import { askThings } from './ask.js';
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
  // 放大看一张图：盖在当前的东西上面，不把它收走
  T.zoom = (src, alt) => { const prev = document.activeElement, z = h('div.zoomer', { role: 'dialog', 'aria-modal': 'true', 'aria-label': t(alt), tabindex: -1 }, h('img', { src, alt: t(alt), draggable: 'false' }));
    const close = () => { z.classList.remove('on'); removeEventListener('keydown', key, true); setTimeout(() => z.remove(), 260); if (prev && prev.isConnected) prev.focus({ preventScroll: true }); };
    const key = e => { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopImmediatePropagation(); close(); } else if (e.key === 'Tab') e.preventDefault(); };
    addEventListener('keydown', key, true); z.onclick = close; document.body.append(z); z.offsetWidth; z.classList.add('on'); z.focus({ preventScroll: true }); };

  // ---------- 路口 ----------
  T.tool = o => { store.see('tool');
    ui.show(h('section.toolbox', {}, h('header', {}, h('span', { text: t(o.name) }), out(C.UI.newTab, o.file, 'link')), h('iframe', { src: o.file, title: t(o.name), loading: 'lazy' })), { freeze: true, onClose: () => setTimeout(() => { if (!ui.open && E.stop() === 1) T.stand(); }, 0) }); };

  // ---------- 书桌 ----------
  T.notebook = () => { store.see('book'); if (innerHeight > 520) return openNotebook(T, ui); const N = C.NOTEBOOK;    // 横着拿的手机太矮，用下面的简版
    const leaves = [h('div.leaf.front', {}, h('h2', { text: t(N.title) }), h('p.big', { text: t(N.first) })), h('div.leaf', {}, h('p', { text: t(N.intro) })),
      ...N.pages.map(p => h('div.leaf', {}, h('p.when', { text: t(p.h) }), h('h3', { text: t(p.s) }), h('p', { text: t(p.p) }), p.end ? h('p.end', { text: t(p.end) }) : null, p.link ? h('p.aside', { text: t(p.link) }) : null)),
      h('div.leaf', {}, h('h3', { text: t(C.WANT.q1) }), h('p', { text: t(C.WANT.a1) }), h('p', {}, h('button.btn', { type: 'button', onclick: () => T.letter(0) }, t(C.DAWN.write))))];
    const pg = ui.pager(leaves, { per: narrow() ? 1 : 2, cls: 'book' }); ui.show(pg, { keys: pg.keys, first: '.next' });
  };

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

  // ---------- 苏七镇、游戏角 ----------

  // ---------- 电影院 ----------
  T.cinema = (o = {}) => { const K = C.CINEMA, TV = o.tv, show = tex => o.dev ? o.dev.show(tex) : TV ? E.tv2.show(tex) : E.cloth.show(tex), N = window.AyuFilmNotes || []; let si = Math.min(N.length - 1, store.get('season') || 0), ep = null, video = null; store.see('film');
    const tabs = h('div.tabs', { role: 'tablist' }, K.seasons.map((s, i) => h('button', { type: 'button', role: 'tab', onclick: () => season(i) }, t(s)))), head = h('div.head'), strip = h('div.strip'), now = h('div.now', { 'aria-live': 'polite' });
    const el = h('section.cine', {}, tabs, head, strip, now, h('p.fine', { text: t(K.notice) + (C.getLang() === 'en' ? ' ' + t(K.zhOnly) : '') }));
    const f = TV ? [TV[0], TV[1], TV[2] - .006, TV[3], TV[5] * .96 * .75, TV[5] * .96] : L.film, ax = [Math.cos(f[3]), -Math.sin(f[3])], cs = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([a, b]) => [f[0] + ax[0] * a * f[4] / 2, f[1] + b * f[5] / 2, f[2] + ax[1] * a * f[4] / 2]), pt = { x: 0, y: 0, z: 0 };
    const tall = innerHeight > innerWidth * 1.05 || narrow();          // 竖屏：幕布在上，片单在下；横屏：幕布在左，片单在右
    // 屏幕朝哪，人就站在哪一侧；站多远按屏幕的大小算：横屏时画面占六成高、偏在左边，竖屏时画面占八成宽、偏在上边
    const nx = Math.sin(f[3]), nz = Math.cos(f[3]), at = (d, sd, dy) => [f[0] + nx * d + nz * sd, f[1] + dy, f[2] + nz * d - nx * sd], asp = Math.min(2.2, innerWidth / innerHeight), tn = a => Math.tan(a * Math.PI / 360);
    const fw = o.fov || 24, dW = f[5] / .62 / (2 * tn(fw)), sW = .23 * asp * 2 * dW * tn(fw), dT = f[4] / .8 / (asp * 2 * tn(40)), hT = 2 * dT * tn(40);
    const wide = TV ? (tall ? { cam: at(dT, 0, .02), abs: 1, look: at(0, 0, -.3 * hT), fov: 40, pk: 1 } : { cam: at(dW, 0, .03), abs: 1, look: at(0, sW, -.01), fov: fw })
      : tall ? { cam: [-18.6, 1.6, 4.25], look: [f[0], .7, f[2]], fov: 68, pk: 1 } : { cam: [-18.6, 1.6, 4.25], look: [f[0] + 1.21, f[1] - .1, f[2] - 2.85], fov: 44 },
      close = TV ? (tall ? { cam: at(dT * .74, 0, .02), abs: 1, look: at(0, 0, -.05 * hT), fov: 30, pk: 1 } : wide) : tall ? { cam: [-18.6, 1.6, 4.25], look: [f[0], f[1] - 1.0, f[2]], fov: 56, pk: 1 } : wide;
    const stop = () => { if (video) { video.pause(); video.remove(); video = null; ui.onFrame = null; el.classList.remove('playing'); if (tall) { tabs.hidden = head.hidden = strip.hidden = false; E.focus(wide); } } };
    const cover = e => 'img/reel/' + e.code.toLowerCase() + '.webp';
    function season(i) { si = i; store.set('season', i); stop(); const s = N[i]; [...tabs.children].forEach((b, j) => b.setAttribute('aria-selected', j === i));
      const note = h('p', { text: s.note, title: t(K.note), onclick: () => note.classList.toggle('open') }); head.replaceChildren(h('h2', { text: s.heading }), note, ...(s.notice ? [h('small', { text: s.notice })] : []));
      strip.replaceChildren(...s.episodes.map((e, j) => h('button.frame', { type: 'button', 'aria-pressed': 'false', 'aria-label': e.code + ' ' + e.title, title: e.title, onclick: () => pick(e) }, h('b', { text: String(j + 1).padStart(2, '0') })))); strip.scrollLeft = 0; pick(null); }
    function pick(e) { stop(); ep = e; const s = N[si]; [...strip.children].forEach((b, j) => b.setAttribute('aria-pressed', s.episodes[j] === e));
      if (!e) { now.replaceChildren(h('p.q', { text: t(K.wall) })); const e0 = s.episodes[0]; if (e0) loadTexture(cover(e0)).then(tex => { if (ep === null && N[si] === s) show(tex); }).catch(() => { }); return; }   // 没挑片时，幕布上先映着这一季的第一张
      loadTexture(cover(e)).then(tex => { if (ep === e) show(tex); }).catch(() => { });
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
    ui.show(el, { clear: true, cls: (tall ? 'under' : 'side') + (TV ? ' tvside' : ''), sticky: true, focus: wide, first: '.frame', onClose: () => { stop(); ui.onFrame = null; o.onClose?.(); } });
  };

  // ---------- 信、名片、明信片 ----------
  T.letter = (why = 3) => { const M = C.LETTER; let busy = false;
    const state = h('p.state', { role: 'status', hidden: true }), body = h('textarea', { name: 'body', maxlength: 2000, required: true, 'aria-label': t(M.body), placeholder: t(M.body) }), name = h('input', { type: 'text', name: 'name', maxlength: 60, autocomplete: 'name' }), contact = h('input', { type: 'text', name: 'contact', maxlength: 120 }), trap = h('input', { type: 'text', name: 'website', tabindex: -1, autocomplete: 'off' }), send = h('button.btn', { type: 'submit' }, t(M.send));
    const whys = M.whys.map((w, i) => h('label', {}, h('input', { type: 'radio', name: 'why', value: t(w), checked: i === why }), t(w)));
    const say = (txt, bad, withMail) => { state.hidden = false; state.classList.toggle('bad', !!bad); state.replaceChildren(t(txt), ' ', withMail ? mail() : ''); };
    const form = h('form.letter', { novalidate: true, onsubmit: async e => { e.preventDefault(); if (busy) return; const text = body.value.trim(); if (text.length < 2) { say(M.empty, true); body.focus(); return; }
      if (!CONTACT.messageURL) { say(M.preview, false, true); return; }
      busy = true; send.textContent = t(M.sending); const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 15000);
      try { const r = await fetch(CONTACT.messageURL, { method: 'POST', credentials: 'omit', headers: { 'content-type': 'application/json' }, signal: ctl.signal, body: JSON.stringify({ message: [text, '', t(M.why) + ': ' + form.why.value, name.value.trim() && t(M.name) + ': ' + name.value.trim()].filter((x, i) => i < 2 || x).join('\n'), contact: contact.value.trim(), website: trap.value, lang: C.getLang(), elapsed: Math.round(performance.now()) }) });
        const j = r.ok ? await r.json().catch(() => null) : null; if (r.status === 429) say(M.busy, true); else if (r.ok && j && j.ok) { say(M.ok); form.classList.add('sent'); body.value = ''; store.set('draft', null); } else say(M.fail, true, true);
      } catch (err) { say(M.fail, true, true); } finally { clearTimeout(tm); busy = false; send.textContent = t(M.send); } } },
      h('h2', { text: t(M.to) }), h('fieldset', {}, h('legend', { text: t(M.why) }), h('div.whys', {}, whys)), body,
      h('div.two', {}, h('label', {}, h('span', { text: t(M.name) }), name), h('label', {}, h('span', { text: t(M.contact) }), contact)), h('div.trap', { 'aria-hidden': 'true' }, trap),
      h('div.foot', {}, send, h('a.link', { href: 'mailto:' + CONTACT.email, style: { fontSize: '16px' } }, t(M.mailto))), state);
    const d = store.get('draft'); if (d && typeof d === 'object') { body.value = d.body || ''; name.value = d.name || ''; contact.value = d.contact || ''; }      // 没寄出的信，下次打开还在
    form.addEventListener('input', () => store.set('draft', { body: body.value.slice(0, 2000), name: name.value, contact: contact.value }));
    ui.show(form, { first: 'textarea', sticky: true });
  };
  T.mapExtra = () => h('div.more', {}, h('span.ver', { text: C.VERSION }), h('button.link', { type: 'button', onclick: () => T.card() }, t(C.UI.resume)), h('button.link', { type: 'button', onclick: () => T.letter(3) }, t(C.DAWN.write)));
  T.socials = socials; T.mail = mail;
  deskThings(T, { E, ui, print, P, out, qr }); outdoorThings(T, { E, ui, print, P, out, qr }); indoorThings(T, { E, ui, print, P, out, qr, mail, socials });
  glassThings(E, ui, T); libraryThings(E, ui, T); askThings(E, ui, T);
  return T;
}
