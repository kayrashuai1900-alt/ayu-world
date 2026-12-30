// 小工具：造元素、记住来客做过什么
export const h = (tag, a = {}, ...kids) => {
  const [name, ...cls] = tag.split('.'); const e = document.createElement(name || 'div'); if (cls.length) e.className = cls.join(' ');
  for (const k in a) { const v = a[k]; if (v == null || v === false) continue;
    if (k === 'html') e.innerHTML = v; else if (k === 'text') e.textContent = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style' && typeof v === 'object') { for (const n in v) n.startsWith('--') ? e.style.setProperty(n, v[n]) : (e.style[n] = v[n]); } else e.setAttribute(k, v === true ? '' : v); }
  for (const c of kids.flat(9)) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c));
  return e;
};
export const $ = (s, r = document) => r.querySelector(s);
export const wait = ms => new Promise(r => setTimeout(r, ms));
export const svg = (d, { vb = '0 0 24 24', w = 22, fill = 'none', sw = 1.8 } = {}) => `<svg viewBox="${vb}" width="${w}" height="${w}" fill="${fill}" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

// 存在来客自己的浏览器里；存不了就只记在这一次
const KEY = 'ayu-lake-v1'; let mem = { seen: {}, fish: 0, visits: 0 };
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') mem = { ...mem, ...s, seen: { ...(s.seen || {}) } }; } catch (e) { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { } };
export const store = {
  get: k => mem[k], set(k, v) { mem[k] = v; save(); },
  seen: k => !!mem.seen[k], see(k) { if (!mem.seen[k]) { mem.seen[k] = Date.now(); save(); } },
  lastSeen() { let b = null, t = 0; for (const k in mem.seen) if (mem.seen[k] > t) { t = mem.seen[k]; b = k; } return b; },
};

export async function copyText(s) {
  try { await navigator.clipboard.writeText(s); return true; } catch (e) { }
  try { const a = h('textarea', { style: { position: 'fixed', opacity: 0 } }); a.value = s; document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; } catch (e) { return false; }
}
// 把一块矩形贴到屏幕上的四个点（左上、右上、右下、左下），给幕布上的影片用
export function quadMatrix(w, h, q) {
  const A = [], b = []; const src = [[0, 0], [w, 0], [w, h], [0, h]];
  for (let i = 0; i < 4; i++) { const [x, y] = src[i], [u, v] = q[i]; A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u); A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v); }
  for (let i = 0; i < 8; i++) { let p = i; for (let r = i + 1; r < 8; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r; [A[i], A[p]] = [A[p], A[i]]; [b[i], b[p]] = [b[p], b[i]]; const d = A[i][i]; if (Math.abs(d) < 1e-12) return null;
    for (let r = 0; r < 8; r++) if (r !== i) { const f = A[r][i] / d; for (let c = i; c < 8; c++) A[r][c] -= f * A[i][c]; b[r] -= f * b[i]; } }
  const m = b.map((v, i) => v / A[i][i]);
  return `matrix3d(${m[0]},${m[3]},0,${m[6]},${m[1]},${m[4]},0,${m[7]},0,0,1,0,${m[2]},${m[5]},0,1)`;
}
