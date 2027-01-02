// 人和动物：读进来，装上骨头，长上毛
import { getBin } from './bin.js';
import * as THREE from '../../vendor/three.module.js';
import { U, LIGHT } from './glsl.js';
import { propMaterial } from './props.js';

const skinVS = (extra = '', body = '') => /* glsl */`
#include <skinning_pars_vertex>
attribute vec4 color; attribute float aFur; uniform vec3 uOff,uTone; centroid varying vec3 vP,vN,vC,vR; centroid varying float vA,vF; ${extra}
void main(){ vec3 transformed=position+uOff; vec3 objectNormal=normal;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  vR=position; vC=color.rgb*color.rgb*(.72+.28*color.rgb)*.60*uTone; vA=color.a; vF=aFur; vec4 w=modelMatrix*vec4(transformed,1.); vN=normalize(mat3(modelMatrix)*objectNormal); ${body}
  vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;

export function toyMaterial({ spec = .16, wrap = .38, sheen = .35, up = 0 } = {}) {
  return new THREE.ShaderMaterial({ uniforms: { ...U, uSpec: { value: spec }, uWrap: { value: wrap }, uSheen: { value: sheen }, uUp: { value: up }, uOff: { value: new THREE.Vector3() }, uTone: { value: new THREE.Vector3(1, 1, 1) } }, vertexShader: skinVS(), fragmentShader: LIGHT + /* glsl */`
centroid varying vec3 vP,vN,vC,vR; centroid varying float vA,vF; uniform float uSpec,uWrap,uSheen,uUp;
void main(){ if(vP.y<uClip) discard; vec3 N=normalize(vN),V=normalize(cameraPosition-vP); float s=shadowAt(vP,N); vec3 c=lit(vC,N,vP,vA*vA*.4+vA*.6,s*mix(1.,.6+.4*vA,.7),uWrap);
  float fr=pow(1.-max(dot(N,V),0.),3.); c+=vC*(skyAmb(N)*uSheen*fr*1.2)*vA; vec3 h=normalize(V+uSunDir); c+=uSunCol*pow(max(dot(N,h),0.),30.)*uSpec*s*.6; c+=vC*uUp*(skyAmb(vec3(0.,.4,0.))+.02); gl_FragColor=vec4(fogged(c,vP),1.); }` });
}
export function furMaterial(shells = 14, len = 1) {            // 一层一层的壳，每层少一点，就成了毛
  return new THREE.ShaderMaterial({ uniforms: { ...U, uShells: { value: shells }, uLen: { value: len }, uUp: { value: 0 }, uOff: { value: new THREE.Vector3() }, uTone: { value: new THREE.Vector3(1, 1, 1) } },
    vertexShader: skinVS('attribute float aS; uniform float uShells,uLen,uTime,uWind; centroid varying float vS;', `vS=(aS+.5)/uShells; float L=aFur*.04*uLen; vec3 cd=vec3(0.,-.55,0.)+vec3(.5,0.,.3)*(.18+.14*sin(uTime*1.7+position.z*9.))*uWind; w.xyz+=(vN*vS+cd*vS*vS*.75)*L;`),
    fragmentShader: LIGHT + /* glsl */`
centroid varying vec3 vP,vN,vC,vR; centroid varying float vA,vF,vS; uniform float uUp;
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
void main(){ if(vP.y<uClip) discard; if(vF<.02&&vS>.1) discard;
  vec3 q=mat3(.36,.48,-.80,-.80,.60,0.,.48,.64,.60)*vR*360.; vec3 i=floor(q),f=fract(q)-.5; float r=h31(i); f+=(vec3(h31(i+3.1),h31(i+7.7),h31(i+13.3))-.5)*.42; float len=.45+.55*r; float rad=length(f); float k=1.-vS/len; if(vS>.04&&(k<0.||rad>.62*sqrt(k)+.10)) discard;
  vec3 N=normalize(vN),V=normalize(cameraPosition-vP); float s=shadowAt(vP,N); vec3 a=vC*(.80+.30*vS)*(.92+.16*r); float ao=(vA*vA*.4+vA*.6)*(.68+.36*vS);        // 毛根不要太黑，不然远看是一片杂点
  vec3 c=lit(a,N,vP,ao,s*mix(1.,.6+.4*vA,.7),.45); float fr=pow(1.-max(dot(N,V),0.),2.2); c+=a*skyAmb(N)*fr*.45*vA; c+=a*uSunCol*pow(max(dot(-V,uSunDir),0.),2.)*fr*vS*1.7*(.3+.7*s); c+=a*uUp; gl_FragColor=vec4(fogged(c,vP),1.); }` });
}
export async function loadToy(url, { fur = 14, furLen = 1, mats = {} } = {}) {
  const [js, buf] = await Promise.all([fetch(url + '.json').then(r => r.json()), getBin(url + '.bin')]);
  const root = new THREE.Group(); root.name = js.n; const bones = js.bones.map(b => { const o = new THREE.Bone(); o.name = b[0]; return o; }), B = {};
  js.bones.forEach((b, i) => { B[b[0]] = bones[i]; const p = b[1] >= 0 ? js.bones[b[1]] : null; bones[i].position.set(b[2] - (p ? p[2] : 0), b[3] - (p ? p[3] : 0), b[4] - (p ? p[4] : 0)); if (p) bones[b[1]].add(bones[i]); else root.add(bones[i]); });
  root.updateMatrixWorld(true); const sk = new THREE.Skeleton(bones); root.bones = B; root.parts = {}; root.rest = {}; for (const n in B) root.rest[n] = { p: B[n].position.clone() };
  for (const p of js.parts) {
    const n = p.v; let o = p.o; const q = new Uint16Array(buf, o, n * 4), P = new Float32Array(n * 3), Fu = new Float32Array(n); for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) P[i * 3 + k] = q[i * 4 + k] / 65535 * p.sz[k] + p.lo[k]; Fu[i] = q[i * 4 + 3] / 65535; } o += n * 8;
    const N = new Int8Array(buf, o, n * 4), N3 = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) N3[i * 3 + k] = N[i * 4 + k] / 127; o += n * 4; const C = new Uint8Array(buf, o, n * 4); o += n * 4; const J = new Uint8Array(buf, o, n * 4); o += n * 4; const W = new Uint8Array(buf, o, n * 4); o += n * 4;
    const make = g => { g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N3, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 4, true)); g.setAttribute('aFur', new THREE.BufferAttribute(Fu, 1)); g.setAttribute('skinIndex', new THREE.BufferAttribute(J, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4, true)); g.setIndex(new THREE.BufferAttribute(p.b ? new Uint32Array(buf.slice(o, o + p.f * 12)) : new Uint16Array(buf.slice(o, o + p.f * 6)), 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .6, 0), 3); return g; };
    const m = new THREE.SkinnedMesh(make(new THREE.BufferGeometry()), mats[p.m] || toyMaterial(p.m.startsWith('eye') ? { spec: .9, sheen: .1 } : {})); m.bind(sk, new THREE.Matrix4()); m.frustumCulled = false; m.name = p.m; root.add(m); root.parts[p.m] = m; m.layers.enable(1); m.layers.enable(2);
    if (p.fur && fur) { const g = make(new THREE.InstancedBufferGeometry()); g.instanceCount = fur; g.setAttribute('aS', new THREE.InstancedBufferAttribute(Float32Array.from({ length: fur }, (_, i) => i), 1)); const f = new THREE.SkinnedMesh(g, furMaterial(fur, furLen)); f.bind(sk, new THREE.Matrix4()); f.frustumCulled = false; f.name = p.m + '-fur'; root.add(f); root.parts[f.name] = f; f.layers.enable(1); }
  }
  if (root.parts.eyeC) root.parts.eyeC.visible = false;
  root.blink = c => { if (root.parts.eyeC) { root.parts.eyeC.visible = c; root.parts.eyeO.visible = !c; } };
  return root;
}
