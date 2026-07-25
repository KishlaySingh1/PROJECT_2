/* ==========================================================================
   UTILITY ENGINE: ATTRACTIVE SCI-FI AUDIO SYNTHESIZER & HELPERS
   ========================================================================== */

class SoundSynthesizer {
  constructor() {
    this.audioCtx = null;
    this.muted = false;
    this.ambianceOsc = null;
  }

  init() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioCtx = new AudioContext();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted && this.ambianceOsc) {
      this.stopAmbiance();
    } else if (!this.muted) {
      this.playAmbiance();
    }
    return this.muted;
  }

  // Play Attractive Sci-Fi Dual-Harmonic Crystal Chime Click Sound
  playClick() {
    if (this.muted || !this.audioCtx) return;
    try {
      const now = this.audioCtx.currentTime;
      const osc1 = this.audioCtx.createOscillator();
      const osc2 = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc1.type = 'sine';
      osc2.type = 'triangle';

      osc1.frequency.setValueAtTime(1400, now);
      osc1.frequency.exponentialRampToValueAtTime(700, now + 0.12);

      osc2.frequency.setValueAtTime(2800, now);
      osc2.frequency.exponentialRampToValueAtTime(1400, now + 0.12);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.12);
      osc2.stop(now + 0.12);
    } catch (e) {}
  }

  // Play Celebratory Victory Fanfare Chime
  playVictory() {
    if (this.muted || !this.audioCtx) return;
    try {
      const now = this.audioCtx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 arpeggio
      notes.forEach((freq, idx) => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0.08, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.25);
      });
    } catch (e) {}
  }

  // Play Terminal Typing Sound
  playTyping() {
    if (this.muted || !this.audioCtx) return;
    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1200 + Math.random() * 400, this.audioCtx.currentTime);
      
      gain.gain.setValueAtTime(0.04, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.04);
      
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.04);
    } catch (e) {}
  }

  // Play Smooth Slow Sci-Fi Fly Swoosh
  playPlanetFly() {
    if (this.muted || !this.audioCtx) return;
    try {
      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(200, now);
      osc.frequency.exponentialRampToValueAtTime(800, now + 0.6);
      osc.frequency.exponentialRampToValueAtTime(300, now + 1.2);
      
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.6);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
      
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.2);
    } catch (e) {}
  }

  // Play Soft Sci-Fi Hover Tone
  playHover() {
    if (this.muted || !this.audioCtx) return;
    try {
      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1600, now);
      
      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } catch (e) {}
  }

  // Continuous Deep Space Ambient Drone Sound
  playAmbiance() {
    if (this.muted || !this.audioCtx || this.ambianceOsc) return;
    try {
      this.ambianceOsc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      this.ambianceOsc.type = 'sine';
      this.ambianceOsc.frequency.setValueAtTime(50, this.audioCtx.currentTime); // Low 50Hz drone
      
      gain.gain.setValueAtTime(0.018, this.audioCtx.currentTime);
      
      this.ambianceOsc.connect(gain);
      gain.connect(this.audioCtx.destination);
      this.ambianceOsc.start();
    } catch (e) {}
  }

  stopAmbiance() {
    if (this.ambianceOsc) {
      try {
        this.ambianceOsc.stop();
      } catch (e) {}
      this.ambianceOsc = null;
    }
  }
}

// Global Sound Instance
const soundEngine = new SoundSynthesizer();

// Toast Notification System
function showToast(message, type = 'info') {
  const toast = document.getElementById('cyber-toast');
  if (!toast) return;
  
  toast.innerHTML = `<i class="${type === 'success' ? 'fas fa-check-circle' : 'fas fa-info-circle'}"></i> <span>${message}</span>`;
  toast.classList.add('show');
  
  soundEngine.playHover();

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

// Math Utility Helpers
const MathUtils = {
  clamp: (val, min, max) => Math.min(Math.max(val, min), max),
  lerp: (start, end, amt) => (1 - amt) * start + amt * end,
  distance: (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1),
  randomRange: (min, max) => Math.random() * (max - min) + min
};
