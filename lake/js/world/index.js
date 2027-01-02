// 把整个世界搭起来：地、湖、山、草、屋子、东西、人和动物
import * as THREE from '../../vendor/three.module.js';
import { U } from './glsl.js';
import { makeSky } from './sky.js';
import { loadGround, makeGround, makeMountains, H } from './ground.js';
import { makeWater } from './water.js';
import { makeGrass } from './grass.js';
import { makeFlowers } from './flowers.js';
import home from './home.js';
import land from './land.js';
import town from './town.js';
import room from './room.js';
import { loadToy } from './toys.js';

const json = u => fetch(u).then(r => r.json());

export async function buildWorld({ base = 'data/', grass = 1, step = () => {} } = {}) {
  const tick = p => p.then(v => (step(), v));
  await loadGround(base); step();
  const [terrain, homeInfo, landInfo, roomInfo, roomNav] = await Promise.all([json(base + 'terrain.json'), json(base + 'home_info.json'), json(base + 'land_info.json'), json(base + 'room_info.json'), json(base + 'room_nav.json')]);
  const scene = new THREE.Scene();
  const sky = makeSky(), ground = makeGround(), water = makeWater();
  scene.add(sky, ground, water);
  const names = ['ayu', 'dog', 'cat', 'ke', 'figure', 'pair'];
  const [mount, hm, ld, tw, rm, ...toys] = await Promise.all([
    tick(makeMountains(base)), tick(home({ base })), tick(land({ base })), tick(town({ base })), tick(room({ base })),
    ...names.map(n => tick(loadToy(base + n, n === 'cat' ? { fur: 16 } : n === 'pair' ? { fur: 8, furLen: .35 } : {}))),
  ]);
  scene.add(mount, hm, ld, tw, rm);
  const g = makeGrass(terrain.paths, grass); scene.add(g); const fl = makeFlowers(terrain.paths, grass); scene.add(fl); await g.roof(base + 'roofgrass.bin'); step();
  const T = {}; names.forEach((n, i) => { T[n] = toys[i]; scene.add(toys[i]); });
  return { scene, sky, ground, water, grass: g, flowers: fl, home: hm, room: rm, land: ld, town: tw, toys: T, H, paths: terrain.paths, info: { home: homeInfo, land: landInfo, town: tw.info, room: roomInfo, nav: roomNav }, U };
}
export const STEPS = 13;
