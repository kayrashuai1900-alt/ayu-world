// 桌上要看得清字的两样小东西：名片和工牌。用画布画好，贴在模型正面
import * as THREE from '../../vendor/three.module.js';
import { U, LIGHT } from './glsl.js';
import { ROOM } from './props.js';

export function drawCard(cv) {
  cv.width = 900; cv.height = 550; const c = cv.getContext('2d'); c.fillStyle = '#fdfaf2'; c.fillRect(0, 0, 900, 550);
  c.fillStyle = '#2b66d9'; c.font = '800 86px "Helvetica Neue", Arial, sans-serif'; c.textBaseline = 'alphabetic'; c.fillText('Trip.com', 62, 136);
  c.fillStyle = '#2b2622'; c.font = '500 104px Yozai, "PingFang SC", sans-serif'; c.fillText('阿鱼', 62, 332);
  c.fillStyle = '#5c5148'; c.font = '500 52px Yozai, "PingFang SC", sans-serif'; c.fillText('高级产品经理负责人', 64, 424);
  c.fillStyle = '#2b66d9'; c.fillRect(62, 476, 776, 7);
}
export function drawBadge(cv) {
  cv.width = 640; cv.height = 1000; const c = cv.getContext('2d'); c.fillStyle = '#fdfaf2'; c.fillRect(0, 0, 640, 1000);
  c.fillStyle = '#0d3b73'; c.fillRect(0, 0, 640, 230); c.fillStyle = '#fff'; c.font = '800 116px "Helvetica Neue", Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('HKUST', 320, 122);
  // 火鸟：两只扬起来的翅膀，每边五片火焰一样的羽毛，拖着长尾
  c.save(); c.translate(320, 560); const g = c.createLinearGradient(0, -230, 0, 190); g.addColorStop(0, '#f0a21c'); g.addColorStop(.42, '#e0471f'); g.addColorStop(1, '#b5162b'); c.fillStyle = g;
  const flame = (a, len, wd) => { c.save(); c.rotate(a); c.beginPath(); c.moveTo(-6, 0); c.bezierCurveTo(-wd, -len * .35, -wd * .55, -len * .75, wd * .35, -len); c.bezierCurveTo(wd * .2, -len * .66, wd * .95, -len * .38, 8, 0); c.closePath(); c.fill(); c.restore(); };
  for (const s of [-1, 1]) { c.save(); c.scale(s, 1); [[.30, 232, 34], [.62, 246, 40], [.94, 236, 42], [1.26, 206, 40], [1.56, 160, 34]].forEach(f => flame(...f)); c.restore(); }
  c.beginPath(); c.moveTo(0, -196); c.bezierCurveTo(40, -182, 40, -132, 22, -104); c.bezierCurveTo(58, -30, 44, 60, 0, 118); c.bezierCurveTo(-44, 60, -58, -30, -22, -104); c.bezierCurveTo(-40, -132, -40, -182, 0, -196); c.fill();
  for (const [x, l] of [[-46, 150], [0, 196], [46, 150]]) { c.beginPath(); c.moveTo(x * .25, 84); c.bezierCurveTo(x * .9 - 16, 130, x * 1.1 - 10, l - 22, x * 1.2, l); c.bezierCurveTo(x * 1.1 + 12, l - 26, x * .9 + 18, 126, x * .25 + 10, 84); c.fill(); }
  c.fillStyle = '#fdfaf2'; c.beginPath(); c.arc(9, -160, 7, 0, 7); c.fill(); c.restore();
  c.fillStyle = '#2b2622'; c.font = '500 104px Yozai, "PingFang SC", sans-serif'; c.fillText('阿鱼', 320, 878);
}
// 屋里的光是算好存在模型里的，这两片贴上去的纸拿不到，就按台灯边上的亮度给：暖的，开着主灯再亮一点，白天加一点天光
function print(draw, w, h, pos, rx) {
  const cv = document.createElement('canvas'); draw(cv); const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, ...ROOM, uMap: { value: tex } }, vertexShader: `centroid varying vec2 vU; centroid varying vec3 vP,vN; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: LIGHT + `uniform sampler2D uMap; uniform float uMainK; centroid varying vec2 vU; centroid varying vec3 vP,vN; void main(){ if(vP.y<uClip) discard; vec3 a=texture(uMap,vU).rgb; vec3 c=a*(vec3(1.,.80,.57)*(.44+.24*clamp(uMainK,0.,1.))+skyAmb(vec3(0.,.4,-.9))*.45); gl_FragColor=vec4(c,1.); }` });
  const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.position.set(...pos); me.rotation.x = rx; me.redraw = () => { draw(cv); tex.needsUpdate = true; }; return me;
}
// 工作台的两个屏。大屏：正在做的这个网站，左边代码，右边是这片湖；小屏：小克和 GPT 两个聊天窗口
const lineOf = (c, x, y, w, col, h = 9) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, h / 2); c.fill(); };
export function drawBig(cv, lake) {
  const W = cv.width = 1240, HH = cv.height = 740, c = cv.getContext('2d'); let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  c.fillStyle = '#20222b'; c.fillRect(0, 0, W, HH); c.fillStyle = '#2b2e39'; c.fillRect(0, 0, W, 34); ['#f0665c', '#f2bd4b', '#5fc266'].forEach((k, i) => { c.fillStyle = k; c.beginPath(); c.arc(22 + i * 24, 17, 7, 0, 7); c.fill(); });
  const K = ['#e6a06b', '#8fc7a4', '#7fb0e0', '#d8dbe6', '#c58fd0', '#6f7688'];
  for (let i = 0, y = 62; y < HH - 20; i++, y += 21) { lineOf(c, 18, y, 14, '#4a4f60', 7); if (rnd() < .1) continue; let x = 52 + 24 * [0, 1, 2, 2, 1, 2, 3, 2, 1, 0][i % 10]; const n = 2 + (rnd() * 4 | 0); for (let k = 0; k < n && x < 400; k++) { const w = 22 + rnd() * 92; lineOf(c, x, y, Math.min(w, 424 - x), K[(rnd() * K.length) | 0]); x += w + 10; } }
  c.fillStyle = 'rgba(127,176,224,.12)'; c.fillRect(44, 262, 392, 25);
  const X = 462, Y = 74, w = W - X - 26, h = Math.round(w * 9 / 16); c.fillStyle = '#efe9dd'; c.beginPath(); c.roundRect(X - 6, Y - 34, w + 12, h + 40, 12); c.fill();
  { const y0 = Y + h + 24, hh = HH - y0 - 22; c.fillStyle = '#161820'; c.beginPath(); c.roundRect(X - 6, y0, w + 12, hh, 12); c.fill(); for (let i = 0, y = y0 + 24; y < HH - 44; i++, y += 25) { c.strokeStyle = i === 5 ? '#e6a06b' : '#5fc266'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(X + 14, y + 1); c.lineTo(X + 19, y + 6); c.lineTo(X + 28, y - 5); c.stroke(); let x = X + 44; for (let k = 0; k < 2 + (i * 7 % 3); k++) { const ww = 60 + (i * 53 + k * 97) % 150; lineOf(c, x, y - 4, ww, k ? '#6f7688' : '#aeb6c8', 9); x += ww + 12; } } } lineOf(c, X + 150, Y - 23, w - 300, '#fffdf6', 14); c.save(); c.beginPath(); c.rect(X, Y, w, h); c.clip();
  if (lake) { const k = Math.max(w / lake.width, h / lake.height), iw = lake.width * k, ih = lake.height * k; c.drawImage(lake, X + (w - iw) / 2, Y + (h - ih) / 2, iw, ih); } else { const g = c.createLinearGradient(0, Y, 0, Y + h); g.addColorStop(0, '#2c4668'); g.addColorStop(1, '#8fa7c8'); c.fillStyle = g; c.fillRect(X, Y, w, h); }
  c.restore();
}
export function drawSmall(cv) {
  const W = cv.width = 1000, HH = cv.height = 680, c = cv.getContext('2d'); let r = 23; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647; c.fillStyle = '#3c3a44'; c.fillRect(0, 0, W, HH);
  const win = (x, bg, bar, me, you, ink, mark) => { c.fillStyle = bg; c.beginPath(); c.roundRect(x, 26, 466, 628, 16); c.fill(); c.fillStyle = bar; c.beginPath(); c.roundRect(x, 26, 466, 58, [16, 16, 0, 0]); c.fill(); mark(x + 34, 55); lineOf(c, x + 62, 50, 96, ink, 11);
    let y = 108; for (let i = 0; y < 560; i++) { const mine = i % 2 === 0, n = mine ? 1 + (rnd() * 2 | 0) : 2 + (rnd() * 3 | 0), hh = 22 + n * 24, w = mine ? 210 + rnd() * 90 : 320 + rnd() * 80, x0 = mine ? x + 446 - w : x + 20; if (y + hh > 578) break; c.fillStyle = mine ? me : you; c.beginPath(); c.roundRect(x0, y, w, hh, 14); c.fill();
      for (let k = 0; k < n; k++) lineOf(c, x0 + 16, y + 17 + k * 24, (w - 32) * (k === n - 1 ? .45 + rnd() * .4 : .86 + rnd() * .14), ink, 9); y += hh + 16; }
    c.fillStyle = you; c.beginPath(); c.roundRect(x + 18, 594, 430, 42, 21); c.fill(); lineOf(c, x + 38, 610, 120, ink, 9); };
  win(24, '#f7f0e4', '#efe3d0', '#ecd9c4', '#fffdf8', '#8a7766', (x, y) => { c.fillStyle = '#d9774f'; c.beginPath(); c.roundRect(x - 15, y - 9, 30, 19, 6); c.fill(); c.fillRect(x - 20, y - 3, 6, 6); c.fillRect(x + 14, y - 3, 6, 6); [-11, -4, 3, 9].forEach(k => c.fillRect(x + k, y + 9, 3, 6)); c.fillStyle = '#2b211c'; c.fillRect(x - 8, y - 4, 4, 6); c.fillRect(x + 5, y - 4, 4, 6); });
  win(510, '#22252b', '#2b2f36', '#3a4a58', '#31353d', '#98a2ae', (x, y) => { c.fillStyle = '#e8ebee'; c.beginPath(); c.roundRect(x - 14, y - 12, 28, 23, 8); c.fill(); c.fillStyle = '#2f7f7a'; c.beginPath(); c.arc(x - 5, y, 3.4, 0, 7); c.arc(x + 6, y, 3.4, 0, 7); c.fill(); });
}
const SCRK = { value: 1 };                               // 屏幕多亮：阿鱼睡了就暗下来
function shining(draw, w, h, pos, ry) {
  const cv = document.createElement('canvas'); draw(cv); const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const m = new THREE.ShaderMaterial({ uniforms: { uMap: { value: tex }, uScr: SCRK }, vertexShader: `centroid varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform sampler2D uMap; uniform float uScr; centroid varying vec2 vU; void main(){ gl_FragColor=vec4(texture(uMap,vU).rgb*1.12*uScr,1.); }` });
  const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.position.set(...pos); me.rotation.y = ry; me.redraw = a => { draw(cv, a); tex.needsUpdate = true; }; return me;
}
export function makeScreens(info) {
  const g = new THREE.Group(), M = info.screens; g.name = 'screens'; if (!M) return g; g.k = SCRK;
  const at = (q, d) => [q[0] + Math.sin(q[3]) * d, q[1], q[2] + Math.cos(q[3]) * d], big = shining(drawBig, M[0][4], M[0][5], at(M[0], .0135), M[0][3]), small = shining(drawSmall, M[1][4], M[1][5], at(M[1], .0135), M[1][3]); g.add(big, small);
  const i = new Image(); i.onload = () => { big.redraw(i); }; i.src = 'img/first-l.webp'; return g;
}
export function makePrints(info) {
  const g = new THREE.Group(), C = info.card, B = info.badge, r = -.22, n = [0, Math.sin(.22), Math.cos(.22)], d = .0016; g.name = 'prints';
  g.add(print(drawCard, .088, .0538, [C[0], C[1] + .05 + n[1] * d, C[2] - .004 + n[2] * d], r), print(drawBadge, .055, .0865, [B[0], B[1] - .02, B[2] + .0192], 0));
  document.fonts.load('500 60px Yozai', '阿鱼高级产品经理负责人').then(() => g.children.forEach(m => m.redraw())).catch(() => { });
  return g;
}
