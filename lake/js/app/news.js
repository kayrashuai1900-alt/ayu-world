// 右上角的更新提示。每一条都由阿鱼在编辑页里写、标成「发布」之后才会进 copy.json；草稿不在网上
// 红点：回来的客人有没看过的才亮，点开就灭；第一次来的客人能看列表，不亮。弹窗：每个客人每条只弹一次，等第一眼看完、人站定了再弹
import { h, $, store } from './dom.js';
import * as C from '../content.js';
import { isUrl } from '../news-to.js';
const { t } = C;

export function makeNews(E, ui, { list, visit, preview, calm }) {
  const btn = $('#news'), N = C.NEWS; if (!list.length) return { relabel() {}, list };
  const ids = list.map(x => x.id), old = store.get('news'), first = !preview && (store.get('visits') || 0) <= 1;
  const seen = new Set(preview ? [] : (old || []).filter(x => ids.includes(x))), keep = () => { if (!preview) store.set('news', [...seen]); };
  if (first && !old) { list.forEach(x => { if (x.way !== 'pop') seen.add(x.id); }); keep(); }
  const fresh = () => list.filter(x => !seen.has(x.id) && x.way !== 'quiet');
  const day = d => C.getLang() === 'en' ? new Date(d + 'T12:00:00').toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' }) : d.replace(/-/g, '.');
  const when = x => h('p.when', {}, h('time', { datetime: x.date, text: day(x.date) }), x.ver ? h('span', { text: x.ver }) : null);
  const paint = () => { const n = fresh().length; btn.hidden = false; btn.title = t(N.title); btn.classList.toggle('dot', n > 0); btn.setAttribute('aria-label', t(N.title) + (n ? (C.getLang() === 'en' ? ', ' : '，') + t(N.unread).replace('{n}', n) : '')); };

  // ---------- 点开的那一列 ----------
  let panel = null;
  const close = () => { if (!panel) return; panel.remove(); panel = null; btn.setAttribute('aria-expanded', 'false'); };
  const row = x => { const kids = [when(x), h('p.what', { text: t(x.text) }), h('span.go', { text: t(N.go) })];
    return h('li', { class: seen.has(x.id) || x.way === 'quiet' ? '' : 'new' }, isUrl(x.to) ? h('a', { href: x.to, target: '_blank', rel: 'noopener', onclick: close }, kids) : h('button', { type: 'button', onclick: () => { close(); visit(x.to); } }, kids)); };
  const open = () => { panel = h('section', { id: 'newsp', role: 'dialog', 'aria-label': t(N.title) }, h('h2', { text: t(N.title) }), h('ol', {}, list.map(row)));
    document.body.append(panel); btn.setAttribute('aria-expanded', 'true'); list.forEach(x => seen.add(x.id)); keep(); paint(); };
  btn.onclick = () => (panel ? close() : open()); btn.setAttribute('aria-expanded', 'false');
  addEventListener('keydown', e => { if (e.key === 'Escape' && panel) { close(); btn.focus(); } });
  addEventListener('pointerdown', e => { if (panel && !panel.contains(e.target) && !btn.contains(e.target)) close(); });
  E.on('leave', close);

  // ---------- 弹窗 ----------
  const pop = x => { seen.add(x.id); keep(); paint(); close();
    const go = isUrl(x.to) ? h('a.btn.go', { href: x.to, target: '_blank', rel: 'noopener', onclick: () => ui.close() }, t(N.go)) : h('button.btn.go', { type: 'button', onclick: () => visit(x.to) }, t(N.go));
    ui.show(h('section.newsc', { 'aria-label': t(N.title) }, when(x), h('h2', { text: t(x.text) }), h('div.row', {}, go, h('button.btn.line', { type: 'button', onclick: () => ui.close() }, t(N.ok)))), { cls: 'center bare', first: '.go' }); };
  let rest = 0; E.on('frame', dt => { const x = list.find(x => x.way === 'pop' && !seen.has(x.id)); if (!x) return;
    if (panel || !calm() || document.hidden) { rest = 0; return; } rest += dt; if (rest > (first ? (E.stop() === 0 ? Infinity : 5) : 6)) { rest = 0; pop(x); } });
  paint();
  return { relabel() { close(); paint(); }, list, open, close, get panel() { return panel; } };
}
