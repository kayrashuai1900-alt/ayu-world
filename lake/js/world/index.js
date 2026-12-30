// 把整个世界搭起来：地、湖、山、草、屋子、东西、人和动物
import * as THREE from '../../vendor/three.module.js';
import { U } from './glsl.js';
import { makeSky } from './sky.js';
import { loadGround, makeGround, makeMountains, H } from './ground.js';
import { makeWater } from './water.js';
import { makeGrass } from './grass.js';
import home from './home.js';
import land from './land.js';
import town from './town.js';
import { loadToy } from './toys.js';

const json = u => fetch(u).then(r => r.json());

export async function buildWorld({ base = 'data/', grass = 1, step = () => {} } = {}) {
  const tick = p => p.then(v => (step(), v));
  await loadGround(base); step();
  const [terrain, homeInfo, landInfo] = await Promise.all([json(base + 'terrain.json'), json(base + 'home_info.json'), json(base + 'land_info.json')]);
  const scene = new THREE.Scene();
  const sky = makeSky(), ground = makeGround(), water = makeWater();
  scene.add(sky, ground, water);
  const names = ['ayu', 'dog', 'cat', 'ke', 'figure', 'pair'];
  const [mount, hm, ld, tw, ...toys] = await Promise.all([
    tick(makeMountains(base)), tick(home({ base })), tick(land({ base })), tick(town({ base })),
    ...names.map(n => tick(loadToy(base + n, n === 'cat' ? { fur: 16 } : n === 'pair' ? { fur: 8, furLen: .35 } : {}))),
  ]);
  scene.add(mount, hm, ld, tw);
  const g = makeGrass(terrain.paths, grass); scene.add(g); await g.roof(base + 'roofgrass.bin'); step();
  const T = {}; names.forEach((n, i) => { T[n] = toys[i]; scene.add(toys[i]); });
  return { scene, sky, ground, water, grass: g, home: hm, land: ld, town: tw, toys: T, H, paths: terrain.paths, info: { home: homeInfo, land: landInfo, town: tw.info }, U };
}
export const STEPS = 12;
