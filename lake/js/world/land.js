import { getBin } from './bin.js';
import * as THREE from '../../vendor/three.module.js';
import { loadProps, propMaterial, glowMaterial, cast, merge } from './props.js';
import { U, LIGHT } from './glsl.js';
import { rng } from './grass.js';

export async function makeLeaves(url) {                       // 白桦的叶子，风里会翻面
  const f = new Float32Array(await getBin(url)), n = f.length / 3, P = new Float32Array(n * 12), N = new Float32Array(n * 12), A = new Float32Array(n * 16), I = new Uint32Array(n * 6), r = rng(3);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), o = new THREE.Vector3(), q = new THREE.Vector3(), cen = new THREE.Vector3(22.2, 5.8, -9.4);
  for (let i = 0; i < n; i++) {
    o.set(f[i * 3], f[i * 3 + 1], f[i * 3 + 2]); a.set(r() - .5, -.55 - r() * .5, r() - .5).normalize(); b.set(r() - .5, r() * .6, r() - .5).cross(a).normalize(); c.crossVectors(a, b); const s = .050 + r() * .038, h = r();
    const nn = q.copy(o).sub(cen).normalize().multiplyScalar(.8).add(c).normalize().clone();
    [[0, 0], [-.52, .52], [.52, .52], [0, 1.12]].forEach(([u, v], k) => { q.copy(o).addScaledVector(b, u * s).addScaledVector(a, v * s).toArray(P, (i * 4 + k) * 3); nn.toArray(N, (i * 4 + k) * 3); A.set([h, v, r() * .2 + h, .55 + .45 * Math.min(1, o.distanceTo(cen) / 3)], (i * 4 + k) * 4); });
    I.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2], i * 6);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('aL', new THREE.BufferAttribute(A, 4)); g.setIndex(new THREE.BufferAttribute(I, 1));
  const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: U, vertexShader: `uniform float uTime,uWind; attribute vec4 aL; centroid varying vec3 vP,vN; centroid varying vec4 vL;
void main(){ vec3 p=position; float t=uTime; p+=vec3(sin(t*1.1+p.y*.8),0.,cos(t*.9+p.x*.7))*.035*uWind*(p.y-2.)*.35; p+=vec3(sin(t*5.+aL.x*60.),cos(t*4.2+aL.x*90.),sin(t*4.6+aL.x*37.))*.014*uWind*(.3+aL.y); vP=p; vN=normal; vL=aL; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: LIGHT + `centroid varying vec3 vP,vN; centroid varying vec4 vL; void main(){ if(vP.y<uClip) discard; vec3 V=normalize(cameraPosition-vP),N=normalize(vN); vec3 a=mix(vec3(.105,.140,.026),vec3(.36,.255,.045),smoothstep(.55,.95,vL.z)); a=mix(a,vec3(.42,.17,.03),step(.955,vL.x)*.7); float s=shadowAt(vP,N);
  a*=uVeg; a=mix(a,mix(vec3(.80,.40,.48),vec3(.88,.70,.72),fract(vL.x*7.)),uBloom.x*step(.16,vL.x)*.92); a=mix(a,SNOW,uSnow*.55*smoothstep(.2,.9,vL.z));
  vec3 c=a*(uSunCol*clamp((dot(N,uSunDir)+.6)/1.6,0.,1.)*(.45+.55*s)*vL.w+skyAmb(N)*vL.w+lampLight(vP,N,.6)); float tr=pow(max(dot(-V,uSunDir),0.),2.); c+=a*vec3(1.1,1.,.5)*uSunCol*tr*1.1*(.35+.65*s); gl_FragColor=vec4(fogged(c,vP),1.); }` });
  const me = new THREE.Mesh(g, m); me.name = 'leaves'; return me;
}
export function jellyMaterial(col) {
  return new THREE.ShaderMaterial({ uniforms: { ...U, uCol: { value: new THREE.Color(col) }, uSq: { value: new THREE.Vector4(0, 0, 0, 0) }, uJ: { value: 0 } },
    vertexShader: `attribute vec4 color; uniform vec4 uSq; uniform float uJ,uTime; centroid varying vec3 vP,vN,vL; void main(){ vec3 p=position; float h=clamp(p.y/.30,0.,1.); p.y*=1.-uSq.w*.42; p.xz*=1.+uSq.w*.26*(1.-abs(h-.45)); p.x+=sin(uTime*17.)*uJ*.05*h; p.z+=cos(uTime*15.)*uJ*.035*h; p-=uSq.xyz*uSq.w*.10*h; vL=position; vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: LIGHT + `uniform vec3 uCol; centroid varying vec3 vP,vN,vL; void main(){ if(vP.y<uClip) discard; vec3 V=normalize(cameraPosition-vP),N=normalize(vN); float s=shadowAt(vP,N); float nv=max(dot(N,V),0.);
  vec3 a=snowy(uCol,vP,N,1.); vec3 c=a*(uSunCol*clamp((dot(N,uSunDir)+.7)/1.7,0.,1.)*(.4+.6*s)*.8+skyAmb(N)*1.1+lampLight(vP,N,.8)*1.2); c+=a*uSunCol*pow(max(dot(-V,uSunDir),0.),2.)*1.2; c+=a*a*(skyAmb(vec3(0.,1.,0.))*.6)*pow(1.-nv,1.5);
  vec3 h=normalize(V+uSunDir); c+=uSunCol*pow(max(dot(N,h),0.),120.)*1.4*s; vec3 R=reflect(-V,N); c+=skyAmb(R)*(.05+.65*pow(1.-nv,4.)); c+=uSkyUp*smoothstep(.86,.93,dot(N,normalize(vec3(-.35,.8,.45))))*.55; gl_FragColor=vec4(fogged(c,vP),1.); }` });
}
export default async function land({ base = 'data/' } = {}) {
  const P = await loadProps(base + 'land'), g = new THREE.Group(); g.name = 'land'; const wood = propMaterial(), cloth = propMaterial({ spec: 0, wrap: .5, grain: .3 });
  const letter = propMaterial({ spec: .10, wrap: .35, grain: .35 }); g.letterMat = letter; const move = new Set(['maildoor', 'flag', 'tool_stock', 'tool_cover', 'tool_jelly', 'radio', 'rod', 'boat', 'rally', 'wheel0', 'wheel1', 'wheel2', 'wheel3', 'reel0', 'reel1', 'squishy', 'deskbulb', 'docklamp', 'beanbag', 'tvset']);
  const still = []; for (const n in P) { const m = P[n]; if (m.userData.m === 'letter') { m.material = letter; g.add(m); } else if (!move.has(n)) still.push(m); }
  const st = merge(still, wood); st.name = 'still'; g.add(st);
  for (const n of move) { const m = P[n]; if (!m) continue; m.material = n === 'deskbulb' ? glowMaterial(6, .02) : n === 'docklamp' ? glowMaterial(6, .2) : n === 'squishy' ? jellyMaterial('#ef9aa8') : n === 'tool_jelly' ? jellyMaterial('#e0503f') : n === 'beanbag' ? cloth : wood; g.add(m); }
  cast(g); P.deskbulb.layers.disable(2); P.docklamp.layers.disable(2);
  const lv = await makeLeaves(base + 'leaves.bin'); lv.layers.enable(1); lv.layers.enable(2); g.add(lv); g.parts = P; return g;
}
