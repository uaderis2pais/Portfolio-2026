// Procedural Web Audio API sound engine with soft master dynamics compression.
// Zero external audio assets, zero latency, crisp audible feedback.

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.enabled = true;
    this.lastHoverAt = 0;
    this.lastKeyAt = 0;

    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio_sound');
      if (saved === 'off') this.enabled = false;
    }
  }

  isEnabled() {
    return this.enabled;
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
    if (typeof window !== 'undefined') {
      localStorage.setItem('portfolio_sound', this.enabled ? 'on' : 'off');
    }
    if (this.enabled) {
      this.playToggle(true);
    }
  }

  toggle() {
    this.setEnabled(!this.enabled);
    return this.enabled;
  }

  ensureContext() {
    if (!this.enabled || typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      // Soft limiter so higher gains stay punchy and never clip
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-10, this.ctx.currentTime);
      compressor.knee.setValueAtTime(18, this.ctx.currentTime);
      compressor.ratio.setValueAtTime(6, this.ctx.currentTime);
      compressor.attack.setValueAtTime(0.002, this.ctx.currentTime);
      compressor.release.setValueAtTime(0.08, this.ctx.currentTime);

      const masterGain = this.ctx.createGain();
      masterGain.gain.setValueAtTime(1.15, this.ctx.currentTime);

      compressor.connect(masterGain);
      masterGain.connect(this.ctx.destination);
      this.master = compressor;
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  // Crisp tactile mechanical keystroke sound for chat typing
  playKey(kind = 'char') {
    const nowMs = performance.now();
    if (nowMs - this.lastKeyAt < 18) return;
    this.lastKeyAt = nowMs;

    const ctx = this.ensureContext();
    if (!ctx || !this.master) return;

    const now = ctx.currentTime;
    const jitter = 0.93 + Math.random() * 0.14;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    if (kind === 'backspace') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(210 * jitter, now);
      osc.frequency.exponentialRampToValueAtTime(105, now + 0.028);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(900, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
    } else if (kind === 'space') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(260 * jitter, now);
      osc.frequency.exponentialRampToValueAtTime(135, now + 0.034);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1100, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.26, now + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520 * jitter, now);
      osc.frequency.exponentialRampToValueAtTime(240 * jitter, now + 0.022);
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1500 * jitter, now);
      filter.Q.setValueAtTime(1.1, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.28, now + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.026);
    }

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);

    osc.start(now);
    osc.stop(now + 0.042);
  }

  // Crisp tactile tick on hover (throttled for smooth dial sweep)
  playHover(pitchOffset = 0) {
    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 45) return;
    this.lastHoverAt = nowMs;

    const ctx = this.ensureContext();
    if (!ctx || !this.master || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    const baseFreq = 500 + pitchOffset * 38;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.32, now + 0.032);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);

    osc.start(now);
    osc.stop(now + 0.048);
  }

  // Punchy tactile mechanical click
  playClick() {
    const ctx = this.ensureContext();
    if (!ctx || !this.master) return;

    const now = ctx.currentTime;

    // Low body thump
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.048);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.42, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.056);

    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.06);

    // Subtle crisp top snap
    const snap = ctx.createOscillator();
    const snapGain = ctx.createGain();
    snap.type = 'sine';
    snap.frequency.setValueAtTime(1250, now);
    snap.frequency.exponentialRampToValueAtTime(620, now + 0.018);

    snapGain.gain.setValueAtTime(0.0001, now);
    snapGain.gain.linearRampToValueAtTime(0.14, now + 0.002);
    snapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    snap.connect(snapGain);
    snapGain.connect(this.master);
    snap.start(now);
    snap.stop(now + 0.026);
  }

  // Distinct two-note harmonic transition when opening/closing a section
  playNavigate(direction = 'enter') {
    const ctx = this.ensureContext();
    if (!ctx || !this.master) return;

    const now = ctx.currentTime;
    const notes = direction === 'enter' ? [350, 525] : [480, 320];

    notes.forEach((freq, i) => {
      const start = now + i * 0.04;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2100, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.3, start + 0.007);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.12);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);

      osc.start(start);
      osc.stop(start + 0.13);
    });
  }

  // Crisp switch chirp for filters, toggles, simulators
  playToggle(on = true) {
    const ctx = this.ensureContext();
    if (!ctx || !this.master) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(on ? 440 : 580, now);
    osc.frequency.exponentialRampToValueAtTime(on ? 680 : 380, now + 0.042);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.3, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    osc.connect(gain);
    gain.connect(this.master);

    osc.start(now);
    osc.stop(now + 0.06);
  }

  // Clear confirmation arpeggio for copying email / sending contact form
  playSuccess() {
    const ctx = this.ensureContext();
    if (!ctx || !this.master) return;

    const now = ctx.currentTime;
    const chord = [523.25, 659.25, 783.99];

    chord.forEach((freq, i) => {
      const start = now + i * 0.048;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.26, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);

      osc.connect(gain);
      gain.connect(this.master);

      osc.start(start);
      osc.stop(start + 0.24);
    });
  }
}

export const soundEngine = new SoundEngine();
