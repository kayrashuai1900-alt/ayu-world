// 《阿鱼的世界》：从傍晚走到天亮
import { createEngine } from './engine.js';
import * as C from './content.js';
import { CONTACT } from './contact.js';
import { h, $, store, wait } from './app/dom.js';
import { makeUI } from './app/ui.js';
import { makeThings } from './app/things.js';
import { makeSound } from './app/sound.js';
const { t, STOPS, SAY } = C;

const q = Object.fromEntries(new URLSearchParams(location.search));
C.setLang(q.lang || store.get('lang') || ((navigator.language || 'zh').toLowerCase().startsWith('zh') ? 'zh' : 'en'));
const veil = $('#veil'); $('#veilt').textContent = t(C.UI.loading); document.documentElement.lang = t(['zh-CN', 'en']); document.title = t(C.UI.title);

// 画不出湖的浏览器：把这个世界里的东西直接摆出来
function flat() {
  document.documentElement.classList.add('nogl'); veil.classList.add('gone'); const K = C.CARD, f = $('#flat'); f.hidden = false;
  f.append(h('p', { text: t(C.UI.nogl) }), h('article.card', {}, h('h2', { text: t(K.head) }), h('p.sub', { text: t(K.sub) }), h('p.one', { text: t(K.one) }), h('dl', {}, K.rows.map(r => [h('dt', { text: t(r[0]) }), h('dd', { text: t(r[1]) })])),
    h('div.foot', {}, h('span.mail', { text: CONTACT.email }), CONTACT.links.map(([n, u]) => h('a.link', { href: u, target: '_blank', rel: 'noopener' }, t(n)))),
    h('div.foot', {}, h('a.link', { href: CONTACT.contentBase, target: '_blank', rel: 'noopener' }, t(C.CINEMA.title)), h('a.link', { href: CONTACT.town2D, target: '_blank', rel: 'noopener' }, t(C.TOWN.title)), h('a.link', { href: CONTACT.rally, target: '_blank', rel: 'noopener' }, t(C.GAMES.tv)))));
}

let E;
try { const probe = document.createElement('canvas').getContext('webgl2'); if (!probe) throw new Error('no webgl2'); E = await createEngine({ canvas: $('#c'), q, progress: p => veil.style.setProperty('--p', p.toFixed(3)) }); } catch (e) { console.warn(e); flat(); }

if (E) {
  E.q = q; const ui = makeUI(E), T = makeThings(E, ui), sound = makeSound(E), toys = E.W.toys, I = E.W.info.home, L = E.W.info.land, TW = E.W.info.town, V = new E.THREE.Vector3();
  const signs = () => E.writeSigns(C.PLACES.map(p => t(p[0])), t(C.CROSS.standSign), t(['苏七镇', 'Suqi Town']));
  const head = (toy, up = .3) => () => { const b = toy.bones && (toy.bones.head || toy.bones.neck); if (b) { b.getWorldPosition(V); return [V.x, V.y + up, V.z]; } return [toy.position.x, toy.position.y + 1.2, toy.position.z]; };
  const ayu = head(toys.ayu, .34), cat = head(toys.cat, .26), ke = head(toys.ke, .42), dog = head(toys.dog, .3);
  let run = 0, sat = false; const dead = r => r !== run;

  // 每一站能点的东西
  const DS = L.deskspots, up = (p, y) => [p[0], p[1] + y, p[2]];
  const deskHots = () => sat ? [
    { at: up(DS.note, .05), label: C.DESK.note, side: 'b', go: T.notebook }, { at: up(DS.draft, .04), label: C.DESK.draft, side: 't', go: T.drafts },
    { at: up(DS.fig, .2), label: C.DESK.fig, side: 't', go: () => { ui.say(() => up(DS.fig, .34), C.DESK.figLine); } }, { at: up(DS.sketch, .05), label: C.DESK.sketch, side: 'l', go: T.sketch },
    { at: up(DS.want, .03), label: C.DESK.want, go: T.want }, { at: up(DS.books, .16), label: C.DESK.books, side: 't', go: T.books }, { at: up(DS.radio, .14), label: C.DESK.radio, side: 'l', go: T.radio },
    { at: up(L.photoline[2], -.05), label: C.DESK.photos, side: 't', go: T.photos },
  ] : [{ at: up(L.desk, .95), label: C.DESK.sit, go: () => sit(true) }, { at: up(L.photoline[2], -.05), label: C.DESK.photos, side: 't', go: T.photos }];
  const sit = on => { sat = on; ui.hush(); E.focus(on ? { cam: [18.3, 3.42, -6.25], abs: 1, look: [19.32, 2.6, -7.58], fov: 46 } : null); ui.hots(deskHots()); ui.picks(on ? [{ label: C.DESK.up, go: () => sit(false) }] : null); if (on) ui.clearCaption(); };
  const pet = () => { E.cast.pet(); store.see('cat0'); E.focus({ cam: [3.3, 3.45, -2.2], abs: 1, look: [2.6, 3.2, -3.55], fov: 30 }); ui.clearCaption(); ui.say(cat, SAY.cat); };
  const hotsFor = i => [
    [],
    [{ at: [6.4, 6.95, 30.7], label: C.CROSS.sign, side: 't', go: T.sign }, { at: up(L.mail, 1.25), label: C.CROSS.mail, side: 'l', go: () => T.letter(3) }, { at: up(L.stand, 1.2), label: C.CROSS.stand, side: 'l', go: T.stand }, { at: dog, label: C.CROSS.dog, side: 't', go: T.dog }],
    [],
    [{ at: cat, label: SAY.petHint, side: 't', go: pet }],
    deskHots(),
    [{ at: L.rodtip, label: C.FISH.rod, side: 'l', go: T.fish }],
    [{ at: up(TW.bridge, .22), label: C.TOWN.hot, side: 't', go: T.town }],
    [{ at: up(L.screen, .32), label: C.GAMES.tv, side: 't', go: T.tv }, { at: up(L.squish, .12), label: C.GAMES.squish, side: 'l', go: T.squish }],
    [{ at: [L.film[0], L.film[1] - .2, L.film[2]], label: C.CINEMA.hot, side: 't', go: T.cinema }, { at: ke, label: C.CINEMA.ke, go: () => ui.handlers.ke(SAY.ke) }],
    [{ at: up(E.paperAt, .03), label: C.DINNER.letter, side: 'l', go: () => T.letter(3) }],
    [],
  ][i];

  // 每一站会发生的事
  const who = C.DINNER.ayu;
  const scripts = {
    async yard(r) { await wait(900); if (dead(r)) return; E.cast.wave(3); E.cast.talk(3.4); if (!await ui.say(ayu, SAY.hello[0], { who }) || dead(r)) return; E.cast.talk(3); if (await ui.say(ayu, SAY.hello[1], { who }) && !dead(r)) ui.hush(); },
    async cinema(r) { await wait(1400); if (dead(r) || ui.open) return; ui.handlers.ke(SAY.ke); },
    async dinner(r) { await wait(1200); if (dead(r)) return; const keys = Object.keys(SAY.seen); let k = null, tm = 0; for (const n of keys) { const s = store.get('seen')[n]; if (s && s > tm) { tm = s; k = n; } }
      E.cast.talk(3.5); if (!await ui.say(ayu, SAY.seen[k || 'none'], { who }) || dead(r)) return; E.cast.talk(3); if (!await ui.say(ayu, SAY.seat, { who }) || dead(r)) return; E.cast.talk(2.5); ui.say(ayu, SAY.ask, { who, ms: 1 });
      ui.picks(SAY.answers.map((a, i) => ({ label: a.q, go: async () => { ui.picks(null); E.cast.talk(4); const ok = await ui.say(ayu, a.a, { who, ms: a.then ? 2600 : undefined }); if (!ok || dead(r)) return;
        const more = [{ label: C.DAWN.write, go: () => T.letter(i) }]; if (a.then === 'card') more.unshift({ label: C.CARD.open, go: T.card }); if (a.then) ui.picks(more); else ui.hush(); } }))); },
    async dawn(r) { await wait(2600); if (dead(r)) return; E.cast.wave(3.4); E.cast.talk(3); ui.say(ayu, SAY.bye, { who, ms: 1 });
      ui.picks([{ label: C.DAWN.card, go: T.postcard }, { label: C.DAWN.write, go: () => T.letter(3) }, ...CONTACT.links.map(([n, u]) => ({ label: n, href: u }))]); },
  };
  ui.handlers.ke = line => { E.cast.hello(2.8); ui.say(ke, line, { who: C.CINEMA.ke }); };
  ui.handlers.map = () => ui.map(T.mapExtra());
  ui.handlers.again = () => E.jump(0);
  ui.handlers.gesture = () => sound.start();
  ui.handlers.escape = () => { if (sat) sit(false); else E.focus(null); };

  const arrive = i => { const r = ++run, s = STOPS[i]; sat = false; ui.moving(false); ui.place(i); ui.picks(null); ui.hush(); E.focus(null);
    try { history.replaceState(null, '', '#' + s.id); } catch (e) { }
    ui.caption(s.lines); ui.hots(hotsFor(i)); scripts[s.id]?.(r); };
  E.on('arrive', arrive);
  E.on('leave', () => { run++; sat = false; ui.moving(true); ui.clearCaption(); ui.hush(); ui.picks(null); ui.hots([]); E.focus(null); });

  // 右上角
  const snd = $('#snd'); let soundOn = store.get('sound') !== false; snd.setAttribute('aria-pressed', soundOn); sound.set(false); if (soundOn) { const once = () => { sound.set(true); removeEventListener('pointerdown', once); removeEventListener('keydown', once); }; addEventListener('pointerdown', once); addEventListener('keydown', once); }
  snd.onclick = () => { soundOn = !soundOn; store.set('sound', soundOn); snd.setAttribute('aria-pressed', soundOn); snd.setAttribute('aria-label', t(soundOn ? C.UI.soundOn : C.UI.soundOff)); sound.set(soundOn); };
  $('#quick').onclick = () => T.card();
  $('#lang').onclick = async () => { C.setLang(C.getLang() === 'zh' ? 'en' : 'zh'); store.set('lang', C.getLang()); ui.close(true); ui.relabel(); snd.setAttribute('aria-label', t(soundOn ? C.UI.soundOn : C.UI.soundOff)); await signs(); arrive(E.stop()); };
  addEventListener('hashchange', () => { const id = location.hash.slice(1), i = STOPS.findIndex(s => s.id === id); if (id === 'card') T.card(); else if (i >= 0 && i !== E.stop() && !E.moving) { ui.close(true); E.jump(i); } });

  // 开始
  await signs(); ui.relabel(); snd.setAttribute('aria-label', t(soundOn ? C.UI.soundOn : C.UI.soundOff));
  const id0 = location.hash.slice(1), hot = window.claude?.hot;
  store.set('visits', (store.get('visits') || 0) + 1);
  try { hot?.snapshot?.(() => ({ k: E.stop() })); } catch (e) { }                       // 页面更新时，来客还站在原来那一站
  const begin = d => { const h0 = STOPS.findIndex(s => s.id === (q.walk || id0)), i0 = h0 >= 0 ? h0 : Math.max(0, Math.min(STOPS.length - 1, (d && d.k) | 0));
    E.jump(i0, true); veil.classList.add('gone'); E.start(); if (id0 === 'card') setTimeout(() => T.card(), 1200); };
  if (hot?.ready) hot.ready(begin); else begin(hot?.data ?? {});
  // 自己检查用
  window.__ayu = { E, ui, T, C, store, async snap(o) {
    if (o.before) await (0, eval)('(async()=>{' + o.before + '})()'); if (o.k != null) { ui.close(true); E.moving = false; E.fade = null; E.jump(o.k, true); }
    E.skipRender = true; for (let i = 0; i < (o.settle ?? 40); i++) E.frame(.05); if (o.after) { await (0, eval)('(async()=>{' + o.after + '})()'); for (let i = 0; i < (o.settle2 ?? 50); i++) E.frame(.05); }
    if (o.t != null) E.t = o.t; E.skipRender = false; E.frame(.016); await new Promise(r => setTimeout(r, o.wait ?? 900)); E.frame(.016); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); return E.quality(); } };
}
