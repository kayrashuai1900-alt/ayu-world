// 书墙：抽一本下来读。读到哪一页记在访客自己的浏览器里，下次来接着读。
import { h, store } from './dom.js';
import * as C from '../content.js';
import { STORY } from '../story.js';
import { CONTACT } from '../contact.js';
const { t } = C;
const HUES = ['#3f6271', '#a6533b', '#55684a', '#c39a52', '#6d4c63', '#2f4057', '#8c3f2f', '#7a6a4f', '#3d5a4c', '#b07a4a'];

export function libraryThings(E, ui, T) {
  const narrow = () => innerWidth < 761, en = () => C.getLang() === 'en';
  const marks = () => { const m = store.get('read'); return m && typeof m === 'object' ? m : {}; };
  const mark = (k, leaf) => { const m = marks(); m[k] = leaf; m._last = k; store.set('read', m); };

  // 把一段段的字分到一页页纸上：一页装不下的段落，在句号处断开
  const cut = (paras, room) => { const out = []; let cur = [], used = 0;
    const push = () => { if (cur.length) { out.push(cur); cur = []; used = 0; } };
    for (const p0 of paras) { let rest = p0;
      while (rest) { let piece = rest;
        if (used + rest.length + 18 > room) { const free = Math.max(0, room - used - 18); let at = -1;
          if (free > 40) for (const m of rest.slice(0, free).matchAll(/[。！？…”.!?]+[”’"]?/g)) at = m.index + m[0].length;
          if (at < 0) { if (cur.length) { push(); continue; } at = rest.length > room ? room : rest.length; }
          piece = rest.slice(0, at); }
        cur.push(piece); used += piece.length + 18; rest = rest.slice(piece.length); if (rest) push(); } }
    push(); return out; };
  const room = zh => narrow() ? (zh ? 200 : 460) : (zh ? 270 : 620);
  const sheets = (paras, zh = true) => cut(paras, room(zh)).map(ps => h('div.leaf.txt' + (zh ? '.zh' : ''), {}, ps.map(p => h('p', { text: p }))));
  const front = (title, by, note, extra) => h('div.leaf.front', {}, h('h2', { text: title }), by ? h('p.when', { text: by }) : null, note ? h('p.big', { text: note }) : null, extra || null);

  const L = () => C.LIBRARY;
  const books = () => { const N = C.NOTEBOOK, B = C.BOOKS, F = window.AyuFilmNotes || [], lib = L();
    const mine = [
      { k: 'ten', title: t(N.title), by: t(lib.ten.by), leaves: () => [front(t(N.title), t(lib.ten.by), t(N.first)), h('div.leaf', {}, h('p', { text: t(N.intro) })),
          ...N.pages.map(p => h('div.leaf', {}, h('p.when', { text: t(p.h) }), h('h3', { text: t(p.s) }), h('p', { text: t(p.p) }), p.end ? h('p.end', { text: t(p.end) }) : null))] },
      { k: 'cats', title: t(lib.cats.title), by: t(lib.cats.by), zh: true, leaves: () => [front(t(lib.cats.title), t(lib.cats.by), t(lib.cats.note), en() ? h('p.aside', { text: t(lib.zhOnly) }) : null), ...sheets(STORY.slice(1))] },
      { k: 'seasons', title: t(lib.seasons.title), by: t(lib.seasons.by), zh: true, leaves: () => { const per = narrow() ? 2 : 3, out = [front(t(lib.seasons.title), t(lib.seasons.by), t(lib.seasons.note), en() ? h('p.aside', { text: t(lib.zhOnly) }) : null)];
          for (const s of F) { out.push(h('div.leaf', {}, h('h3', { text: s.heading }), h('p', { text: s.note }), s.notice ? h('p.aside', { text: s.notice }) : null));
            for (let i = 0; i < s.episodes.length; i += per) out.push(h('div.leaf.eps', {}, s.episodes.slice(i, i + per).map((e, j) => h('div.ep', {}, h('p.when', { text: String(i + j + 1).padStart(2, '0') + '　' + e.title }), h('p', { text: e.summary }), e.question ? h('p.aside', { text: t(lib.seasons.ask) + '：' + e.question }) : null)))); }
          return out; } },
    ];
    const fav = [...B.psy, ...B.me].map((b, i) => { const f = lib.fav[i] || {}, own = i < B.psy.length ? B.a : B.b;
      return { k: 'fav' + i, title: t(b), by: t(f.by), fav: true, leaves: () => [front(t(b), t(f.by), t(own)), h('div.leaf', {}, h('p.when', { text: t(lib.about) }), h('p', { text: t(f.about) }), h('p.aside', { text: t(lib.partial) })),
        ...(f.text ? [h('div.leaf.txt.zh', {}, h('p.when', { text: t(lib.excerpt) }), f.text.map(p => h('p', { text: p })))] : [])] }; });
    return { mine, fav }; };

  T.read = k => { const { mine, fav } = books(), b = [...mine, ...fav].find(x => x.k === k); if (!b) return T.books();
    const per = narrow() ? 1 : 2, leaves = [...b.leaves(), h('div.leaf.front', {}, h('p.big', { text: t(L().done) }), h('p', {}, h('button.btn', { type: 'button', onclick: () => T.books() }, t(L().back))))];
    const pg = ui.pager(leaves, { per, cls: 'book', onTurn: i => mark(k, i * per) });
    const at = marks()[k]; if (at > 0) pg.to(Math.floor(Math.min(at, leaves.length - 1) / per)); else mark(k, 0);
    ui.show(h('section.reading', { 'aria-label': b.title }, pg, h('p.shelfback', {}, h('button.link', { type: 'button', onclick: () => T.books() }, t(L().back)))), { keys: pg.keys, first: '.next', cls: 'readbook' });
    store.see('shelf'); };

  T.recommend = () => { const R = L().rec; let busy = false;
    const state = h('p.state', { role: 'status', hidden: true }), name = h('input', { type: 'text', name: 'book', maxlength: 120, required: true, 'aria-label': t(R.name), placeholder: t(R.name) }), why = h('textarea', { name: 'why', maxlength: 800, 'aria-label': t(R.why), placeholder: t(R.why) }), who = h('input', { type: 'text', name: 'who', maxlength: 60, 'aria-label': t(R.who), placeholder: t(R.who) }), trap = h('input', { type: 'text', name: 'website', tabindex: -1, autocomplete: 'off' }), send = h('button.btn', { type: 'submit' }, t(R.send));
    const say = (txt, bad) => { state.hidden = false; state.classList.toggle('bad', !!bad); state.textContent = t(txt); };
    const keep = title => { const r = store.get('recs'), a = Array.isArray(r) ? r : []; if (!a.includes(title)) a.push(title); store.set('recs', a.slice(-12)); };
    const form = h('form.letter.rec', { novalidate: true, onsubmit: async e => { e.preventDefault(); if (busy) return; const title = name.value.trim(); if (title.length < 1) { say(R.empty, true); name.focus(); return; }
      if (!CONTACT.messageURL) { keep(title); say(R.preview); return; }
      busy = true; send.textContent = t(R.sending); const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 15000);
      try { const r = await fetch(CONTACT.messageURL, { method: 'POST', credentials: 'omit', headers: { 'content-type': 'application/json' }, signal: ctl.signal,
          body: JSON.stringify({ message: [t(R.open) + '：' + title, '', why.value.trim() && t(R.why) + '：' + why.value.trim(), who.value.trim() && t(R.who) + '：' + who.value.trim()].filter((x, i) => i < 2 || x).join('\n'), contact: '', website: trap.value, lang: C.getLang(), elapsed: Math.round(performance.now()) }) });
        const j = r.ok ? await r.json().catch(() => null) : null; if (r.ok && j && j.ok) { keep(title); say(R.ok); form.classList.add('sent'); name.value = why.value = ''; } else say(R.fail, true);
      } catch (err) { say(R.fail, true); } finally { clearTimeout(tm); busy = false; send.textContent = t(R.send); } } },
      h('h2', { text: t(R.to) }), name, why, who, h('div.trap', { 'aria-hidden': 'true' }, trap), h('div.foot', {}, send, h('button.link', { type: 'button', onclick: () => T.books() }, t(L().back))), state);
    ui.show(form, { first: 'input[name=book]' }); };

  // 大显示屏上：阿鱼最近在做的事
  T.now = () => { const W = C.NOWDOING;
    const rows = W.items.map(o => h('li', {}, h('div', {}, h('h3', { text: t(o.name) }), h('p', { text: t(o.note) }), o.ver ? h('small', { text: C.VERSION }) : null),
      o.go ? h('button.btn', { type: 'button', onclick: () => { ui.close(true); ui.handlers.area?.(o.go); } }, t(o.act)) : o.doing ? h('span.dot', { text: t(W.doing) }) : null));
    ui.show(h('section.onscreen', { 'aria-label': t(W.title) }, h('h2', { text: t(W.title) }), h('ul', {}, rows), h('p.foot', { text: t(W.foot) })), {}); };

  T.books = () => { const { mine, fav } = books(), lib = L(), B = C.BOOKS, m = marks(), all = [...mine, ...fav];
    const spine = (b, i) => { const long = [...b.title].length, tall = en() ? Math.min(262, 44 + b.title.length * 7.7) : Math.min(196, 84 + long * 19);
      return h('button.spine' + (m[b.k] > 0 ? '.mark' : ''), { type: 'button', title: b.title, style: { '--c': HUES[i % HUES.length], '--h': Math.round(tall + (i * 37 % 17)) + 'px', '--w': (b.fav ? 46 : 52) + 'px' }, onclick: () => T.read(b.k) }, h('span.ti', { text: b.title }), b.by && !narrow() && !en() ? h('span.by', { text: b.by.split(/[，、,]/)[0] }) : null); };
    const last = all.find(b => b.k === m._last && m[b.k] > 0), recs = store.get('recs');
    const el = h('section.lib', { 'aria-label': t(lib.title) },
      h('div.top', {}, h('h2', { text: t(lib.title) }), h('p.hint', { text: t(lib.hint) }), last ? h('p', {}, h('button.btn', { type: 'button', onclick: () => T.read(last.k) }, t(lib.resume) + '《' + last.title + '》', h('small', { text: '　' + t(lib.at) + (m[last.k] + 1) + t(lib.atEnd) }))) : null),
      h('div.row', {}, h('p.lbl', { text: t(lib.mine) }), h('div.rack', {}, mine.map((b, i) => spine(b, i)))),
      h('div.row', {}, h('p.lbl', {}, h('span', { text: t(B.a) }), h('span', { text: t(B.b) })), h('div.rack', {}, fav.map((b, i) => spine(b, i + 3)), h('button.spine.add', { type: 'button', onclick: () => T.recommend() }, h('span.ti', { text: '＋ ' + t(lib.rec.open) })))),
      Array.isArray(recs) && recs.length ? h('p.yours', { text: t(lib.rec.yours) + recs.map(r => '《' + r + '》').join(' ') }) : null);
    ui.show(el, { first: '.spine' }); store.see('shelf'); };
}
