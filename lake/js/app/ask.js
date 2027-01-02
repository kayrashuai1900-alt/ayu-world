// 在屋里找阿鱼说话：界面。对话本身在 ../ayu-agent.js（另一条线写的模块），这里只管怎么摆。
// 规矩（用户定的）：开口前就看得到「阿鱼会看到」的提示和开关；回复当纯文字；关心的话一直留着；整理成一页要客人自己点了才寄。
import { h } from './dom.js';
import * as C from '../content.js';
import { CONTACT } from '../contact.js';
import { createAyuAgent } from '../ayu-agent.js';
const { t } = C;

export function askThings(E, ui, T) {
  let agent = null, lang = null, log = [], olds = [];      // 这一趟来访里，关掉再打开还是同一段对话
  const get = () => { if (!agent || lang !== C.getLang()) { const share = agent ? agent.share : true; if (agent) olds.push(agent); lang = C.getLang(); agent = createAyuAgent({ url: CONTACT.messageURL, lang, share }); log = []; } return agent; };
  // 回复里的求助网址做成能点的链接，其余都是纯文字
  const words = text => { const out = [], re = /(?:https?:\/\/)?(?:www\.)?findahelpline\.com/gi; let i = 0, m;
    while ((m = re.exec(text))) { if (m.index > i) out.push(text.slice(i, m.index)); out.push(h('a', { href: 'https://findahelpline.com', target: '_blank', rel: 'noopener', text: 'findahelpline.com' })); i = m.index + m[0].length; }
    if (i < text.length) out.push(text.slice(i)); return out; };

  setTimeout(get, 0);                                              // 网站一打开就建好对话模块：它要自己向后台报到一次（每天汇总一封信用）
  T.askUse = a => { agent = a; lang = C.getLang(); log = []; };      // 测试用：换一个假的对话模块，看界面各种情况
  T.ask = () => { const A = C.ASK, ag = get(); let busy = false;
    const list = h('div.log', { role: 'log', 'aria-live': 'polite' }), note = h('p.share', { text: ag.share ? ag.words.notice : ag.setShare(false) });
    const sw = h('input', { type: 'checkbox', role: 'switch', checked: ag.share, 'aria-label': t(A.share), onchange: () => { if (!sw.checked) olds.forEach(a => a.setShare(false)); note.textContent = ag.setShare(sw.checked); } });
    const box = h('textarea', { rows: 2, maxlength: 600, 'aria-label': t(A.ph), placeholder: t(A.ph) }), go = h('button.btn', { type: 'submit' }, t(A.send)), left = h('span.left');
    const down = () => { list.scrollTop = list.scrollHeight; };
    const line = (who, text, o = {}) => { const el = h('div.msg.' + who + (o.care ? '.care' : ''), {}, h('b', { text: who === 'me' ? t(A.you) : t(A.who) }), h('p', {}, who === 'me' ? text : words(text)), o.care ? h('small', { text: ag.words.care }) : null, o.extra || null); list.append(el); down(); return el; };
    const pageOffer = () => { const b = h('button.btn.line', { type: 'button', onclick: async () => { b.disabled = true; b.textContent = t(A.making); const r = await ag.makePage(); b.remove(); if (!r.ok) { line('ayu', r.text); return; }
        const ta = h('textarea.pg', { rows: 9, maxlength: 4000, 'aria-label': t(A.page) }), ct = h('input', { type: 'text', maxlength: 120, placeholder: t(A.contact), 'aria-label': t(A.contact) }), st = h('small', { role: 'status' });
        ta.value = r.page; const sendB = h('button.btn', { type: 'button', onclick: async () => { const pg = ta.value.trim(); if (!pg) return; sendB.disabled = true; const s = await ag.sendPage(pg, ct.value.trim()); if (s.ok) { st.textContent = t(A.sent); ta.readOnly = true; } else { st.textContent = s.text || t(A.failed); sendB.disabled = false; } } }, t(A.sendPage));
        list.append(h('div.page', {}, h('small', { text: t(A.pageHint) }), ta, ct, h('div.row', {}, sendB, st))); down(); } }, t(A.page)); return b; };
    const letterLink = () => h('button.link', { type: 'button', onclick: () => T.letter(3) }, t(A.write));
    const redraw = () => { for (const m of log) line(m.who, m.text, { care: m.care }); };
    const form = h('form.in', { onsubmit: async e => { e.preventDefault(); const text = box.value.trim(); if (!text || busy) return; busy = true; go.disabled = true; box.value = ''; left.textContent = '';
        line('me', text); log.push({ who: 'me', text }); const think = h('div.msg.ayu.think', {}, h('b', { text: t(A.who) }), h('p', {}, t(A.thinking), h('i'), h('i'), h('i'))); list.append(think); down();
        const r = await ag.send(text); think.remove(); busy = false; go.disabled = false;
        if (r.reason === 'wait') return;
        if (r.ok) { line('ayu', r.text, { care: r.care, extra: r.offerPage ? pageOffer() : null }); log.push({ who: 'ayu', text: r.text, care: r.care }); if (r.care) { sw.checked = false; sw.disabled = true; note.textContent = ag.words.care; } }
        else if (r.reason === 'long') { const rb = h('button.btn.line', { type: 'button', onclick: () => { ag.reset(); log.length = 0; list.replaceChildren(); sw.disabled = false; sw.checked = !!ag.share; note.textContent = ag.share ? ag.words.notice : ag.setShare(false); box.focus(); } }, t(A.again)); line('ayu', r.text, { extra: rb }); }
        else line('ayu', r.text, { extra: r.showMail && CONTACT.email ? h('div.row', {}, h('a.link', { href: 'mailto:' + CONTACT.email, text: CONTACT.email }), letterLink()) : ['off', 'busy', 'day'].includes(r.reason) ? letterLink() : null });
        if (!matchMedia('(pointer:coarse)').matches) box.focus(); } }, box, h('div.row', {}, left, go));
    box.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
    box.addEventListener('input', () => { const n = 600 - box.value.length; left.textContent = n <= 80 ? String(n) : ''; });
    const el = h('section.ask', { 'aria-label': t(A.title) }, h('header', {}, h('h2', { text: t(A.title) }), h('small', { text: ag.words.by })),
      h('label.sharebar', {}, sw, h('span.knob', { 'aria-hidden': 'true' }), note), list, form);
    redraw(); if (log.some(m => m.care)) { sw.checked = false; sw.disabled = true; note.textContent = ag.words.care; }
    ui.show(el, { cls: 'side askside', first: 'textarea', sticky: true, onClose: () => { ag.leave(); } }); setTimeout(down, 80); };
}
