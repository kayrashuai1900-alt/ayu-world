// 屋子和东西：读进来，套上同一套光
import * as THREE from '../../vendor/three.module.js';
import { U, LIGHT } from './glsl.js';

const VS = /* glsl */`
#include <skinning_pars_vertex>
attribute vec4 color; varying vec3 vP,vN,vC,vL; varying float vA;
#ifdef SWAY
uniform float uTime,uWind; uniform vec4 uSway;
#endif
void main(){
  vec3 transformed=position; vec3 objectNormal=normal;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  vL=position; vC=color.rgb*color.rgb*(.72+.28*color.rgb); vA=color.a;
  vec4 w=modelMatrix*vec4(transformed,1.);
  #ifdef SWAY
  float k=clamp((uSway.x-w.y)*uSway.y,0.,1.); w.xyz+=vec3(.8,.0,.5)*(sin(uTime*1.9+w.x*1.7)*.5+sin(uTime*3.1+w.z*2.3)*.25+.55)*k*k*uSway.z*uWind;
  #endif
  vP=w.xyz; vN=normalize(mat3(modelMatrix)*objectNormal); gl_Position=projectionMatrix*viewMatrix*w;
}`;
export function propMaterial({ spec = .12, wrap = .22, grain = 1, side = THREE.FrontSide, trans = 0, sway = null, tint = null } = {}) {
  return new THREE.ShaderMaterial({ side, defines: sway ? { SWAY: 1 } : {}, uniforms: { ...U, uSpec: { value: spec }, uWrap: { value: wrap }, uGrain: { value: grain }, uTrans: { value: trans }, uSway: { value: new THREE.Vector4(...(sway || [0, 0, 0, 0])) }, uTint: { value: new THREE.Color(tint || '#ffffff') }, uUp: { value: 0 } },
    vertexShader: VS, fragmentShader: LIGHT + /* glsl */`
varying vec3 vP,vN,vC,vL; varying float vA; uniform float uSpec,uWrap,uGrain,uTrans,uUp; uniform vec3 uTint;
void main(){
  if(vP.y<uClip) discard;
  vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; vec3 V=normalize(cameraPosition-vP);
  float dist=length(cameraPosition-vP);
  vec3 a=vC*uTint; float g=vnoise(vL.xy*vec2(38.,9.)+vL.z*31.)*.5+vnoise(vL.xz*24.)*.5; a*=mix(1.,.80+.40*g,uGrain*smoothstep(14.,2.,dist));
  float s=shadowAt(vP,N);
  vec3 c=lit(a,N,vP,vA*vA*.35+vA*.65,s*mix(1.,.55+.45*vA,.8),uWrap);
  vec3 hv=normalize(V+uSunDir); c+=uSunCol*pow(max(dot(N,hv),0.),42.)*uSpec*s;
  float fr=pow(1.-max(dot(N,V),0.),4.); c+=uSkyHor*fr*uSpec*.9*vA;
  c+=a*uSunCol*uTrans*pow(max(dot(-V,uSunDir),0.),2.)*(.4+.6*s);
  c+=a*uUp;
  gl_FragColor=vec4(fogged(c,vP),1.);
}` });
}
// 自己会亮的东西
export const GLOW = { value: 1 };
export function glowMaterial(k = 5, flick = 0) {
  return new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...U, uGlowK: GLOW, uK: { value: k }, uF: { value: flick } },
    vertexShader: `attribute vec4 color; varying vec3 vP,vC,vN; void main(){ vC=color.rgb; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: LIGHT + `varying vec3 vP,vC,vN; uniform float uGlowK,uK,uF; void main(){ if(vP.y<uClip) discard; float f=1.+uF*(vnoise(vec2(uTime*7.,vP.x*9.+vP.z*7.))-.5);
  vec3 V=normalize(cameraPosition-vP); float s=shadowAt(vP,normalize(vN)); vec3 base=vC*vC*(uSkyHor*.35+uSunCol*.10*s); vec3 c=base+vC*vC*uK*uGlowK*f; c+=uSkyHor*pow(1.-abs(dot(normalize(vN),V)),4.)*.3; gl_FragColor=vec4(fogged(c,vP),1.); }` });
}
export const depthMat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: `#include <skinning_pars_vertex>
void main(){ vec3 transformed=position; vec3 objectNormal=normal;
#include <skinbase_vertex>
#include <skinning_vertex>
gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(transformed,1.); }`, fragmentShader: `void main(){ gl_FragColor=vec4(1.); }` });

export async function loadProps(url) {
  const [js, buf] = await Promise.all([fetch(url + '.json').then(r => r.json()), fetch(url + '.bin').then(r => r.arrayBuffer())]);
  const out = {}; for (const p of js) {
    const g = new THREE.BufferGeometry(); let o = p.o; const n = p.v, pos = new Uint16Array(buf, o, n * 4), P = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { P[i * 3] = pos[i * 4] / 65535 * p.sz[0] + p.lo[0]; P[i * 3 + 1] = pos[i * 4 + 1] / 65535 * p.sz[1] + p.lo[1]; P[i * 3 + 2] = pos[i * 4 + 2] / 65535 * p.sz[2] + p.lo[2]; }
    o += n * 8; const N = new Int8Array(buf, o, n * 4), N3 = new Float32Array(n * 3); for (let i = 0; i < n; i++) { N3[i * 3] = N[i * 4] / 127; N3[i * 3 + 1] = N[i * 4 + 1] / 127; N3[i * 3 + 2] = N[i * 4 + 2] / 127; } o += n * 4;
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N3, 3)); g.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(buf, o, n * 4), 4, true)); o += n * 4;
    g.setIndex(new THREE.BufferAttribute(p.b ? new Uint32Array(buf.slice(o, o + p.f * 12)) : new Uint16Array(buf.slice(o, o + p.f * 6)), 1));
    const m = new THREE.Mesh(g); m.name = p.n; m.userData = p; m.position.set(...p.p); out[p.n] = m;
  }
  return out;
}
export function cast(m, { shadow = true, refl = true } = {}) { m.traverse(o => { if (o.isMesh) { if (refl) o.layers.enable(1); if (shadow) o.layers.enable(2); } }); return m; }
// 不会动的东西并成一个，少画几次
export function merge(list, mat) {
  let nv = 0, ni = 0; list.forEach(m => { nv += m.geometry.attributes.position.count; ni += m.geometry.index.count; });
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), C = new Uint8Array(nv * 4), I = new Uint32Array(ni); let v = 0, k = 0;
  for (const m of list) { const g = m.geometry, p = g.attributes.position, n = g.attributes.normal, c = g.attributes.color, ix = g.index; m.updateMatrixWorld();
    const q = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(m.matrixWorld);
    for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).toArray(P, (v + i) * 3); q.fromBufferAttribute(n, i).applyMatrix3(nm).normalize().toArray(N, (v + i) * 3); }
    C.set(c.array.subarray(0, p.count * 4), v * 4); for (let i = 0; i < ix.count; i++) I[k + i] = ix.array[i] + v; v += p.count; k += ix.count; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 4, true)); g.setIndex(new THREE.BufferAttribute(I, 1)); return new THREE.Mesh(g, mat);
}
