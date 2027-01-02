// 左上角的钟：平时只有「冬 ｜ 01:36」，钟点是来客自己的（浏览器所在的时区，24 小时制）。阿鱼 2027-01-01 定的，别再往外加字。
// 点开才是面板：春夏秋冬、年月日、时间、倍速、时区、地图。滚轮用鼠标滚或上下拖，手机上用手指拨。
import { h, $ } from './dom.js';
import * as C from '../content.js';
const { t } = C;

const RH = 32;                                                             // 滚轮一格多高
// 一个滚轮。text(k)：往后数第 k 格写什么（没有就回 null）；step(n)：拨过去 n 格
function roller(name, cls, { text, step }) {
  const rows = [-2, -1, 0, 1, 2].map(() => h('i')), el = h('div.roll' + cls, { role: 'spinbutton', tabindex: 0, 'aria-label': name }, rows);
  let f = 0, vel = 0, hold = 0, drag = null, seen = null, seenAt = 0;
  const can = n => text(n) != null;
  const draw = () => { rows.forEach((r, i) => { const k = i - 2, a = Math.abs(k - f), s = text(k) ?? ''; if (r.textContent !== s) r.textContent = s; r.style.transform = `translateY(${((k - f) * RH).toFixed(1)}px) scale(${(1 - Math.min(a, 2) * .1).toFixed(3)})`; r.style.opacity = Math.max(0, 1 - a * .46).toFixed(2); });
    const now = rows[2].textContent; if (now !== seen) { seen = now; el.setAttribute('aria-valuetext', now); el.setAttribute('aria-valuenow', parseInt(now) || 0); } };
  const go = n => { const d = Math.sign(n); for (let i = 0; i < Math.abs(n); i++) { if (!can(d)) return false; step(d); } return true; };
  const nudge = n => { if (!n || !go(n)) return; f = Math.max(-1.5, Math.min(1.5, f - n)); vel = 0; draw(); };
  const roll = x => { f += x; while (f > .5) { if (!can(1)) { f = .5; vel = 0; break; } f -= 1; step(1); } while (f < -.5) { if (!can(-1)) { f = -.5; vel = 0; break; } f += 1; step(-1); } draw(); };
  el.addEventListener('wheel', e => { e.preventDefault(); e.stopPropagation(); const px = e.deltaMode === 1 ? e.deltaY * 34 : e.deltaMode === 2 ? e.deltaY * 300 : e.deltaY; if (Math.abs(px) >= 60) nudge(Math.sign(px)); else { hold = .14; roll(px / 30); } }, { passive: false });   // 鼠标滚一下走一格；触控板跟着手走
  el.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); el.focus({ preventScroll: true }); el.setPointerCapture(e.pointerId); drag = { y: e.clientY, y0: e.clientY, t: performance.now(), v: 0, far: 0 }; vel = 0; });
  el.addEventListener('pointermove', e => { if (!drag) return; const n = performance.now(), dy = e.clientY - drag.y, dt = Math.max(8, n - drag.t); drag.y = e.clientY; drag.t = n; drag.far = Math.max(drag.far, Math.abs(e.clientY - drag.y0)); drag.v += (-dy / RH / dt * 1000 - drag.v) * .5; roll(-dy / RH); });
  const up = e => { if (!drag) return; const d = drag; drag = null; if (d.far < 5) { if (e.type === 'pointerup') nudge(Math.max(-2, Math.min(2, Math.round((e.clientY - el.getBoundingClientRect().top) / RH - 1.5)))); } else if (performance.now() - d.t < 90 && Math.abs(d.v) > 3) vel = Math.max(-26, Math.min(26, d.v)); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('keydown', e => { const n = { ArrowUp: 1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[e.key]; if (n) { e.preventDefault(); e.stopPropagation(); nudge(n); } else if (e.key !== 'Escape' && e.key !== 'Tab') e.stopPropagation(); });
  el.tick = dt => { if (vel) { roll(vel * dt); vel *= Math.exp(-dt * 3.6); if (Math.abs(vel) < 1.2) vel = 0; } else if (hold > 0) hold -= dt; else if (!drag && f) { f *= Math.exp(-dt * 13); if (Math.abs(f) < .004) f = 0; } draw(); };
  draw(); return el;
}

export function makeTimeCtl(E, ui) {
  const K = C.TIME, btn = $('#time'), pad = n => String(n).padStart(2, '0');
  const en = () => C.getLang() === 'en', MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  // 写着的那个时间：没拨过，是来客自己的钟；拨过，是湖边的钟
  const shown = () => E.clock.own ? E.goal() : new Date(), hm = d => pad(d.getHours()) + ':' + pad(d.getMinutes()), cur = () => E.turn ? E.turn.to : E.season();
  // 往前往后数 n 个单位，跨月跨年都接得上（1 月 31 日往后一个月是 2 月的最后一天）
  const add = (d, u, n) => { const x = new Date(d); if (u === 'min') x.setMinutes(x.getMinutes() + n); else if (u === 'h') x.setHours(x.getHours() + n); else if (u === 'd') x.setDate(x.getDate() + n); else { const day = x.getDate(); x.setDate(1); x.setMonth(x.getMonth() + (u === 'y' ? 12 * n : n)); x.setDate(Math.min(day, new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate())); } return x; };
  const WORD = { y: d => en() ? String(d.getFullYear()) : d.getFullYear() + '年', m: d => en() ? MON[d.getMonth()] : d.getMonth() + 1 + '月', d: d => en() ? String(d.getDate()) : d.getDate() + '日', h: d => en() ? pad(d.getHours()) : pad(d.getHours()) + '点', min: d => en() ? pad(d.getMinutes()) : pad(d.getMinutes()) + '分' };
  const zone = () => { const d = new Date(), o = -d.getTimezoneOffset(), a = Math.abs(o), g = 'GMT' + (o < 0 ? '-' : '+') + Math.floor(a / 60) + (a % 60 ? ':' + pad(a % 60) : ''); let n = ''; try { n = new Intl.DateTimeFormat(en() ? 'en' : 'zh-CN', { timeZoneName: 'long' }).formatToParts(d).find(p => p.type === 'timeZoneName')?.value || ''; } catch (e) { } return !n || /GMT|UTC/.test(n) ? g : n + (en() ? ', ' : '，') + g; };

  const word = h('b'), clk = h('span'); btn.replaceChildren(word, h('i', { 'aria-hidden': 'true' }), clk);
  let panel = null, parts = null, said = '';
  const put = (el, s) => { if (el.textContent !== s) el.textContent = s; };
  const paint = () => {
    const CK = E.clock, i = cur(); put(word, t(C.HOME.seasons[i])); put(clk, hm(shown())); btn.classList.toggle('own', !!CK.own);
    const s = t(K.title) + (en() ? ': ' : '：') + word.textContent + ' ' + clk.textContent; if (s !== said) { said = s; btn.setAttribute('aria-label', s); }
    if (!panel) return; parts.chips.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', String(k === i)); }); parts.again.hidden = !CK.own;
    const n = CK.mode === 'year' ? t(K.holdNote).replace('{t}', hm(shown())) : E.arrival ? t(K.arrive) : ''; put(parts.note, n); parts.note.hidden = !n;
  };
  const close = () => { if (!panel) return; panel.remove(); panel = null; parts = null; btn.setAttribute('aria-expanded', 'false'); };
  const open = () => {
    const wheel = (u, name) => roller(t(name), '.' + u, { text: k => WORD[u](k ? add(shown(), u, k) : shown()), step: n => { E.setTime({ ms: add(shown(), u, n).getTime(), glide: u === 'h' || u === 'min' }); } });
    const at = () => Math.max(0, K.rates.findIndex(([m]) => m === E.clock.mode)), rate = roller(t(K.speed), '.rate', { text: k => K.rates[at() + k] ? t(K.rates[at() + k][1]) : null, step: n => E.setTime({ mode: K.rates[at() + n][0] }) });
    const rolls = [wheel('y', K.year), wheel('m', K.month), wheel('d', K.day), wheel('h', K.hour), wheel('min', K.minute), rate], note = h('p.note', { 'aria-live': 'polite', hidden: true });
    const group = (name, list) => h('div.group', { role: 'group', 'aria-label': t(name) }, h('b', { text: t(name) }), h('div.rolls', {}, list));
    const chips = C.HOME.seasons.map((n, i) => h('button', { type: 'button', onclick: () => { E.setSeason(i); paint(); } }, t(n))), again = h('button.again', { type: 'button', hidden: true, onclick: () => E.setTime({ real: true }) }, t(K.now));
    panel = h('section', { id: 'timep', role: 'dialog', 'aria-label': t(K.title) }, h('div.seas', { role: 'group', 'aria-label': t(K.season) }, chips, again),
      h('div.groups', {}, group(K.date, en() ? [rolls[1], rolls[2], rolls[0]] : rolls.slice(0, 3)), group(K.clock, rolls.slice(3, 5)), group(K.speed, [rate])), note,
      h('div.last', {}, h('p.zone', { text: t(K.zone) + zone() }), h('button.map', { type: 'button', onclick: () => { close(); ui.handlers.map?.(); } }, t(K.map))));
    parts = { rolls, note, chips, again }; for (const n of ['wheel', 'touchstart', 'touchend']) panel.addEventListener(n, e => { e.stopPropagation(); if (n === 'wheel') e.preventDefault(); }, { passive: n !== 'wheel' });
    document.body.append(panel); btn.setAttribute('aria-expanded', 'true'); paint();
  };
  btn.onclick = () => (panel ? close() : open()); btn.setAttribute('aria-expanded', 'false');
  addEventListener('keydown', e => { if (e.key === 'Escape' && panel) { close(); btn.focus(); } });
  addEventListener('pointerdown', e => { if (panel && !panel.contains(e.target) && !btn.contains(e.target)) close(); });
  E.on('time', paint); E.on('season', paint); E.on('leave', close);
  let acc = 0; E.on('frame', dt => { if (panel) for (const r of parts.rolls) r.tick(dt); acc += dt; if (acc > (E.clock.own && E.clock.mode !== 'real' ? .12 : 1)) { acc = 0; paint(); } });
  paint();
  return { open, close, paint, relabel: () => { close(); paint(); }, get panel() { return panel; } };
}
