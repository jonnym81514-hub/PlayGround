// Procedural WebAudio sound engine — no samples, everything synthesised on the fly.
export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.noiseBuf = null;
    this.lastGrowl = 0; this.lastHit = 0; this.lastPickup = 0;
    try { this.muted = localStorage.getItem('deadsteel-muted') === '1'; } catch {}
  }

  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      const ctx = new AC();
      this.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : 0.75;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.knee.value = 18; comp.ratio.value = 7; comp.attack.value = 0.003; comp.release.value = 0.2;
      master.connect(comp); comp.connect(ctx.destination);
      this.master = master;
      // noise buffer
      const len = Math.floor(ctx.sampleRate * 1.2);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
      this.startAmbient();
    } catch (e) { console.warn('Audio init failed', e); }
  }

  startAmbient() {
    const ctx = this.ctx;
    if (!ctx) return;
    const g = ctx.createGain(); g.gain.value = 0.0; g.connect(this.master);
    g.gain.linearRampToValueAtTime(0.085, ctx.currentTime + 4);
    // low drone
    for (const [f, type, vol] of [[41.2, 'sawtooth', 0.32], [61.8, 'triangle', 0.25], [82.4, 'sine', 0.16]]) {
      const o = ctx.createOscillator(); o.type = type; o.frequency.value = f;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 150; lp.Q.value = 0.8;
      const og = ctx.createGain(); og.gain.value = vol * 0.35;
      o.connect(lp); lp.connect(og); og.connect(g); o.start();
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.06 + Math.random() * 0.07;
      const lg = ctx.createGain(); lg.gain.value = 0.012; lfo.connect(lg); lg.connect(og.gain); lfo.start();
    }
    // wind
    const wind = ctx.createBufferSource(); wind.buffer = this.noiseBuf; wind.loop = true;
    const wf = ctx.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 320; wf.Q.value = 0.6;
    const wg = ctx.createGain(); wg.gain.value = 0.05;
    wind.connect(wf); wf.connect(wg); wg.connect(g); wind.start();
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.09; const lg = ctx.createGain(); lg.gain.value = 130; lfo.connect(lg); lg.connect(wf.frequency); lfo.start();
    this.ambientGain = g;
  }

  setMuted(m) {
    this.muted = m;
    try { localStorage.setItem('deadsteel-muted', m ? '1' : '0'); } catch {}
    if (this.master) { const t = this.ctx.currentTime; this.master.gain.cancelScheduledValues(t); this.master.gain.linearRampToValueAtTime(m ? 0 : 0.75, t + 0.08); }
  }

  now() { return this.ctx ? this.ctx.currentTime : 0; }

  tone({ type = 'sine', f0 = 220, f1 = 60, dur = 0.15, vol = 0.2, when = 0, filter = null, q = 1, attack = 0.004, dest = null }) {
    const ctx = this.ctx; if (!ctx) return;
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(Math.max(10, f0), t);
    o.frequency.exponentialRampToValueAtTime(Math.max(10, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = o;
    if (filter) { const fl = ctx.createBiquadFilter(); fl.type = filter.type || 'lowpass'; fl.frequency.setValueAtTime(filter.f0 || 800, t); if (filter.f1) fl.frequency.exponentialRampToValueAtTime(filter.f1, t + dur); fl.Q.value = q; node.connect(fl); node = fl; }
    node.connect(g); g.connect(dest || this.master); o.start(t); o.stop(t + dur + 0.03);
  }

  noise({ dur = 0.12, vol = 0.2, when = 0, type = 'lowpass', f0 = 1200, f1 = 300, q = 1, attack = 0.002 }) {
    const ctx = this.ctx; if (!ctx || !this.noiseBuf) return;
    const t = ctx.currentTime + when;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
    const fl = ctx.createBiquadFilter(); fl.type = type; fl.Q.value = q;
    fl.frequency.setValueAtTime(Math.max(30, f0), t); fl.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(fl); fl.connect(g); g.connect(this.master);
    src.start(t, Math.random() * 0.4); src.stop(t + dur + 0.03);
  }

  shoot(id) {
    if (!this.ctx) return;
    if (id === 'rivet') {
      this.noise({ dur: 0.075, vol: 0.26, f0: 3200, f1: 700, type: 'bandpass', q: 0.7 });
      this.tone({ type: 'square', f0: 190, f1: 62, dur: 0.085, vol: 0.16, filter: { type: 'lowpass', f0: 900, f1: 300 } });
    } else if (id === 'breacher') {
      this.noise({ dur: 0.3, vol: 0.5, f0: 1800, f1: 160, type: 'lowpass', q: 0.8 });
      this.tone({ type: 'sine', f0: 125, f1: 38, dur: 0.28, vol: 0.45 });
      this.noise({ dur: 0.05, vol: 0.2, f0: 4200, f1: 2000, type: 'highpass' });
    } else if (id === 'arc') {
      this.tone({ type: 'sawtooth', f0: 1500, f1: 160, dur: 0.17, vol: 0.2, filter: { type: 'bandpass', f0: 2200, f1: 600 }, q: 3 });
      this.tone({ type: 'sine', f0: 2400, f1: 1200, dur: 0.09, vol: 0.12 });
      this.noise({ dur: 0.14, vol: 0.24, f0: 5000, f1: 1400, type: 'bandpass', q: 0.9 });
      this.tone({ type: 'square', f0: 110, f1: 55, dur: 0.1, vol: 0.1, filter: { type: 'lowpass', f0: 500, f1: 200 } });
    } else if (id === 'viper') {
      this.noise({ dur: 0.048, vol: 0.17, f0: 2600, f1: 800, type: 'bandpass', q: 0.8 });
      this.tone({ type: 'square', f0: 240, f1: 105, dur: 0.05, vol: 0.1, filter: { type: 'lowpass', f0: 1100, f1: 400 } });
    } else if (id === 'thunder') {
      this.tone({ type: 'sine', f0: 160, f1: 28, dur: 0.65, vol: 0.62 });
      this.tone({ type: 'sawtooth', f0: 900, f1: 60, dur: 0.35, vol: 0.26, filter: { type: 'lowpass', f0: 2200, f1: 200 } });
      this.noise({ dur: 0.5, vol: 0.45, f0: 3600, f1: 120, type: 'lowpass', q: 0.7 });
      this.noise({ dur: 0.07, vol: 0.3, f0: 6000, f1: 2500, type: 'highpass' });
      this.tone({ type: 'sine', f0: 70, f1: 24, dur: 0.5, vol: 0.3, when: 0.12 });
    }
  }

  reload() {
    this.tone({ type: 'square', f0: 520, f1: 300, dur: 0.04, vol: 0.09 });
    this.noise({ dur: 0.08, vol: 0.14, f0: 2200, f1: 700, type: 'bandpass', when: 0.12 });
    this.tone({ type: 'square', f0: 620, f1: 420, dur: 0.045, vol: 0.1, when: 0.55 });
    this.noise({ dur: 0.09, vol: 0.16, f0: 2800, f1: 900, type: 'bandpass', when: 0.62 });
    this.tone({ type: 'square', f0: 380, f1: 210, dur: 0.05, vol: 0.12, when: 0.8 });
  }

  hit(kind = 'flesh') {
    const ctx = this.ctx; if (!ctx) return;
    const t = ctx.currentTime; if (t - this.lastHit < 0.035) return; this.lastHit = t;
    if (kind === 'armor') {
      this.tone({ type: 'triangle', f0: 2200, f1: 900, dur: 0.07, vol: 0.12 });
      this.noise({ dur: 0.05, vol: 0.12, f0: 5200, f1: 1800, type: 'highpass' });
    } else {
      this.noise({ dur: 0.07, vol: 0.2, f0: 900, f1: 240, type: 'lowpass', q: 1.5 });
      this.tone({ type: 'sawtooth', f0: 240, f1: 80, dur: 0.07, vol: 0.08, filter: { type: 'lowpass', f0: 700, f1: 200 } });
    }
  }

  growl(kind = 'walker') {
    const ctx = this.ctx; if (!ctx) return;
    const t = ctx.currentTime; if (t - this.lastGrowl < 0.38) return; this.lastGrowl = t;
    const base = kind === 'boss' ? 42 : kind === 'brute' ? 58 : kind === 'runner' ? 150 : 86;
    this.tone({ type: 'sawtooth', f0: base * 1.15, f1: base * 0.72, dur: 0.42, vol: kind === 'boss' ? 0.3 : 0.1, filter: { type: 'lowpass', f0: 520, f1: 180 }, q: 2 });
    this.noise({ dur: 0.35, vol: 0.06, f0: 420, f1: 160, type: 'bandpass', q: 2 });
  }

  die(kind = 'walker') {
    const base = kind === 'boss' ? 60 : kind === 'brute' ? 80 : 120;
    this.tone({ type: 'sawtooth', f0: base, f1: base * 0.35, dur: 0.42, vol: 0.12, filter: { type: 'lowpass', f0: 500, f1: 140 }, q: 1.5 });
    this.noise({ dur: 0.22, vol: 0.16, f0: 700, f1: 180, type: 'lowpass' });
  }

  pickup() {
    const ctx = this.ctx; if (!ctx) return; const t = ctx.currentTime; if (t - this.lastPickup < 0.04) return; this.lastPickup = t;
    this.tone({ type: 'triangle', f0: 1250, f1: 1850, dur: 0.07, vol: 0.07 });
    this.tone({ type: 'sine', f0: 1900, f1: 2500, dur: 0.08, vol: 0.045, when: 0.035 });
  }

  dash() { this.noise({ dur: 0.28, vol: 0.26, f0: 280, f1: 1900, type: 'bandpass', q: 1.2 }); this.tone({ type: 'sine', f0: 120, f1: 45, dur: 0.22, vol: 0.2 }); }
  hurt() { this.tone({ type: 'square', f0: 160, f1: 48, dur: 0.22, vol: 0.25, filter: { type: 'lowpass', f0: 600, f1: 160 } }); this.noise({ dur: 0.16, vol: 0.22, f0: 1400, f1: 220, type: 'bandpass', q: 1.2 }); }
  deny() { this.tone({ type: 'square', f0: 140, f1: 100, dur: 0.16, vol: 0.12, filter: { type: 'lowpass', f0: 500 } }); }
  ui() { this.tone({ type: 'triangle', f0: 880, f1: 1320, dur: 0.05, vol: 0.07 }); }
  evolve() {
    for (let i = 0; i < 4; i++) this.tone({ type: 'sawtooth', f0: 90 * Math.pow(1.6, i), f1: 320 * Math.pow(1.5, i), dur: 0.38, vol: 0.13, when: i * 0.16, filter: { type: 'lowpass', f0: 400, f1: 2600 }, q: 2 });
    this.noise({ dur: 0.9, vol: 0.22, f0: 300, f1: 3600, type: 'bandpass', q: 1.1, when: 0.1 });
    [0.95, 1.25, 1.5, 1.9].forEach((f, i) => this.tone({ type: 'triangle', f0: f * 330, f1: f * 330, dur: 1.0, vol: 0.07, when: 0.5 + i * 0.07 }));
    this.tone({ type: 'sine', f0: 55, f1: 34, dur: 0.9, vol: 0.4, when: 0.45 });
  }
  part(heavy = false) {
    this.noise({ dur: heavy ? 0.16 : 0.1, vol: heavy ? 0.3 : 0.2, f0: 1700, f1: 280, type: 'bandpass', q: 1.2 });
    this.tone({ type: 'triangle', f0: heavy ? 150 : 230, f1: heavy ? 70 : 110, dur: 0.14, vol: 0.18 });
    this.tone({ type: 'square', f0: 2100, f1: 1200, dur: 0.03, vol: 0.07, when: 0.03 });
  }
  bolt(n = 6) {
    // ratchet clicks then a metallic clunk
    for (let i = 0; i < n; i++) {
      this.noise({ dur: 0.022, vol: 0.1, f0: 4200, f1: 2200, type: 'bandpass', q: 2, when: i * 0.038 });
      this.tone({ type: 'square', f0: 1500 + i * 60, f1: 950, dur: 0.022, vol: 0.055, when: i * 0.038 });
    }
    const w = n * 0.038 + 0.03;
    this.tone({ type: 'triangle', f0: 190, f1: 78, dur: 0.16, vol: 0.24, when: w });
    this.noise({ dur: 0.12, vol: 0.22, f0: 2400, f1: 420, type: 'bandpass', q: 1.3, when: w });
  }
  complete() {
    this.part(true);
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone({ type: 'triangle', f0: f, f1: f, dur: 0.55, vol: 0.11, when: 0.12 + i * 0.08 }));
    this.noise({ dur: 0.5, vol: 0.16, f0: 900, f1: 5000, type: 'bandpass', q: 1, when: 0.15 });
  }
  waveHorn(boss = false) {
    if (boss) {
      this.tone({ type: 'sawtooth', f0: 58, f1: 40, dur: 1.6, vol: 0.34, filter: { type: 'lowpass', f0: 300, f1: 120 }, q: 2 });
      this.noise({ dur: 1.4, vol: 0.25, f0: 500, f1: 130, type: 'lowpass', q: 1.8 });
      this.tone({ type: 'square', f0: 92, f1: 61, dur: 1.2, vol: 0.1, filter: { type: 'lowpass', f0: 400 } });
    } else {
      this.tone({ type: 'sawtooth', f0: 130, f1: 132, dur: 0.5, vol: 0.13, filter: { type: 'lowpass', f0: 520 }, q: 1.2 });
      this.tone({ type: 'sawtooth', f0: 98, f1: 96, dur: 0.7, vol: 0.16, when: 0.46, filter: { type: 'lowpass', f0: 480 }, q: 1.2 });
    }
  }
  victory() {
    [261.6, 329.6, 392, 523.3, 659.3, 784].forEach((f, i) => this.tone({ type: 'triangle', f0: f, f1: f, dur: 1.2, vol: 0.1, when: i * 0.13 }));
    this.tone({ type: 'sine', f0: 65, f1: 40, dur: 1.0, vol: 0.3 });
  }
  evolveRoar() { this.tone({ type: 'square', f0: 180, f1: 60, dur: 0.7, vol: 0.22, filter: { type: 'lowpass', f0: 900, f1: 200 } }); }
}
