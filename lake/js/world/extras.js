// 让这个地方活起来的小东西：灯、火、烟、萤火虫、幕布、电视、照片、牌子上的字、鱼漂、河灯
import * as THREE from '../../vendor/three.module.js';
import { U, LIGHT, LAMPS } from './glsl.js';
import { now } from './time.js';
import { rng } from './grass.js';
import { H } from './ground.js';
import { glowMaterial } from './props.js';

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
    vertexShader: `centroid varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: LIGHT + `centroid varying vec2 vU; uniform float uSeed; void main(){ vec2 u=vU; float n=fbm(vec2(u.x*3.2+uSeed,u.y*2.4-uTime*1.9+uSeed*3.)); float n2=vnoise(vec2(u.x*7.-uSeed,u.y*5.-uTime*3.4));
  float w=mix(.62,.10,pow(u.y,.8)); float d=abs(u.x-.5+(n-.5)*.34*u.y)/w; float a=smoothstep(1.,.25,d+(n2-.5)*.7*u.y)*smoothstep(1.,.55,u.y+(n-.5)*.5)*smoothstep(0.,.08,u.y);
  vec3 c=mix(vec3(1.,.20,.02),vec3(1.,.74,.30),smoothstep(.25,.9,a*(1.-u.y*.6))); gl_FragColor=vec4(c*a*2.6,1.); }` });
  for (let i = 0; i < 3; i++) { const q = new THREE.Mesh(new THREE.PlaneGeometry(.62, .78).translate(0, .39, 0), m.clone()); q.material.uniforms = { ...U, uSeed: { value: i * 2.7 } }; q.rotation.y = i * 1.05; q.position.set(c[0], c[1] + .10, c[2]); q.frustumCulled = false; q.layers.enable(1); g.add(q); }
  // 火星
  const n = 22, P = new Float32Array(n * 3), S = new Float32Array(n); for (let i = 0; i < n; i++) S[i] = i / n + Math.random() * .03;
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(P, 3)); pg.setAttribute('aS', new THREE.BufferAttribute(S, 1)); pg.boundingSphere = new THREE.Sphere(new THREE.Vector3(...c), 4);
  const pm = new THREE.ShaderMaterial({ uniforms: { ...U, uPx: PX, uC: { value: new THREE.Vector3(...c) } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aS; uniform float uTime,uPx; uniform vec3 uC; centroid varying float vL; void main(){ float l=fract(uTime*(.22+.2*fract(aS*7.3))+aS); vL=l; vec3 p=uC+vec3(sin(aS*50.+l*5.)*.22*l+l*l*.5,.3+l*2.3,cos(aS*31.+l*4.)*.22*l+l*l*.3); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=max(1.,.028*uPx/-v.z); }`,
    fragmentShader: `centroid varying float vL; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.1,d)*(1.-vL)*(1.-vL); gl_FragColor=vec4(vec3(1.,.5,.15)*a*3.,1.); }` });
  const sp = new THREE.Points(pg, pm); sp.frustumCulled = false; g.add(sp);
  return g;
}

// ---------- 烟、热气：一团一团往上飘 ----------
export function makePuffs(c, { n = 14, rise = 3.2, drift = 2.2, size = .9, rate = .07, alpha = .5, tint = [1, 1, 1], spread = .12 } = {}) {
  const P = new Float32Array(n * 3), S = new Float32Array(n); for (let i = 0; i < n; i++) S[i] = (i + Math.random() * .5) / n;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aS', new THREE.BufferAttribute(S, 1));
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, uPx: PX, uC: { value: new THREE.Vector3(...c) }, uK: { value: new THREE.Vector4(rise, drift, size, rate) }, uA: { value: alpha }, uTint: { value: new THREE.Vector3(...tint) }, uSp: { value: spread } }, transparent: true, depthWrite: false,
    vertexShader: `attribute float aS; uniform float uTime,uPx,uWind,uSp; uniform vec3 uC; uniform vec4 uK; centroid varying float vL,vS; void main(){ float l=fract(uTime*uK.w+aS); vL=l; vS=aS;
  vec3 p=uC+vec3(0.,l*uK.x,0.)+vec3(.86,0.,.5)*pow(l,1.6)*uK.y*uWind+vec3(sin(aS*40.+uTime*.7),0.,cos(aS*57.+uTime*.6))*(uSp+l*.35);
  vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=min(400.,uK.z*(.3+l*1.2)*uPx/-v.z); }`,
    fragmentShader: LIGHT + `uniform float uA; uniform vec3 uTint; centroid varying float vL,vS; void main(){ vec2 q=gl_PointCoord-.5; float d=length(q); float n=vnoise(gl_PointCoord*3.+vS*20.+uTime*.2); float a=smoothstep(.5,.12,d+(n-.5)*.22)*sin(3.1416*pow(vL,.6))*uA;
  vec3 c=(uSkyHor*.55+uSkyUp*.35+uSunCol*.10*(.6+q.y))*uTint+lampLight(vec3(0.),vec3(0.,1.,0.),1.)*0.; gl_FragColor=vec4(c,a); }` });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 5; return pts;
}

// ---------- 萤火虫 ----------
export function makeFireflies(areas, n = 90) {
  const r = rng(21), P = new Float32Array(n * 3), S = new Float32Array(n);
  for (let i = 0; i < n; i++) { const a = areas[i % areas.length], x = a[0] + (r() - .5) * a[2], z = a[1] + (r() - .5) * a[3]; P.set([x, Math.max(H(x, z), 0) + .35 + r() * 1.3, z], i * 3); S[i] = r(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aS', new THREE.BufferAttribute(S, 1));
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, uPx: PX, uN: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aS; uniform float uTime,uPx; centroid varying float vB; void main(){ vec3 p=position+vec3(sin(uTime*.31+aS*40.),sin(uTime*.47+aS*90.)*.4,cos(uTime*.27+aS*70.))*.9; vB=smoothstep(.2,.9,sin(uTime*(.8+aS)+aS*60.)*.5+.5); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=clamp(.07*uPx/-v.z,1.5,14.); }`,
    fragmentShader: `uniform float uN; centroid varying float vB; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.0,d); gl_FragColor=vec4(vec3(.85,1.,.35)*a*a*vB*uN*2.6,1.); }` });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.name = 'fireflies'; return pts;
}

// ---------- 简单的上色材质（一个颜色，吃同一套光） ----------
export function flatMaterial(col, { up = 0, wrap = .3, side = THREE.FrontSide } = {}) {
  return new THREE.ShaderMaterial({ side, uniforms: { ...U, uCol: { value: new THREE.Color(col) }, uUp: { value: up }, uWrap: { value: wrap } },
    vertexShader: `centroid varying vec3 vP,vN; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: LIGHT + `uniform vec3 uCol; uniform float uUp,uWrap; centroid varying vec3 vP,vN; void main(){ if(vP.y<uClip) discard; vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; vec3 c=lit(uCol,N,vP,1.,shadowAt(vP,N),uWrap)+uCol*uUp; gl_FragColor=vec4(fogged(c,vP),1.); }` });
}

// ---------- 贴着图的东西：照片、幕布、电视 ----------
const mapVS = `centroid varying vec3 vP,vN; centroid varying vec2 vU; uniform float uTime,uWave; void main(){ vU=uv; vec3 p=position; float pin=sqrt(max(0.,(1.-abs(uv.x-.5)*2.)*(1.-abs(uv.y-.5)*2.)*4.)); p.z+=(sin(uTime*1.3+p.y*1.7+p.x*1.3)*.5+sin(uTime*2.1+p.x*3.1)*.25)*uWave*pin; vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`;
export function photoMaterial(tex) {
  return new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...U, uMap: { value: tex }, uWave: { value: 0 }, uUp: { value: 0 } }, vertexShader: mapVS,
    fragmentShader: LIGHT + `uniform sampler2D uMap; uniform float uUp; centroid varying vec3 vP,vN; centroid varying vec2 vU; void main(){ if(vP.y<uClip) discard; vec3 N=normalize(vN); vec3 a=texture(uMap,vU).rgb*.86; if(!gl_FrontFacing){ N=-N; a=vec3(.62,.60,.56); }
  vec3 c=lit(a,N,vP,1.,shadowAt(vP,N),.45)+a*uUp; gl_FragColor=vec4(fogged(c,vP),1.); }` });
}
export function makeCloth(film) {                               // 露天电影的幕布
  const [x, y, z, ry, w, h] = film, u = { ...U, uMap: { value: null }, uMap2: { value: null }, uMix: { value: 0 }, uOn: { value: 0 }, uHas: { value: 0 }, uWave: { value: .035 } };
  const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: u, vertexShader: mapVS,
    fragmentShader: LIGHT + `uniform sampler2D uMap,uMap2; uniform float uMix,uOn,uHas; centroid varying vec3 vP,vN; centroid varying vec2 vU; void main(){ if(vP.y<uClip) discard; vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N;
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
    vertexShader: `attribute float aT; centroid varying float vT; centroid varying vec3 vP; void main(){ vT=aT; vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
    fragmentShader: LIGHT + `uniform float uOn; centroid varying float vT; centroid varying vec3 vP; void main(){ float n=vnoise(vP.xy*3.+vec2(uTime*.12,0.))*.6+vnoise(vP.zy*9.-uTime*.2)*.4; float a=(.010+.022*n)*(1.-vT*.7)*uOn*(.85+.15*sin(uTime*24.)); gl_FragColor=vec4(vec3(.82,.88,1.)*a,1.); }` });
  const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.renderOrder = 6; me.name = 'beam'; return me;
}
// 没人放片的时候，屏幕上一直开着落日飞车（一段静音循环的录像）；录像还没来、或者手机不让它自己放，就轮着映几张游戏画面
export function makeTV(screen, texs, crt = 1) {
  const [x, y, z, ry, w, h] = screen, S = w / h, asp = tex => { const im = tex.image; return im && (im.videoWidth || im.width) / (im.videoHeight || im.height) || 16 / 9; };
  const fill = (tex, v) => { const a = asp(tex); a > S ? v.set(S / a, 1) : v.set(1, a / S); }, whole = (tex, v) => v.set(S / asp(tex), 1);      // 铺满；或者整幅放进去，两边留黑
  const u = { ...U, uA: { value: texs[0] }, uB: { value: texs[0] }, uMix: { value: 0 }, uOn: { value: 1 }, uFit: { value: new THREE.Vector2(1, 1) }, uFit2: { value: new THREE.Vector2(1, 1) }, uVid: { value: new THREE.Vector2(0, 0) }, uCrt: { value: crt } }; fill(texs[0], u.uFit.value); fill(texs[0], u.uFit2.value);
  const m = new THREE.ShaderMaterial({ uniforms: u,
    vertexShader: `centroid varying vec2 vU; centroid varying vec3 vP; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: LIGHT + `uniform sampler2D uA,uB; uniform float uMix,uOn,uCrt; uniform vec2 uFit,uFit2,uVid; centroid varying vec2 vU; centroid varying vec3 vP;
  vec3 px(sampler2D s,vec2 p,float v){ vec3 c=texture(s,p).rgb; if(v>.5) c=mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)); return c*step(0.,p.x)*step(p.x,1.); }      // 录像的颜色显卡不会自动换算，这里自己换
  void main(){ vec2 q=vU-.5; vec2 uv=vU+q*dot(q,q)*.18*uCrt; vec2 iu=(uv-.5)*uFit+.5, iv=(uv-.5)*uFit2+.5;
  vec3 im=mix(px(uA,iu,uVid.x),px(uB,iv,uVid.y),uMix); float sl=1.-.18*uCrt*(1.-sin(uv.y*190.)); float fl=1.-.06*uCrt*(1.-sin(uTime*37.))+.04*vnoise(vec2(uTime*5.,uv.y*8.)); float vg=mix(1.-.5*dot(q,q),smoothstep(.72,.42,length(q*vec2(1.,1.15))),uCrt);
  vec3 c=im*sl*fl*vg*2.3*uOn+vec3(.012,.014,.018)+uSkyHor*.05*pow(1.-vg,2.); gl_FragColor=vec4(fogged(c,vP),1.); }` });
  const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.position.set(x, y, z); me.rotation.y = ry; me.name = 'tv'; me.layers.enable(1);
  let i = 0, t = 0, film = false, loop = null;
  const isV = tex => tex.isVideoTexture ? 1 : 0, put = tex => { u.uA.value = u.uB.value = tex; u.uVid.value.set(isV(tex), isV(tex)); u.uMix.value = 0; }, to = tex => { if (u.uMix.value > .5) { u.uA.value = u.uB.value; u.uVid.value.x = u.uVid.value.y; u.uFit.value.copy(u.uFit2.value); } u.uB.value = tex; u.uVid.value.y = isV(tex); fill(tex, u.uFit2.value); u.uMix.value = .001; };
  me.loop = l => { loop = l; };
  me.show = tex => { film = true; whole(tex, u.uFit.value); u.uFit2.value.copy(u.uFit.value); put(tex); };       // 看片
  me.rest = () => { if (!film) return; film = false; t = 0; const tex = loop && loop.ok ? loop.tex : texs[i]; fill(tex, u.uFit.value); u.uFit2.value.copy(u.uFit.value); put(tex); };      // 看完了，回到游戏
  me.tick = dt => { if (u.uMix.value > 0 && u.uMix.value < 1) u.uMix.value = Math.min(1, u.uMix.value + dt * 1.5); if (film) return;
    if (loop && loop.ok) { if (u.uB.value !== loop.tex) to(loop.tex); return; } t += dt; if (t > 6 && texs.length > 1) { t = 0; i = (i + 1) % texs.length; to(texs[i]); } };
  return me;
}
// 一段自己循环的录像，没有声音。want(true) 才放，want(false) 就停，不白白费电；手机拦着不让放时，等客人碰一下屏幕再试
export function makeLoop(srcs) {
  const v = document.createElement('video'), tex = new THREE.VideoTexture(v), me = { ok: false, tex, video: v }; let on = false, busy = false, held = false;
  v.muted = v.defaultMuted = v.loop = v.playsInline = true; v.preload = 'auto'; for (const [k, a] of [['muted', ''], ['playsinline', ''], ['webkit-playsinline', ''], ['x5-playsinline', ''], ['x5-video-player-type', 'h5-page']]) v.setAttribute(k, a);
  for (const [src, type] of srcs) { const s = document.createElement('source'); s.src = src; s.type = type; v.append(s); }
  tex.colorSpace = THREE.SRGBColorSpace; tex.generateMipmaps = false; tex.minFilter = tex.magFilter = THREE.LinearFilter;
  v.addEventListener('timeupdate', () => { if (v.currentTime > .05 && v.readyState > 1) me.ok = true; });
  const go = () => { if (!on || busy || !v.paused) return; busy = true; Promise.resolve(v.play()).then(() => { held = false; }, () => { held = true; }).then(() => { busy = false; if (!on) v.pause(); }); };
  for (const n of ['touchend', 'click']) addEventListener(n, () => { if (held) { held = false; go(); } }, { passive: true });
  me.want = w => { if (w === on && (!w || !v.paused || busy || held)) return; on = w; if (w) { if (!held) go(); } else if (!busy) v.pause(); };
  return me;
}

// ---------- 幕布上投的影：不放的时候看不见，露出后面那块白布 ----------
export function makeProj(screen, tex0) {
  const [x, y, z, ry, w, h] = screen, u = { ...U, uA: { value: tex0 }, uB: { value: tex0 }, uMix: { value: 0 }, uOn: { value: 0 }, uFit: { value: new THREE.Vector2(1, 1) }, uFit2: { value: new THREE.Vector2(1, 1) } };
  const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false,
    vertexShader: `centroid varying vec2 vU; centroid varying vec3 vP; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: LIGHT + `uniform sampler2D uA,uB; uniform float uOn,uMix; uniform vec2 uFit,uFit2; centroid varying vec2 vU; centroid varying vec3 vP; void main(){ vec2 q=vU-.5; vec2 iu=q*uFit+.5, iv=q*uFit2+.5;
  vec3 im=mix(texture(uA,iu).rgb*step(0.,iu.x)*step(iu.x,1.),texture(uB,iv).rgb*step(0.,iv.x)*step(iv.x,1.),uMix); float fl=.97+.03*sin(uTime*23.)+.02*vnoise(vec2(uTime*3.,vU.y*5.)); float ed=smoothstep(.5,.47,abs(q.x))*smoothstep(.5,.46,abs(q.y)); float vg=1.-.25*dot(q,q)*2.;
  vec3 c=im*fl*vg*1.55+vec3(.030,.028,.034); gl_FragColor=vec4(fogged(c,vP),uOn*ed); }` });
  const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.position.set(x, y, z); me.rotation.y = ry; me.name = 'proj'; me.layers.enable(1); me.visible = false;
  // 换一张：从现在这张慢慢化过去。放片时马上换；不放片时，墙上轻轻映着几幅片子里的画面
  let k = 0, film = false, list = null, li = 0, tm = 0; const fitOf = (tex, v) => { const im = tex.image, a = im ? im.width / im.height : .75; v.set((w / h) / a, 1); };
  const to = tex => { if (u.uMix.value > .5) { u.uA.value = u.uB.value; u.uFit.value.copy(u.uFit2.value); } u.uB.value = tex; fitOf(tex, u.uFit2.value); u.uMix.value = .001; };
  me.lvl = 0; me.show = to; me.idle = l => { list = l; li = 0; if (!film) { u.uA.value = u.uB.value = l[0]; fitOf(l[0], u.uFit.value); fitOf(l[0], u.uFit2.value); u.uMix.value = 0; } };
  me.on = v => { if (film === !!v) return; film = !!v; tm = 0; if (!film && list) to(list[li]); };
  me.tick = dt => { const want = film ? 1 : list ? me.lvl : 0; k += (want - k) * Math.min(1, dt * (film ? 3.5 : 1.6)); u.uOn.value = k; me.visible = k > .01; if (u.uMix.value > 0 && u.uMix.value < 1) u.uMix.value = Math.min(1, u.uMix.value + dt * (film ? 2.4 : .8)); else if (u.uMix.value >= 1) { u.uA.value = u.uB.value; u.uFit.value.copy(u.uFit2.value); u.uMix.value = 0; }
    if (!film && list && list.length > 1 && (tm += dt) > 12) { tm = 0; li = (li + 1) % list.length; to(list[li]); } }; me.k = () => k;
  return me;
}

// ---------- 牌子上的字 ----------
const decalVS = `centroid varying vec3 vP,vN; centroid varying vec2 vU; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`;
export function textDecal(w, h, { color = '#3d3027', px = 96, font = '500 %dpx Yozai, "PingFang SC", sans-serif', align = 'center', k = .74, up = 0, bold = 0 } = {}) {
  const cv = document.createElement('canvas'); cv.height = px; cv.width = Math.round(px * w / h); const cx = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.anisotropy = 8; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { ...U, uMap: { value: tex }, uCol: { value: new THREE.Color(color) }, uUp: { value: up } }, vertexShader: decalVS,
    fragmentShader: LIGHT + `uniform sampler2D uMap; uniform vec3 uCol; uniform float uUp; centroid varying vec3 vP,vN; centroid varying vec2 vU; void main(){ if(vP.y<uClip) discard; float a=texture(uMap,vU).a; if(a<.02) discard; vec3 N=normalize(vN); vec3 c=lit(uCol,N,vP,1.,shadowAt(vP,N),.4)+uCol*uUp; gl_FragColor=vec4(fogged(c,vP),a); }` });
  const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.renderOrder = 3;
  me.write = t => { cx.clearRect(0, 0, cv.width, cv.height); let s = px * k; cx.font = font.replace('%d', s); const tw = cx.measureText(t).width, max = cv.width * .92; if (tw > max) { s *= max / tw; cx.font = font.replace('%d', s); }
    cx.fillStyle = '#fff'; cx.textBaseline = 'middle'; cx.textAlign = align; { const X_ = align === 'center' ? cv.width / 2 : align === 'left' ? cv.width * .04 : cv.width * .96; cx.fillText(t, X_, px * .53); if (bold) { cx.strokeStyle = '#fff'; cx.lineJoin = 'round'; cx.lineWidth = s * bold; cx.strokeText(t, X_, px * .53); } } tex.needsUpdate = true; me.text = t; };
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
    vertexShader: `centroid varying vec3 vP,vL; void main(){ vL=position; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: LIGHT + `uniform float uOn; centroid varying vec3 vP,vL; void main(){ if(vP.y<uClip-.2) discard; float f=.85+.3*vnoise(vec2(uTime*6.,vP.x*3.+vP.z)); float core=smoothstep(.09,.0,length(vL.xz))*.8+.5; vec3 c=mix(vec3(1.,.42,.16),vec3(1.,.80,.42),core-.5)*core*f*(1.2+3.2*uOn)*smoothstep(-.02,.09,vL.y+.03)+uSkyHor*.08; gl_FragColor=vec4(fogged(c,vP),1.); }` });
  const geo = new THREE.CylinderGeometry(.075, .095, .11, 6, 1); geo.translate(0, .05, 0);
  for (let i = 0; i < n; i++) { const a = r() * 6.283, d = 3.6 + r() * 5.5, me = new THREE.Mesh(geo, m); me.userData = { a, d, s: r() * 9, w: (.02 + r() * .03) * (r() < .5 ? -1 : 1) }; me.layers.enable(1); g.add(me); }
  g.mat = m;
  g.tick = t => { for (const me of g.children) { const u = me.userData, a = u.a + t * u.w * .25; me.position.set(c[0] + Math.cos(a) * u.d * 1.15, Math.sin(t * 1.2 + u.s) * .012 - .012, c[2] + Math.sin(a) * u.d * .8 + 1.2); me.rotation.y = t * .1 + u.s; } };
  return g;
}

// ---------- 雨和雪：只在来客身边十几米里下，屋里不下 ----------
export function makeWeather(n = 1600) {
  const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), a = new Float32Array(n); for (let i = 0; i < n; i++) { p[i * 3] = Math.random(); p[i * 3 + 1] = Math.random(); p[i * 3 + 2] = Math.random(); a[i] = Math.random(); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(a, 1));
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, uPx: PX, uAmt: { value: 0 }, uSnowP: { value: 1 }, uBox: { value: new THREE.Vector4(4.25, 13.75, -5.75, -.25) }, uRoofIn: { value: new THREE.Vector4(9, 8.08, .45, 0) } }, transparent: true, depthWrite: false,
    vertexShader: `attribute float aS; uniform float uTime,uPx,uAmt,uSnowP,uWind; uniform vec4 uBox,uRoofIn; centroid varying float vA,vK;
void main(){ float fall=mix(9.5,1.1+aS*.7,uSnowP); vec3 R=vec3(18.,13.,18.);
  vec3 q=position*R; q.y-=uTime*fall; q.x+=uTime*mix(1.6,.5,uSnowP)*uWind+sin(uTime*.9+aS*40.)*.35*uSnowP; q.z+=cos(uTime*.7+aS*31.)*.3*uSnowP;
  vec3 c=cameraPosition; vec3 w=c+mod(q-c+R*.5,R)-R*.5;
  float ins=step(uBox.x,w.x)*step(w.x,uBox.y)*step(uBox.z,w.z)*step(w.z,uBox.w)*step(w.y,mix(7.4,99.,uRoofIn.w));            // 人在屋里：整间大屋的范围里都不飘
  vec4 mv=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*mv; float d=-mv.z;
  vA=step(aS,uAmt)*(1.-ins)*smoothstep(.3,1.2,d)*smoothstep(9.,6.,d); vK=uSnowP;
  gl_PointSize=mix(.20,.034+.04*aS,uSnowP)*uPx/max(d,.3); if(vA<.01) gl_Position=vec4(2.,2.,2.,1.); }`,
    fragmentShader: `uniform vec3 uSkyUp,uSkyHor,uSunCol; centroid varying float vA,vK; void main(){ vec2 q=gl_PointCoord-.5; float a=mix(smoothstep(.05,.0,abs(q.x+q.y*.12))*smoothstep(.5,.15,abs(q.y))*.5,smoothstep(.5,.1,length(q)),vK);
  vec3 c=(uSkyUp*.9+uSkyHor*.7+uSunCol*.12+.05)*mix(.8,1.3,vK); c=mix(c,clamp(c,vec3(.30,.33,.40),vec3(.78,.81,.87)),vK); gl_FragColor=vec4(c,a*vA*mix(.75,1.,vK)); }` });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 7; return pts;
}

// ---------- 雪地上的脚印：来客自己踩的、阿鱼去码头那一趟、喜多在院子里转的 ----------
export function makeTracks(n = 420) {
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, -1, 0, 1, 1, 0, 1], 3)); g.setIndex([0, 2, 1, 1, 2, 3]);
  const P = new Float32Array(n * 4), S = new Float32Array(n * 2); const aP = new THREE.InstancedBufferAttribute(P, 4), aS = new THREE.InstancedBufferAttribute(S, 2); aP.setUsage(THREE.DynamicDrawUsage); aS.setUsage(THREE.DynamicDrawUsage);
  g.setAttribute('iP', aP); g.setAttribute('iS', aS); g.instanceCount = 0;
  const m = new THREE.ShaderMaterial({ uniforms: { ...U }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    vertexShader: `attribute vec4 iP; attribute vec2 iS; centroid varying vec2 vU; centroid varying vec3 vP; centroid varying float vK,vA;
void main(){ float c=cos(iP.w),s=sin(iP.w); vec2 q=position.xz*(iS.y>.5?vec2(.075,.085):vec2(.075,.16))*iS.x; vU=position.xz; vK=iS.y; vA=iP.w;
  vP=vec3(iP.x+q.x*c+q.y*s,iP.y+.018,iP.z-q.x*s+q.y*c); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: LIGHT + `centroid varying vec2 vU; centroid varying vec3 vP; centroid varying float vK,vA;
void main(){
  float d; vec2 u=vU;
  if(vK>.5){ d=length((u-vec2(0.,-.25))*vec2(1.25,1.5)); for(int i=0;i<4;i++){ float a=(float(i)-1.5)*.62; d=min(d,length(u-vec2(sin(a)*.62,.42+cos(a)*.28))*2.6+.25); } }   // 狗爪：一个掌垫四个趾
  else { u.x*=1.+.35*smoothstep(-.2,-1.,u.y); float sole=length((u-vec2(0.,.34))*vec2(1.12,1.55)); float heel=length((u-vec2(0.,-.62))*vec2(1.5,2.7)); float waist=length((u-vec2(0.,-.22))*vec2(2.1,1.5)); d=min(min(sole,heel),waist); }             // 靴子：前掌和后跟
  float in_=1.-smoothstep(.72,.98,d); if(in_<.01) discard;
  float c=cos(vA),s=sin(vA); vec2 n2=normalize(vU+1e-4); vec2 nw=vec2(n2.x*c+n2.y*s,-n2.x*s+n2.y*c);       // 坑沿朝外的方向（世界里）
  float wall=smoothstep(.45,.9,d); float lit_=dot(nw,normalize(uSunDir.xz+1e-4));
  vec3 a=SNOW*mix(vec3(.80,.86,.97),vec3(1.),.25);
  float sh=shadowAt(vP,vec3(0.,1.,0.));
  vec3 col=a*(uSunCol*max(uSunDir.y,0.)*sh*(.42+.55*wall*max(-lit_,0.)-.25*wall*max(lit_,0.))+skyAmb(vec3(0.,1.,0.))*(.80-.12*wall)+lampLight(vP,vec3(0.,1.,0.),.6));
  gl_FragColor=vec4(fogged(col,vP),in_*smoothstep(.3,.8,uSnow)*.92);
}` });
  const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.name = 'tracks'; me.renderOrder = 2; let k = 0, count = 0;
  me.add = (x, z, ang, size = 1, paw = 0) => { const y = H(x, z); if (y < .5) return; P.set([x, y, z, ang], k * 4); S.set([size, paw], k * 2); k = (k + 1) % n; count = Math.min(n, count + 1); g.instanceCount = count; aP.needsUpdate = aS.needsUpdate = true; };
  // 一串脚印：沿着几个点走过去，左一脚右一脚
  me.trail = (pts, { stride = .62, half = .11, size = 1, paw = 0, jit = .02 } = {}) => { const r = rng(pts.length * 7 + (paw ? 3 : 1)); let side = 1, carry = 0;
    for (let i = 0; i < pts.length - 1; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L, ang = Math.atan2(dx, dz);
      for (let s = carry; s < L; s += stride) { me.add(ax + dx * s + dz * half * side + (r() - .5) * jit, az + dz * s - dx * half * side + (r() - .5) * jit, ang + (r() - .5) * .16 + side * .07 * (paw ? 0 : 1), size, paw); side = -side; carry = s + stride - L; } } };
  return me;
}

// ---------- 电视不放片时的画面：一页片单，四张封面；幕布不放片时：片子里的一角 ----------
const canvasTex = cv => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
export function filmStill(im, asp, y = .47) { const W = 960, H = Math.round(W / asp), cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'), sh = im.width / asp; c.imageSmoothingQuality = 'high'; c.drawImage(im, 0, Math.min(im.height - sh, im.height * y), im.width, sh, 0, 0, W, H); return canvasTex(cv); }

// ---------- 雪地里的一盏小提灯 ----------
export function makeLantern([x, y, z], ry = .3, s = 1, post = null) {
  const g = new THREE.Group(), iron = flatMaterial('#2f2a27'), add = (geo, px, py, pz) => { const m = new THREE.Mesh(geo, iron); m.position.set(px, py, pz); m.layers.enable(1); m.layers.enable(2); g.add(m); };
  add(new THREE.BoxGeometry(.150, .018, .150), 0, .009, 0); add(new THREE.BoxGeometry(.142, .014, .142), 0, .213, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) add(new THREE.BoxGeometry(.012, .19, .012), a * .063, .113, b * .063);
  add(new THREE.CylinderGeometry(.018, .098, .062, 4).rotateY(Math.PI / 4), 0, .250, 0); add(new THREE.CylinderGeometry(.020, .020, .022, 12), 0, .290, 0); add(new THREE.TorusGeometry(.034, .0045, 6, 18), 0, .327, 0);
  if (post) { const c = Math.cos(ry), n = Math.sin(ry), ex = (post[0] * c - post[1] * n) / s, ez = (post[0] * n + post[1] * c) / s, L = Math.hypot(ex, ez), dx = ex / L, dz = ez / L, P = (a, b) => new THREE.Vector3(dx * a, b, dz * a);      // 从柱子上伸出来的弯铁钩，灯挂在钩上
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([P(L - .02, .47), P(L * .55, .475), P(.05, .455), P(-.030, .425), P(-.030, .375), P(.004, .356), P(.026, .374)]), 40, .0075, 8), iron); m.layers.enable(1); m.layers.enable(2); g.add(m); const q = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([P(L - .02, .33), P(L * .72, .38), P(L * .48, .468)]), 20, .0060, 8), iron); q.layers.enable(1); g.add(q); }
  const wax = new THREE.Mesh(new THREE.CylinderGeometry(.024, .026, .070, 14), flatMaterial('#efe2c6', { up: .55 })); wax.position.y = .053; wax.layers.enable(1); g.add(wax);
  const q = new THREE.SphereGeometry(.017, 12, 10).scale(1, 1.75, 1).translate(0, .114, 0), col = new Float32Array(q.attributes.position.count * 4); for (let i = 0; i < col.length; i += 4) { col[i] = 1; col[i + 1] = .74; col[i + 2] = .36; col[i + 3] = 1; } q.setAttribute('color', new THREE.BufferAttribute(col, 4));
  const f = new THREE.Mesh(q, glowMaterial(9, .7)); f.layers.enable(1); g.add(f); g.flame = f; g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); g.name = 'pathlantern'; return g;
}
