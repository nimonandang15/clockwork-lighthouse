// The Clockwork Lighthouse — tiny WebAudio sounds, generated in code:
// no audio files, no network. Clicks, pickups, page turns, the lamp's chord.
'use strict';

export class SoundBank {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensure() {
    if (!this.ctx) {
      try {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        this.ctx = null;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  tone(freq, dur, type, gain, when) {
    const ctx = this.ensure();
    if (!ctx || this.muted) return;
    const t = ctx.currentTime + (when || 0);
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t);
    amp.gain.setValueAtTime(0.0001, t);
    amp.gain.exponentialRampToValueAtTime(gain || 0.12, t + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  click() { this.tone(660, 0.07, 'triangle', 0.08); }
  pickup() { this.tone(523, 0.12, 'sine', 0.14); this.tone(784, 0.18, 'sine', 0.12, 0.07); }
  page() { this.tone(220, 0.1, 'sawtooth', 0.03); this.tone(330, 0.08, 'triangle', 0.05, 0.05); }
  unlock() { this.tone(392, 0.12, 'triangle', 0.12); this.tone(587, 0.2, 'triangle', 0.12, 0.09); }
  denied() { this.tone(196, 0.16, 'square', 0.05); }
  crankTurn() { this.tone(147, 0.22, 'sawtooth', 0.06); this.tone(220, 0.2, 'triangle', 0.08, 0.1); }

  // The lamp catches: a warm rising major chord, then a low hum.
  lampLit() {
    [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.9, 'sine', 0.11, i * 0.14));
    this.tone(131, 1.6, 'sine', 0.07, 0.5);
    this.tone(262, 1.6, 'sine', 0.05, 0.5);
  }
}
