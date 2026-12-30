// 声音都是现场合成的：风和湖水、夜里的虫、火、脚步、天亮的鸟。来客第一次动手之后才会响。
export function makeSound(E) {
  let ctx = null, master = null, on = true, nodes = {}, k = 0, stepT = 0, birdT = 0, fireT = 0;
  const noiseBuf = () => { const n = ctx.sampleRate * 2, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; l = (l + .02 * w) / 1.02; d[i] = l * 3.4; } return b; };
  const loop = (buf, f, q, g, type = 'lowpass') => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const gn = ctx.createGain(); gn.gain.value = g; s.connect(fl).connect(gn).connect(master); s.start(); return { g: gn.gain, f: fl.frequency }; };
  const blip = (f0, f1, dur, vol, type = 'sine', at = 0) => { const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .2); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g).connect(master); o.start(t); o.stop(t + dur + .02); };
  const thump = (f, dur, vol) => { const s = ctx.createBufferSource(); s.buffer = nodes.buf; const fl = ctx.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = f; fl.Q.value = .8; const g = ctx.createGain(), t = ctx.currentTime; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(fl).connect(g).connect(master); s.start(t, Math.random()); s.stop(t + dur + .02); };
  function start() { if (ctx || !on) return; try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination); master.gain.linearRampToValueAtTime(.9, ctx.currentTime + 2.5);
    nodes.buf = noiseBuf(); nodes.wind = loop(nodes.buf, 420, .3, .16); nodes.water = loop(nodes.buf, 900, .6, .0, 'bandpass'); nodes.bugs = loop(nodes.buf, 4600, 9, 0, 'bandpass'); }
  E.on('frame', (dt, t) => { if (!ctx || !on || ctx.state !== 'running') return; k = E.k;
    const night = Math.max(0, Math.min(1, (k - 4.2) / 1.6)) * (k < 9.5 ? 1 : 0), lake = Math.max(0, 1 - Math.abs(k - 5.6) / 1.4);
    nodes.wind.g.value = .12 + .05 * Math.sin(t * .23); nodes.wind.f.value = 380 + 120 * Math.sin(t * .11); nodes.water.g.value = .05 * lake * (1 + .5 * Math.sin(t * 1.3));
    nodes.bugs.g.value = night * .022 * (Math.sin(t * 19) > .2 ? 1 : .15) * (.6 + .4 * Math.sin(t * .7));
    const boat = k > 5.46 && k < 6.52;
    if (E.moving && !boat) { stepT -= dt; if (stepT <= 0) { stepT = .36; thump(160 + Math.random() * 60, .09, .12); } } else stepT = .1;
    const fire = Math.max(0, 1 - Math.abs(k - 2) / .9, 1 - Math.abs(k - 9) / .8); if (fire > .05) { fireT -= dt; if (fireT <= 0) { fireT = .05 + Math.random() * .3; thump(1800 + Math.random() * 2600, .03, .05 * fire); } }
    if (k > 9.7) { birdT -= dt; if (birdT <= 0) { birdT = .9 + Math.random() * 2.6; const f = 2400 + Math.random() * 1500; blip(f, f * 1.25, .09, .03); blip(f * 1.2, f * .95, .11, .028, 'sine', .13); if (Math.random() > .5) blip(f * 1.1, f * 1.4, .08, .024, 'sine', .28); } }
  });
  return { start, tap() { if (ctx && on && ctx.state === 'running') blip(660, 880, .08, .03, 'triangle'); },
    set(v) { on = v; if (v) { start(); if (ctx) { ctx.resume().catch(() => { }); master.gain.setTargetAtTime(.9, ctx.currentTime, .4); } } else if (ctx) master.gain.setTargetAtTime(0, ctx.currentTime, .15); }, isOn: () => on };
}
