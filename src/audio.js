// All sound is synthesised live with the Web Audio API: no audio files.
// Music: slow generative ambient (pads, bells, sub drone) through a synthetic reverb.
// Effects: Martian wind (thin CO2 air muffles high frequencies), rover motors and
// gravel, Ingenuity's ~84 Hz rotor hum, SuperCam laser clicks, the coring drill.

function makeNoiseBuffer(ctx, sec, pink) {
  const len = Math.floor(ctx.sampleRate * sec);
  const b = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (pink) {
        b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
        b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
        d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926;
      } else d[i] = w;
    }
  }
  return b;
}

function makeImpulse(ctx, sec, decay) {
  const len = Math.floor(ctx.sampleRate * sec);
  const b = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return b;
}

function silentWav() {
  const n = 4000, buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
  const w = (o, str) => { for (let i = 0; i < str.length; i++) v.setUint8(o + i, str.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, 8000, true); v.setUint32(28, 16000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  w(36, 'data'); v.setUint32(40, n * 2, true);
  return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
}

const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);

export class Sound {
  constructor() {
    this.ready = false;
    this.musicOn = true; this.sfxOn = true;
    this.musicVol = 0.55; this.sfxVol = 0.8;
  }

  // must be called from a user tap (iOS)
  start() {
    if (this.ctx) { if (this.ctx.state !== 'running') this.ctx.resume(); return; }
    // iOS: play a silent <audio> so Web Audio is heard even with the ring/silent switch on
    try {
      const a = document.createElement('audio');
      a.setAttribute('x-webkit-airplay', 'deny');
      a.preload = 'auto'; a.loop = true;
      a.src = silentWav();
      a.play().catch(() => {});
      this.unmute = a;
    } catch (e) { /* ignore */ }
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = this.ctx = new AC();
    this.master = ctx.createDynamicsCompressor();
    this.master.threshold.value = -14; this.master.ratio.value = 3;
    this.master.connect(ctx.destination);
    this.musicBus = ctx.createGain(); this.musicBus.gain.value = this.musicOn ? this.musicVol : 0;
    this.sfxBus = ctx.createGain(); this.sfxBus.gain.value = this.sfxOn ? this.sfxVol : 0;
    this.musicBus.connect(this.master); this.sfxBus.connect(this.master);
    this.reverb = ctx.createConvolver(); this.reverb.buffer = makeImpulse(ctx, 5.5, 2.6);
    this.revGain = ctx.createGain(); this.revGain.gain.value = 0.9;
    this.reverb.connect(this.revGain); this.revGain.connect(this.musicBus);
    this.dry = ctx.createGain(); this.dry.gain.value = 0.5; this.dry.connect(this.musicBus);
    // ping-pong delay for bells
    this.dl = ctx.createDelay(2); this.dr = ctx.createDelay(2);
    this.dl.delayTime.value = 0.62; this.dr.delayTime.value = 0.93;
    this.fb = ctx.createGain(); this.fb.gain.value = 0.38;
    const dlp = ctx.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 2600;
    const merger = ctx.createChannelMerger(2);
    this.delayIn = ctx.createGain();
    this.delayIn.connect(this.dl); this.dl.connect(dlp); dlp.connect(this.dr); this.dr.connect(this.fb); this.fb.connect(this.dl);
    this.dl.connect(merger, 0, 0); this.dr.connect(merger, 0, 1);
    const dOut = ctx.createGain(); dOut.gain.value = 0.35; merger.connect(dOut); dOut.connect(this.reverb); dOut.connect(this.musicBus);

    this.noise = makeNoiseBuffer(ctx, 4, false);
    this.pink = makeNoiseBuffer(ctx, 6, true);
    this.initWind(); this.initRover(); this.initHeli();
    this.ready = true;
    this.nextChord = ctx.currentTime + 0.3;
    this.nextBell = ctx.currentTime + 3;
    this.chordI = 0;
    this.droneStart();
  }

  setMusic(on, vol) {
    this.musicOn = on; if (vol !== undefined) this.musicVol = vol;
    if (this.ctx) this.musicBus.gain.setTargetAtTime(on ? this.musicVol : 0, this.ctx.currentTime, 0.3);
  }
  setSfx(on, vol) {
    this.sfxOn = on; if (vol !== undefined) this.sfxVol = vol;
    if (this.ctx) this.sfxBus.gain.setTargetAtTime(on ? this.sfxVol : 0, this.ctx.currentTime, 0.1);
  }

  // ---------- music
  droneStart() {
    const ctx = this.ctx;
    const g = ctx.createGain(); g.gain.value = 0.0;
    g.gain.setTargetAtTime(0.11, ctx.currentTime, 4);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 220;
    for (const [m, det] of [[38, -4], [38, 5], [45, 0]]) {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = midi(m); o.detune.value = det;
      o.connect(f); o.start();
    }
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.05;
    const lg = ctx.createGain(); lg.gain.value = 90; lfo.connect(lg); lg.connect(f.frequency); lfo.start();
    f.connect(g); g.connect(this.dry); g.connect(this.reverb);
    this.drone = g;
  }

  chord(notes, t, dur) {
    const ctx = this.ctx;
    for (const m of notes) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.035, t + dur * 0.35);
      g.gain.setTargetAtTime(0, t + dur * 0.62, dur * 0.18);
      const f = ctx.createBiquadFilter(); f.type = 'lowpass';
      f.frequency.setValueAtTime(400, t); f.frequency.linearRampToValueAtTime(1400 + Math.random() * 900, t + dur * 0.5); f.frequency.linearRampToValueAtTime(500, t + dur);
      f.Q.value = 0.7;
      for (const det of [-9, 7]) {
        const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = midi(m); o.detune.value = det + (Math.random() - 0.5) * 4;
        o.connect(f); o.start(t); o.stop(t + dur * 1.4);
      }
      const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (pan) { pan.pan.value = (Math.random() - 0.5) * 0.8; f.connect(g); g.connect(pan); pan.connect(this.dry); pan.connect(this.reverb); }
      else { f.connect(g); g.connect(this.dry); g.connect(this.reverb); }
    }
  }

  bell(m, t, vel) {
    const ctx = this.ctx;
    const out = ctx.createGain(); out.gain.value = vel;
    for (const [ratio, amp, dec] of [[1, 1, 2.6], [2.76, 0.35, 1.2], [5.4, 0.12, 0.6], [2, 0.25, 1.8]]) {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = midi(m) * ratio;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp * 0.09, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dec * 1.6);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + dec * 1.7);
    }
    out.connect(this.dry); out.connect(this.delayIn); out.connect(this.reverb);
  }

  musicTick(mood) {
    const ctx = this.ctx, now = ctx.currentTime;
    // D dorian / lydian colours, slow progression
    const prog = mood === 'night'
      ? [[50, 57, 60, 64, 69], [46, 53, 57, 62, 65], [48, 55, 59, 62, 67], [45, 52, 57, 60, 64]]
      : [[50, 57, 62, 64, 69], [46, 53, 58, 62, 69], [53, 60, 64, 67, 72], [48, 55, 62, 64, 67]];
    while (this.nextChord < now + 0.5) {
      const dur = 9 + Math.random() * 3;
      this.chord(prog[this.chordI % prog.length], this.nextChord, dur);
      this.curChord = prog[this.chordI % prog.length];
      this.chordI++;
      this.nextChord += dur * 0.78;
    }
    while (this.nextBell < now + 0.5) {
      const scale = [62, 64, 66, 69, 71, 74, 76, 78, 81];
      const n = scale[Math.floor(Math.random() * scale.length)];
      this.bell(n, this.nextBell, 0.5 + Math.random() * 0.5);
      if (Math.random() < 0.35) this.bell(n + (Math.random() < 0.5 ? 7 : 12), this.nextBell + 0.42, 0.35);
      this.nextBell += 2.2 + Math.random() * 5.5;
    }
  }

  // ---------- ambience and machines
  loopNoise(buf) {
    const s = this.ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.start(); return s;
  }

  initWind() {
    const ctx = this.ctx;
    const src = this.loopNoise(this.pink);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 320; bp.Q.value = 0.6;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; // Mars air muffles highs
    const g = ctx.createGain(); g.gain.value = 0.25;
    src.connect(bp); bp.connect(lp); lp.connect(g); g.connect(this.sfxBus);
    this.wind = { bp, g, lvl: 0.3, tgt: 0.3, t: 0 };
  }
  initRover() {
    const ctx = this.ctx;
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 140;
    const o2 = ctx.createOscillator(); o2.type = 'square'; o2.frequency.value = 280;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700;
    const mg = ctx.createGain(); mg.gain.value = 0;
    const m2 = ctx.createGain(); m2.gain.value = 0.25;
    o.connect(f); o2.connect(m2); m2.connect(f); f.connect(mg); mg.connect(this.sfxBus);
    o.start(); o2.start();
    const n = this.loopNoise(this.noise);
    const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 900; nf.Q.value = 1.2;
    const ng = ctx.createGain(); ng.gain.value = 0;
    n.connect(nf); nf.connect(ng); ng.connect(this.sfxBus);
    this.rov = { o, o2, mg, ng, nf, crunchT: 0 };
  }
  initHeli() {
    const ctx = this.ctx;
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 84.6;
    const o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = 169;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 600;
    const am = ctx.createGain(); am.gain.value = 0;
    o.connect(f); o2.connect(f); f.connect(am);
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (pan) { am.connect(pan); pan.connect(this.sfxBus); } else am.connect(this.sfxBus);
    o.start(); o2.start();
    const n = this.loopNoise(this.noise);
    const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 420; nf.Q.value = 0.8;
    const ng = ctx.createGain(); ng.gain.value = 0;
    n.connect(nf); nf.connect(ng); if (pan) ng.connect(pan); else ng.connect(this.sfxBus);
    this.heli = { o, o2, am, ng, pan };
  }

  // called every frame
  update(dt, s) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    if (this.musicOn) this.musicTick(s.night ? 'night' : 'day');
    // wind gusts
    const w = this.wind;
    w.t -= dt;
    if (w.t < 0) { w.t = 1.5 + Math.random() * 4; w.tgt = 0.12 + Math.random() * 0.4; }
    w.lvl += (w.tgt - w.lvl) * dt * 0.5;
    w.g.gain.setTargetAtTime(w.lvl * (s.heliNear ? 0.6 : 1), t, 0.3);
    w.bp.frequency.setTargetAtTime(220 + w.lvl * 500, t, 0.5);
    // rover
    const r = this.rov, sp = Math.min(1, s.roverSpeed);
    const near = s.roverAudible;
    r.o.frequency.setTargetAtTime(110 + sp * 160 + s.steerMotor * 60, t, 0.1);
    r.o2.frequency.setTargetAtTime(220 + sp * 330 + s.steerMotor * 90, t, 0.1);
    r.mg.gain.setTargetAtTime((sp * 0.05 + s.steerMotor * 0.035) * near, t, 0.08);
    r.ng.gain.setTargetAtTime(sp * 0.12 * near * (1 + s.slip), t, 0.05);
    r.nf.frequency.setTargetAtTime(600 + Math.random() * 900, t, 0.02);
    // heli: blade passage ~84.6 Hz at 2537 rpm (2 blades), Mars mutes it a lot
    const h = this.heli;
    const rp = s.heliRpm;
    h.o.frequency.setTargetAtTime(84.6 * Math.max(0.05, rp), t, 0.1);
    h.o2.frequency.setTargetAtTime(169.2 * Math.max(0.05, rp), t, 0.1);
    const hv = rp * s.heliGain;
    h.am.gain.setTargetAtTime(hv * 0.16, t, 0.1);
    h.ng.gain.setTargetAtTime(hv * 0.08, t, 0.1);
    if (h.pan) h.pan.pan.setTargetAtTime(s.heliPan, t, 0.1);
  }

  // ---------- one-shots
  laserClick() {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const s = ctx.createBufferSource(); s.buffer = this.noise;
    const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1200;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
    s.connect(f); f.connect(g); g.connect(this.sfxBus);
    s.start(t, Math.random() * 3, 0.04);
  }
  drill(on) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    if (on && !this.drillN) {
      const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = 55;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 28; // percussive hammering
      const lg = ctx.createGain(); lg.gain.value = 0.5;
      const g = ctx.createGain(); g.gain.value = 0.0;
      lfo.connect(lg); lg.connect(g.gain);
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500;
      const n = ctx.createBufferSource(); n.buffer = this.noise; n.loop = true;
      const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 1400;
      const ng = ctx.createGain(); ng.gain.value = 0.06;
      o.connect(f); f.connect(g); n.connect(nf); nf.connect(ng); ng.connect(g);
      const out = ctx.createGain(); out.gain.value = 0; out.gain.setTargetAtTime(0.5, t, 0.1);
      g.connect(out); out.connect(this.sfxBus);
      o.start(); lfo.start(); n.start();
      this.drillN = { o, lfo, n, out };
    } else if (!on && this.drillN) {
      const d = this.drillN; this.drillN = null;
      d.out.gain.setTargetAtTime(0, t, 0.08);
      setTimeout(() => { try { d.o.stop(); d.lfo.stop(); d.n.stop(); } catch (e) { /* */ } }, 600);
    }
  }
  chime(kind) {
    if (!this.ready) return;
    const t = this.ctx.currentTime + 0.02;
    const seqs = { discover: [74, 78, 81], scan: [69, 74], sample: [62, 69, 74, 78], warn: [57, 56], land: [74, 69], ui: [81] };
    const seq = seqs[kind] || seqs.ui;
    seq.forEach((m, i) => {
      const o = this.ctx.createOscillator(); o.type = kind === 'warn' ? 'square' : 'sine'; o.frequency.value = midi(m);
      const g = this.ctx.createGain(); g.gain.setValueAtTime(0, t + i * 0.11); g.gain.linearRampToValueAtTime(kind === 'warn' ? 0.04 : 0.12, t + i * 0.11 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.11 + 0.5);
      o.connect(g); g.connect(this.sfxBus); o.start(t + i * 0.11); o.stop(t + i * 0.11 + 0.6);
    });
  }
  thump() {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator(); o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(35, t + 0.25);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.4, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    o.connect(g); g.connect(this.sfxBus); o.start(t); o.stop(t + 0.35);
  }
}
