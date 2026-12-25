/**
 * Synthesized kid-friendly musical sound effects via Web Audio API.
 * Zero external audio assets needed; works offline immediately.
 */

export class SoundFX {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  _ensureCtx() {
    if (!this.enabled || typeof window === 'undefined') return null;
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    if (!this.ctx) {
      this.ctx = new Ctor();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _playTone(freq, startOffset, duration, type = 'sine', volume = 0.16) {
    const ctx = this._ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this._playTone(520, 0, 0.07, 'triangle', 0.12);
    this._playTone(760, 0.02, 0.06, 'sine', 0.08);
  }

  playListenStart() {
    this._playTone(440, 0, 0.12, 'sine', 0.12);
    this._playTone(659.25, 0.09, 0.16, 'sine', 0.14);
  }

  playCountTick(index = 0) {
    // Cheerful C-major pentatonic scale
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const freq = scale[index % scale.length];
    this._playTone(freq, 0, 0.14, 'triangle', 0.14);
  }

  playCorrect() {
    // Sparkly C5 -> E5 -> G5 -> C6 marimba arpeggio
    this._playTone(523.25, 0.0, 0.18, 'triangle', 0.18);
    this._playTone(659.25, 0.08, 0.18, 'triangle', 0.18);
    this._playTone(783.99, 0.16, 0.22, 'triangle', 0.18);
    this._playTone(1046.5, 0.24, 0.38, 'sine', 0.20);
  }

  playWrong() {
    // Gentle, encouraging warm wooden boing (never harsh!)
    this._playTone(349.23, 0.0, 0.18, 'triangle', 0.14);
    this._playTone(293.66, 0.14, 0.26, 'triangle', 0.14);
  }

  playFanfare() {
    const notes = [
      [523.25, 0.0, 0.14],
      [659.25, 0.12, 0.14],
      [783.99, 0.24, 0.14],
      [1046.5, 0.36, 0.28],
      [880.0, 0.56, 0.14],
      [1046.5, 0.68, 0.45],
    ];
    notes.forEach(([f, t, d]) => this._playTone(f, t, d, 'triangle', 0.18));
  }
}
