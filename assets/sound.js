/* The water and the score share one clock, which stops when the page is hidden. */
(() => {
  'use strict';

  const Audio = window.AudioContext || window.webkitAudioContext;
  let ctx, master, water, tide, score, echo;
  // Let the waves arrive first. The score joins after a few seconds.
  let enabled = !!Audio, muted = false, submerged = 0, applied = -1;
  let phrase = 0, nextPhrase = 4, lastDrop = -1, musicTimer, sleepTimer;
  let home = false, record = true, bar = 0, nextBar = 0, recordBus, seaBus;
  // In the study the same record can be heard through the door.
  let interior = 0;
  const audible = () => enabled && !muted && !document.hidden;
  // The first side uses the original live piano. Load the other sides only on request.
  const vinyl = ['', 'tide-letter563.mp3', 'moon-desk563.mp3'];
  let side = 0, disc;
  function playDisc(){
    if(!disc)return;
    if(!side||!record||!home||!audible()){disc.pause();return}
    disc.volume=interior===4?.18:.42;
    if(!disc.paused)return;
    const requested=side;
    disc.play().catch(error=>{
      if(side!==requested||error.name==='AbortError'||!home||!audible())return;
      record=false;
      window.dispatchEvent(new CustomEvent('ayu-disc-error'))
    })
  }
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
    seaBus=gain(home?0:1,master);
    recordBus=gain(home&&record&&!side?.73:0,master);
    score = filter('lowpass', 2400, gain(0.55, seaBus));

    // A dark repeat behind the piano, not a convolution or a downloaded sample.
    echo = ctx.createDelay(1);
    echo.delayTime.value = 0.43;
    const returnBus = filter('lowpass', 1200, seaBus);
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
    const target=home?recordBus:score;
    const output = ctx.createStereoPanner ? ctx.createStereoPanner() : target;
    if (output !== target) {
      output.pan.value = pan;
      output.connect(target);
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

  // 窗边慢拍 · original waltz, two soft voices and an occasional high answer.
  const windowBars = [
    [38,57,64,66,69,76],[42,57,61,64,69,73],[43,59,62,66,71,69],[40,55,59,64,66,0],
    [35,54,62,69,66,76],[37,52,59,64,61,69],[43,50,59,62,64,71],[33,52,57,59,64,0],
    [38,54,57,64,69,73],[35,57,62,66,71,74],[40,55,62,64,67,0],[45,55,59,64,61,69],
    [43,57,62,66,69,71],[42,57,61,64,66,0],[40,55,59,62,64,69],[38,54,57,62,66,0]
  ];
  function playBar(now){
    if(!record||side)return;
    if(nextBar < now+.38){
      const i=bar++%windowBars.length,[bass,a,b,c,d,e]=windowBars[i];
      const t=Math.max(now+.065,nextBar), beat=.866+Math.sin(i*.77)*.024;
      sound(bass,t,5,.105,-.15);
      sound(a,t+.045,3,.047,.22);
      sound(c,t+.102,3.75,.067,.14);
      sound(b,t+beat,3,.044,-.18);
      if(i%4!==3)sound(d,t+beat*1.52,3.4,.061,.07);
      if(e)sound(e,t+beat*(i%2?2.03:2.48),2.8,.042,.35);
      nextBar=t+beat*3
    }
    musicTimer=setTimeout(schedule,Math.max(110,(nextBar-now-.26)*1000))
  }
  function roomMix(){
    if(!ctx){playDisc();return}
    const t=ctx.currentTime;
    recordBus.gain.setTargetAtTime(home&&record&&!side?(interior===4?.34:.73):0,t,.17);
    seaBus.gain.setTargetAtTime(home?0:1,t,.21);
    mix()
  }

  function schedule() {
    if (!audible() || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if(home)return playBar(now);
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
    playDisc();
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
    room(i) {
      const before=home;
      interior=i;home=i===6||i===4;
      if(home!==before){
        if(home)nextBar=0;
        else nextPhrase=(ctx?.currentTime||0)+1.6
      }
      roomMix()
    },
    get side(){return side},
    putOn(i){
      if(!Number.isInteger(i)||i<0||i>=vinyl.length)return;
      if(i!==side){
        disc?.pause();side=i;
        if(side){
          if(!disc){
            disc=new window.Audio();disc.preload='none';disc.loop=true;
          }
          disc.src='assets/'+vinyl[side]
        }
      }
      this.homeTune(true)
    },
    homeTune(on) {
      if(typeof on==='boolean'){
        record=on;
        if(on){nextBar=0;sync()}
        roomMix()
      }
      return record
    },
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
