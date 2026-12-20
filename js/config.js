// =========================================================================
// ตั้งค่าระดับความยาก (DIFFICULTY CONFIG)
// =========================================================================
const DIFFICULTY_CONFIG = {
  easy: {
    label: "ง่าย",
    labelKey: "diff.easy",
    lives: 5,
    baseSpeed: 28,       // พิกเซลต่อวินาที
    speedPerWave: 3.2,
    spawnInterval: 4.2,  // วินาทีต่อตัว
    maxOnScreen: 3,
    bossTimeLimit: 24    // วินาทีต่อเฟสของบอส
  },
  medium: {
    label: "ปานกลาง",
    labelKey: "diff.medium",
    lives: 4,
    baseSpeed: 40,
    speedPerWave: 4.5,
    spawnInterval: 3.3,
    maxOnScreen: 4,
    bossTimeLimit: 18
  },
  hard: {
    label: "ท้าทาย",
    labelKey: "diff.hard",
    lives: 3,
    baseSpeed: 55,
    speedPerWave: 5.8,
    spawnInterval: 2.5,
    maxOnScreen: 5,
    bossTimeLimit: 13
  }
};

// =========================================================================
// ระบบเสียงสังเคราะห์ผ่าน Web Audio API (ไม่ใช้ไฟล์เสียงภายนอก)
// =========================================================================
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      const p = this.ctx.resume();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone(freq, endFreq, duration, type = "sine", gainVal = 0.15, delay = 0) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  shoot(level = 1) {
    const base = 520 + level * 110;
    this.playTone(base, 190, 0.13, "sawtooth", 0.1);
  }

  hitCorrect() {
    this.playTone(440, 880, 0.12, "triangle", 0.16, 0);
    this.playTone(660, 1180, 0.15, "sine", 0.14, 0.05);
  }

  hitWrong() {
    this.playTone(180, 95, 0.22, "sawtooth", 0.16, 0);
    this.playTone(140, 80, 0.22, "square", 0.1, 0.04);
  }

  damage() {
    this.playTone(150, 45, 0.35, "sawtooth", 0.22, 0);
  }

  shieldBlock() {
    this.playTone(300, 720, 0.22, "sine", 0.18, 0);
    this.playTone(600, 320, 0.2, "triangle", 0.12, 0.08);
  }

  upgrade() {
    this.playTone(523.25, 523.25, 0.1, "triangle", 0.16, 0);
    this.playTone(659.25, 659.25, 0.1, "triangle", 0.16, 0.09);
    this.playTone(783.99, 1046.5, 0.22, "triangle", 0.18, 0.18);
  }

  bossWarning() {
    for (let i = 0; i < 3; i++) {
      this.playTone(220, 340, 0.22, "sawtooth", 0.14, i * 0.28);
    }
  }

  bossDefeat() {
    this.playTone(240, 60, 0.45, "sawtooth", 0.22, 0);
    this.playTone(523, 1046, 0.28, "triangle", 0.18, 0.18);
    this.playTone(659, 1318, 0.35, "sine", 0.18, 0.32);
  }

  powerUp() {
    this.playTone(587.33, 880, 0.11, "sine", 0.16, 0);
    this.playTone(880, 1174.66, 0.14, "triangle", 0.17, 0.09);
    this.playTone(1174.66, 1567.98, 0.2, "sine", 0.16, 0.17);
  }
}

const sfx = new SoundEngine();

