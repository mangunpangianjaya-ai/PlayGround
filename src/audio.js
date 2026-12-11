// Procedural audio — no external assets. Everything is synthesized on first gesture.
export class AudioManager {
  constructor() {
    this.ctx = null
    this.enabled = true
    this.master = null
    this.ambientNodes = []
    this.noiseBuffer = null
    this.zone = null
    this.lastHowl = 0
    this.ready = false
  }

  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return }
    try {
      const AC = window.AudioContext || window.webkitAudioContext
      if (!AC) return
      this.ctx = new AC()
      this.master = this.ctx.createGain()
      this.master.gain.value = this.enabled ? 0.7 : 0
      const comp = this.ctx.createDynamicsCompressor()
      comp.threshold.value = -18; comp.knee.value = 22; comp.ratio.value = 5
      this.master.connect(comp)
      comp.connect(this.ctx.destination)
      // noise buffer
      const len = this.ctx.sampleRate * 2
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate)
      const data = buf.getChannelData(0)
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
      this.noiseBuffer = buf
      this.ready = true
    } catch (e) { console.warn('Audio unavailable', e) }
  }

  setEnabled(on) {
    this.enabled = on
    if (this.master) this.master.gain.setTargetAtTime(on ? 0.7 : 0, this.ctx.currentTime, 0.1)
  }

  // ------------------------------------------------------------ primitives
  noise(dur = 0.2, filterFreq = 1200, gain = 0.2, type = 'bandpass', q = 0.9, when = 0) {
    if (!this.ready) return
    const t = this.ctx.currentTime + when
    const src = this.ctx.createBufferSource()
    src.buffer = this.noiseBuffer
    src.loop = true
    const f = this.ctx.createBiquadFilter()
    f.type = type; f.frequency.value = filterFreq; f.Q.value = q
    const g = this.ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(gain, t + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    src.connect(f); f.connect(g); g.connect(this.master)
    src.start(t); src.stop(t + dur + 0.05)
  }

  tone(freq, dur = 0.3, gain = 0.15, type = 'sine', when = 0, slideTo = null, q = 1) {
    if (!this.ready) return
    const t = this.ctx.currentTime + when
    const o = this.ctx.createOscillator()
    o.type = type; o.frequency.setValueAtTime(freq, t)
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur)
    const g = this.ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(gain, t + 0.01)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 4200; f.Q.value = q
    o.connect(f); f.connect(g); g.connect(this.master)
    o.start(t); o.stop(t + dur + 0.05)
  }

  // ------------------------------------------------------------ ambience
  setZone(zone) {
    if (!this.ready) { this.zone = zone; return }
    if (this.zone === zone) return
    this.zone = zone
    this.stopAmbient()
    const t = this.ctx.currentTime
    const out = this.ctx.createGain()
    out.gain.value = 0
    out.gain.setTargetAtTime(zone === 'fortress' ? 0.5 : 0.62, t, 1.6)
    out.connect(this.master)
    this.ambientNodes.push({ stop: () => out.disconnect() })

    // low drone — two detuned oscillators
    const base = zone === 'fortress' ? 55 : 41
    for (const [mult, detune, gv] of [[1, -5, 0.035], [1.5, 7, 0.02], [2, 2, 0.012]]) {
      const o = this.ctx.createOscillator()
      o.type = 'sawtooth'
      o.frequency.value = base * mult
      o.detune.value = detune
      const f = this.ctx.createBiquadFilter()
      f.type = 'lowpass'; f.frequency.value = zone === 'fortress' ? 240 : 160; f.Q.value = 2
      const g = this.ctx.createGain(); g.gain.value = gv
      const lfo = this.ctx.createOscillator(); lfo.frequency.value = 0.05 + Math.random() * 0.08
      const lg = this.ctx.createGain(); lg.gain.value = gv * 0.4
      lfo.connect(lg); lg.connect(g.gain)
      o.connect(f); f.connect(g); g.connect(out)
      o.start(); lfo.start()
      this.ambientNodes.push({ stop: () => { o.stop(); lfo.stop() } })
    }
    // wind
    const wind = this.ctx.createBufferSource(); wind.buffer = this.noiseBuffer; wind.loop = true
    const wf = this.ctx.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 340; wf.Q.value = 0.7
    const wg = this.ctx.createGain(); wg.gain.value = zone === 'fortress' ? 0.022 : 0.05
    const wlfo = this.ctx.createOscillator(); wlfo.frequency.value = 0.09
    const wlg = this.ctx.createGain(); wlg.gain.value = 0.02
    wlfo.connect(wlg); wlg.connect(wg.gain)
    wind.connect(wf); wf.connect(wg); wg.connect(out)
    wind.start(); wlfo.start()
    this.ambientNodes.push({ stop: () => { wind.stop(); wlfo.stop() } })
    // distant bell / choir pad in fortress
    if (zone === 'fortress') {
      for (const f0 of [220, 330]) {
        const o = this.ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f0
        const g = this.ctx.createGain(); g.gain.value = 0.004
        o.connect(g); g.connect(out); o.start()
        this.ambientNodes.push({ stop: () => o.stop() })
      }
    }
    this.ambientOut = out
  }

  stopAmbient() {
    for (const n of this.ambientNodes) { try { n.stop() } catch {} }
    this.ambientNodes = []
  }

  // ------------------------------------------------------------ sfx
  swing(heavy = false) {
    if (!this.ready) return
    this.noise(heavy ? 0.32 : 0.18, heavy ? 700 : 1400, heavy ? 0.16 : 0.1, 'bandpass', 1.4)
    this.tone(heavy ? 180 : 320, 0.16, 0.03, 'sine', 0, heavy ? 70 : 130)
  }
  hit(scale = 1) {
    if (!this.ready) return
    this.tone(90 * scale, 0.16, 0.16, 'sine', 0, 42)
    this.noise(0.09, 2600, 0.1, 'highpass', 0.8)
    this.tone(420, 0.05, 0.03, 'square', 0.01, 200)
  }
  block() {
    if (!this.ready) return
    this.tone(880, 0.22, 0.09, 'triangle', 0, 720)
    this.tone(1320, 0.14, 0.05, 'sine', 0, 1180)
    this.noise(0.12, 5200, 0.09, 'highpass')
  }
  heal() {
    if (!this.ready) return
    this.tone(523, 0.5, 0.05, 'sine', 0)
    this.tone(659, 0.6, 0.045, 'sine', 0.08)
    this.tone(784, 0.8, 0.04, 'sine', 0.16)
    this.tone(1046, 0.9, 0.025, 'sine', 0.24)
  }
  dodge() { this.noise(0.2, 900, 0.06, 'bandpass', 0.7); }
  enemyWindup(type) {
    if (!this.ready) return
    const base = type === 'guardian' ? 60 : type === 'beast' ? 90 : type === 'lord' ? 45 : 130
    this.tone(base, 0.35, 0.06, 'sawtooth', 0, base * 1.5)
    this.noise(0.3, 500, 0.03, 'bandpass')
  }
  roar(v = 1) {
    if (!this.ready) return
    this.tone(70, 1.1, 0.16 * v, 'sawtooth', 0, 38)
    this.tone(105, 0.9, 0.1 * v, 'sawtooth', 0.05, 55)
    this.noise(1.0, 300, 0.12 * v, 'bandpass', 0.8)
  }
  slam() {
    if (!this.ready) return
    this.tone(55, 0.7, 0.3, 'sine', 0, 26)
    this.noise(0.5, 220, 0.24, 'lowpass')
  }
  dash() { this.noise(0.4, 600, 0.12, 'bandpass', 0.6); }
  enemyDeath(type) {
    if (!this.ready) return
    this.tone(type === 'lord' ? 50 : 90, type === 'lord' ? 2.2 : 0.7, 0.14, 'sawtooth', 0, 28)
    this.noise(type === 'lord' ? 1.6 : 0.5, 420, 0.12, 'lowpass')
  }
  playerHurt() {
    if (!this.ready) return
    this.tone(120, 0.22, 0.12, 'sawtooth', 0, 60)
    this.noise(0.16, 900, 0.08, 'bandpass')
  }
  pickup() {
    this.tone(660, 0.18, 0.05, 'sine', 0, 880)
    this.tone(990, 0.22, 0.035, 'sine', 0.06)
  }
  levelup() {
    if (!this.ready) return
    ;[392, 494, 587, 784].forEach((f, i) => this.tone(f, 1.1, 0.05, 'sine', i * 0.12))
    this.noise(0.8, 2200, 0.02, 'highpass')
  }
  ui() { this.tone(760, 0.05, 0.025, 'triangle') }
  victory() {
    if (!this.ready) return
    ;[261, 329, 392, 523, 659].forEach((f, i) => this.tone(f, 2.2, 0.05, 'sine', i * 0.22))
  }
}
