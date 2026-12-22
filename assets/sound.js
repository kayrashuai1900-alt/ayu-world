/* The water and the score share one clock, which stops when the page is hidden. */
(() => {
  'use strict';

  const Audio = window.AudioContext || window.webkitAudioContext;
  let ctx, master, water, tide, score, echo;
  // Let the waves arrive first. The score joins after a few seconds.
  let enabled = !!Audio, muted = false, submerged = 0, applied = -1;
  let phrase = 0, nextPhrase = 4, lastDrop = -1, musicTimer, sleepTimer;
  const audible = () => enabled && !muted && !document.hidden;
  const hz = key => 440 * 2 ** ((key - 69) / 12);
  const drops = [62, 64, 66, 69, 71, 74, 76];
  // Open fifths under a small D-pentatonic melody. Rests are part of the phrase.
  const phrases = [
    [38, 57, 66, 69, 64],
    [35, 54, 62, 71, 69],
    [31, 50, 59, 66, 62],
    [33, 52, 64, 62, 57]
  ];

  function gain(value, output) {
    const node = ctx.createGain();
    node.gain.value = value;
    node.connect(output);
    return node;
  }

  function filter(type, frequency, output) {
    const node = ctx.createBiquadFilter();
    node.type = type;
    node.frequency.value = frequency;
    node.Q.value = -3;
    node.connect(output);
    return node;
  }

  function swell(param, rate, amount) {
    const lfo = ctx.createOscillator();
    lfo.frequency.value = rate;
    lfo.connect(gain(amount, param));
    lfo.start();
  }

  function init() {
    ctx = new Audio();
    master = gain(0, ctx.destination);
    score = filter('lowpass', 2400, gain(0.55, master));

    // A dark repeat behind the piano, not a convolution or a downloaded sample.
    echo = ctx.createDelay(1);
    echo.delayTime.value = 0.43;
    const returnBus = filter('lowpass', 1200, master);
    echo.connect(returnBus);
    returnBus.connect(gain(0.24, echo));
    score.connect(gain(0.17, echo));

    const surf = ctx.createBufferSource();
    const noise = ctx.createBuffer(2, 22050 * 7, 22050);
    for (let ch = 0; ch < 2; ch++) {
      const samples = noise.getChannelData(ch);
      for (let i = 0; i < samples.length; i++) samples[i] = 2 * Math.random() - 1;
    }
    surf.buffer = noise;
    surf.loop = true;
    tide = gain(0.20, master);
    water = filter('lowpass', 1400, tide);
    surf.connect(filter('highpass', 72, water));
    swell(tide.gain, 0.103, 0.058);
    swell(tide.gain, 0.057, 0.026);
    swell(water.frequency, 0.103, 190);
    surf.start();
    applyDepth();
    ctx.onstatechange = mix;
  }

  function applyDepth() {
    if (!ctx || Math.abs(applied - submerged) < 0.008) return;
    applied = submerged;
    const t = ctx.currentTime;
    water.frequency.setTargetAtTime(1430 * 0.205 ** applied, t, 0.55);
    score.frequency.setTargetAtTime(2450 * 0.27 ** applied, t, 0.48);
    tide.gain.setTargetAtTime(0.20 - 0.085 * applied, t, 0.55);
  }

  // Sine partials with different decay lengths give a soft felt-like attack.
  function sound(key, start, length, level, pan, drop = false) {
    const output = ctx.createStereoPanner ? ctx.createStereoPanner() : score;
    if (output !== score) {
      output.pan.value = pan;
      output.connect(score);
    }
    const f = hz(key);
    const attack = drop ? 0.012 : (key < 48 ? 0.44 : 0.065);
    for (const [ratio, mix, duration] of [[1, 1, 1], [2.004, 0.24, 0.58], [3.01, 0.07, 0.35]]) {
      const beat = ctx.createOscillator();
      const env = gain(0, output);
      const end = start + length * duration;
      beat.frequency.setValueAtTime(f * ratio * (drop ? 0.73 : 1), start);
      if (drop) beat.frequency.exponentialRampToValueAtTime(f * ratio, start + 0.072);
      env.gain.setValueAtTime(0, start);
      env.gain.linearRampToValueAtTime(level * mix, start + attack);
      env.gain.exponentialRampToValueAtTime(0.00003, end);
      env.gain.linearRampToValueAtTime(0, end + 0.02);
      beat.connect(env);
      beat.start(start);
      beat.stop(end + 0.025);
    }
  }

  function schedule() {
    if (!audible() || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if (nextPhrase <= now + 0.5) {
      const t = Math.max(now + 0.08, nextPhrase);
      const [root, fifth, a, b, ending] = phrases[phrase++ % phrases.length];
      const spread = phrase % 2 ? 1 : -1;
      const stretch = 1 + submerged * 0.48;
      sound(root, t, 11, 0.15, 0);
      sound(fifth, t + 0.43, 8, 0.067, -0.27 * spread);
      sound(a, t + 0.8, 6, 0.080, 0.18 * spread);
      sound(b, t + 3.45 * stretch, 5.4, 0.061, 0.42 * spread);
      if (phrase % 3) sound(ending, t + 5.02 * stretch, 5, 0.052, -0.32 * spread);
      nextPhrase = t + (8.7 + 0.42 * (phrase % 3)) * stretch;
    }
    musicTimer = setTimeout(schedule, Math.max(150, (nextPhrase - now - 0.35) * 1000));
  }

  // The browser may keep the audio clock stopped until a user gesture.
  // Schedule only on a running clock, including after a tab is restored.
  function mix() {
    clearTimeout(musicTimer);
    clearTimeout(sleepTimer);
    if (!ctx || ctx.state !== 'running') return;
    if (audible()) {
      master.gain.setTargetAtTime(0.26, ctx.currentTime, 0.32);
      applyDepth();
      schedule();
    } else {
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
      sleepTimer = setTimeout(() => {
        if (audible() || ctx.state !== 'running') return;
        ctx.suspend().then(() => {
          // The visitor may have switched back during the suspend call.
          if (audible()) sync();
        }).catch(() => {});
      }, 220);
    }
  }

  function sync() {
    if (audible()) {
      if (!ctx) {
        try {
          init();
        } catch (_) {
          if (ctx) ctx.close().catch(() => {});
          ctx = null;
          return;
        }
      }
      if (ctx.state !== 'running') ctx.resume().catch(() => {});
    }
    mix();
  }

  function unlock(event) {
    if (!event.isTrusted || !audible() || ctx?.state === 'running') return;
    sync();
  }

  window.seaMusic = {
    get enabled() { return enabled; },
    toggle() {
      enabled = !!Audio && !enabled;
      sync();
      return enabled;
    },
    // A film or game temporarily takes over without changing the switch.
    mute(off) {
      if (muted === off) return;
      muted = off;
      sync();
    },
    depth(p) {
      if (!Number.isFinite(p)) return;
      submerged = Math.max(0, Math.min(1, p));
      if (audible() && ctx?.state === 'running') applyDepth();
    },
    note(i = 0) {
      if (!audible() || ctx?.state !== 'running') return;
      const t = ctx.currentTime;
      if (t - lastDrop < 0.15) return;
      lastDrop = t;
      const index = Math.abs(i | 0) % drops.length;
      sound(drops[index], t + 0.009, 1.12, 0.118, (index - 3) * 0.09, true);
    }
  };
  if (Audio) {
    document.addEventListener('visibilitychange', sync);
    for (const type of ['pointerdown', 'pointerup', 'touchend', 'keydown', 'click']) {
      document.addEventListener(type, unlock, {capture:true, passive:true});
    }
    sync();
  }
})();
