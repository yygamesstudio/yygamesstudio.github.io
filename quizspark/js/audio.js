/* Sounds are synthesised with WebAudio (no audio files). Haptics use navigator.vibrate. */
const Sfx = {
  ctx: null,
  _ctx() {
    if (!this.ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) this.ctx = new AC(); }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  },
  level() { const v = Store.data.volume; return typeof v === "number" ? v : 0.7; },
  /* soft bell-like note: quick fade in, long fade out, so nothing clicks or buzzes */
  note(freq, dur, vol, delay, type) {
    const c = this._ctx(); if (!c) return;
    const t = c.currentTime + (delay || 0), o = c.createOscillator(), g = c.createGain(), v = Math.max(0.0002, vol * this.level());
    o.type = type || "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
  },
  tone(freq, dur, vol, delay, type) { if (Store.data.sound && this.level() > 0) this.note(freq, dur, vol, delay, type); },
  chime(freq, dur, vol, delay) { this.tone(freq, dur, vol, delay); this.tone(freq * 2, dur * 0.6, vol * 0.25, delay); },
  play(name) {
    switch (name) {
      case "tap": this.tone(620, 0.07, 0.07, 0, "triangle"); break;
      case "correct": this.chime(659, 0.3, 0.16); this.chime(988, 0.45, 0.15, 0.09); break;
      case "wrong": this.tone(330, 0.25, 0.12); this.tone(262, 0.4, 0.11, 0.12); break;
      case "win": [523, 659, 784, 1047].forEach((f, i) => this.chime(f, 0.4, 0.13, i * 0.11)); break;
    }
  },
  vibe(pattern) { if (Store.data.vibration && navigator.vibrate) try { navigator.vibrate(pattern); } catch (e) {} }
};

/* Optional calm background loop (off by default): slow, quiet pentatonic notes. */
const Music = {
  timer: null, step: 0,
  seq: [[262, 392], [330], [440], [392], [294, 440], [523], [440], [330]],
  sync() {
    const want = !!(Store.data && Store.data.music) && !document.hidden;
    if (want && !this.timer) { this.tick(); this.timer = setInterval(() => this.tick(), 900); }
    else if (!want && this.timer) { clearInterval(this.timer); this.timer = null; }
  },
  tick() { const n = this.seq[this.step++ % this.seq.length]; n.forEach(f => Sfx.note(f, 1.8, 0.035)); }
};
document.addEventListener("visibilitychange", () => Music.sync());
document.addEventListener("pointerdown", () => Music.sync(), { once: true });
