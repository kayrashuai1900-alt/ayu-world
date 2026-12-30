// 让这个地方活起来的小东西：灯、火、烟、萤火虫、幕布、电视、照片、牌子上的字、鱼漂、河灯
import * as THREE from '../../vendor/three.module.js';
import { U, LIGHT, LAMPS } from './glsl.js';
import { now } from './time.js';
import { rng } from './grass.js';
import { H } from './ground.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const PX = { value: 600 };                 // 一米在一米远处占多少像素，画点的时候用

// ---------- 灯：全世界很多盏，每帧只把离得最近的八盏交给着色器 ----------
const lamps = [];
export function lamp(p, col, i, r, { k = .45, f = 0, on = null } = {}) {
  const o = { p: new THREE.Vector3(...p), c: new THREE.Color(col), i, r, k, f, on, v: 0, d: 0, s: lamps.length * 1.7 }; lamps.push(o); return o;
}
export function updateLamps(focus, t) {
  const night = clamp((now.lamp - .72) / 2.1);
  for (const o of lamps) { const s = o.on ? o.on(night) : night; o.v = o.i * s * (1 + o.f * (Math.sin(t * 9.1 + o.s) * .5 + Math.sin(t * 23.7 + o.s * 2.3) * .3 + Math.sin(t * 3.3 + o.s) * .2)); o.d = o.v > .001 ? o.p.distanceTo(focus) - o.r : 1e9; }
  const list = lamps.slice().sort((a, b) => a.d - b.d);
  for (let i = 0; i < LAMPS; i++) { const o = list[i];
    if (o && o.d < 1e8) { U.uLampP.value[i].set(o.p.x, o.p.y, o.p.z, o.r); U.uLampC.value[i].set(o.c.r * o.v, o.c.g * o.v, o.c.b * o.v, o.k); }
    else U.uLampC.value[i].set(0, 0, 0, 0); }
}

// ---------- 火 ----------
export function makeFire(c) {
  const g = new THREE.Group(); g.name = 'fire';
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, uSeed: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: LIGHT + `varying vec2 vU; uniform float uSeed; void main(){ vec2 u=vU; float n=fbm(vec2(u.x*3.2+uSeed,u.y*2.4-uTime*1.9+uSeed*3.)); float n2=vnoise(vec2(u.x*7.-uSeed,u.y*5.-uTime*3.4));
  float w=mix(.62,.10,pow(u.y,.8)); float d=abs(u.x-.5+(n-.5)*.34*u.y)/w; float a=smoothstep(1.,.25,d+(n2-.5)*.7*u.y)*smoothstep(1.,.55,u.y+(n-.5)*.5)*smoothstep(0.,.08,u.y);
  vec3 c=mix(vec3(1.,.20,.02),vec3(1.,.74,.30),smoothstep(.25,.9,a*(1.-u.y*.6))); gl_FragColor=vec4(c*a*2.6,1.); }` });
  for (let i = 0; i < 3; i++) { const q = new THREE.Mesh(new THREE.PlaneGeometry(.62, .78).translate(0, .39, 0), m.clone()); q.material.uniforms = { ...U, uSeed: { value: i * 2.7 } }; q.rotation.y = i * 1.05; q.position.set(c[0], c[1] + .10, c[2]); q.frustumCulled = false; q.layers.enable(1); g.add(q); }
  // 火星
  const n = 22, P = new Float32Array(n * 3), S = new Float32Array(n); for (let i = 0; i < n; i++) S[i] = i / n + Math.random() * .03;
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(P, 3)); pg.setAttribute('aS', new THREE.BufferAttribute(S, 1)); pg.boundingSphere = new THREE.Sphere(new THREE.Vector3(...c), 4);
  const pm = new THREE.ShaderMaterial({ uniforms: { ...U, uPx: PX, uC: { value: new THREE.Vector3(...c) } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aS; uniform float uTime,uPx; uniform vec3 uC; varying float vL; void main(){ float l=fract(uTime*(.22+.2*fract(aS*7.3))+aS); vL=l; vec3 p=uC+vec3(sin(aS*50.+l*5.)*.22*l+l*l*.5,.3+l*2.3,cos(aS*31.+l*4.)*.22*l+l*l*.3); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=max(1.,.028*uPx/-v.z); }`,
    fragmentShader: `varying float vL; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.1,d)*(1.-vL)*(1.-vL); gl_FragColor=vec4(vec3(1.,.5,.15)*a*3.,1.); }` });
  const sp = new THREE.Points(pg, pm); sp.frustumCulled = false; g.add(sp);
  return g;
}

// ---------- 烟、热气：一团一团往上飘 ----------
export function makePuffs(c, { n = 14, rise = 3.2, drift = 2.2, size = .9, rate = .07, alpha = .5, tint = [1, 1, 1], spread = .12 } = {}) {
  const P = new Float32Array(n * 3), S = new Float32Array(n); for (let i = 0; i < n; i++) S[i] = (i + Math.random() * .5) / n;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aS', new THREE.BufferAttribute(S, 1));
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, uPx: PX, uC: { value: new THREE.Vector3(...c) }, uK: { value: new THREE.Vector4(rise, drift, size, rate) }, uA: { value: alpha }, uTint: { value: new THREE.Vector3(...tint) }, uSp: { value: spread } }, transparent: true, depthWrite: false,
    vertexShader: `attribute float aS; uniform float uTime,uPx,uWind,uSp; uniform vec3 uC; uniform vec4 uK; varying float vL,vS; void main(){ float l=fract(uTime*uK.w+aS); vL=l; vS=aS;
  vec3 p=uC+vec3(0.,l*uK.x,0.)+vec3(.86,0.,.5)*pow(l,1.6)*uK.y*uWind+vec3(sin(aS*40.+uTime*.7),0.,cos(aS*57.+uTime*.6))*(uSp+l*.35);
  vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=min(400.,uK.z*(.3+l*1.2)*uPx/-v.z); }`,
    fragmentShader: LIGHT + `uniform float uA; uniform vec3 uTint; varying float vL,vS; void main(){ vec2 q=gl_PointCoord-.5; float d=length(q); float n=vnoise(gl_PointCoord*3.+vS*20.+uTime*.2); float a=smoothstep(.5,.12,d+(n-.5)*.22)*sin(3.1416*pow(vL,.6))*uA;
  vec3 c=(uSkyHor*.55+uSkyUp*.35+uSunCol*.10*(.6+q.y))*uTint+lampLight(vec3(0.),vec3(0.,1.,0.),1.)*0.; gl_FragColor=vec4(c,a); }` });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 5; return pts;
}

// ---------- 萤火虫 ----------
export function makeFireflies(areas, n = 90) {
  const r = rng(21), P = new Float32Array(n * 3), S = new Float32Array(n);
  for (let i = 0; i < n; i++) { const a = areas[i % areas.length], x = a[0] + (r() - .5) * a[2], z = a[1] + (r() - .5) * a[3]; P.set([x, Math.max(H(x, z), 0) + .35 + r() * 1.3, z], i * 3); S[i] = r(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aS', new THREE.BufferAttribute(S, 1));
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, uPx: PX, uN: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aS; uniform float uTime,uPx; varying float vB; void main(){ vec3 p=position+vec3(sin(uTime*.31+aS*40.),sin(uTime*.47+aS*90.)*.4,cos(uTime*.27+aS*70.))*.9; vB=smoothstep(.2,.9,sin(uTime*(.8+aS)+aS*60.)*.5+.5); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=clamp(.07*uPx/-v.z,1.5,14.); }`,
    fragmentShader: `uniform float uN; varying float vB; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.0,d); gl_FragColor=vec4(vec3(.85,1.,.35)*a*a*vB*uN*2.6,1.); }` });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.name = 'fireflies'; return pts;
}

// ---------- 简单的上色材质（一个颜色，吃同一套光） ----------
export function flatMaterial(col, { up = 0, wrap = .3, side = THREE.FrontSide } = {}) {
  return new THREE.ShaderMaterial({ side, uniforms: { ...U, uCol: { value: new THREE.Color(col) }, uUp: { value: up }, uWrap: { value: wrap } },
    vertexShader: `varying vec3 vP,vN; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: LIGHT + `uniform vec3 uCol; uniform float uUp,uWrap; varying vec3 vP,vN; void main(){ if(vP.y<uClip) discard; vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; vec3 c=lit(uCol,N,vP,1.,shadowAt(vP,N),uWrap)+uCol*uUp; gl_FragColor=vec4(fogged(c,vP),1.); }` });
}

// ---------- 贴着图的东西：照片、幕布、电视 ----------
const mapVS = `varying vec3 vP,vN; varying vec2 vU; uniform float uTime,uWave; void main(){ vU=uv; vec3 p=position; float pin=sqrt(max(0.,(1.-abs(uv.x-.5)*2.)*(1.-abs(uv.y-.5)*2.)*4.)); p.z+=(sin(uTime*1.3+p.y*1.7+p.x*1.3)*.5+sin(uTime*2.1+p.x*3.1)*.25)*uWave*pin; vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`;
export function photoMaterial(tex) {
  return new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...U, uMap: { value: tex }, uWave: { value: 0 }, uUp: { value: 0 } }, vertexShader: mapVS,
    fragmentShader: LIGHT + `uniform sampler2D uMap; uniform float uUp; varying vec3 vP,vN; varying vec2 vU; void main(){ if(vP.y<uClip) discard; vec3 N=normalize(vN); vec3 a=texture(uMap,vU).rgb*.86; if(!gl_FrontFacing){ N=-N; a=vec3(.62,.60,.56); }
  vec3 c=lit(a,N,vP,1.,shadowAt(vP,N),.45)+a*uUp; gl_FragColor=vec4(fogged(c,vP),1.); }` });
}
export function makeCloth(film) {                               // 露天电影的幕布
  const [x, y, z, ry, w, h] = film, u = { ...U, uMap: { value: null }, uMap2: { value: null }, uMix: { value: 0 }, uOn: { value: 0 }, uHas: { value: 0 }, uWave: { value: .035 } };
  const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: u, vertexShader: mapVS,
    fragmentShader: LIGHT + `uniform sampler2D uMap,uMap2; uniform float uMix,uOn,uHas; varying vec3 vP,vN; varying vec2 vU; void main(){ if(vP.y<uClip) discard; vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N;
  float weave=.94+.06*vnoise(vU*vec2(420.,560.)); vec3 a=vec3(.80,.78,.72)*weave; vec3 c=lit(a,N,vP,1.,shadowAt(vP,N),.5);
  if(gl_FrontFacing){ c*=1.-.82*uHas*uOn; vec3 im=mix(texture(uMap,vU).rgb,texture(uMap2,vU).rgb,uMix)*uHas; vec2 q=vU-.5; float vg=1.-dot(q,q)*.55; c+=(im*1.55+vec3(.035,.04,.05)*(1.-uHas))*uOn*vg*weave; } else c+=a*uOn*.05;
  gl_FragColor=vec4(fogged(c,vP),1.); }` });
  const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 14, 18), m); me.position.set(x, y, z); me.rotation.y = ry; me.name = 'cloth'; me.layers.enable(1); me.layers.enable(2);
  let cur = null; me.show = tex => { if (tex === cur) return; if (!cur) { u.uMap.value = u.uMap2.value = tex; u.uHas.value = 1; } else { u.uMap.value = u.uMix.value > .5 ? u.uMap2.value : u.uMap.value; u.uMap2.value = tex; u.uMix.value = 0; me.fading = true; } cur = tex; };
  me.tick = dt => { if (me.fading) { u.uMix.value = Math.min(1, u.uMix.value + dt * 2.2); if (u.uMix.value >= 1) { u.uMap.value = u.uMap2.value; u.uMix.value = 0; me.fading = false; } } };
  return me;
}
export function makeBeam(from, film) {                          // 放映机打出去的那道光
  const [x, y, z, ry, w, h] = film, c = Math.cos(ry), s = Math.sin(ry), A = from, V = [], I = [];
  const corner = (a, b) => [x + a * w / 2 * c, y + b * h / 2, z - a * w / 2 * s];
  const cs = [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)]; V.push(...A, ...cs.flat()); for (let i = 0; i < 4; i++) I.push(0, 1 + i, 1 + (i + 1) % 4);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setAttribute('aT', new THREE.Float32BufferAttribute([0, 1, 1, 1, 1], 1)); g.setIndex(I);
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, uOn: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `attribute float aT; varying float vT; varying vec3 vP; void main(){ vT=aT; vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
    fragmentShader: LIGHT + `uniform float uOn; varying float vT; varying vec3 vP; void main(){ float n=vnoise(vP.xy*3.+vec2(uTime*.12,0.))*.6+vnoise(vP.zy*9.-uTime*.2)*.4; float a=(.010+.022*n)*(1.-vT*.7)*uOn*(.85+.15*sin(uTime*24.)); gl_FragColor=vec4(vec3(.82,.88,1.)*a,1.); }` });
  const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.renderOrder = 6; me.name = 'beam'; return me;
}
export function makeTV(screen, texs) {
  const [x, y, z, ry, w, h] = screen, u = { ...U, uA: { value: texs[0] }, uB: { value: texs[1] || texs[0] }, uMix: { value: 0 }, uOn: { value: 1 } };
  const m = new THREE.ShaderMaterial({ uniforms: u,
    vertexShader: `varying vec2 vU; varying vec3 vP; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: LIGHT + `uniform sampler2D uA,uB; uniform float uMix,uOn; varying vec2 vU; varying vec3 vP; void main(){ vec2 q=vU-.5; vec2 uv=vU+q*dot(q,q)*.18; vec2 iu=vec2((uv.x-.5)*.82+.5,uv.y);
  vec3 im=mix(texture(uA,iu).rgb,texture(uB,iu).rgb,uMix); float sl=.82+.18*sin(uv.y*190.); float fl=.94+.06*sin(uTime*37.)+.04*vnoise(vec2(uTime*5.,uv.y*8.)); float vg=smoothstep(.72,.42,length(q*vec2(1.,1.15)));
  vec3 c=im*sl*fl*vg*2.3*uOn+vec3(.012,.014,.018)+uSkyHor*.05*pow(1.-vg,2.); gl_FragColor=vec4(fogged(c,vP),1.); }` });
  const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.position.set(x, y, z); me.rotation.y = ry; me.name = 'tv'; me.layers.enable(1);
  let i = 0, t = 0; me.tick = dt => { t += dt; if (u.uMix.value > 0 && u.uMix.value < 1) u.uMix.value = Math.min(1, u.uMix.value + dt * 1.5); if (t > 6) { t = 0; if (u.uMix.value >= 1) { u.uA.value = u.uB.value; u.uMix.value = 0; } i = (i + 1) % texs.length; u.uB.value = texs[i]; u.uMix.value = .001; } };
  return me;
}

// ---------- 牌子上的字 ----------
const decalVS = `varying vec3 vP,vN; varying vec2 vU; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`;
export function textDecal(w, h, { color = '#3d3027', px = 96, font = '500 %dpx Yozai, "PingFang SC", sans-serif', align = 'center', k = .74, up = 0 } = {}) {
  const cv = document.createElement('canvas'); cv.height = px; cv.width = Math.round(px * w / h); const cx = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.anisotropy = 8; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { ...U, uMap: { value: tex }, uCol: { value: new THREE.Color(color) }, uUp: { value: up } }, vertexShader: decalVS,
    fragmentShader: LIGHT + `uniform sampler2D uMap; uniform vec3 uCol; uniform float uUp; varying vec3 vP,vN; varying vec2 vU; void main(){ if(vP.y<uClip) discard; float a=texture(uMap,vU).a; if(a<.02) discard; vec3 N=normalize(vN); vec3 c=lit(uCol,N,vP,1.,shadowAt(vP,N),.4)+uCol*uUp; gl_FragColor=vec4(fogged(c,vP),a); }` });
  const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.renderOrder = 3;
  me.write = t => { cx.clearRect(0, 0, cv.width, cv.height); let s = px * k; cx.font = font.replace('%d', s); const tw = cx.measureText(t).width, max = cv.width * .92; if (tw > max) { s *= max / tw; cx.font = font.replace('%d', s); }
    cx.fillStyle = '#fff'; cx.textBaseline = 'middle'; cx.textAlign = align; cx.fillText(t, align === 'center' ? cv.width / 2 : align === 'left' ? cv.width * .04 : cv.width * .96, px * .53); tex.needsUpdate = true; me.text = t; };
  return me;
}

// ---------- 夹在绳子上的照片 ----------
export function makePrint(tex, w, h, at) {
  const g = new THREE.PlaneGeometry(w, h).translate(0, -h / 2 - .012, 0), me = new THREE.Mesh(g, photoMaterial(tex)); me.position.set(...at); me.layers.enable(1); me.layers.enable(2);
  const peg = new THREE.Mesh(new THREE.BoxGeometry(.016, .05, .022), flatMaterial('#b9976a')); peg.position.y = -.01; me.add(peg); me.seed = Math.random() * 9;
  me.tick = t => { me.rotation.x = Math.sin(t * 1.3 + me.seed) * .09 + Math.sin(t * 2.9 + me.seed * 2) * .04 + .05; me.rotation.z = Math.sin(t * .9 + me.seed * 3) * .03; };
  return me;
}
export function cardTexture(img, { w = 512, h = 640, pad = .055, foot = .16, bg = '#f4efe4' } = {}) {   // 相纸：白边加照片
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d'); c.fillStyle = bg; c.fillRect(0, 0, w, h);
  const x = w * pad, y = w * pad, W = w - 2 * x, Hh = h - y - h * foot, s = Math.max(W / img.width, Hh / img.height), sw = W / s, sh = Hh / s;
  c.drawImage(img, (img.width - sw) / 2, (img.height - sh) * .4, sw, sh, x, y, W, Hh);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export const loadImage = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('img ' + src)); i.src = src; });
export async function loadTexture(src) { const img = await loadImage(src), t = new THREE.Texture(img); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; return t; }

// ---------- 鱼漂和鱼线 ----------
export function makeBobber(tip) {
  const g = new THREE.Group(); g.name = 'bobber';
  const b = new THREE.Mesh(new THREE.SphereGeometry(.045, 12, 10), flatMaterial('#d8402c', { up: .15 })); const top = new THREE.Mesh(new THREE.SphereGeometry(.03, 10, 8), flatMaterial('#f4efe4', { up: .15 })); top.position.y = .035; b.add(top); b.layers.enable(1); top.layers.enable(1);
  const n = 16, lp = new Float32Array(n * 3), lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(lp, 3));
  const line = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: 0x8a8880, transparent: true, opacity: .7 })); line.frustumCulled = false;
  g.add(b, line); g.ball = b; g.at = new THREE.Vector3(tip[0] - .9, 0, tip[2] - 2.2); g.dip = 0; g.out = 1;
  g.tick = t => { const y = Math.sin(t * 1.7) * .012 - g.dip * .09; b.position.set(g.at.x, y + .01, g.at.z); b.rotation.z = Math.sin(t * 1.1) * .15;
    for (let i = 0; i < n; i++) { const u = i / (n - 1); lp[i * 3] = tip[0] + (g.at.x - tip[0]) * u; lp[i * 3 + 2] = tip[2] + (g.at.z - tip[2]) * u; lp[i * 3 + 1] = tip[1] + (y + .04 - tip[1]) * u - Math.sin(u * Math.PI) * .25 * (1 - g.dip * .8); } lg.attributes.position.needsUpdate = true; };
  return g;
}

// ---------- 漂在湖上的河灯 ----------
export function makeRiverLamps(c, n = 16) {
  const g = new THREE.Group(); g.name = 'riverlamps'; const r = rng(8);
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, uOn: { value: 1 } },
    vertexShader: `varying vec3 vP,vL; void main(){ vL=position; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: LIGHT + `uniform float uOn; varying vec3 vP,vL; void main(){ if(vP.y<uClip-.2) discard; float f=.85+.3*vnoise(vec2(uTime*6.,vP.x*3.+vP.z)); float core=smoothstep(.09,.0,length(vL.xz))*.8+.5; vec3 c=mix(vec3(1.,.42,.16),vec3(1.,.80,.42),core-.5)*core*f*(1.2+3.2*uOn)*smoothstep(-.02,.09,vL.y+.03)+uSkyHor*.08; gl_FragColor=vec4(fogged(c,vP),1.); }` });
  const geo = new THREE.CylinderGeometry(.075, .095, .11, 6, 1); geo.translate(0, .05, 0);
  for (let i = 0; i < n; i++) { const a = r() * 6.283, d = 3.6 + r() * 5.5, me = new THREE.Mesh(geo, m); me.userData = { a, d, s: r() * 9, w: (.02 + r() * .03) * (r() < .5 ? -1 : 1) }; me.layers.enable(1); g.add(me); }
  g.mat = m;
  g.tick = t => { for (const me of g.children) { const u = me.userData, a = u.a + t * u.w * .25; me.position.set(c[0] + Math.cos(a) * u.d * 1.15, Math.sin(t * 1.2 + u.s) * .012 - .012, c[2] + Math.sin(a) * u.d * .8 + 1.2); me.rotation.y = t * .1 + u.s; } };
  return g;
}
