// 湖心小岛上的苏七镇：毛毡做的小镇模型
import * as THREE from '../../vendor/three.module.js';
import { loadProps, propMaterial, glowMaterial, cast } from './props.js';
export default async function town({ base = 'data/' } = {}) {
  const [P, info] = await Promise.all([loadProps(base + 'town'), fetch(base + 'town_info.json').then(r => r.json())]);
  const g = new THREE.Group(); g.name = 'town'; g.info = info;
  P.isle.material = propMaterial({ spec: .05, grain: 1 });
  P.felt.material = propMaterial({ spec: 0, wrap: .55, grain: .9 });
  P.townglow.material = glowMaterial(5.5, .12); P.redlamps.material = glowMaterial(4.2, .2);
  g.glow = [P.townglow.material, P.redlamps.material];
  for (const n in P) g.add(P[n]); cast(g); P.townglow.layers.disable(2); P.redlamps.layers.disable(2); g.parts = P; return g;
}
