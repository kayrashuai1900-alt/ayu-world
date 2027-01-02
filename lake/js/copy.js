// 文案覆盖：站上每一句话都能在 edit.html 里改。改动存成 copy.json（路径 → 新的字），打开网站时先套上再画。
import * as C from './content.js';
import { STORY } from './story.js';
import { tidy, sortNews } from './news-to.js';
const SKIP = /^(id|k|img|file|clock|code|duration|cover|src|url|imgs|then|lang|langLabel)$/, PATHY = /^(img|tools|https?:)\//;
export const roots = () => { const r = {}; for (const k in C) if (C[k] && typeof C[k] === 'object') r[k] = C[k]; r.STORY = STORY; r.FILMS = window.AyuFilmNotes || []; return r; };
const isPair = v => Array.isArray(v) && v.length === 2 && typeof v[0] === 'string' && typeof v[1] === 'string' && !PATHY.test(v[0]);

// 列出所有能改的句子：{ path, kind: 'pair' 中英一对 | 'duo' 歌名和歌手 | 'text' 只有一种语言, value }
export function listCopy() { const out = [], seen = new Set();
  const walk = (v, path) => { if (v == null) return;
    if (isPair(v)) { if (!seen.has(v)) { seen.add(v); out.push({ path, kind: path.startsWith('SONGS.list') ? 'duo' : 'pair', value: [...v] }); } return; }
    if (typeof v === 'string') { if (!PATHY.test(v) && v.trim()) out.push({ path, kind: 'text', value: v }); return; }
    if (typeof v !== 'object' || seen.has(v)) return; seen.add(v);
    for (const k of Object.keys(v)) { if (!Array.isArray(v) && SKIP.test(k)) continue; walk(v[k], path + '.' + k); } };
  const R = roots(); for (const k in R) walk(R[k], k); return out; }

// 把改动套上去。一对中英是同一个数组，原地改，所以别处引用到的也一起变
export function applyCopy(map) { if (!map || typeof map !== 'object') return 0; const R = roots(); let n = 0;
  for (const path in map) { const keys = path.split('.'), val = map[path]; let o = R[keys[0]], i = 1; for (; o != null && i < keys.length - 1; i++) o = o[keys[i]]; if (o == null || keys.length < 2) continue; const k = keys[keys.length - 1], cur = o[k];
    if (Array.isArray(cur) && Array.isArray(val) && val.length === 2 && val.every(s => typeof s === 'string')) { cur[0] = val[0]; cur[1] = val[1]; n++; } else if (typeof cur === 'string' && typeof val === 'string') { o[k] = val; n++; } }
  return n; }

// 更新提示也在同一个文件里：copy.json 的 news。写得不全的那条直接跳过
export const news = { list: [] };
const takeNews = m => { if (m && Array.isArray(m.news)) news.list = sortNews(m.news.map(tidy).filter(Boolean)); };
export const fullFont = () => { if (!fullFont.on) { fullFont.on = true; document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'font/full/result.css' })); } };   // 新写的字可能不在精简过的手写字体里，这时才去取完整的那套

// 打开网站时：先取线上的 copy.json；地址带 ?preview=1 时，再套上编辑页存在这台电脑里的草稿
export async function loadCopy(q = {}) { let n = 0;
  try { const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 2500), r = await fetch(new URL('../copy.json', import.meta.url), { cache: 'no-cache', signal: ctl.signal }); clearTimeout(tm); if (r.ok) { const m = await r.json(); n += applyCopy(m); takeNews(m); } } catch (e) { }
  if (q.preview) try { const m = JSON.parse(localStorage.getItem('ayu-copy-preview') || '{}'); n += applyCopy(m); takeNews(m); } catch (e) { }
  if (n) fullFont();
  return n; }
