/* The water and the score share one clock, which stops when the page is hidden. */
(() => {
  'use strict';

  let ctx, master, water, tide, score, echo;
  let enabled = false, submerged = 0, applied = -1;
  let phrase = 0, nextPhrase = 0, lastDrop = -1, musicTimer, sleepTimer;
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
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return false;
    ctx = new Audio();
    master = gain(0, ctx.destination);
    score = filter('lowpass', 2400, master);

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
    swell(tide.gain, 0.103, 0.044);
    swell(tide.gain, 0.057, 0.021);
    swell(water.frequency, 0.103, 120);
    surf.start();
    applyDepth();
    return true;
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
    if (!enabled || document.hidden) return;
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

  function sync() {
    if (!ctx) return;
    clearTimeout(musicTimer);
    clearTimeout(sleepTimer);
    const awake = enabled && !document.hidden;
    master.gain.setTargetAtTime(awake ? 0.31 : 0, ctx.currentTime, awake ? 0.16 : 0.03);
    if (awake) {
      if (ctx.state !== 'running') ctx.resume().catch(() => {});
      applyDepth();
      schedule();
    } else {
      sleepTimer = setTimeout(() => {
        if ((!enabled || document.hidden) && ctx.state === 'running') ctx.suspend().catch(() => {});
      }, 220);
    }
  }

  window.seaMusic = {
    toggle() {
      if (!ctx) {
        try {
          if (!init()) return false;
        } catch (_) {
          if (ctx) ctx.close().catch(() => {});
          ctx = null;
          return false;
        }
        document.addEventListener('visibilitychange', sync);
      }
      enabled = !enabled;
      sync();
      return enabled;
    },
    depth(p) {
      if (!Number.isFinite(p)) return;
      submerged = Math.max(0, Math.min(1, p));
      if (enabled) applyDepth();
    },
    note(i = 0) {
      if (!enabled || document.hidden || ctx.state !== 'running') return;
      const t = ctx.currentTime;
      if (t - lastDrop < 0.15) return;
      lastDrop = t;
      const index = Math.abs(i | 0) % drops.length;
      sound(drops[index], t + 0.009, 1.12, 0.118, (index - 3) * 0.09, true);
    }
  };
})();
