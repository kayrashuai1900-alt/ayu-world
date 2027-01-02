// 湖心小岛上的苏七镇：毛毡做的小镇模型
import * as THREE from '../../vendor/three.module.js';
import { loadProps, propMaterial, glowMaterial, cast } from './props.js';
export default async function town({ base = 'data/' } = {}) {
  const [P, info] = await Promise.all([loadProps(base + 'town'), fetch(base + 'town_info.json').then(r => r.json())]);
  const g = new THREE.Group(); g.name = 'town'; g.info = info;
  P.isle.material = propMaterial({ spec: .05, grain: 1, heap: .02, open: [.10, .42] });
  P.felt.material = propMaterial({ spec: 0, wrap: .55, grain: .9, open: [.30, .62] });
  { const q = P.felt.geometry, N = q.attributes.normal, K = q.attributes.color; for (let i = 0; i < N.count; i++) if (N.getY(i) > .7 && K.getY(i) > K.getX(i) && K.getY(i) > K.getZ(i) * 1.35) K.setW(i, Math.max(K.getW(i), .84)); }      // 草坪只有中心和一圈边有点，遮蔽算得太黑，雪也落不上
  P.townglow.material = glowMaterial(5.5, .12); P.redlamps.material = glowMaterial(4.2, .2);
  g.glow = [P.townglow.material, P.redlamps.material];
  for (const n in P) g.add(P[n]); cast(g); P.townglow.layers.disable(2); P.redlamps.layers.disable(2); g.parts = P; return g;
}
