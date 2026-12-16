/**
 * Motor de audio UI del estándar sensorial ED-Dev (Web Audio API).
 * Sonido firma: gota (880 -> 340 Hz) + plip (1180 -> 1500 Hz) con delay 0.09 s.
 */
class EdDevAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
  }

  prefersReducedMotion() {
    return typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  }

  ensureContext() {
    if (!this.enabled) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  /**
   * Dispara un oscilador con barrido exponencial y envolvente limpia sin clics.
   */
  triggerSweep({ startTime, duration, startFreq, endFreq, peakGain = 0.15, type = 'sine' }) {
    const ctx = this.ctx;
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, startTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 20), startTime + duration);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.015);
  }

  /**
   * Estándar ED-Dev: gota (880->340 Hz) + plip (1180->1500 Hz) con delay de 0.09 s.
   */
  playDropPlip() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    this.triggerSweep({
      startTime: now,
      duration: 0.085,
      startFreq: 880,
      endFreq: 340,
      peakGain: 0.15,
      type: 'sine',
    });

    this.triggerSweep({
      startTime: now + 0.09,
      duration: 0.075,
      startFreq: 1180,
      endFreq: 1500,
      peakGain: 0.12,
      type: 'sine',
    });
  }

  /**
   * Toque ligero para apuestas y navegación.
   */
  playTap() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.triggerSweep({
      startTime: now,
      duration: 0.045,
      startFreq: 520,
      endFreq: 380,
      peakGain: 0.08,
      type: 'sine',
    });
  }

  /**
   * Feedback sutil cuando falla la apuesta o el nodo está en «próximamente».
   */
  playMutedKnock() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.triggerSweep({
      startTime: now,
      duration: 0.07,
      startFreq: 240,
      endFreq: 165,
      peakGain: 0.09,
      type: 'triangle',
    });
  }

  /**
   * Acorde cálido de celebración al ganar una estrella o vencer al Boss.
   */
  playStarFanfare() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    this.playDropPlip();
    const notes = this.prefersReducedMotion()
      ? [523.25, 783.99]
      : [523.25, 659.25, 783.99, 1046.5];

    notes.forEach((freq, idx) => {
      this.triggerSweep({
        startTime: now + 0.14 + idx * 0.075,
        duration: 0.28,
        startFreq: freq,
        endFreq: freq * 1.01,
        peakGain: 0.1,
        type: 'sine',
      });
    });
  }
}

export const audioEngine = new EdDevAudioEngine();
