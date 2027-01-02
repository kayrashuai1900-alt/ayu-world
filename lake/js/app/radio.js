// 收音机：先放世界各地的真电台（古典在最前面），随手换台；外面的台接不上时，放屋子自己弹的三支曲子。
// 真电台用一个普通的 <audio> 直接连电台自己的直播流，不经过这里转手。
import { BANDS } from './stations.js';
const API = 'https://de1.api.radio-browser.info/json/';
export function makeRadio() {
  const ST = [
    { root: 57, scale: [0, 2, 4, 7, 9, 12, 14, 16, 19], bpm: 60, wave: 'triangle', dens: .5, pad: [0, 7, 16] },      // 湖边
    { root: 53, scale: [0, 3, 5, 7, 10, 12, 15, 17, 19], bpm: 52, wave: 'sine', dens: .42, pad: [0, 7, 15] },        // 炉火
    { root: 62, scale: [0, 2, 4, 7, 9, 12, 14, 16, 19], bpm: 74, wave: 'triangle', dens: .62, pad: [0, 4, 7] },      // 清晨
  ];
  let ctx = null, out = null, dry = null, wet = null, tm = 0, next = 0, beat = 0, idx = 3;
  const R = { on: false, station: 0, band: 0, at: 0, live: null, state: 'off', onchange: null };
  const bands = BANDS.map(b => ({ ...b, st: b.st.slice() })), HOUSE = bands.length;      // 最后一类是屋子自己弹的
  let au = null, wait = 0, fails = 0, seq = 0, hon = false;
  const tell = () => R.onchange && R.onchange(R);
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function note(m, t, dur, vol, wave) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = wave; o.frequency.value = hz(m); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.0006, t + dur); o.connect(g); g.connect(dry); g.connect(wet); o.start(t); o.stop(t + dur + .05); }
  function build() { ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = 0;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3400; const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 170; lp.connect(hp); hp.connect(out); out.connect(ctx.destination);
    dry = ctx.createGain(); dry.gain.value = .8; dry.connect(lp); wet = ctx.createGain(); wet.gain.value = .5;
    const len = Math.floor(ctx.sampleRate * 2.8), b = ctx.createBuffer(2, len, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8); }
    const cv = ctx.createConvolver(); cv.buffer = b; wet.connect(cv); cv.connect(lp); }
  function tick() { if (!hon) return; const s = ST[R.station], sp = 60 / s.bpm / 2;
    while (next < ctx.currentTime + .6) { const t = next, b = beat % 16;
      if (b % 8 === 0) { const sh = [0, 0, -3, -5][(beat / 8 | 0) % 4]; s.pad.forEach((p, i) => note(s.root - 12 + p + sh, t + i * .04, sp * 9, .05, 'sine')); note(s.root - 24 + sh, t, sp * 8, .09, 'sine'); }
      if (Math.random() < s.dens * (b % 2 === 0 ? 1 : .55)) { idx = Math.max(0, Math.min(s.scale.length - 1, idx + [-2, -1, -1, 0, 1, 1, 2][Math.random() * 7 | 0])); note(s.root + s.scale[idx], t + Math.random() * .02, sp * (2.5 + Math.random() * 3), .085 + Math.random() * .04, s.wave);
        if (Math.random() < .18) note(s.root + s.scale[Math.max(0, idx - 2)], t + sp * .5, sp * 3, .05, s.wave); }
      next += sp; beat++; } }
  const houseStart = () => { if (!ctx) build(); if (ctx.state === 'suspended') ctx.resume(); hon = true; next = ctx.currentTime + .08; out.gain.cancelScheduledValues(ctx.currentTime); out.gain.linearRampToValueAtTime(.55, ctx.currentTime + 1.2); clearInterval(tm); tm = setInterval(tick, 200); tick(); };
  const houseStop = () => { if (!ctx) return; hon = false; clearInterval(tm); out.gain.cancelScheduledValues(ctx.currentTime); out.gain.linearRampToValueAtTime(0, ctx.currentTime + .8); };
  // 真电台：连得上就放；七秒没声音或出错就换下一个，连着三个都不行，改放屋子自己弹的
  function tune() { const b = bands[R.band], s = b.st[R.at % b.st.length], me = ++seq; R.live = s; R.state = 'tuning'; tell(); houseStop();
    if (!au) { au = new Audio(); au.preload = 'none'; au.volume = .8; }
    const bad = () => { if (me !== seq || !R.on) return; clearTimeout(wait); fails++; if (fails >= 3) { fails = 0; R.band = HOUSE; R.live = null; R.state = 'house'; au.pause(); au.removeAttribute('src'); houseStart(); tell(); } else { R.at = (R.at + 1) % b.st.length; tune(); } };
    au.onplaying = () => { if (me !== seq) return; clearTimeout(wait); fails = 0; R.state = 'live'; tell(); try { fetch(API + 'url/' + s.id, { mode: 'no-cors' }).catch(() => {}); } catch (e) {} };   // 告诉目录有人在听这个台
    au.onerror = bad; clearTimeout(wait); wait = setTimeout(bad, 7000);
    au.src = s.u; const p = au.play(); if (p && p.catch) p.catch(() => {}); }
  R.start = () => { R.on = true; fails = 0; if (R.band === HOUSE) { R.live = null; R.state = 'house'; houseStart(); tell(); } else tune(); };
  R.stop = () => { R.on = false; seq++; clearTimeout(wait); if (au) { au.pause(); au.removeAttribute('src'); } houseStop(); R.state = 'off'; tell(); };
  R.next = () => { if (R.band === HOUSE) { R.station = (R.station + 1) % ST.length; idx = 3; tell(); return; } R.at = (R.at + 1) % bands[R.band].st.length; fails = 0; if (R.on) tune(); };
  R.nextBand = () => { R.band = (R.band + 1) % (HOUSE + 1); R.at = 0; if (R.on) R.start(); else tell(); };
  R.bandName = () => R.band === HOUSE ? null : bands[R.band].name;
  R.isHouse = () => R.band === HOUSE;
  // 再找几个台：从公开目录里随机取同一类的，接在这一类后面
  R.more = async () => { if (R.band === HOUSE) return 0; const b = bands[R.band];
    try { const r = await fetch(API + 'stations/search?tag=' + b.tag + '&is_https=true&hidebroken=true&order=random&limit=24'), d = await r.json(), have = new Set(b.st.map(s => s.id)); let n = 0;
      for (const s of d) { const u = s.url_resolved || ''; if (have.has(s.stationuuid) || !/^https:/.test(u) || /\.m3u8|token|auth/i.test(u) || !/MP3|AAC/.test(s.codec) || s.lastcheckok !== 1 || n >= 6) continue; b.st.push({ n: s.name.trim().slice(0, 40), c: [s.country || '', s.country || ''], u, h: s.homepage || '', id: s.stationuuid, found: 1 }); n++; }
      if (n) { R.at = b.st.length - n; fails = 0; if (R.on) tune(); } return n; } catch (e) { return 0; } };
  return R;
}
