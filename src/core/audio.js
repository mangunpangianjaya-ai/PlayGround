import { rand } from './utils.js';

export class AudioManager {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('abyssbound.muted') === '1';
    this.started = false;
    this.mood = 'hub';
    this.intensity = 0;
  }

  init() {
    if (this.started) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.85;
    this.master.connect(this.ctx.destination);

    // simple cathedral reverb
    this.reverb = this.ctx.createConvolver();
    const len = this.ctx.sampleRate * 2.6;
    const buf = this.ctx.createBuffer(2, len, this.ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    this.reverb.buffer = buf;
    this.reverbGain = this.ctx.createGain();
    this.reverbGain.gain.value = 0.28;
    this.reverb.connect(this.reverbGain);
    this.reverbGain.connect(this.master);

    this.sfx = this.ctx.createGain();
    this.sfx.gain.value = 0.7;
    this.sfx.connect(this.master);
    this.sfx.connect(this.reverb);

    this.music = this.ctx.createGain();
    this.music.gain.value = 0.0;
    this.music.connect(this.master);
    this.music.connect(this.reverb);

    this._buildAmbience();
    this.started = true;
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  _noiseBuffer(seconds = 2, type = 'white') {
    const len = Math.floor(this.ctx.sampleRate * seconds);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (type === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
      else d[i] = w;
    }
    return buf;
  }

  _buildAmbience() {
    const ctx = this.ctx;
    // wind
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = this._noiseBuffer(4, 'brown');
    windSrc.loop = true;
    this.windFilter = ctx.createBiquadFilter();
    this.windFilter.type = 'lowpass';
    this.windFilter.frequency.value = 320;
    this.windFilter.Q.value = 0.8;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0.1;
    windSrc.connect(this.windFilter).connect(this.windGain).connect(this.master);
    windSrc.start();
    // slow wind swell
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.08;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.05;
    lfo.connect(lfoGain).connect(this.windGain.gain);
    lfo.start();

    // drone pad
    this.droneGain = ctx.createGain();
    this.droneGain.gain.value = 0.05;
    this.droneGain.connect(this.music);
    this.droneOscs = [];
    const notes = [55, 82.4, 110, 164.8];
    notes.forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = i === 3 ? 'triangle' : 'sine';
      o.frequency.value = f;
      o.detune.value = rand(-8, 8);
      const g = ctx.createGain();
      g.gain.value = 0.22 / (i + 1);
      o.connect(g).connect(this.droneGain);
      o.start();
      this.droneOscs.push({ o, g });
    });
    // distant bell / motif every so often
    this.music.gain.setTargetAtTime(0.55, ctx.currentTime, 3);
    this._scheduleBell();
  }

  _scheduleBell() {
    if (!this.started) return;
    const delay = rand(18, 42) * 1000;
    setTimeout(() => {
      if (this.started && !this.muted) this.bell(this.mood === 'boss' ? 73 : 110);
      this._scheduleBell();
    }, delay);
  }

  setMood(mood) {
    if (!this.started) { this.mood = mood; return; }
    this.mood = mood;
    const t = this.ctx.currentTime;
    const map = {
      hub: { drone: 0.045, wind: 0.06, filter: 420, root: 1 },
      forest: { drone: 0.07, wind: 0.15, filter: 620, root: 0.944 },
      village: { drone: 0.06, wind: 0.12, filter: 500, root: 0.891 },
      ruins: { drone: 0.08, wind: 0.08, filter: 700, root: 1.06 },
      boss: { drone: 0.12, wind: 0.06, filter: 300, root: 0.75 },
    };
    const m = map[mood] || map.hub;
    this.droneGain.gain.setTargetAtTime(m.drone, t, 1.5);
    this.windGain.gain.setTargetAtTime(m.wind, t, 1.5);
    this.windFilter.frequency.setTargetAtTime(m.filter, t, 2);
    const base = [55, 82.4, 110, 164.8];
    this.droneOscs.forEach(({ o }, i) => o.frequency.setTargetAtTime(base[i] * m.root, t, 2.2));
  }

  setMuted(v) {
    this.muted = v;
    localStorage.setItem('abyssbound.muted', v ? '1' : '0');
    if (this.master) this.master.gain.setTargetAtTime(v ? 0 : 0.85, this.ctx.currentTime, 0.1);
  }

  toggleMute() { this.setMuted(!this.muted); return this.muted; }

  _env(node, t0, a, d, peak) {
    node.gain.setValueAtTime(0.0001, t0);
    node.gain.exponentialRampToValueAtTime(peak, t0 + a);
    node.gain.exponentialRampToValueAtTime(0.0001, t0 + a + d);
  }

  noiseHit({ dur = 0.18, freq = 800, q = 1, gain = 0.4, type = 'lowpass', slide = 0, delay = 0 } = {}) {
    if (!this.started || this.muted) return;
    const t = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(Math.max(0.3, dur + 0.1));
    const f = this.ctx.createBiquadFilter();
    f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (slide) f.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
    const g = this.ctx.createGain();
    this._env(g, t, 0.005, dur, gain);
    src.connect(f).connect(g).connect(this.sfx);
    src.start(t); src.stop(t + dur + 0.15);
  }

  tone({ freq = 220, dur = 0.3, gain = 0.2, type = 'sine', slide = 0, delay = 0, attack = 0.005 } = {}) {
    if (!this.started || this.muted) return;
    const t = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t + dur);
    const g = this.ctx.createGain();
    this._env(g, t, attack, dur, gain);
    o.connect(g).connect(this.sfx);
    o.start(t); o.stop(t + dur + 0.2);
  }

  bell(freq = 110) {
    [1, 2.01, 2.98, 4.2].forEach((h, i) => this.tone({ freq: freq * h, dur: 2.6 - i * 0.4, gain: 0.06 / (i + 1), type: 'sine', delay: i * 0.01 }));
  }

  slash(heavy = false) {
    this.noiseHit({ dur: heavy ? 0.32 : 0.16, freq: heavy ? 900 : 1600, slide: -700, q: 2, gain: heavy ? 0.28 : 0.18, type: 'bandpass' });
    if (heavy) this.tone({ freq: 90, dur: 0.2, gain: 0.12, type: 'sine', slide: -40 });
  }
  hit(heavy = false) {
    this.noiseHit({ dur: 0.14, freq: 420, q: 0.8, gain: heavy ? 0.5 : 0.32 });
    this.tone({ freq: heavy ? 70 : 110, dur: 0.16, gain: heavy ? 0.32 : 0.18, type: 'triangle', slide: -30 });
    if (heavy) this.noiseHit({ dur: 0.28, freq: 220, gain: 0.2, delay: 0.02 });
  }
  parry() {
    this.tone({ freq: 1320, dur: 0.6, gain: 0.16, type: 'sine', slide: -300 });
    this.tone({ freq: 1980, dur: 0.4, gain: 0.08, type: 'sine', delay: 0.01 });
    this.noiseHit({ dur: 0.12, freq: 3000, q: 3, gain: 0.22, type: 'bandpass' });
  }
  block() {
    this.noiseHit({ dur: 0.18, freq: 700, q: 2, gain: 0.24, type: 'bandpass' });
    this.tone({ freq: 180, dur: 0.15, gain: 0.14, type: 'square', slide: -60 });
  }
  dodge() { this.noiseHit({ dur: 0.3, freq: 600, slide: -320, q: 0.8, gain: 0.13, type: 'lowpass' }); }
  hurt() {
    this.tone({ freq: 130, dur: 0.25, gain: 0.22, type: 'sawtooth', slide: -60 });
    this.noiseHit({ dur: 0.16, freq: 500, gain: 0.2 });
  }
  heal() {
    [523, 659, 784, 1046].forEach((f, i) => this.tone({ freq: f, dur: 1.2, gain: 0.07, type: 'sine', delay: i * 0.09 }));
  }
  pickup() {
    this.tone({ freq: 880, dur: 0.22, gain: 0.08, type: 'sine' });
    this.tone({ freq: 1320, dur: 0.35, gain: 0.06, type: 'sine', delay: 0.06 });
  }
  ui() { this.noiseHit({ dur: 0.04, freq: 1800, q: 2, gain: 0.08, type: 'highpass' }); }
  step(metal = false) { this.noiseHit({ dur: 0.05, freq: metal ? 600 : 250, gain: 0.035, q: 0.7 }); }
  roar(big = false) {
    this.tone({ freq: big ? 48 : 70, dur: big ? 1.8 : 1.0, gain: big ? 0.3 : 0.18, type: 'sawtooth', slide: big ? -22 : -30 });
    this.noiseHit({ dur: big ? 1.6 : 0.8, freq: 260, slide: -160, q: 1.5, gain: big ? 0.25 : 0.13 });
    this.tone({ freq: big ? 96 : 140, dur: big ? 1.2 : 0.7, gain: 0.08, type: 'square', slide: -40, delay: 0.1 });
  }
  special() {
    this.tone({ freq: 220, dur: 0.6, gain: 0.16, type: 'sawtooth', slide: 660 });
    this.noiseHit({ dur: 0.6, freq: 400, slide: 2400, q: 3, gain: 0.2, type: 'bandpass' });
    this.bell(220);
  }
  soul() {
    this.tone({ freq: 330, dur: 1.4, gain: 0.06, type: 'sine', slide: 220 });
  }
}
