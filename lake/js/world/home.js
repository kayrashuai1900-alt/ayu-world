import * as THREE from '../../vendor/three.module.js';
import { loadProps, propMaterial, glowMaterial, cast, merge } from './props.js';
import { cosyWindows } from './windows.js';
import { snowRoof } from './snowcap.js';
export default async function home({ base = 'data/' } = {}) {
  const P = await loadProps(base + 'home'), g = new THREE.Group(); g.name = 'home';
  const wood = propMaterial({ cut: 1, heap: .055 }), cloth = propMaterial({ spec: 0, wrap: .5, grain: .4, trans: .25, cut: 1 }), met = propMaterial({ spec: .5, grain: .2, cut: 1 });
  const glow = { doorglass: [2.3, .02], bulbs: [7, .05], lanterns: [6, .25], candles: [9, .8] };
  const shell = ['house', 'turf', 'lanternbody'].map(n => P[n]).filter(Boolean), still = ['deck', 'chair', 'sidetable', 'yardbits', 'line', 'kitchen', 'table', 'dinner'].map(n => P[n]).filter(Boolean);
  g.add(merge(still, wood)); g.still = g.children[0]; const sh = merge(shell, wood); g.add(sh);
  // 人在屋里时，小房子的外壳整个收起来：里面比外面大，不收的话窗外会看见外墙和门廊的梁
  const out = [sh]; g.showShell = v => { if (g.shellOn === v) return; g.shellOn = v; out.forEach(m => m.layers[v ? 'enable' : 'disable'](0)); };
  for (const n in P) { const m = P[n]; if (still.includes(m) || shell.includes(m)) continue; if (['backing', 'glass', 'doorglass', 'bulbs', 'lanterns'].includes(n)) out.push(m); m.material = glow[n] ? glowMaterial(...glow[n]) : n === 'cushion' ? cloth : n === 'pot' || n === 'fire' ? met : n === 'door' ? (g.doorMat = propMaterial({ cut: 1 })) : wood; g.add(m); }
  if (P.wire) { P.wire.material = propMaterial({ cut: 1 }); out.push(P.wire); }
  // 门是关着的时候算的遮蔽，里面那一面贴着衬板，全黑；门会打开，把里面这一面提亮
  { const q = P.door.geometry, N = q.attributes.normal, K = q.attributes.color; for (let i = 0; i < N.count; i++) if (N.getZ(i) < -.2) K.setW(i, Math.max(K.getW(i), .78)); }
  P.door.add(doorInside(g.doorIn = propMaterial({ snow: 0 })));
  cast(g); for (const n of [...Object.keys(glow), 'glass']) P[n]?.layers.disable(2);
  // 窗和板缝后面的衬板：人在外面时一直都在，只在门洞那里留空；从门口往里看时，朝湖那面墙的衬板和窗也让开，看得见湖
  g.doorV = { value: 0 }; cosyWindows(P.glass, g.doorV);
  { const bm = P.backing.material = propMaterial(); bm.uniforms.uDoorV = g.doorV; bm.fragmentShader = bm.fragmentShader.replace('void main(){', 'uniform float uDoorV;\nvoid main(){\n  if(vP.z>-.5&&vP.x>9.47&&vP.x<10.44&&vP.y<4.64) discard; if(uDoorV>.5&&vP.z<-5.6) discard;'); P.backing.layers.disable(1); }
  g.snowcap = snowRoof(P.turf); g.add(g.snowcap); out.push(g.snowcap.cap, g.snowcap.ice); g.parts = P; return g;
}

// 门朝屋里的那一面：六块竖板、上下两道横档、一道斜撑，小窗的木框，一只黄铜门把手
function doorInside(mat) {
  const V = [], N = [], K = [], I = [], hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16) / 255);
  const box = (cx, cy, cz, w, h, d, col, ao = .86, rz = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (rz) g.rotateZ(rz); g.translate(cx, cy, cz); put(g, col, ao); };
  const put = (g, col, ao) => { const p = g.attributes.position, n = g.attributes.normal, b = V.length / 3, c = hex(col); for (let i = 0; i < p.count; i++) { V.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); K.push(...c, n.getZ(i) < -.5 ? Math.min(1, ao + .08) : ao * .72); } for (const j of g.index.array) I.push(b + j); };
  const X0 = .006, X1 = .914, Y0 = .014, Y1 = 1.966, W = (X1 - X0) / 6, Z = -.0232, wood = ['#8f5f3c', '#865636', '#976742', '#8a5a39', '#93633f', '#825334'], win = [.285, .635, 1.345, 1.635];
  for (let i = 0; i < 6; i++) { const a = X0 + W * i + .0018, b = X0 + W * (i + 1) - .0018, cut = b > win[0] && a < win[1]; const seg = (x0, x1, y0, y1) => { if (x1 - x0 > .004 && y1 - y0 > .004) box((x0 + x1) / 2, (y0 + y1) / 2, Z - .006, x1 - x0, y1 - y0, .012, wood[i]); };
    if (!cut) seg(a, b, Y0, Y1); else { seg(a, b, Y0, win[2]); seg(a, b, win[3], Y1); seg(a, Math.min(b, win[0]), win[2], win[3]); seg(Math.max(a, win[1]), b, win[2], win[3]); } }
  { const gx = (win[0] + win[1]) / 2, gy = (win[2] + win[3]) / 2, gw = win[1] - win[0], gh = win[3] - win[2]; box(gx, gy, Z - .0020, gw, gh, .0024, '#46607e', 1); box(gx, gy, Z - .006, .020, gh, .012, '#6d4229', .92); box(gx, gy, Z - .006, gw, .020, .012, '#6d4229', .92); }      // 小窗：玻璃和十字窗棂
  const D = Z - .012, rail = '#7a4c30'; for (const y of [.25, 1.17, 1.80]) box((X0 + X1) / 2, y, D - .010, X1 - X0 - .03, .105, .020, rail, .92);      // 三道横档
  { const x0 = .115, x1 = .800, y0 = .315, y1 = 1.105, L = Math.hypot(x1 - x0, y1 - y0); box((x0 + x1) / 2, (y0 + y1) / 2, D - .008, L, .088, .016, rail, .92, Math.atan2(y1 - y0, x1 - x0)); }      // 斜撑
  const fr = '#6d4229'; for (const x of [win[0] + .006, win[1] - .006]) box(x, (win[2] + win[3]) / 2, D - .009, .034, win[3] - win[2] + .034, .022, fr, .92); for (const y of [win[2] + .004, win[3] - .004]) box((win[0] + win[1]) / 2, y, D - .009, win[1] - win[0] + .034, .034, .024, fr, .92);
  const brass = '#c9a257'; { const g = new THREE.CylinderGeometry(.026, .028, .008, 22).rotateX(Math.PI / 2); g.translate(.852, .985, D - .004); put(g, brass, 1); const s = new THREE.CylinderGeometry(.0095, .0095, .040, 14).rotateX(Math.PI / 2); s.translate(.852, .985, D - .026); put(s, brass, 1);
    const lever = new THREE.CapsuleGeometry(.0088, .105, 6, 12).rotateZ(Math.PI / 2 - .05); lever.translate(.797, .982, D - .046); put(lever, brass, 1); const key = new THREE.CylinderGeometry(.014, .015, .006, 16).rotateX(Math.PI / 2); key.translate(.852, .905, D - .003); put(key, brass, 1); }
  for (const y of [.25, 1.17, 1.80]) for (let i = 0; i < 6; i++) { const g = new THREE.CylinderGeometry(.0052, .0052, .004, 8).rotateX(Math.PI / 2); g.translate(X0 + W * (i + .5), y + (i % 2 ? .02 : -.02), D - .021); put(g, '#3a332e', 1); }      // 钉头
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); G.setAttribute('color', new THREE.Float32BufferAttribute(K, 4)); G.setIndex(I); G.computeBoundingSphere(); const m = new THREE.Mesh(G, mat); m.name = 'doorinside'; return m;
}
