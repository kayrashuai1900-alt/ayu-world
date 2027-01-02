// 天色跟着钟走。傍晚到天亮的十一刻是最早调好的，白天两刻是后来补的；一年四季日出日落的钟点不同，用的是同一套颜色。
import * as THREE from '../../vendor/three.module.js';
import { U } from './glsl.js';

const C = h => new THREE.Color(h);          // sRGB 写法，内部转成线性
const dir = (az, el) => { const a = az * Math.PI / 180, e = el * Math.PI / 180;
  return new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)); };

// az 方位角（0 正北，360-22 是西北偏北），el 太阳高度，sun 直射光，up/hor/gnd 天光，glow 太阳那侧的余光
export const KEYS = [
  { n: 'road',   clock: '18:40', az: -30, el: 13,  sun: ['#ffc485', 4.6], up: ['#86a8d0', .80], hor: ['#c9b9b0', .58], gnd: ['#5c5836', .36], glow: ['#ffb067', .50],
    zen: '#5f93c4', mid: '#a8c8da', low: '#f1dcb6', edge: '#ffe2ad', halo: ['#ffc071', 1.0], fog: '#b4b5c8', fogSun: ['#ffd49c', 1.25], fd: .00046, cloud: ['#fff1d8', '#b7a9b4', .55], star: 0, aur: 0, lamp: .75, exp: 1.0 },
  { n: 'cross',  clock: '19:00', az: -28, el: 11,  sun: ['#ffc07a', 3.5], up: ['#8dacce', .92], hor: ['#e4cab0', .80], gnd: ['#6d6240', .42], glow: ['#ffa95e', .60],
    zen: '#5d8fc2', mid: '#a9c5d8', low: '#f4d8ae', edge: '#ffdba0', halo: ['#ffb766', 1.0], fog: '#dccab9', fogSun: ['#ffd190', 1.2], fd: .00076, cloud: ['#ffeccb', '#b3a2b2', .55], star: 0, aur: 0, lamp: .8, exp: 1.0 },
  { n: 'yard',   clock: '19:25', az: -26, el: 8.5, sun: ['#ffb163', 3.5], up: ['#8aa6cb', .88], hor: ['#e6c3aa', .78], gnd: ['#6b5b3e', .40], glow: ['#ff9c52', .66],
    zen: '#5a89bf', mid: '#aabfd6', low: '#f7cfa6', edge: '#ffcf8e', halo: ['#ffa956', 1.05], fog: '#dfc3b2', fogSun: ['#ffc37d', 1.25], fd: .0008, cloud: ['#ffe2ba', '#ab98b2', .58], star: 0, aur: 0, lamp: .9, exp: 1.02 },
  { n: 'porch',  clock: '19:50', az: -24.5, el: 6.5, sun: ['#ffa253', 3.4], up: ['#879fc8', .84], hor: ['#e8bba6', .76], gnd: ['#67543c', .38], glow: ['#ff9148', .70],
    zen: '#5782bb', mid: '#a9b8d4', low: '#f9c59d', edge: '#ffc27e', halo: ['#ff9c49', 1.1], fog: '#e0baac', fogSun: ['#ffb56c', 1.3], fd: .00084, cloud: ['#ffd6a6', '#a48fb0', .60], star: 0, aur: 0, lamp: 1, exp: 1.04 },
  { n: 'desk',   clock: '20:10', az: -23, el: 4.6, sun: ['#ff9447', 3.1], up: ['#8297c4', .80], hor: ['#e8b0a2', .74], gnd: ['#5f4c3a', .36], glow: ['#ff8440', .74],
    zen: '#527ab6', mid: '#a6afd1', low: '#fab994', edge: '#ffb36c', halo: ['#ff8d3e', 1.15], fog: '#dfafa8', fogSun: ['#ffa65e', 1.35], fd: .00088, cloud: ['#ffc896', '#9a86ad', .62], star: 0, aur: 0, lamp: 1.1, exp: 1.08 },
  { n: 'dock',   clock: '20:35', az: -21, el: 1.7, sun: ['#ff7a35', 2.4], up: ['#788bbd', .72], hor: ['#e59d9b', .70], gnd: ['#524338', .32], glow: ['#ff7436', .74],
    zen: '#4668a6', mid: '#9c9cc6', low: '#f9a486', edge: '#ff9a55', halo: ['#ff7b30', 1.3], fog: '#d79c9f', fogSun: ['#ff9350', 1.45], fd: .00094, cloud: ['#ffae7c', '#8c78a6', .66], star: 0, aur: 0, lamp: 1.3, exp: 1.12 },
  { n: 'town',   clock: '21:05', az: -18, el: -3.2, sun: ['#ff7a4a', 0], up: ['#6479b2', .78], hor: ['#c98aa0', .66], gnd: ['#3d3a48', .34], glow: ['#ff7f5a', .42],
    zen: '#2f4d8c', mid: '#7f82ba', low: '#e6958f', edge: '#ff9d6a', halo: ['#ff7a45', .75], fog: '#a88ba8', fogSun: ['#ff9a74', 1.0], fd: .001, cloud: ['#f39a8a', '#6d689c', .66], star: .12, aur: 0, lamp: 2.0, exp: 1.25 },
  { n: 'games',  clock: '21:30', az: -15, el: -6, sun: ['#8fa6e0', .10], up: ['#5069ab', .74], hor: ['#8a78a8', .60], gnd: ['#2d3047', .36], glow: ['#e67a78', .26],
    zen: '#213a78', mid: '#5767a8', low: '#b27d9c', edge: '#e88f84', halo: ['#e87860', .40], fog: '#6f6b9c', fogSun: ['#d08a94', .8], fd: .001, cloud: ['#b97f98', '#4c5490', .60], star: .45, aur: 0, lamp: 2.6, exp: 1.38 },
  { n: 'cinema', clock: '22:10', az: -10, el: -10, sun: ['#a9bff2', .36], up: ['#4059a0', .66], hor: ['#5a639e', .56], gnd: ['#20263f', .40], glow: ['#7c6ea8', .14],
    zen: '#15295c', mid: '#33488a', low: '#66699f', edge: '#8d80a6', halo: ['#8a7bb0', .22], fog: '#454f86', fogSun: ['#7376a8', .7], fd: .00096, cloud: ['#5f6298', '#303c74', .50], star: .85, aur: .12, lamp: 3.0, exp: 1.5, moon: 1 },
  { n: 'dinner', clock: '23:00', az: 0, el: -14, sun: ['#aac3f5', .44], up: ['#3c58a0', .64], hor: ['#41589a', .54], gnd: ['#1b2440', .42], glow: ['#3f8f94', .16],
    zen: '#0f2250', mid: '#24407c', low: '#3f5a92', edge: '#5b719f', halo: ['#5d7fb0', .16], fog: '#34467e', fogSun: ['#4f7a9a', .7], fd: .0009, cloud: ['#4a5c94', '#263468', .30], star: 1, aur: 1, lamp: 3.2, exp: 1.58, moon: 1 },
  { n: 'dawn',   clock: '05:50', az: 46, el: 5.2, sun: ['#ffb98a', 3.1], up: ['#93a9d2', .92], hor: ['#f0c4bd', .80], gnd: ['#6b5b4c', .42], glow: ['#ffa98a', .62],
    zen: '#6f9ad0', mid: '#b9c6e2', low: '#ffd3c0', edge: '#ffdcb4', halo: ['#ffb184', 1.1], fog: '#e8ccc8', fogSun: ['#ffcfa6', 1.2], fd: .0011, cloud: ['#ffe0cf', '#b5a8c4', .60], star: 0, aur: 0, lamp: .9, exp: 1.04 },
  { n: 'day',    clock: '12:00', az: 6, el: 31, sun: ['#fff0da', 4.5], up: ['#8db2de', .96], hor: ['#cfdae6', .72], gnd: ['#666a48', .42], glow: ['#ffe4bc', .22],
    zen: '#4c8cd0', mid: '#9ac4e6', low: '#dce9f0', edge: '#fff2da', halo: ['#ffe9c6', .8], fog: '#c6d6e4', fogSun: ['#fff1d6', 1.1], fd: .0004, cloud: ['#ffffff', '#b7c3d2', .5], star: 0, aur: 0, lamp: .55, exp: .96 },
  { n: 'lowday', clock: '13:00', az: 8, el: 9.5, sun: ['#ffd8a6', 4.3], up: ['#8eb0d8', .92], hor: ['#dccdc2', .70], gnd: ['#66604c', .40], glow: ['#ffc98a', .42],
    zen: '#5c95cc', mid: '#adcae0', low: '#f3e3c6', edge: '#ffe8bf', halo: ['#ffcf8e', 1.0], fog: '#ced0da', fogSun: ['#ffdcb0', 1.2], fd: .0005, cloud: ['#fff6e6', '#b9b3c2', .55], star: 0, aur: 0, lamp: .7, exp: 1.0 },
];

const P = KEYS.map(k => { const o = { n: k.n, az: k.az, el: k.el, fd: k.fd, star: k.star, aur: k.aur, lamp: k.lamp, exp: k.exp, moon: k.moon || 0 };
  const m = (c, s = 1) => C(c).multiplyScalar(s);
  o.sun = m(...k.sun); o.up = m(...k.up); o.hor = m(...k.hor); o.gnd = m(...k.gnd); o.glow = m(...k.glow);
  o.zen = C(k.zen); o.mid = C(k.mid); o.low = C(k.low); o.edge = C(k.edge); o.halo = m(...k.halo); o.fog = C(k.fog); o.fogSun = m(...k.fogSun);
  o.cl = C(k.cloud[0]); o.cd = C(k.cloud[1]); o.ca = k.cloud[2]; return o; });
const PN = Object.fromEntries(P.map(p => [p.n, p]));

export const S = {   // 天空自己要用的
  uZen: { value: C(0) }, uMid: { value: C(0) }, uLow: { value: C(0) }, uEdge: { value: C(0) }, uHalo: { value: C(0) },
  uCl: { value: C(0) }, uCd: { value: C(0) }, uCa: { value: 0 }, uStar: { value: 0 }, uAur: { value: 0 }, uOver: { value: 0 },
  uDisc: { value: new THREE.Vector3() }, uMoonDir: { value: dir(-52, 24) }, uMoon: { value: 0 },
};
// 四季（北半球）：日出、日落的钟点，草木的颜色，地上有没有雪。这里纬度高：夏天夜里不全黑，冬天白天很短。
export const SEASONS = [
  { n: 'spring', rise: 6.3, set: 19.3, veg: [1.0, 1.10, .86], bloom: [1, 0], snow: 0, wind: 1 },
  { n: 'summer', rise: 3.7, set: 23.1, veg: [1, 1, 1], bloom: [0, 1], snow: 0, wind: .9 },
  { n: 'autumn', rise: 7.3, set: 18.1, veg: [1.42, .94, .50], bloom: [0, 0], snow: 0, wind: 1.25 },
  { n: 'winter', rise: 10.5, set: 15.9, veg: [.92, .90, .84], bloom: [0, 0], snow: 1, wind: .8 },
];
export const seasonOf = d => [3, 3, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3][d.getMonth()];
const EVE = [['road', -1.9], ['cross', -1.55], ['yard', -1.2], ['porch', -.85], ['desk', -.55], ['dock', -.2], ['town', .35], ['games', .85], ['cinema', 1.6], ['dinner', 2.7]];
const tracks = SEASONS.map((se, si) => { const T = [], lim = se.rise + 24 - 1.9;
  for (const [n, d] of EVE) if (se.set + d < lim) T.push({ h: se.set + d, p: PN[n] });
  const deep = T[T.length - 1].p; T.push({ h: se.rise + 24 - 1.7, p: deep }, { h: se.rise + 24 - .3, p: PN.dawn });
  const d0 = se.rise + 2.4, d1 = se.set - 3.2, dk = si === 3 ? PN.lowday : PN.day;
  // 春夏秋的白天，太阳从东边升起，中午到南边，下午转到西边，傍晚才落到湖那一头；冬天白天太短，太阳只在湖上低低地过
  if (d1 > d0) T.push({ h: d0, p: dk, az: 100, el: 22 }, { h: (d0 + d1) / 2, p: dk, az: 180, el: si === 1 ? 46 : 34 }, { h: d1, p: dk, az: 262, el: 24 }); else T.push({ h: (se.rise + se.set) / 2 + .2, p: dk });
  T.forEach(e => { e.h = ((e.h % 24) + 24) % 24; }); T.sort((a, b) => a.h - b.h); return T; });

export const now = { lamp: 1, exp: 1, star: 0, dark: 0, h: 19, season: 3, snow: 0, name: 'road', wx: { cloud: 0, rain: 0, fog: 0 } };
const mix = (a, b, t) => a + (b - a) * t, sat = x => Math.max(0, Math.min(1, x)), ss = (x, y, k) => { const q = sat((k - x) / (y - x)); return q * q * (3 - 2 * q); };
const moonDir = dir(-52, 24), grey = new THREE.Color(), tmpC = new THREE.Color();
const dull = (c, k, d = 1) => { const l = c.r * .3 + c.g * .5 + c.b * .2; grey.setRGB(l * .96, l * .99, l * 1.05); c.lerp(grey, k).multiplyScalar(d); };

// h：几点（0 到 24），si：哪一季，wx：天气 { cloud 云, rain 雨或雪, fog 雾 }，都是 0 到 1
export function setClock(h, si = 3, wx = now.wx) {
  const T = tracks[si], se = SEASONS[si]; h = ((h % 24) + 24) % 24; let j = T.findIndex(e => e.h > h); if (j < 0) j = 0; const B = T[j], A = T[(j + T.length - 1) % T.length];
  const span = ((B.h - A.h) + 24) % 24 || 24, t = span > 0 ? sat((((h - A.h) + 24) % 24) / span) : 0, a = A.p, b = B.p;
  const L = (u, f) => u.value.copy(a[f]).lerp(b[f], t);
  L(U.uSunCol, 'sun'); L(U.uSkyUp, 'up'); L(U.uSkyHor, 'hor'); L(U.uGnd, 'gnd'); L(U.uGlow, 'glow'); L(U.uFogCol, 'fog'); L(U.uFogSun, 'fogSun');
  L(S.uZen, 'zen'); L(S.uMid, 'mid'); L(S.uLow, 'low'); L(S.uEdge, 'edge'); L(S.uHalo, 'halo'); L(S.uCl, 'cl'); L(S.uCd, 'cd');
  let ca = mix(a.ca, b.ca, t), star = mix(a.star, b.star, t), aur = mix(a.aur, b.aur, t), fd = mix(a.fd, b.fd, t), exp = mix(a.exp, b.exp, t);
  const aA = A.az ?? a.az, aB = B.az ?? b.az, az = aA + ((((aB - aA) % 360) + 540) % 360 - 180) * t, el = mix(A.el ?? a.el, B.el ?? b.el, t); S.uDisc.value.copy(dir(az, el));      // 方位角走近的那一边
  // 天黑以后，照在地上的是月光，影子也换成月亮的
  S.uMoon.value = mix(a.moon, b.moon, t); let useMoon = el < -4.4;
  if (a.moon && b === PN.dawn) {                 // 从月亮换到早上的太阳，中间有一段谁都不亮
    U.uSunCol.value.copy(a.sun).multiplyScalar(1 - ss(0, .4, t)); useMoon = t < .45;
    if (t > .45) { U.uSunCol.value.copy(b.sun).multiplyScalar(ss(.5, 1, t)); S.uDisc.value.copy(dir(b.az, mix(-6, b.el, ss(.4, 1, t)))); }
  }
  if (useMoon) U.uSunDir.value.copy(moonDir); else U.uSunDir.value.copy(dir(az, Math.max(el, .8)));
  // 天气：云厚了，太阳弱下去，天灰下来；下雨下雪和起雾，远处就看不清
  const c = wx.cloud, r = wx.rain, f = wx.fog;
  if (c > 0 || r > 0 || f > 0) {
    U.uSunCol.value.multiplyScalar(1 - .82 * c); U.uGlow.value.multiplyScalar(1 - .7 * c); S.uHalo.value.multiplyScalar(1 - .85 * c);
    dull(U.uSkyUp.value, c * .7, 1 - .12 * c); dull(U.uSkyHor.value, c * .7, 1 - .1 * c); dull(S.uZen.value, c * .8, 1 - .3 * c); dull(S.uMid.value, c * .8, 1 - .22 * c); dull(S.uLow.value, c * .75, 1 - .15 * c); dull(S.uEdge.value, c * .8, 1 - .2 * c);
    dull(U.uFogCol.value, Math.max(c * .6, f * .5)); dull(U.uFogSun.value, Math.max(c * .8, f * .6), 1 - .3 * c); dull(S.uCl.value, c * .6, 1 - .18 * c);
    ca = mix(ca, .97, c); star *= 1 - c; aur *= 1 - c; fd *= 1 + 2.2 * r + .6 * c; fd += f * .011; exp *= 1 + .08 * c;
  }
  S.uCa.value = ca; S.uStar.value = star; S.uAur.value = aur; U.uFogP.value.x = fd;
  U.uSnow.value = se.snow; U.uVeg.value.set(...se.veg); U.uBloom.value.set(...se.bloom);
  now.lamp = mix(a.lamp, b.lamp, t) + .5 * c + .3 * f; now.exp = exp; now.star = star; now.dark = sat((mix(a.lamp, b.lamp, t) - .9) / 1.7); now.h = h; now.season = si; now.snow = se.snow; now.wind = se.wind * (1 + .6 * r);
  now.name = (t < .5 ? a : b).n; now.el = el; now.night = useMoon; now.wx = wx;
}

// 季节不是一格一格跳的：sf 是连续的（0 春 1 夏 2 秋 3 冬，各占一格，格子中间是这一季最地道的时候）。
// 两季之间那一段，把两边的天色各算一遍再掺起来，日出日落的钟点、雪、草木的颜色就跟着日子慢慢变。
const COLS = [[U, 'uSunCol'], [U, 'uSkyUp'], [U, 'uSkyHor'], [U, 'uGnd'], [U, 'uGlow'], [U, 'uFogCol'], [U, 'uFogSun'], [S, 'uZen'], [S, 'uMid'], [S, 'uLow'], [S, 'uEdge'], [S, 'uHalo'], [S, 'uCl'], [S, 'uCd']];
const NUMS = [[S, 'uCa'], [S, 'uStar'], [S, 'uAur'], [S, 'uMoon']], NOW = ['lamp', 'exp', 'star', 'dark', 'snow', 'wind', 'el'];
const keep = { c: COLS.map(() => new THREE.Color()), n: [], disc: new THREE.Vector3(), sun: new THREE.Vector3(), fd: 0, now: {}, veg: new THREE.Vector3() };
export function seasonMix(sf) { const p = (((sf - .5) % 4) + 4) % 4, a = Math.floor(p), f = ss(.3, .7, p - a); return [a, (a + 1) % 4, f]; }
export function setClockF(h, sf, wx = now.wx) {
  const [a, b, f] = seasonMix(sf);
  if (f <= 0 || f >= 1) { const si = f <= 0 ? a : b; setClock(h, si, wx); now.veg = SEASONS[si].veg; return; }
  setClock(h, a, wx);
  COLS.forEach(([o, k], i) => keep.c[i].copy(o[k].value)); NUMS.forEach(([o, k], i) => { keep.n[i] = o[k].value; }); keep.disc.copy(S.uDisc.value); keep.sun.copy(U.uSunDir.value); keep.fd = U.uFogP.value.x; NOW.forEach(k => { keep.now[k] = now[k]; }); const nightA = now.night, nameA = now.name;
  setClock(h, b, wx);
  COLS.forEach(([o, k], i) => o[k].value.lerpColors(keep.c[i], o[k].value, f)); NUMS.forEach(([o, k], i) => { o[k].value = mix(keep.n[i], o[k].value, f); });
  S.uDisc.value.lerpVectors(keep.disc, S.uDisc.value, f).normalize(); U.uSunDir.value.lerpVectors(keep.sun, U.uSunDir.value, f).normalize(); U.uFogP.value.x = mix(keep.fd, U.uFogP.value.x, f);
  NOW.forEach(k => { now[k] = mix(keep.now[k], now[k], f); }); if (f < .5) { now.night = nightA; now.name = nameA; }
  const va = SEASONS[a].veg, vb = SEASONS[b].veg; now.veg = [mix(va[0], vb[0], f), mix(va[1], vb[1], f), mix(va[2], vb[2], f)]; now.season = f < .5 ? a : b;
  U.uSnow.value = now.snow; U.uVeg.value.set(...now.veg); const ba = SEASONS[a].bloom, bb = SEASONS[b].bloom; U.uBloom.value.set(mix(ba[0], bb[0], f), mix(ba[1], bb[1], f));
}
// 一年里的第几天换成连续的季节：三月一日开春
export function seasonAt(d) { const y0 = Date.UTC(d.getFullYear(), 0, 1), y1 = Date.UTC(d.getFullYear() + 1, 0, 1), y = (Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) + (d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds()) * 1000 - y0) / (y1 - y0); return (((y - 59 / 365) * 4) % 4 + 4) % 4; }
