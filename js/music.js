// Original tunes, one for each world, played by small synthesised instruments. No recordings, nothing to download.
const NOTE = { C: 0, 'C#': 1, Db: 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, Ab: 8, A: 9, Bb: 10, B: 11 };
export const pitch = (n) => { const [, k, o] = n.match(/^([A-G][#b]?)(\d)$/); return 440 * 2 ** ((NOTE[k] - 9) / 12 + Number(o) - 4); };
export const line = (t) => t.trim().split(/\s+/).map((w) => { const [n, d] = w.split(':'); return [n === '-' ? null : n, Number(d)]; });

// `bar` is how many steps make a bar, `step` how long one lasts in seconds.
export const TUNES = {
  sahara: { step: 0.31, bar: 8, melody: line(`A4:3 Bb4:1 A4:2 G4:2  F#4:3 G4:1 F#4:2 Eb4:2  D4:2 F#4:1 G4:1 A4:2 F#4:2  G4:1 F#4:1 Eb4:2 D4:4
    D5:3 C5:1 Bb4:2 A4:2  Bb4:1 A4:1 G4:2 F#4:1 G4:1 A4:2  G4:2 F#4:1 Eb4:1 F#4:2 Eb4:2  D4:6 -:2
    F#4:1 G4:1 A4:4 D5:2  C5:1 Bb4:1 A4:2 G4:1 A4:1 Bb4:2  A4:3 G4:1 F#4:2 G4:1 F#4:1  Eb4:2 F#4:2 A4:4
    D5:2 Eb5:1 D5:1 C5:2 Bb4:2  A4:1 Bb4:1 A4:1 G4:1 F#4:2 G4:2  F#4:1 Eb4:1 D4:2 Eb4:1 F#4:1 Eb4:2  D4:8`) },
  normandy: { step: 0.25, bar: 6, melody: line(`D4:2 A4:1 A4:2 G4:1  F4:2 G4:1 A4:3  C5:2 B4:1 A4:2 G4:1  A4:3 E4:3  F4:2 G4:1 A4:2 C5:1  B4:1 A4:1 G4:1 A4:3  F4:2 E4:1 D4:1 E4:1 C4:1  D4:6
    D5:3 C5:2 A4:1  B4:2 G4:1 A4:3  F4:2 A4:1 G4:2 E4:1  F4:1 E4:1 D4:1 E4:3  D5:2 C5:1 B4:2 A4:1  G4:2 A4:1 F4:3  E4:2 F4:1 E4:1 D4:1 C4:1  D4:6`) },
  paris: { step: 0.205, bar: 6, chords: ['A3 C4 E4', 'A3 C4 E4', 'D3 F4 A4', 'D3 F4 A4', 'E3 G#3 D4', 'E3 G#3 D4', 'A3 C4 E4', 'A3 C4 E4', 'C3 E4 G4', 'G3 B3 F4', 'A3 C4 E4', 'D3 F4 A4', 'A3 C4 E4', 'E3 G#3 D4', 'E3 G#3 D4', 'A3 C4 E4'],
    melody: line(`E4:2 A4:2 C5:2  B4:1 C5:1 B4:2 A4:2  F4:2 A4:2 D5:2  C5:1 D5:1 C5:2 A4:2  G#4:2 B4:2 E5:2  D5:1 C5:1 B4:2 G#4:2  A4:2 C5:1 B4:1 A4:1 G#4:1  A4:4 -:2
    G4:2 C5:2 E5:2  D5:3 B4:1 G4:2  A4:2 C5:2 E5:2  F5:3 E5:1 D5:2  E5:2 C5:2 A4:2  B4:1 C5:1 D5:1 C5:1 B4:2  G#4:2 B4:1 A4:1 G#4:2  A4:6`) },
  moon: { step: 0.29, bar: 8, chords: ['C3 E4 G4 B4', 'D3 F#4 A4 E5', 'A2 E4 G4 C5', 'E3 G4 B4 D5', 'C3 E4 G4 D5', 'B2 F#4 A4 D5', 'A2 C5 E5 G4', 'D3 F#4 A4 C5'],
    melody: line('B4:6 -:2  E5:4 D5:4  C5:6 -:2  B4:3 A4:1 G4:4  D5:6 -:2  A4:4 F#4:4  G4:6 -:2  A4:3 B4:1 D5:4') },
};

export class Music {
  constructor() { this.world = null; this.on = false; }
  start() {
    if (this.ctx) return; const c = this.ctx = new (window.AudioContext || window.webkitAudioContext)(); this.plucks = new Map();
    this.out = c.createGain(); this.out.gain.value = 0; const soft = c.createDynamicsCompressor(); this.out.connect(soft).connect(c.destination);
    const room = c.createConvolver(), n = c.sampleRate * 1.9, b = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3; } room.buffer = b;
    this.wet = c.createGain(); this.wet.gain.value = 0.22; this.wet.connect(room).connect(this.out); this.dry = c.createGain(); this.dry.connect(this.out); this.dry.connect(this.wet);
    const h = c.createBuffer(1, c.sampleRate * 0.4, c.sampleRate), d = h.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; this.hiss = h;
    document.addEventListener('visibilitychange', () => { if (document.hidden) c.suspend(); else if (this.on) c.resume(); });
  }
  play(world) {
    this.start(); clearTimeout(this.timer); clearTimeout(this.quiet); const c = this.ctx, g = this.out.gain, fresh = !this.on; this.world = world; this.on = true; c.resume();
    g.cancelScheduledValues(c.currentTime); g.setValueAtTime(g.value, c.currentTime); if (!fresh) g.linearRampToValueAtTime(0, c.currentTime + 0.35); g.linearRampToValueAtTime(0.6, c.currentTime + (fresh ? 0.8 : 1.4));
    const t = TUNES[world]; let at = c.currentTime + (fresh ? 0.12 : 0.5), k = 0, i = 0, left = 0, round = 0;
    const tick = () => { while (at < c.currentTime + 0.5) { if (left <= 0) { const [n, d] = t.melody[i]; if (n) this.sing(world, n, at, d * t.step, round); left = d; i = (i + 1) % t.melody.length; if (!i) round++; } this.beat(world, k, at, t); left--; k++; at += t.step; } this.timer = setTimeout(tick, 120); }; tick();
  }
  stop() { if (!this.on) return; this.on = false; clearTimeout(this.timer); const c = this.ctx, g = this.out.gain; g.cancelScheduledValues(c.currentTime); g.setValueAtTime(g.value, c.currentTime); g.linearRampToValueAtTime(0, c.currentTime + 0.4); this.quiet = setTimeout(() => c.suspend(), 700); }

  // ---------- instruments ----------
  gain(at, up, v, len, down) { const g = this.ctx.createGain(); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + up); g.gain.setValueAtTime(v, Math.max(at + up, at + len)); g.gain.linearRampToValueAtTime(0, at + len + down); g.connect(this.dry); return g; }
  pluck(f, at, v, tone = 0.5, ring = 0.996) { // a string: a burst of noise going round and round, softening each time
    const key = `${f.toFixed(1)}/${tone}/${ring}`, c = this.ctx; if (!this.plucks.has(key)) { const sr = c.sampleRate, L = Math.round(sr / f), b = c.createBuffer(1, sr * 1.7, sr), d = b.getChannelData(0); let p = 0; for (let i = 0; i < L; i++) { p += (Math.random() * 2 - 1 - p) * tone; d[i] = p; } for (let i = L; i < d.length; i++) d[i] = ring * 0.5 * (d[i - L] + d[i - L + 1 > 0 ? i - L + 1 : 0]); this.plucks.set(key, b); }
    const s = c.createBufferSource(); s.buffer = this.plucks.get(key); s.connect(this.gain(at, 0.002, v, 1.2, 0.45)); s.start(at);
  }
  tone(f, at, len, v, { wave = 'triangle', up = 0.05, down = 0.12, cut = 0, detune = 0, sway = 0 } = {}) {
    const c = this.ctx, o = c.createOscillator(), g = this.gain(at, up, v, len, down); o.type = wave; o.frequency.value = f; o.detune.value = detune;
    if (sway) { const l = c.createOscillator(), a = c.createGain(); l.frequency.value = 5.2; a.gain.setValueAtTime(0, at); a.gain.linearRampToValueAtTime(sway, at + 0.35); l.connect(a).connect(o.detune); l.start(at); l.stop(at + len + down); }
    if (cut) { const q = c.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = cut; o.connect(q).connect(g); } else o.connect(g); o.start(at); o.stop(at + len + down + 0.02);
  }
  drum(at, v, low) { // a frame drum: deep in the middle, dry at the rim
    const c = this.ctx; if (low) { const o = c.createOscillator(), g = this.gain(at, 0.002, v, 0.03, 0.24); o.frequency.setValueAtTime(150, at); o.frequency.exponentialRampToValueAtTime(62, at + 0.12); o.connect(g); o.start(at); o.stop(at + 0.32); return; }
    const s = c.createBufferSource(), q = c.createBiquadFilter(); s.buffer = this.hiss; q.type = 'bandpass'; q.frequency.value = 2600; q.Q.value = 1.1; s.connect(q).connect(this.gain(at, 0.001, v, 0.008, 0.05)); s.start(at); s.stop(at + 0.08);
  }
  sing(world, n, at, len, round) {
    const f = pitch(n);
    if (world === 'sahara') { this.pluck(f / 2, at, 0.55, 0.42, 0.995); this.pluck(f / 2 * 1.002, at + 0.012, 0.3, 0.42, 0.995); if (len > 0.9) this.pluck(f / 2, at + len / 2, 0.24, 0.42, 0.995); if (round % 2) this.tone(f, at, len * 0.94, 0.11, { sway: 16, up: 0.09 }); }
    if (world === 'normandy') { this.pluck(f, at, 0.42, 0.6); if (round % 2) this.tone(f * 2, at, len * 0.86, 0.06, { wave: 'sine', sway: 8, up: 0.03 }); }
    if (world === 'paris') for (const d of [-9, 8]) this.tone(f, at, len * 0.9, 0.075, { wave: 'sawtooth', cut: 2300, detune: d, up: 0.035, down: 0.07 });
    if (world === 'moon') this.tone(f, at, len * 0.9, 0.09, { wave: 'sine', up: 0.25, down: 0.9, sway: 6 });
  }
  beat(world, k, at, t) {
    const s = k % t.bar, b = Math.floor(k / t.bar), notes = t.chords && t.chords[b % t.chords.length].split(' ').map(pitch);
    if (world === 'sahara') { if ([0, 4].includes(s)) this.drum(at, 0.5, true); if ([1, 3, 6].includes(s)) this.drum(at, 0.3, false); if (s % 2) this.drum(at + t.step / 2, 0.06, false); if (!s) { this.tone(73.4, at, t.step * 7.6, 0.10, { wave: 'sawtooth', cut: 260, up: 0.5, down: 0.6 }); this.tone(110, at, t.step * 7.6, 0.05, { wave: 'sawtooth', cut: 300, up: 0.6, down: 0.6 }); } }
    if (world === 'normandy') { if (!s) { this.drum(at, 0.34, true); this.pluck(b % 4 === 2 ? 130.8 : 146.8, at, 0.3, 0.3); this.tone(146.8, at, t.step * 5.8, 0.035, { wave: 'sawtooth', cut: 500, up: 0.2, down: 0.3 }); } if (s === 3) { this.drum(at, 0.18, true); this.pluck(220, at, 0.2, 0.3); } if (s === 5) this.drum(at, 0.1, false); }
    if (world === 'paris') { if (!s) this.pluck(notes[0] / (notes[0] > 180 ? 2 : 1), at, 0.45, 0.25); if (s === 2 || s === 4) for (const f of notes.slice(1)) this.tone(f, at, 0.13, 0.035, { wave: 'sawtooth', cut: 1500, up: 0.02, down: 0.05 }); }
    if (world === 'moon') { this.pluck(notes[1 + [0, 1, 2, 1, 0, 2, 1, 2][s]] * (s % 3 ? 1 : 2), at, 0.15, 0.25, 0.994); if (!s) notes.slice(0, 3).forEach((f, i) => this.tone(f, at, t.step * 7, 0.05, { wave: 'sawtooth', cut: 520, up: 0.9, down: 1.4, detune: i * 5 - 5 })); }
  }
}
