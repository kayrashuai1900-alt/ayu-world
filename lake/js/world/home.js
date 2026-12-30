import * as THREE from '../../vendor/three.module.js';
import { loadProps, propMaterial, glowMaterial, cast, merge } from './props.js';
export default async function home({ base = 'data/' } = {}) {
  const P = await loadProps(base + 'home'), g = new THREE.Group(); g.name = 'home';
  const wood = propMaterial(), cloth = propMaterial({ spec: 0, wrap: .5, grain: .4, trans: .25 }), met = propMaterial({ spec: .5, grain: .2 });
  const glow = { glass: [2.3, .02], doorglass: [2.3, .02], bulbs: [7, .05], lanterns: [6, .25], candles: [9, .8] };
  const still = ['house', 'turf', 'deck', 'chair', 'sidetable', 'yardbits', 'line', 'kitchen', 'table', 'dinner', 'wire', 'lanternbody'].map(n => P[n]).filter(Boolean);
  g.add(merge(still, wood)); g.still = g.children[0];
  for (const n in P) { const m = P[n]; if (still.includes(m)) continue; m.material = glow[n] ? glowMaterial(...glow[n]) : n === 'cushion' ? cloth : n === 'pot' || n === 'fire' ? met : wood; g.add(m); }
  cast(g); for (const n in glow) P[n]?.layers.disable(2); g.parts = P; return g;
}
