// 从外面看的窗：不是真的屋里，是按视线算出来的一间小小的暖房间。后墙有书架和画，顶上吊着一盏灯，两边挂窗帘
import * as THREE from '../../vendor/three.module.js';
import { LIGHT, U } from './glsl.js';
import { GLOW } from './props.js';
export function cosyWindows(m, doorV) {
  const g = m.geometry, p = g.attributes.position, n = p.count, Q = new Float32Array(n * 4), T = new Float32Array(n * 3), at = k => new THREE.Vector3().fromBufferAttribute(p, k);
  for (let o = 0; o + 195 < n; o += 196) { const A = at(o), B = at(o + 182), C = at(o + 13), t = B.sub(A), W = t.length(), H = C.sub(A).length(); t.divideScalar(W);
    for (let k = 0; k < 196; k++) { Q.set([(Math.floor(k / 14) / 13 - .5) * W, (k % 14 / 13 - .5) * H, W, H], (o + k) * 4); T.set([t.x, t.y, t.z], (o + k) * 3); } }
  g.setAttribute('q', new THREE.BufferAttribute(Q, 4)); g.setAttribute('tn', new THREE.BufferAttribute(T, 3));
  m.material = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...U, uGlowK: GLOW, uDoorV: doorV },
    vertexShader: `attribute vec4 q; attribute vec3 tn; centroid varying vec3 vP,vN,vT; centroid varying vec4 vQ; void main(){ vQ=q; vT=tn; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normal; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: LIGHT + /* glsl */`
centroid varying vec3 vP,vN,vT; centroid varying vec4 vQ; uniform float uGlowK,uDoorV;
void main(){
  if(vP.y<uClip) discard; if(uDoorV>.5&&vP.z<-5.6) discard;
  vec3 N=normalize(vN), V=normalize(vP-cameraPosition), T=normalize(vT); float W=vQ.z, H=vQ.w, dist=length(vP-cameraPosition);
  vec2 cen=(vP-T*vQ.x).xz; float id=hash12(floor(cen*2.+.5)+3.);
  vec3 d=vec3(dot(V,T),V.y,-dot(V,N)); d.z=max(d.z,.04); d.x+=d.x<0.?-1e-4:1e-4; d.y+=d.y<0.?-1e-4:1e-4;
  vec3 p=vec3(vQ.x,vQ.y,0.); float X=W*.5+.55, Y0=-H*.5-.86, Y1=H*.5+.40, D=1.75+.5*id;
  float tx=((d.x>0.?X:-X)-p.x)/d.x, ty=((d.y>0.?Y1:Y0)-p.y)/d.y, tz=D/d.z, t=min(tx,min(ty,tz)); vec3 h=p+d*t;
  vec3 L=vec3((id-.5)*W*.5,H*.5-.10,D*.52); float li=1.15/(.30+dot(h-L,h-L)*.62);
  vec3 a;
  if(t==tz){
    a=vec3(.86,.62,.38); a=mix(a,vec3(.36,.19,.09)*(.86+.28*step(.5,fract(h.x*5.))),step(h.y,Y0+.82));
    float sx=(fract(id*7.)-.5)*W*.7; vec2 s=vec2(h.x-sx,h.y+.02);
    if(abs(s.x)<.46&&abs(s.y-.12)<.50){ float row=floor((s.y+.38)/.25), fy=fract((s.y+.38)/.25), bk=floor(s.x*21.+row*7.), hb=hash12(vec2(bk,row+id*40.)); vec3 b=mix(vec3(.55,.17,.10),vec3(.16,.26,.24),hb); b=mix(b,vec3(.80,.62,.34),step(.72,hash12(vec2(bk,row+9.))));
      a=mix(vec3(.13,.07,.035),b,step(.10,fy)*step(fy,.60+.28*hb)*step(.12,fract(s.x*21.+row*7.))); }
    vec2 f=vec2(h.x-sx+(sx<0.?-1.:1.)*.82,h.y-.12); if(max(abs(f.x)/.17,abs(f.y)/.22)<1.) a=max(abs(f.x)/.17,abs(f.y)/.22)<.80?mix(vec3(.20,.34,.38),vec3(.86,.70,.44),smoothstep(-.2,.2,f.y)):vec3(.24,.12,.05);
  } else if(t==ty){ a=d.y>0.?vec3(.52,.29,.13)*(.80+.35*step(.16,fract(h.x*3.1))):vec3(.34,.17,.08); }
  else a=vec3(.70,.47,.27);
  vec3 c=a*li;
  float tl=max(dot(L-p,d),0.), dl=length(p+d*tl-L); c+=vec3(1.,.80,.50)*(smoothstep(.105,.075,dl)*3.2+exp(-dl*dl*16.)*.85)*step(tl,t+.2);
  // 窗帘：两边各一幅，中间收腰
  vec2 k=p.xy+d.xy*(.09/d.z); float ex=W*.5*(.74+.13*smoothstep(-.1,-.42,k.y/H)+.05*id), fo=.5+.5*sin(k.x*(44.+9.*id)+sin(k.y*3.+id*9.)*1.4); vec3 cu=mix(vec3(.93,.70,.44),vec3(.88,.55,.34),step(.55,id))*(.30+.42*fo);
  c=mix(c,cu,smoothstep(ex-.012,ex+.012,abs(k.x))); c=mix(c,cu*1.05,smoothstep(H*.5-.115,H*.5-.10,k.y+.012*sin(k.x*30.)));
  vec3 av=vec3(1.5,1.12,.80)*(.80+.45*exp(-dot(vQ.xy/vec2(W,H),vQ.xy/vec2(W,H))*5.)); c=mix(c,av,smoothstep(16.,42.,dist)*.8);      // 远了只剩一团暖光
  c*=vec3(1.,.68,.37)*uGlowK*.86;
  // 玻璃：斜着看映一点天，冬天角上结一点霜
  float nv=abs(dot(V,N)), fr=.03+.97*pow(1.-nv,5.); c=mix(c,mix(uSkyHor,uSkyUp,.4),clamp(fr,0.,.85));
  vec2 e=abs(vQ.xy)/vec2(W,H); float fz=uSnow*smoothstep(.36,.56,max(e.x,e.y)+.10*vnoise(vP.xy*17.+vP.z*13.)+.12*(e.x*e.y*4.-.5))*(.45+.4*vnoise((vP.xy+vP.z)*46.)); c=mix(c,vec3(.80,.86,.95)*(skyAmb(N)+vec3(.50,.32,.17)*uGlowK),fz*.75);
  gl_FragColor=vec4(fogged(c,vP),1.);
}` });
  return m;
}
