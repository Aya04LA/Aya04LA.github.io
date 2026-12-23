// Embroidery kit: every shape becomes real stitches. Units are "threads": the picture band is 100 high.
// Shapes are collected as jobs, then sewn onto square canvases (tiles) a few milliseconds at a time.
export const WOOL = { ivory: '#f6e7c8', gold: '#eba92f', blue: '#2c4f9e', sky: '#7fb2d6', green: '#3f7d55', leaf: '#93b356', rose: '#ee8f8c', orange: '#e0672e', night: '#1f1a3d', brown: '#7a4527', skin: '#f0c79b', tan: '#c98d5a', red: '#b8242f' };
const rnd = (s) => () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296;
const shift = (hex, k) => `rgb(${[1, 3, 5].map((i) => Math.round(Math.max(0, Math.min(255, parseInt(hex.slice(i, i + 2), 16) * k + (k > 1 ? 22 * (k - 1) * 4 : 0))))).join()})`;
const tones = new Map(), tone = (c) => { if (!tones.has(c)) tones.set(c, [0.52, 0.88, 1, 1.09, 1.34].map((k) => shift(c, k))); return tones.get(c); };

export function curve(p, closed = false, n = 6) {
  const o = [], L = p.length, at = (i) => (closed ? p[(i + L) % L] : p[Math.max(0, Math.min(L - 1, i))]);
  for (let i = 0; i < (closed ? L : L - 1); i++) for (let k = 0; k < n; k++) { const t = k / n, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; o.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); }
  if (!closed) o.push(p[L - 1]); return o;
}
export const oval = (x, y, a, b = a, n = 26) => Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * 6.2832) * a, y + Math.sin(i / n * 6.2832) * b]);
export const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const bounds = (p, m) => { const X = p.map((q) => q[0]), Y = p.map((q) => q[1]); return [Math.min(...X) - m, Math.min(...Y) - m, Math.max(...X) + m, Math.max(...Y) + m]; };
const walk = (p, step) => { // points at an even spacing, with the direction of travel
  const o = []; let left = 0;
  for (let i = 0; i < p.length - 1; i++) { const [a, b] = [p[i], p[i + 1]], d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!d) continue; const u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; while (left <= d) { o.push([a[0] + u[0] * left, a[1] + u[1] * left, ...u]); left += step; } left -= d; } return o;
};
function strand(g, x1, y1, x2, y2, w, t, k) { // one stitch: shadow, wool, highlight
  g.lineCap = 'round'; const l = (o, c, ww) => { g.strokeStyle = c; g.lineWidth = ww; g.beginPath(); g.moveTo(x1 - o, y1 - o); g.lineTo(x2 - o, y2 - o); g.stroke(); };
  l(-w * 0.16, t[0], w * 1.12); l(0, t[k], w * 0.92); l(w * 0.2, t[4], w * 0.24);
}

export class Cloth {
  constructor() { this.mirror = false; this.jobs = []; this.dx = 0; this.dy = 0; this.sx = 1; this.sy = 1; }
  place(x, y, s, flip, f) { const o = [this.dx, this.dy, this.sx, this.sy]; this.dx += x * this.sx; this.dy += y * this.sy; this.sx *= flip ? -s : s; this.sy *= s; f(this); [this.dx, this.dy, this.sx, this.sy] = o; return this; }
  at(p) { return p.map(([x, y]) => [this.dx + x * this.sx, this.dy + y * this.sy]); }
  add(box, draw) { const seed = this.jobs.length * 7919 + 13; this.jobs.push({ box, draw: (g) => draw(g, rnd(seed)) }); return this; }
  // laid work: long parallel threads inside a closed shape, tied down by finer ones
  fill(color, pts, angle = 0.5, edge = WOOL.night, ew = 0.75) {
    const p = this.at(pts), b = bounds(p, 2), t = tone(color), a = this.sx < 0 ? -angle : angle;
    this.add(b, (g, r) => {
      const path = new Path2D(); p.forEach((q, i) => (i ? path.lineTo(...q) : path.moveTo(...q))); path.closePath();
      g.save(); g.clip(path); g.fillStyle = t[0]; g.fill(path);
      const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, R = Math.hypot(b[2] - b[0], b[3] - b[1]) / 2, u = [Math.cos(a), Math.sin(a)], s = 0.92;
      for (let v = -R; v < R; v += s) { let h = -R - r() * 9; const row = 1 + Math.floor(r() * 3); while (h < R) { const len = 7 + r() * 8, x = cx + u[0] * h - u[1] * v, y = cy + u[1] * h + u[0] * v; strand(g, x, y, x + u[0] * (len - 0.5), y + u[1] * (len - 0.5), s, t, r() < 0.75 ? row : 1 + Math.floor(r() * 3)); h += len; } }
      if (R > 6) for (let h = -R; h < R; h += 4.6) { g.strokeStyle = t[0]; g.globalAlpha = 0.5; g.lineWidth = 0.42; g.beginPath(); g.moveTo(cx + u[0] * h + u[1] * R, cy + u[1] * h - u[0] * R); g.lineTo(cx + u[0] * h - u[1] * R, cy + u[1] * h + u[0] * R); g.stroke(); g.globalAlpha = 1; }
      g.restore();
    });
    return edge ? this.stem(edge, [...p, p[0]], ew, true) : this;
  }
  // stem stitch: a rope-like line
  stem(color, pts, w = 0.9, raw = false) {
    const p = raw ? pts : this.at(pts), t = tone(color);
    return this.add(bounds(p, w + 1), (g, r) => { for (const [x, y, u, v] of walk(p, 1.5)) strand(g, x - u * 1.1 - v * w * 0.22, y - v * 1.1 + u * w * 0.22, x + u * 1.1 + v * w * 0.22, y + v * 1.1 - u * w * 0.22, w, t, 1 + Math.floor(r() * 3)); });
  }
  // satin stitch: a thick band sewn across its width
  satin(color, pts, w, w2 = w) {
    const p = this.at(pts), t = tone(color), k = Math.abs(this.sx);
    return this.add(bounds(p, w * k + 1), (g, r) => {
      const q = walk(p, 0.72), n = q.length; g.lineCap = 'round'; g.lineJoin = 'round';
      const ww = (i) => k * (w + (w2 - w) * i / n) / 2;
      for (let i = 0; i < n; i++) { const [x, y, u, v] = q[i], h = ww(i) + 0.42; g.strokeStyle = tone(WOOL.night)[2]; g.lineWidth = 1.1; g.beginPath(); g.moveTo(x - v * h, y + u * h); g.lineTo(x + v * h, y - u * h); g.stroke(); }
      for (let i = 0; i < n; i++) { const [x, y, u, v] = q[i], h = Math.max(0.1, ww(i) - 0.3), s = 0.35; strand(g, x - v * h - u * s, y + u * h - v * s, x + v * h + u * s, y - u * h + v * s, 0.8, t, 1 + Math.floor(r() * 3)); }
    });
  }
  // letters: threads cut to the shape of the glyphs
  words(text, x, y, size, color, { font, align = 'center', edge = WOOL.night, thread = 0.92 } = {}) {
    const [[X, Y]] = this.at([[x, y]]), t = tone(color), wide = text.length * size * 0.62, l = align === 'center' ? X - wide / 2 : X, bx = [l - 3, Y - size, l + wide + 3, Y + size * 0.42];
    const back = this.mirror, face = (h) => { if (back) { h.translate(2 * X, 0); h.scale(-1, 1); } }; // on a cloth sewn right to left, the letters are turned so they read the right way
    return this.add(bx, (g, r) => {
      const m = g.getTransform(), c = g.canvas.scratch ||= document.createElement('canvas'); const q = m.a, ox = Math.max(0, Math.floor(bx[0] * q + m.e)), oy = Math.max(0, Math.floor(bx[1] * q + m.f)); c.width = Math.max(1, Math.min(g.canvas.width, Math.ceil(bx[2] * q + m.e)) - ox); c.height = Math.max(1, Math.min(g.canvas.height, Math.ceil(bx[3] * q + m.f)) - oy); const k = c.getContext('2d', { willReadFrequently: true }); k.setTransform(q, 0, 0, q, m.e - ox, m.f - oy); k.font = g.font = `700 ${size}px ${font}`; k.textAlign = g.textAlign = align;
      if (edge) { g.strokeStyle = edge; g.lineWidth = Math.max(1.1, size * 0.045); g.lineJoin = 'round'; g.save(); face(g); g.strokeText(text, X, Y); g.restore(); }
      k.fillStyle = t[0]; k.save(); face(k); k.fillText(text, X, Y); k.restore(); k.globalCompositeOperation = 'source-atop';
      const s = Math.min(thread, size / 9); for (let v = bx[1] - wide * 0.5; v < bx[3] + 4; v += s) { let h = bx[0] - r() * 5; const row = 1 + Math.floor(r() * 3); while (h < bx[2]) { const n = 3 + r() * 5; strand(k, h, v + (h - bx[0]) * 0.5, h + n, v + (h + n - bx[0]) * 0.5, s, t, r() < 0.7 ? row : 2); h += n + 0.3; } }
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, ox, oy); g.restore();
    });
  }
  tile(x0, y0, span, px) { // returns a stepper: call it with a deadline until it answers with the canvas
    const c = document.createElement('canvas'); c.width = c.height = px; const g = c.getContext('2d', { willReadFrequently: true }); g.setTransform(px / span, 0, 0, px / span, -x0 * px / span, -y0 * px / span);
    const jobs = this.jobs.filter(({ box: b }) => b[2] > x0 && b[0] < x0 + span && b[3] > y0 && b[1] < y0 + span); let i = 0;
    return (until) => { while (i < jobs.length) { g.save(); jobs[i++].draw(g); g.restore(); if (performance.now() > until) return null; } return c; };
  }
}
