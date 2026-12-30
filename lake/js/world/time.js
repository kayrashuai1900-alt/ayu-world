// 一个傍晚的十一刻。每走一站，天就往前走一点。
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
];

const P = KEYS.map(k => { const o = { n: k.n, az: k.az, el: k.el, fd: k.fd, star: k.star, aur: k.aur, lamp: k.lamp, exp: k.exp, moon: k.moon || 0 };
  const m = (c, s = 1) => C(c).multiplyScalar(s);
  o.sun = m(...k.sun); o.up = m(...k.up); o.hor = m(...k.hor); o.gnd = m(...k.gnd); o.glow = m(...k.glow);
  o.zen = C(k.zen); o.mid = C(k.mid); o.low = C(k.low); o.edge = C(k.edge); o.halo = m(...k.halo); o.fog = C(k.fog); o.fogSun = m(...k.fogSun);
  o.cl = C(k.cloud[0]); o.cd = C(k.cloud[1]); o.ca = k.cloud[2]; return o; });

export const S = {   // 天空自己要用的
  uZen: { value: C(0) }, uMid: { value: C(0) }, uLow: { value: C(0) }, uEdge: { value: C(0) }, uHalo: { value: C(0) },
  uCl: { value: C(0) }, uCd: { value: C(0) }, uCa: { value: 0 }, uStar: { value: 0 }, uAur: { value: 0 },
  uDisc: { value: new THREE.Vector3() }, uMoonDir: { value: dir(-52, 24) }, uMoon: { value: 0 },
};
export const now = { lamp: 1, exp: 1, star: 0, k: 0, name: 'road' };
const mix = (a, b, t) => a + (b - a) * t;
const tmpA = new THREE.Vector3(), moonDir = dir(-52, 24);

export function setTime(k) {
  k = Math.max(0, Math.min(P.length - 1, k)); const i = Math.min(P.length - 2, Math.floor(k)), t = k - i, a = P[i], b = P[i + 1];
  const L = (u, f) => u.value.copy(a[f]).lerp(b[f], t);
  L(U.uSunCol, 'sun'); L(U.uSkyUp, 'up'); L(U.uSkyHor, 'hor'); L(U.uGnd, 'gnd'); L(U.uGlow, 'glow'); L(U.uFogCol, 'fog'); L(U.uFogSun, 'fogSun');
  L(S.uZen, 'zen'); L(S.uMid, 'mid'); L(S.uLow, 'low'); L(S.uEdge, 'edge'); L(S.uHalo, 'halo'); L(S.uCl, 'cl'); L(S.uCd, 'cd');
  S.uCa.value = mix(a.ca, b.ca, t); S.uStar.value = mix(a.star, b.star, t); S.uAur.value = mix(a.aur, b.aur, t); U.uFogP.value.x = mix(a.fd, b.fd, t);
  const az = mix(a.az, b.az, t), el = mix(a.el, b.el, t);
  S.uDisc.value.copy(dir(az, el));
  // 天黑以后，照在地上的是月光，影子也换成月亮的
  const moon = mix(a.moon, b.moon, t); S.uMoon.value = moon;
  const useMoon = el < -4.4 && k > 6.3 && k < 9.45;
  if (k > 9) {                                   // 从月亮换到早上的太阳，中间有一段谁都不亮
    const s = (x, y) => { const q = Math.max(0, Math.min(1, (k - x) / (y - x))); return q * q * (3 - 2 * q); };
    U.uSunCol.value.copy(P[9].sun).multiplyScalar(1 - s(9, 9.4));
    if (k > 9.45) U.uSunCol.value.copy(P[10].sun).multiplyScalar(s(9.5, 10));
  }
  if (useMoon) U.uSunDir.value.copy(moonDir); else U.uSunDir.value.copy(dir(az, Math.max(el, .8)));
  now.lamp = mix(a.lamp, b.lamp, t); now.exp = mix(a.exp, b.exp, t); now.star = S.uStar.value; now.k = k; now.name = P[Math.round(k)].n; now.el = el; now.night = useMoon;
}
