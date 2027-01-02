// 《阿鱼的世界》：湖边的一间屋子。走过去，进屋，在窗边坐下
import { createEngine } from './engine.js';
import * as C from './content.js';
import { CONTACT } from './contact.js';
import { h, $, store, wait } from './app/dom.js';
import { makeUI } from './app/ui.js';
import { makeThings } from './app/things.js';
import { loadCopy, news } from './copy.js';
import { makeNews } from './app/news.js';
import { warm } from './app/plate.js';
import { makeSound } from './app/sound.js';
import { makeRadio } from './app/radio.js';
import { makeTimeCtl } from './app/timectl.js';
import { now } from './world/time.js';
import { HOME as KH, SEAT as KS } from './route.js';
const { t, STOPS, SAY } = C;

const q = Object.fromEntries(new URLSearchParams(location.search));
const copyReady = loadCopy(q);                    // 阿鱼改过的文案（copy.json）：一边搭世界一边取，在画界面之前套上
C.setLang(q.lang || store.get('lang') || (/^zh/i.test((navigator.languages && navigator.languages[0]) || navigator.language || '') ? 'zh' : 'en'));  // 跟着来客的系统语言：中文系统显示中文，别的显示英文；自己切过就记住
const veil = $('#veil'); $('#veilt').textContent = t(C.UI.loading); document.documentElement.lang = t(['zh-CN', 'en']); document.title = t(C.UI.title);

// 画不出湖的浏览器：把这个世界里的东西直接摆出来
function flat() {
  document.documentElement.classList.add('nogl'); veil.classList.add('gone'); const K = C.CARD, f = $('#flat'); f.hidden = false;
  f.append(h('p', { text: t(C.UI.nogl) }), h('article.card', {}, h('h2', { text: t(K.head) }), h('p.sub', { text: t(K.sub) }), h('p.one', { text: t(K.one) }), h('dl', {}, K.rows.map(r => [h('dt', { text: t(r[0]) }), h('dd', { text: t(r[1]) })])),
    h('div.foot', {}, h('span.mail', { text: CONTACT.email }), CONTACT.links.map(([n, u]) => h('a.link', { href: u, target: '_blank', rel: 'noopener' }, t(n)))),
    h('div.foot', {}, h('a.link', { href: CONTACT.contentBase + 'films/s1e01.mp4', target: '_blank', rel: 'noopener' }, t(C.CINEMA.title)), h('a.link', { href: CONTACT.town2D, target: '_blank', rel: 'noopener' }, t(C.TOWN.title)), h('a.link', { href: CONTACT.rally, target: '_blank', rel: 'noopener' }, t(C.GAMES.tv)))));
}

let E;
try { const probe = document.createElement('canvas').getContext('webgl2'); if (!probe) throw new Error('no webgl2'); E = await createEngine({ canvas: $('#c'), q, progress: p => veil.style.setProperty('--p', p.toFixed(3)) }); } catch (e) { console.warn(e); await copyReady; flat(); }
await copyReady; $('#veilt').textContent = t(C.UI.loading); document.title = t(C.UI.title);

if (E) {
  E.q = q; const ui = makeUI(E), T = makeThings(E, ui), sound = makeSound(E), radio = makeRadio(), timectl = makeTimeCtl(E, ui), toys = E.W.toys, L = E.W.info.land, TW = E.W.info.town, RM = E.W.info.room, V = new E.THREE.Vector3(), H = C.HOME, root = document.documentElement;
  const signs = () => { E.writeSigns(C.PLACES.map(p => t(p[0])), t(C.CROSS.standSign), t(['苏七镇', 'Suqi Town'])); };
  const head = (toy, up = .3) => () => { const b = toy.bones && (toy.bones.head || toy.bones.neck); if (b) { b.getWorldPosition(V); return [V.x, V.y + up, V.z]; } return [toy.position.x, toy.position.y + 1.2, toy.position.z]; };
  const ayu = head(toys.ayu, .34), cat = head(toys.cat, .26), ke = () => { const p = toys.ke.position; return [p.x, p.y + .36 * toys.ke.scale.y + .03, p.z]; }, dog = head(toys.dog, .3), up = (p, y) => [p[0], p[1] + y, p[2]], who = C.DINNER.ayu;
  let run = 0, area = null; const dead = r => r !== run;

  // ---- 你的手账：每来一次记一页，只存在来客自己的设备上 ----
  const J = store.get('journal') || []; const hourPart = h => h < 5 ? 0 : h < 8 ? 1 : h < 11.5 ? 2 : h < 13.5 ? 3 : h < 17 ? 4 : h < 19.5 ? 5 : h < 23.5 ? 6 : 0;
  const wxKey = () => E.wx.rain > .3 ? (E.season() === 3 ? 3 : 2) : E.wx.fog > .5 ? 4 : E.wx.cloud > .5 ? 1 : 0;
  const page = { d: Date.now(), s: E.season(), w: 0, p: hourPart(E.hour()), did: [], note: '' }; J.push(page); if (J.length > 60) J.shift();
  const saveJ = () => store.set('journal', J), did = k => { if (C.JOURNAL.did[k] && !page.did.includes(k)) { page.did.push(k); saveJ(); } };
  const see0 = store.see; store.see = k => { see0(k); did(k); };
  T.journal = () => { page.w = wxKey(); const K = C.JOURNAL, zh = C.getLang() === 'zh', n = J.length;
    const day = e => { const d = new Date(e.d); return zh ? `${d.getMonth() + 1} 月 ${d.getDate()} 日` : d.toLocaleDateString('en', { month: 'short', day: 'numeric' }); };
    const line = e => t(K.you) + (e.did.length ? e.did.map(k => t(K.did[k])).join(t(K.and)) : t(K.none)) + t(K.end);
    const ta = h('textarea', { rows: 3, placeholder: t(K.ph), 'aria-label': t(K.write), oninput: () => { page.note = ta.value.slice(0, 600); saveJ(); } }); ta.value = page.note;
    const pages = J.slice().reverse().map((e, i) => h('article' + (e === page ? '.today' : ''), {}, h('h3', {}, day(e), h('small', { text: ' ' + [t(H.seasons[e.s]), t(H.wx[e.w]), t(H.part[e.p])].join(zh ? ' · ' : ', ') })),
      h('p.n', { text: n - i === 1 ? t(K.first) : t(K.nth).replace('{n}', n - i) }), h('p', { text: line(e) }), e === page ? ta : e.note ? h('p.note', { text: e.note }) : null));
    ui.show(h('section.journal', {}, h('h2', { text: t(K.title) }), h('p.sub', { text: t(K.sub) }), h('div.pages', {}, pages)), { clear: true, first: 'textarea' }); };

  // ---- 屋里：站在屋中间四处看，走近一处再看那里的东西 ----
  const FS = (f => [(f[0] + f[1]) / 2, (f[2] + f[3]) / 2, f[4] - .012, Math.PI, (f[1] - f[0]) - .14, (f[3] - f[2]) - .14])(RM.filmscreen);   // 幕布：中心、朝北、宽高
  const AREAS = {
    desk:  { cam: [RM.laptop[0] + 2.3, 4.3, RM.laptop[2] + 1.95], look: [RM.laptop[0] + .85, 3.42, RM.laptop[2] - .1], fov: 46, tall: { cam: [RM.laptop[0] + 1.45, 4.5, RM.laptop[2] + 3.75], look: [RM.laptop[0] + 1.06, 3.5, RM.laptop[2] - .1] } },   // 站在椅子后面，越过桌面看湖
    shelf: { cam: [RM.seven[0] + 2.35, 4.62, RM.seven[2] + .75], look: [RM.seven[0], 3.98, RM.seven[2] - .25], fov: 46 },
    film:  { cam: [FS[0] + .55, 4.05, FS[2] - 3.5], look: [FS[0] + .1, FS[1] - .12, FS[2]], fov: 46 },
    music: { cam: [RM.radio[0] + 2.0, 4.0, RM.radio[2] - .1], look: [RM.radio[0], RM.radio[1] + .02, RM.radio[2] - .45], fov: 44 },
    tv:    { cam: [RM.screen[0] + 1.95, RM.screen[1] + .2, RM.screen[2] - .30], look: [RM.screen[0], RM.screen[1] - .05, RM.screen[2] - .11], fov: 34, tall: { cam: [RM.screen[0] + 2.5, RM.screen[1] + .3, RM.screen[2] - .3], look: [RM.screen[0], RM.screen[1] - .04, RM.screen[2]] } },
    table: { cam: [RM.table[0] - 1.6, 4.25, RM.table[2] + 2.0], look: [RM.table[0] + .25, 3.4, RM.table[2] - .3], fov: 48 },
    stove: { cam: [RM.stove[0] + 2.9, 3.6, RM.stove[2] - 1.0], look: [RM.stove[0] + .1, 3.05, RM.stove[2] + .1], fov: 46 },
    made:  { cam: [RM.collect[0] - 2.6, 4.0, RM.collect[2] + .5], look: [RM.collect[0], RM.collect[1] - .1, RM.collect[2] - .05], fov: 50 },   // 藏品架：她做过的东西
  };
  Object.assign(AREAS, {
    loft:   { cam: [14.35, 6.55, -2.62], look: [13.75, 5.95, -5.6], fov: 60, tall: { cam: [13.95, 6.6, -2.7], look: [13.85, 5.9, -5.6] } },                         // 阁楼：给来住的人的房间
    lie:    { cam: [RM.pillow[0], RM.pillow[1] + .10, RM.pillow[2] + .05], look: [RM.pillow[0], RM.pillow[1] + 1.12, RM.pillow[2] - .87], fov: 56, pk: 1.45 },   // 躺在枕头上，头顶是天窗
    craft:  { cam: [RM.craft[0] - .85, 4.22, RM.craft[2] - 1.28], look: [RM.craft[0] + .02, 3.58, RM.craft[2] + .12], fov: 62, tall: { cam: [RM.craft[0] - .95, 4.25, RM.craft[2] - 1.3], look: [RM.craft[0] + .1, 3.6, RM.craft[2] + .1] } },
    flower: { cam: [RM.easel[0] + 1.35, 4.1, RM.easel[2] + 1.5], look: [RM.easel[0] - .28, 3.38, RM.easel[2] - .12], fov: 58 },
  });
  const STAIR = [{ cam: [10.9, 4.15, -2.44], look: [12.6, 4.75, -2.44], fov: 56, abs: 1 }, { cam: [12.75, 5.3, -2.44], look: [14.6, 6.05, -2.5], fov: 56, abs: 1 }, { cam: [14.45, 6.5, -2.5], look: [14.1, 6.2, -4.6], fov: 58, abs: 1 }];
  const back = () => ({ label: H.back, go: () => enter(null) });
  const poseOf = n => ({ ...AREAS[n], ...(E.portrait && AREAS[n].tall), abs: 1, sr: 5, sd: 2 }), UPSTAIRS = ['loft', 'lie'];
  const enter = n => { const was = area, show = () => { if (area !== n) return; ui.hots(homeHots()); ui.picks(areaPicks()); }; area = n; ui.hush(); ui.clearCaption(); paintLamp(); E.panRange = n ? 0 : PAN;
    if (UPSTAIRS.includes(n) && !UPSTAIRS.includes(was)) { ui.hots([]); ui.picks([back()]); E.walkTo([...STAIR, poseOf(n)], 4.6, show); }                      // 上楼
    else if (UPSTAIRS.includes(was) && !UPSTAIRS.includes(n)) { ui.hots([]); ui.picks(null); E.walkTo([STAIR[2], STAIR[1], STAIR[0]], 3.4, () => { if (area !== n) return; E.focus(n ? poseOf(n) : null); show(); }); }   // 下楼
    else { E.focus(n ? poseOf(n) : null); show(); } };
  ui.handlers.area = n => enter(n);
  // 拿近看一件东西：镜头凑过去，说一句，再放回去
  const NEAR = { phantom: [-1.02, .34, .46, .10], action: [-.40, .10, .13, .02], s1: [-.86, .34, .42, -.02], trophy: [-.66, .12, .26, 0], card: [.05, .30, .42, .03], badge: [.10, .02, .62, -.03], easel: [.62, .16, .86, -.02], model: [0, .27, .68, .015, 34, 1.7] };
  // 客房：躺下看天窗外的星星，愿意的话睡到天亮
  const lids = h('div', { id: 'lids', 'aria-hidden': 'true' }, h('i'), h('i')); document.body.append(lids); let lamp0 = null;
  const dawnH = () => [7.6, 7.2, 8.4, 11][E.season()], up2 = () => { E.mainUser = lamp0; E.lookScale = undefined; E.over = 0; enter('loft'); };
  const lie = () => { lamp0 = E.mainUser; E.setMain(false); area = 'lie'; paintLamp(); ui.hush(); ui.clearCaption(); ui.hots([]); E.focus(poseOf('lie')); E.lookScale = 2.2; E.over = 1; ui.caption([H.lieLine], { me: 1 }); ui.picks([{ label: H.sleep, go: sleep }, { label: H.getUp, go: up2 }]); };
  const sleep = async () => { const r = run, ok = () => !dead(r) && area === 'lie', open = () => lids.classList.remove('shut'); ui.picks(null); ui.caption([H.night], { me: 1 }); lids.classList.add('shut'); await wait(3000); if (!ok()) return open();
    ui.clearCaption(); E.leap(dawnH(), 4); await wait(4600); open(); if (!ok()) return; store.see('slept'); await wait(1500); if (!ok()) return; wake(); ui.caption([H.morning], { me: 1 }); ui.picks([{ label: H.getUp, go: up2 }]); };
  const hold = (k, line, from, more, done) => { const [x, y, z, dy, fov = 34, far = 1] = NEAR[k], p = RM[k], f = innerHeight > innerWidth ? far : 1; area = 'hold'; ui.hush(); ui.clearCaption(); ui.hots([]); E.focus({ cam: [p[0] + x * f, p[1] + y * f, p[2] + z * f], look: [p[0], p[1] + dy, p[2]], fov, abs: 1, sr: 3, sd: 2 });
    ui.caption([line], { keep: true, me: line !== H.cardLine && line !== H.badgeLine }); ui.picks([...(more || []), { label: done || H.putBack, go: () => enter(from) }]); };
  // 工作台上的毛毡小镇：凑近看，点一下走进游戏（网址在 contact.js 的 townFelt，她会在同一个地址更新版本）
  const townModel = () => { store.see('town'); hold('model', C.TOWN.felt, 'desk', [{ label: C.TOWN.play, href: CONTACT.townFelt || CONTACT.town2D }, { label: H.townStory, go: T.town }], H.townDone); };
  const talk = async () => { const r = run, d = E.cast.doing(), h0 = E.hour(), doze = d === 'read' && h0 >= .5 && h0 < 7; if (d === 'walk') return; store.see('talk'); ui.hush();
    if (doze) { ui.caption([H.doing.doze]); return; }
    E.cast.talk(3.4); if (!await ui.say(ayu, H.doing[d] || H.doing.read, { who }) || dead(r)) return; ui.picks([{ label: H.talk, go: chat }, { label: C.ASK.open, go: T.ask }, { label: H.journal, go: T.journal }, { label: H.leave, go: leave }]); };
  const chat = async () => { const r = run; ui.picks(null); const k = store.lastSeen(); E.cast.talk(3.5); if (!await ui.say(ayu, SAY.seen[k] || SAY.seen.none, { who }) || dead(r)) return; E.cast.talk(2.5); ui.say(ayu, SAY.ask, { who, ms: 1 });
    ui.picks(SAY.answers.map((a, i) => ({ label: a.q, go: async () => { ui.picks(null); E.cast.talk(4); const ok = await ui.say(ayu, a.a, { who, ms: a.then ? 2600 : undefined }); if (!ok || dead(r)) return;
      const more = [{ label: C.DAWN.write, go: () => T.letter(i) }]; if (a.then === 'card') more.unshift({ label: C.CARD.open, go: T.card }); if (a.then) ui.picks(more); else { ui.hush(); ui.picks(areaPicks()); } } }))); };
  const leave = () => { ui.picks(null); E.cast.wave(3.4); E.cast.talk(3); ui.say(ayu, SAY.bye, { who, ms: 1 });
    ui.picks([{ label: C.DAWN.card, go: T.postcard }, { label: C.DAWN.write, go: () => T.letter(3) }, ...CONTACT.links.map(([n, u]) => ({ label: n, href: u })), { label: H.goSeat, go: () => { ui.hush(); if (E.stop() === KS) ui.picks(areaPicks()); else E.go(KS); } }]); };
  const pet = () => { E.cast.pet(); store.see('cat0'); ui.clearCaption(); ui.say(cat, SAY.cat); };
  // 收音机：屋子自己弹的三个台
  const R2 = C.RADIO2, radioNow = () => radio.isHouse() ? R2.stations[radio.station] : radio.live ? [radio.live.n + '，' + radio.live.c[0], radio.live.n + ', ' + radio.live.c[1]] : R2.tuning;
  const radioKind = () => radio.bandName() || R2.house;
  const radioPicks = () => radio.on ? [{ label: [t(R2.next) + '（' + radioNow()[0] + '）', t(R2.next) + ' (' + radioNow()[1] + ')'], go: () => radio.next() },
      { label: [t(R2.band) + '（' + radioKind()[0] + '）', t(R2.band) + ' (' + radioKind()[1] + ')'], go: () => radio.nextBand() },
      ...(radio.isHouse() ? [] : [{ label: R2.more, go: async () => { const n = await radio.more(); if (!n) ui.caption([R2.none]); } }]),
      { label: R2.off, go: () => radio.stop() }]
    : [{ label: R2.on, go: () => { radio.start(); store.see('radio'); } }];
  radio.onchange = () => { if (area === 'music') ui.picks(areaPicks());
    if (radio.state === 'tuning') ui.caption([R2.tuning]); else if (radio.state === 'live') ui.caption([[R2.playing[0] + radioNow()[0], R2.playing[1] + radioNow()[1]], R2.note]); else if (radio.state === 'house' && radio.on) ui.caption([R2.fallback]); };
  // 电视主要是拿来玩的：平时一直开着落日飞车，点了就去玩；也能放短片，不过看片有幕布和屋外的露天电影
  const tvOn = on => { E.tvPlay = on; if (!on) E.tv2.rest(); }, tvFilms = () => { tvOn(true); T.cinema({ tv: RM.screen, onClose: () => { tvOn(false); if (area === 'tv') enter('tv'); } }); };
  const rally = { href: CONTACT.rally, go: () => store.see('rally') };
  const filmOn = on => { E.film.on(on); E.dim = on ? 1 : 0; };
  // 屋里的主灯：右上角一盏小灯的图标，进了屋才有。台灯、串灯和炉火不归它管
  const lamp = $('#lamp'), paintLamp = () => { const on = E.mainOn(), s = t(on ? H.lightOff : H.lightOn); lamp.hidden = !(E.stop() === KH || E.stop() === KS) || E.moving || area === 'lie'; lamp.setAttribute('aria-pressed', String(on)); if (lamp.title !== s) { lamp.title = s; lamp.setAttribute('aria-label', s); } };
  lamp.onclick = () => { E.setMain(!E.mainOn()); paintLamp(); };
  const openFilms = () => { filmOn(true); T.cinema({ tv: FS, dev: E.film, fov: 34, onClose: () => { filmOn(false); if (area === 'film') enter('film'); } }); };
  const areaPicks = () => area === 'film' ? [{ label: H.films, go: openFilms }, back()]
    : area === 'music' ? [...radioPicks(), { label: C.SONGS.title, go: T.radio }, back()]
    : area === 'tv' ? [{ label: H.playRally, ...rally }, { label: C.GAMES.squish, go: T.squish }, { label: H.films, go: tvFilms }, back()]
    : area === 'table' ? [{ label: C.CARD.open, go: T.card }, back()]
    : area === 'loft' ? [{ label: now.dark > .35 ? H.lie : H.lieDay, go: lie }, back()]
    : area ? [back()]
    : E.stop() === KS ? aside([{ label: H.journal, go: T.journal }]) : E.stop() === KH ? aside([{ label: H.rooms, go: rooms }, { label: C.ASK.short, go: T.ask }]) : null;
  const aside = list => Object.assign(list, { side: true });                               // 顺手的去处：和「往前走」排在同一行，不另起一堆
  // 屋里的去处收进一页，眼前看不见的那几处从这里去
  const rooms = () => { const go = k => { ui.close(true); if (k === 'seat') E.go(KS); else enter(k); };
    ui.show(h('section.rooms', { 'aria-label': t(H.rooms) }, h('h2', { text: t(H.rooms) }), h('div.grid', {}, [['desk', H.desk], ['shelf', H.shelf], ['music', H.music], ['stove', H.stove], ['tv', H.tv], ['film', H.film], ['flower', H.flower], ['table', H.table], ['craft', H.craft], ['made', H.madeName], ['loft', H.loft], ['seat', H.window]].map(([k, n]) => h('button', { type: 'button', onclick: () => go(k) }, t(n))))), { cls: 'center' }); };
  const fg = toys.figure.position;
  const homeHots = () => area === 'desk' ? [
      { at: up(RM.note, .05), label: C.DESK.note, side: 'b', go: T.notebook }, { at: up(RM.draft, .04), label: C.DESK.draft, side: 't', go: T.drafts }, { m: 1, at: up(RM.sketch, .05), label: C.DESK.sketch, side: 'l', go: T.sketch },
      { at: up(RM.model, .17), label: H.townModel, side: 't', go: townModel }, { m: 1, at: up(RM.want, .03), label: C.DESK.want, go: T.want }, { at: up(RM.laptop, .2), label: H.laptop, side: 't', go: T.stand }, { at: up(RM.monitor, .1), label: C.NOWDOING.hot, side: 't', go: T.now }, { m: 1, at: [fg.x, fg.y + .2, fg.z], label: C.DESK.fig, side: 'l', go: () => ui.say(() => [fg.x, fg.y + .34, fg.z], C.DESK.figLine) },
      { m: 1, at: up(RM.card, .06), label: H.card, side: 'b', go: () => hold('card', H.cardLine, 'desk') }, { m: 1, at: up(RM.badge, .04), label: H.badge, side: 'l', go: () => hold('badge', H.badgeLine, 'desk') },
      { m: 1, at: ke, label: C.CINEMA.ke, side: 't', go: () => ui.handlers.ke(SAY.ke) }]
    : area === 'shelf' ? [{ at: up(RM.seven, .16), label: C.LIBRARY.take, side: 't', go: T.books }, { at: [RM.seven[0], RM.seven[1] + .78, RM.seven[2] - .55], label: C.DESK.photos, side: 'l', go: T.photos }]
    : area === 'music' ? [{ at: up(RM.radio, .14), label: C.DESK.radio, side: 't', go: () => { if (radio.on) radio.stop(); else { radio.start(); store.see('radio'); } } }]
    : area === 'hold' ? []
    : area === 'made' ? ['phantom', 'action', 's1', 'trophy'].map((k, i) => ({ at: up(RM[k], .12), label: H.made[i], side: i % 2 ? 'l' : 'r', go: () => hold(k, H.madeLine, 'made', i > 1 ? [{ label: H.madeBook, go: () => T.notebook(2) }] : null) }))
    : area === 'table' ? [{ at: up(E.paperAt, .03), label: C.DINNER.letter, side: 'l', go: () => T.letter(3) }]
    : area === 'stove' ? [{ at: cat, label: SAY.petHint, side: 't', go: pet }, { at: dog, label: C.CROSS.dog, side: 't', go: T.dog }]
    : area === 'loft' ? [{ at: up(RM.guest, .18), label: H.guest, side: 'l', go: () => ui.caption([H.guestLine], { me: 1 }) }]
    : area === 'craft' ? [{ at: up(RM.feltTown, .08), label: H.felt, side: 'l', go: T.town }, { at: up(RM.wool, .06), label: C.GAMES.squish, side: 't', go: T.squish }, { at: up(RM.pegboard, .1), label: H.tools, side: 't', go: T.stand }]
    : area === 'flower' ? [{ at: up(RM.easel, .32), label: H.easel, side: 't', go: () => hold('easel', H.easelLine, 'flower') }]
    : area === 'tv' ? [{ at: [RM.screen[0] + .01, RM.screen[1] - .20, RM.screen[2] + .06], label: H.rallyMore, side: 't', go: T.tv }]
    : area === 'film' || area === 'lie' ? []
    : E.stop() === KS ? []                                    // 窗边这个位子是用来什么都不做的，不摆标签
    : [{ at: ayu, label: H.ayu, side: 't', go: talk }, { at: up(RM.laptop, .3), label: H.desk, side: 't', go: () => enter('desk') }, { at: up(RM.seven, .42), label: H.shelf, side: 't', go: () => enter('shelf') }, { at: [RM.radio[0], RM.radio[1] + .34, RM.radio[2] + .55], label: H.music, side: 't', go: () => enter('music') }, { at: up(RM.trophy, .55), label: H.madeName, side: 't', go: () => enter('made') },
      { at: up(RM.tv, .34), label: H.tv, side: 't', go: () => enter('tv') }, { at: [FS[0], FS[1] + .2, FS[2]], label: H.film, side: 't', go: () => enter('film') }, { at: up(RM.table, .3), label: H.table, side: 't', go: () => enter('table') }, { at: [RM.stove[0], RM.stove[1] + 1.15, RM.stove[2]], label: H.stove, side: 't', go: () => enter('stove') },
      { at: up(RM.easel, .5), label: H.flower, side: 't', go: () => enter('flower') }, { at: up(RM.craft, .62), label: H.craft, side: 't', go: () => enter('craft') }, { at: [13.2, 6.05, -3.5], label: H.loft, side: 't', go: () => enter('loft') },
      ...(E.stop() === KH ? [{ at: [RM.seat[0], RM.seat[1] + .35, RM.seat[2]], label: H.window, side: 'b', go: () => E.go(KS) }] : [])];
  const PAN = 1.05;
  const hotsFor = i => [
    [],
    [{ at: [6.4, 6.95, 30.7], label: C.CROSS.sign, side: 't', go: T.sign }, { at: up(L.mail, 1.25), label: C.CROSS.mail, side: 'l', go: () => T.letter(3) }, { at: up(L.stand, 1.2), label: C.CROSS.stand, side: 'l', go: T.stand }, { at: dog, label: C.CROSS.dog, side: 't', go: T.dog }],
    [],
    homeHots(),
    homeHots(),
    [{ at: L.rodtip, label: C.FISH.rod, side: 'l', go: () => { store.see('fish'); T.fish(); } }],
    [{ at: up(TW.bridge, .22), label: C.TOWN.hot, side: 't', go: T.town }],
    [{ at: [L.film[0], L.film[1] - .2, L.film[2]], label: C.CINEMA.hot, side: 't', go: () => T.cinema() }, { at: ke, label: C.CINEMA.ke, go: () => ui.handlers.ke(SAY.ke) }],
  ][i];

  // 每一站会发生的事
  const scripts = {
    async cross(r) { if (store.get('dots')) return; await wait(4200); if (dead(r) || ui.open) return; store.set('dots', 1); tip('dots'); await wait(6500); if (!dead(r)) ui.hint(false); },
    async yard(r) { await wait(900); if (dead(r)) return; const say = (store.get('visits') || 0) > 1 ? SAY.again : SAY.hello; E.cast.wave(3); E.cast.talk(3.4); if (!await ui.say(ayu, say[0], { who }) || dead(r)) return; E.cast.talk(3); if (await ui.say(ayu, say[1], { who }) && !dead(r)) ui.hush(); },
    async home(r) { store.see('in'); if (!area) ui.picks(areaPicks()); if (!store.get('looked')) { await wait(5200); if (dead(r) || area || ui.open) return; store.set('looked', 1); ui.caption([matchMedia('(pointer:coarse)').matches ? H.lookTouch : H.look]); } },
    async seat(r) { store.see('sat'); ui.picks(areaPicks()); await wait(5600); if (dead(r) || ui.open) return; ui.caption([matchMedia('(pointer:coarse)').matches ? H.restTouch : H.rest]); },
    async cinema(r) { await wait(1400); if (dead(r) || ui.open) return; ui.handlers.ke(SAY.ke); },
  };
  ui.handlers.ke = line => { E.cast.hello(2.8); ui.say(ke, line, { who: C.CINEMA.ke }); };
  ui.handlers.map = () => ui.map(T.mapExtra());
  ui.handlers.again = () => E.jump(KH);
  ui.handlers.gesture = () => sound.start();
  ui.handlers.escape = () => { if (area === 'lie') up2(); else if (area) enter(null); else E.focus(null); };

  const arrive = i => { const r = ++run, s = STOPS[i]; area = null; E.lookScale = undefined; ui.moving(false); ui.hint(false); ui.place(i); ui.picks(null); ui.hush(); E.focus(null); E.panRange = i === KH ? PAN : i === KS ? 1.2 : 0;
    try { history.replaceState(null, '', location.pathname + location.search + '#' + s.id); } catch (e) { }
    ui.caption(s.lines, { me: 1 }); ui.hots(hotsFor(i)); paintLamp(); scripts[s.id]?.(r); };
  const WARM = { cross: ['sign', 'stand', 'dog'], yard: ['roadmap'], home: ['drafts', 'sketch', 'want', 'books', 'radio', 'photos', 'letter', 'stand'], seat: ['postcard', 'namecard'], dock: ['catch', 'album'], town: ['town'], cinema: ['tv', 'squish'] };
  // 更新提示点了带过去：先走到那一站，到了再打开。去处的名单在 news-to.js
  const PAGE = { model: ['home', () => { enter('desk'); setTimeout(() => area === 'desk' && townModel(), E.reduced ? 0 : 900); }], films: ['home', () => { enter('film'); setTimeout(() => area === 'film' && openFilms(), E.reduced ? 0 : 1200); }],
    ask: [null, () => T.ask()], now: ['home', () => { enter('desk'); T.now(); }], books: ['home', () => { enter('shelf'); T.books(); }], town: [null, () => T.town()], notebook: [null, () => T.notebook()], letter: [null, () => T.letter()], card: [null, () => T.card()] };
  let next = null; const visit = to => { ui.close(true); const id = to.slice(2), P = to[0] === 's' ? [id] : to[0] === 'a' ? ['home', () => enter(id)] : PAGE[id]; if (!P) return false;
    if (E.moving || E.fade) { next = () => visit(to); return true; } const [stop, fn] = P, i = stop ? STOPS.findIndex(s => s.id === stop) : E.stop(); ui.handlers.gesture?.();
    if (i === E.stop()) { if (fn) fn(); else if (area) enter(null); return true; } next = fn || null; E.jump(i); return true; };
  E.on('arrive', i => { arrive(i); if (next) { const f = next; next = null; setTimeout(f, 450); } setTimeout(() => warm(...(WARM[STOPS[i].id] || [])), 1500); });   // 到了一站，先把这一站的底图取回来，点开时不用等
  E.on('leave', () => { run++; if (area === 'lie') E.mainUser = lamp0; E.over = 0; lids.classList.remove('shut'); area = null; ui.moving(true); ui.hint(false); ui.clearCaption(); ui.hush(); ui.picks(null); ui.hots([]); lamp.hidden = true; E.focus(null); E.panRange = 0; });
  E.on('season', () => { page.s = E.season(); saveJ(); });
  // 不动的时候，画面归风景：在窗边坐着或躺着，字和按钮全退掉；别的地方只淡下去。一动就回来
  let restT = 0, resting = false, idle = false, clockT = 0; const wake = () => { restT = 0; if (resting) { resting = false; root.classList.remove('rest'); } if (idle) { idle = false; root.classList.remove('idle'); ui.calm(false); } };
  ['pointermove', 'pointerdown', 'keydown', 'touchstart', 'wheel', 'focusin'].forEach(n => addEventListener(n, wake, { passive: true }));
  // 第一次来的人：在路上停久了，告诉他滚轮能走；到了路口，告诉他小点能点。各说一次
  const tip = k => { const c = matchMedia('(pointer:coarse)').matches; $('#hint').textContent = t(k === 'walk' ? (c ? C.UI.hintTouch : C.UI.hintKeys) : c ? C.UI.dotsTouch : C.UI.dots); ui.hint(true); };
  E.on('frame', dt => { if (E.moving || E.fade || ui.open) { if (resting || idle) wake(); restT = 0; } else { restT += dt; const i = E.stop();
      if (i === KS || area === 'lie') { if (!resting && restT > 9) { resting = true; root.classList.add('rest'); } } else if (!idle && restT > 8 && !(i === 0 && !store.get('walked'))) { idle = true; root.classList.add('idle'); ui.calm(true); }
      if (i === 0 && restT > 9 && !store.get('walked') && $('#hint').classList.contains('gone')) tip('walk'); }
    clockT -= dt; if (clockT < 0) { clockT = 5; paintLamp(); root.classList.toggle('night', now.dark > .45); root.classList.toggle('day', now.dark < .3); } });
  // 手机上左右拖，头跟着转
  let tx0 = null, px0 = 0; addEventListener('touchstart', e => { tx0 = e.touches.length === 1 && !ui.open && !e.target.closest('button,a,input,textarea') ? e.touches[0].clientX : null; px0 = E.pointer.x; }, { passive: true });
  addEventListener('touchmove', e => { if (tx0 == null || !E.panRange) return; E.pointer.x = Math.max(-1, Math.min(1, px0 - (e.touches[0].clientX - tx0) / innerWidth * 2.4)); }, { passive: true });

  // 右上角
  const snd = $('#snd'); let soundOn = store.get('sound') !== false; snd.setAttribute('aria-pressed', soundOn); sound.set(false); if (soundOn) { const once = () => { sound.set(true); removeEventListener('pointerdown', once); removeEventListener('keydown', once); }; addEventListener('pointerdown', once); addEventListener('keydown', once); }
  snd.onclick = () => { soundOn = !soundOn; store.set('sound', soundOn); snd.setAttribute('aria-pressed', soundOn); snd.setAttribute('aria-label', t(soundOn ? C.UI.soundOn : C.UI.soundOff)); sound.set(soundOn); };
  $('#quick').onclick = () => T.card();
  let bell = null;                                                                        // 右上角的更新提示
  $('#lang').onclick = async () => { C.setLang(C.getLang() === 'zh' ? 'en' : 'zh'); store.set('lang', C.getLang()); ui.close(true); ui.relabel(); timectl.relabel(); bell?.relabel(); paintLamp(); snd.setAttribute('aria-label', t(soundOn ? C.UI.soundOn : C.UI.soundOff)); await signs(); arrive(E.stop()); };
  addEventListener('hashchange', () => { const id = location.hash.slice(1), i = STOPS.findIndex(s => s.id === id); if (id === 'card') T.card(); else if (id === 'notebook') T.notebook(); else if (i >= 0 && i !== E.stop() && !E.moving) { ui.close(true); E.jump(i); } });

  // 开始
  await signs(); ui.relabel(); snd.setAttribute('aria-label', t(soundOn ? C.UI.soundOn : C.UI.soundOff));
  const id0 = location.hash.slice(1), hot = window.claude?.hot;
  store.set('visits', (store.get('visits') || 0) + 1);
  try { hot?.snapshot?.(() => ({ k: E.stop() })); } catch (e) { }                       // 页面更新时，来客还站在原来那一站
  bell = makeNews(E, ui, { list: news.list, visit, preview: !!q.preview, calm: () => !ui.open && !E.moving && !E.fade && !area && !resting && !$('#says').childElementCount && !root.classList.contains('stay') && veil.classList.contains('gone') });
  const begin = d => { const h0 = STOPS.findIndex(s => s.id === (q.walk || (id0 === 'notebook' ? 'home' : id0))), i0 = h0 >= 0 ? h0 : Math.max(0, Math.min(STOPS.length - 1, (d && d.k) | 0));
    E.jump(i0, true); E.start(); let nf = 0; const lift = () => { if (++nf < 4) requestAnimationFrame(lift); else veil.classList.add('gone'); }; requestAnimationFrame(lift);   // 先在底下画好几帧，再揭开
    if (id0 === 'card') setTimeout(() => T.card(), 1200); if (id0 === 'notebook') setTimeout(() => T.notebook(), 1600); };
  if (hot?.ready) hot.ready(begin); else begin(hot?.data ?? {});
  // 自己检查用
  window.__ayu = { E, ui, T, C, store, enter, visit, bell, area: () => area, async snap(o) {
    if (o.before) await (0, eval)('(async()=>{' + o.before + '})()'); if (o.k != null) { ui.close(true); E.moving = false; E.fade = null; E.jump(o.k, true); }
    E.skipRender = true; for (let i = 0; i < (o.settle ?? 40); i++) E.frame(.05); if (o.after) { await (0, eval)('(async()=>{' + o.after + '})()'); for (let i = 0; i < (o.settle2 ?? 50); i++) E.frame(.05); }
    if (o.t != null) E.t = o.t; E.skipRender = false; E.frame(.016); await new Promise(r => setTimeout(r, o.wait ?? 900)); E.frame(.016); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); return E.quality(); } };
}
