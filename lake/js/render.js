// 画一帧：影子、倒影、场景、光晕、调色
import * as THREE from '../vendor/three.module.js';
import { U } from './world/glsl.js';
import { mirror } from './world/water.js';
import { depthMat } from './world/props.js';

const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; const qs = new THREE.Scene(); qs.add(quad); const qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const V = `varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`;
const pass = (u, f) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: V, fragmentShader: 'varying vec2 v;' + f, depthTest: false, depthWrite: false });

export function makeRenderer(canvas, { low = false } = {}) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false });
  r.outputColorSpace = THREE.LinearSRGBColorSpace; r.toneMapping = THREE.NoToneMapping; r.autoClear = false; r.info.autoReset = false;
  const HF = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, generateMipmaps: false };
  const main = new THREE.WebGLRenderTarget(4, 4, { ...HF, depthBuffer: true, samples: low ? 2 : 4 });
  const refl = new THREE.WebGLRenderTarget(4, 4, { ...HF, depthBuffer: true });
  const L = low ? 4 : 5, down = [], up = []; for (let i = 0; i < L; i++) { down.push(new THREE.WebGLRenderTarget(4, 4, HF)); up.push(new THREE.WebGLRenderTarget(4, 4, HF)); }
  // 影子
  const SZ = low ? 1024 : 2048, sh = new THREE.WebGLRenderTarget(SZ, SZ, { depthBuffer: true }); sh.depthTexture = new THREE.DepthTexture(SZ, SZ, THREE.UnsignedIntType);
  sh.depthTexture.compareFunction = THREE.LessEqualCompare; sh.depthTexture.minFilter = sh.depthTexture.magFilter = THREE.LinearFilter;
  U.uShadow.value = sh.depthTexture; U.uShadowK.value.set(1.15 / SZ, 1, 0, .05);
  const sc = new THREE.OrthographicCamera(-30, 30, 30, -30, 1, 220), mc = new THREE.PerspectiveCamera(); sc.layers.set(2); mc.layers.set(1); mc.matrixAutoUpdate = true;
  const shadow = { c: new THREE.Vector3(), r: 30 };
  const up0 = new THREE.Vector3(0, 1, 0), tmp = new THREE.Vector3();
  function placeSun() {
    const d = U.uSunDir.value, R = shadow.r; sc.left = -R; sc.right = R; sc.top = R; sc.bottom = -R; sc.near = 1; sc.far = 260;
    sc.position.copy(shadow.c).addScaledVector(d, 120); sc.up.copy(up0); sc.lookAt(shadow.c); sc.updateMatrixWorld();
    // 对齐到像素，影子的边不会爬
    const px = 2 * R / SZ; tmp.copy(shadow.c).applyMatrix4(sc.matrixWorldInverse); const dx = tmp.x - Math.round(shadow.c.dot(new THREE.Vector3().setFromMatrixColumn(sc.matrixWorld, 0)) / px) * px + shadow.c.dot(new THREE.Vector3().setFromMatrixColumn(sc.matrixWorld, 0)) - tmp.x;
    sc.updateProjectionMatrix();
    U.uShadowM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5 - .0012, 0, 0, 0, 1).multiply(sc.projectionMatrix).multiply(sc.matrixWorldInverse);
  }
  const T0 = { value: null }, PX = { value: new THREE.Vector2() };
  const TH = { value: 0 }, pre = pass({ t: T0, p: PX, uTh: TH }, /* glsl */`uniform sampler2D t; uniform vec2 p; uniform float uTh; vec3 s(vec2 o){ vec3 c=min(max(vec3(0.),texture(t,v+o*p).rgb),vec3(16.)); float l=max(c.r,max(c.g,c.b)); return c*smoothstep(.85+uTh,2.2+uTh*1.5,l)/(1.+l*.06); }
void main(){ vec3 c=s(vec2(0.))*.5+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125; gl_FragColor=vec4(c,1.); }`);
  const dn = pass({ t: T0, p: PX }, /* glsl */`uniform sampler2D t; uniform vec2 p; vec3 s(float x,float y){ return texture(t,v+vec2(x,y)*p).rgb; }
void main(){ vec3 c=s(0.,0.)*.125+(s(-2.,-2.)+s(2.,-2.)+s(-2.,2.)+s(2.,2.))*.03125+(s(0.,-2.)+s(0.,2.)+s(-2.,0.)+s(2.,0.))*.0625+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.125; gl_FragColor=vec4(c,1.); }`);
  const B0 = { value: null };
  const upM = pass({ t: T0, b: B0, p: PX, k: { value: 1 } }, /* glsl */`uniform sampler2D t,b; uniform vec2 p; uniform float k; vec3 s(float x,float y){ return texture(t,v+vec2(x,y)*p).rgb; }
void main(){ vec3 c=(s(0.,0.)*4.+(s(-1.,0.)+s(1.,0.)+s(0.,-1.)+s(0.,1.))*2.+s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))/16.; gl_FragColor=vec4(c*k+texture(b,v).rgb,1.); }`);
  const F = { t: { value: null }, b: { value: null }, uE: { value: 1 }, uB: { value: .16 }, uT: { value: 0 }, uV: { value: .22 }, uFade: { value: 0 }, uFadeC: { value: new THREE.Color('#e9d2b4') }, uAsp: { value: 1.6 }, uSat: { value: 1.06 }, uGr: { value: 0 }, uPx: { value: new THREE.Vector2() }, uSh: { value: low ? .45 : .30 } };
  const fin = pass(F, /* glsl */`uniform sampler2D t,b; uniform float uE,uB,uT,uV,uFade,uAsp,uSat,uSh,uGr; uniform vec2 uPx; uniform vec3 uFadeC;
vec3 tm(vec3 x){ x=max(x,0.); const float a=2.51,b_=.03,c=2.43,d=.59,e=.14; return clamp((x*(a*x+b_))/(x*(c*x+d)+e),0.,1.); }
void main(){
  vec3 c=max(vec3(0.),texture(t,v).rgb);
  if(uSh>0.){ vec3 a1=texture(t,v+vec2(uPx.x,0.)).rgb,a2=texture(t,v-vec2(uPx.x,0.)).rgb,a3=texture(t,v+vec2(0.,uPx.y)).rgb,a4=texture(t,v-vec2(0.,uPx.y)).rgb;
    vec3 lo=min(c,min(min(a1,a2),min(a3,a4))),hi=max(c,max(max(a1,a2),max(a3,a4))); c=clamp(c+(c*4.-a1-a2-a3-a4)*uSh*.5,lo,hi); }
  c+=texture(b,v).rgb*uB; c*=uE*.72;
  float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,uSat);
  float pk=max(c.r,max(c.g,c.b)); vec3 h=tm(vec3(pk))*c/max(pk,1e-4); vec3 f=tm(c); c=mix(f,h,.45);        // 亮的地方不褪成白，也不偏色
  vec2 q=(v-.5)*vec2(min(uAsp,1.35),1.); c*=1.-uV*smoothstep(.28,.95,length(q));
  { float bl=clamp((c.b-max(c.r,c.g*.96))*3.2,0.,1.); c=mix(c,mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,.60)*vec3(.95,1.02,1.03),bl*uGr); }              // 人在屋里：窗外的蓝紫收一点，像隔着玻璃看，屋里的暖才显出来
  c=mix(c,c*vec3(1.05,.985,.88)*.975+vec3(.0088,.0044,.0020),uGr);                                          // 人在屋里：整张画面偏暖一点，最暗的地方是暖褐色，不是死黑
  c=mix(c,uFadeC,uFade);
  c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
  float g=fract(sin(dot(gl_FragCoord.xy+uT*61.,vec2(12.9898,78.233)))*43758.5453); c+=(g-.5)*.016;
  gl_FragColor=vec4(c,1.); }`);
  const draw = (m, to) => { quad.material = m; r.setRenderTarget(to); r.render(qs, qc); };
  let W = 0, HH = 0;
  const api = { r, F, TH, main, shadow, mc, sc, reflOn: true, reflScale: low ? .35 : .5, frame: 0,
    size(w, h, dpr) { W = Math.round(w * dpr); HH = Math.round(h * dpr); r.setPixelRatio(1); r.setSize(W, HH, false); main.setSize(W, HH);
      refl.setSize(Math.max(2, Math.round(W * api.reflScale)), Math.max(2, Math.round(HH * api.reflScale))); let a = W, b = HH; for (let i = 0; i < L; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); down[i].setSize(a, b); up[i].setSize(a, b); } F.uAsp.value = W / HH; F.uPx.value.set(1 / W, 1 / HH); },
    render(scene, cam, water) {
      r.info.reset(); api.frame++;
      placeSun(); r.setClearColor(0xffffff, 1);
      if (!api.noShadow) { U.uShadowK.value.y = 0; scene.overrideMaterial = depthMat; r.setRenderTarget(sh); r.clear(); r.render(scene, sc); scene.overrideMaterial = null; }
      U.uShadowK.value.y = Math.min(1, U.uSunCol.value.r * 6);
      if (api.reflOn && water && water.visible) { mirror(cam, mc, water.material.uniforms.uReflM.value); U.uClip.value = -.02; water.visible = false; r.setRenderTarget(refl); r.clear(); r.render(scene, mc); water.visible = true; U.uClip.value = -99; water.material.uniforms.uRefl.value = refl.texture; }
      r.setRenderTarget(main); r.clear(); r.render(scene, cam);
      T0.value = main.texture; PX.value.set(1 / W, 1 / HH); draw(pre, down[0]);
      for (let i = 1; i < L; i++) { T0.value = down[i - 1].texture; PX.value.set(1 / down[i - 1].width, 1 / down[i - 1].height); draw(dn, down[i]); }
      let cur = down[L - 1]; for (let i = L - 2; i >= 0; i--) { T0.value = cur.texture; B0.value = down[i].texture; PX.value.set(1 / cur.width, 1 / cur.height); draw(upM, up[i]); cur = up[i]; }
      F.t.value = main.texture; F.b.value = cur.texture; if (!low) F.uT.value = (F.uT.value + .618) % 1; draw(fin, null);   // 手机上颗粒不动：一格颗粒有好几个屏幕点大，每帧换位置看着像在跳
    } };
  return api;
}
