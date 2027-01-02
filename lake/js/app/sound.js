// 声音都是现场合成的：风和湖水、雨、夏夜的虫、炉火、脚步、早上的鸟。来客第一次动手之后才会响。
import { now } from '../world/time.js';
import { SEAT, DOCK, TOWN } from '../route.js';
export function makeSound(E) {
  let ctx = null, master = null, on = true, nodes = {}, k = 0, stepT = 0, birdT = 0, fireT = 0;
  const noiseBuf = () => { const n = ctx.sampleRate * 2, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; l = (l + .02 * w) / 1.02; d[i] = l * 3.4; } return b; };
  const loop = (buf, f, q, g, type = 'lowpass') => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const gn = ctx.createGain(); gn.gain.value = g; s.connect(fl).connect(gn).connect(master); s.start(); return { g: gn.gain, f: fl.frequency }; };
  const blip = (f0, f1, dur, vol, type = 'sine', at = 0) => { const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .2); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g).connect(master); o.start(t); o.stop(t + dur + .02); };
  const thump = (f, dur, vol) => { const s = ctx.createBufferSource(); s.buffer = nodes.buf; const fl = ctx.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = f; fl.Q.value = .8; const g = ctx.createGain(), t = ctx.currentTime; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(fl).connect(g).connect(master); s.start(t, Math.random()); s.stop(t + dur + .02); };
  function start() { if (ctx || !on) return; try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination); master.gain.linearRampToValueAtTime(.9, ctx.currentTime + 2.5);
    nodes.buf = noiseBuf(); nodes.wind = loop(nodes.buf, 420, .3, .16); nodes.water = loop(nodes.buf, 900, .6, .0, 'bandpass'); nodes.bugs = loop(nodes.buf, 4600, 9, 0, 'bandpass'); nodes.rain = loop(nodes.buf, 3200, .35, 0, 'bandpass'); }
  E.on('frame', (dt, t) => { if (!ctx || !on || ctx.state !== 'running') return; k = E.k;
    // 屋里屋外、钟点、季节、天气，声音跟着走：屋里听得见炉火，窗外的风和雨小一些；夏夜有虫，早上有鸟，冬天安静
    const ins = E.inside || 0, out = 1 - ins * .72, h = E.hour(), si = E.season(), dark = now.dark, rain = E.wx.rain * (1 - now.snow), wet = E.wx.rain;
    const lake = Math.max(Math.max(0, 1 - Math.abs(k - DOCK - .3) / 1.4), k > SEAT - .5 && k < SEAT + .5 ? .3 : 0);
    nodes.wind.g.value = (.10 + .05 * Math.sin(t * .23) + .05 * now.wind) * out; nodes.wind.f.value = 380 + 120 * Math.sin(t * .11); nodes.water.g.value = .05 * lake * (1 + .5 * Math.sin(t * 1.3));
    nodes.bugs.g.value = dark * (si === 3 ? 0 : si === 1 ? 1 : .55) * (1 - wet) * out * .022 * (Math.sin(t * 19) > .2 ? 1 : .15) * (.6 + .4 * Math.sin(t * .7));
    nodes.rain.g.value = rain * .075 * (.55 + .45 * out) * (1 + .12 * Math.sin(t * .9)); nodes.rain.f.value = ins > .5 ? 1700 : 3200;
    const boat = k > DOCK + .46 && k < TOWN + .33;
    if (E.moving && !boat) { stepT -= dt; if (stepT <= 0) { stepT = now.snow > .5 && ins < .5 ? .42 : .36; ins > .5 ? thump(120 + Math.random() * 40, .07, .09) : now.snow > .5 ? (thump(380 + Math.random() * 120, .11, .10), thump(2300 + Math.random() * 900, .14, .028), setTimeout(() => ctx && thump(3100 + Math.random() * 700, .07, .018), 70)) : thump(160 + Math.random() * 60, .09, .12); } } else stepT = .1;
    const fire = Math.max(si === 1 ? 0 : ins * .9, .6 * Math.max(0, 1 - Math.abs(k - 2) / .9)); if (fire > .05) { fireT -= dt; if (fireT <= 0) { fireT = .05 + Math.random() * .3; thump(1800 + Math.random() * 2600, .03, .05 * fire); } }
    const birds = (h > 4.5 && h < 10.5 ? 1 : h < 17 && !dark ? .25 : 0) * (si === 3 ? .15 : 1) * (1 - wet) * out;
    if (birds > .02) { birdT -= dt; if (birdT <= 0) { birdT = (.9 + Math.random() * 2.6) / Math.max(.2, birds); const f = 2400 + Math.random() * 1500, v = .6 + .4 * out; blip(f, f * 1.25, .09, .03 * v); blip(f * 1.2, f * .95, .11, .028 * v, 'sine', .13); if (Math.random() > .5) blip(f * 1.1, f * 1.4, .08, .024 * v, 'sine', .28); } }
  });
  // 喜多叫一声、求求打呼噜：也是现场合成的
  const voice = (f0, f1, dur, vol, type, at, cut) => { const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain(), fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = cut; fl.Q.value = 2.5; o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(fl).connect(g).connect(master); o.start(t); o.stop(t + dur + .02); };
  const pets = { bark() { const ins = E.inside || 0, v = ins > .5 ? .8 : 1; voice(430, 210, .14, .16 * v, 'sawtooth', 0, 1500); voice(860, 420, .10, .05 * v, 'square', 0, 2200); thump(900, .09, .07 * v); },
    purr() { for (let i = 0; i < 14; i++) voice(27, 24, .05, .05, 'sawtooth', i * .075, 260); }, meow() { voice(640, 900, .16, .035, 'triangle', 0, 2600); voice(900, 520, .30, .04, 'triangle', .15, 2600); } };
  E.on('pet', n => { if (ctx && on && ctx.state === 'running' && pets[n]) pets[n](); });
  return { start, tap() { if (ctx && on && ctx.state === 'running') blip(660, 880, .08, .03, 'triangle'); },
    set(v) { on = v; if (v) { start(); if (ctx) { ctx.resume().catch(() => { }); master.gain.setTargetAtTime(.9, ctx.currentTime, .4); } } else if (ctx) master.gain.setTargetAtTime(0, ctx.currentTime, .15); }, isOn: () => on };
}
