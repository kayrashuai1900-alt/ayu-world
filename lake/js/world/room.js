// 屋子里面：一整间。地板、墙、家具是一件，软的东西一件，会亮的各自一件；外加两片玻璃（落地窗、阁楼的小天窗）
import * as THREE from '../../vendor/three.module.js';
import { makePrints, makeScreens } from './prints.js';
import { loadProps, roomMaterial, glowMaterial, fireMaterial, glassMaterial, skylightMaterial, ROOM, LMN } from './props.js';
const img = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
function dataTex(i) { const t = new THREE.Texture(i); t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; }
// 材质纹理：一张图里 2 列 8 行，每格 512，拆成一叠
function matStack(i) {
  const S = 512, c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0);
  const D = new Uint8Array(S * S * 4 * 16); for (let k = 0; k < 16; k++) D.set(x.getImageData((k % 2) * S, (k >> 1) * S, S, S).data, k * S * S * 4);
  const t = new THREE.DataArrayTexture(D, S, S, 16); t.format = THREE.RGBAFormat; t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
export default async function room({ base = 'data/' } = {}) {
  const [P, info, lm, i1, i2, im, ip] = await Promise.all([loadProps(base + 'room'), fetch(base + 'room_info.json').then(r => r.json()), fetch(base + 'room_lm.json').then(r => r.json()), img(base + 'room_lm1.webp'), img(base + 'room_lm2.webp'), img('img/mat/room-mats.webp'), img('img/room-pics.webp')]);
  const g = new THREE.Group(); g.name = 'room';
  ROOM.uLm1.value = dataTex(i1); ROOM.uLm2.value = dataTex(i2); ROOM.uLmS.value.set(...lm.s); ROOM.uLmC.value = Math.min(LMN, lm.planes.length); ROOM.uMats.value = matStack(im); { const t = dataTex(ip); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; ROOM.uPics.value = t; }   // 照片、画、封面、图纸都在这一张里
  lm.planes.slice(0, LMN).forEach((q, k) => { ROOM.uLmO.value[k].set(...q.o); ROOM.uLmU.value[k].set(...q.u); ROOM.uLmV.value[k].set(...q.v); ROOM.uLmN.value[k].set(...q.nn, q.lo); ROOM.uLmR.value[k].set(...q.r); });
  const GW = info.glassWall; if (info.gable) ROOM.uGab.value.set(...info.gable); ROOM.uGlassW.value.set(GW[0], GW[1], GW[3], GW[4]); ROOM.uFloorY.value = info.F; if (info.stoveDoor) ROOM.uFireP.value.set(info.stoveDoor[0], info.stoveDoor[1], info.stoveDoor[2]); if (info.rugc) ROOM.uRug.value.set(...info.rugc);
  const solid = roomMaterial(), leafm = roomMaterial({ leaf: 1, side: THREE.DoubleSide });
  const glow = { glowin: [2.0, .04], glowmain: [2.6, .03], laptop: [1.6, .02], stovefire: [7, .55], candlein: [9, .8] };
  for (const n in P) { const m = P[n]; m.material = n === 'stovefire' ? fireMaterial() : glow[n] ? glowMaterial(...glow[n], 1) : n === 'plants' ? leafm : solid; if (n === 'furn' || n === 'soft') m.layers.enable(2); g.add(m); if (m.userData.lt) ROOM.uLt.value.set(...m.userData.lt); }
  // 玻璃
  const quad = (a, b, c, d) => { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(new Float32Array([...a, ...b, ...c, ...a, ...c, ...d]), 3)); q.computeVertexNormals(); return q; };
  const gm = glassMaterial(), gl = new THREE.Group(); gl.name = 'glass';
  { const p = info.glassPoly.map(q => [q[0], q[1], GW[4]]), t = []; for (let i = 1; i < p.length - 1; i++) t.push(...p[0], ...p[i], ...p[i + 1]); const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(new Float32Array(t), 3)); q.computeVertexNormals(); gl.add(new THREE.Mesh(q, gm)); }   // 落地窗，顶是尖的
  { const [a, b, c, d] = info.skyGlass, q = quad(a, b, c, d); q.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1]), 2)); gl.add(new THREE.Mesh(q, skylightMaterial())); }   // 阁楼的小天窗：a、b 在低的一边
  gl.children.forEach(m => { m.renderOrder = 5; m.frustumCulled = false; }); g.add(gl);
  g.prints = makePrints(info); g.screens = makeScreens(info); g.add(g.prints, g.screens);            // 名片和工牌的正面
  g.parts = P; g.glass = gl; return g;
}
