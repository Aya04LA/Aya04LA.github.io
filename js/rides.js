// What the rider travels on. Each ride is sewn in flat pieces; `pose` joins them for one moment of the journey.
import { WOOL as W, curve, oval } from './stitch.js';
import { horse, camel, cycle, hover } from './scenes.js';

const turn = (a, x, y) => ({ m: [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a)], b: [x, y] });
const joint = (o, a, x, y) => { const [p, q, r, s] = o.m, t = turn(a, 0, 0).m; return { m: [p * t[0] + r * t[1], q * t[0] + s * t[1], p * t[2] + r * t[3], q * t[2] + s * t[3]], b: [o.b[0] + p * x + r * y, o.b[1] + q * x + s * y] }; };
const LADY = () => ({ tunic: W.orange, hat: 'veil', hose: W.gold, arms: [[8, -24], [14, -23]] });
const limbs = (near, far, up, low, hoof) => [['near', near], ['far', far]].flatMap(([n, k]) => [
  { name: `${n}Upper`, box: [-10, -6, 24], draw: (c) => c.satin(k, [[0, -1], [0, up + 0.4]], 5.6, 3.4) },
  { name: `${n}Lower`, box: [-10, -4, 24], draw: (c) => { c.satin(k, [[0, -0.6], [0, low]], 3.2, 2.5); c.satin(hoof, [[-1.4, low + 0.8], [2, low + 0.8]], 2.1); } },
]);
// legs: [kind, x, y, phase, back]
const walker = (up, sway, legs, tail) => (r) => {
  const w = r.pace, body = turn(Math.sin(r.step * 2) * sway * w - 0.03 * w, 0, -Math.abs(Math.sin(r.step)) * 2 * w), out = [];
  const leg = ([kind, x, y, off, back]) => { const a = r.step + off, thigh = joint(body, (Math.sin(a) * 0.62 + (back ? 0.05 : -0.05)) * w, x, y), shin = joint(thigh, Math.max(0, Math.cos(a)) * (back ? 0.95 : 1.15) * w, 0, up); out.push([`${kind}Lower`, shin], [`${kind}Upper`, thigh]); };
  legs.filter((l) => l[0] === 'far').forEach(leg); out.push(['tail', joint(body, 0.55 * w + Math.sin(r.step * 2) * 0.12 * w, ...tail)]);
  legs.filter((l) => l[0] === 'near').forEach(leg); out.push(['body', body]); return out;
};

export const RIDES = {
  horse: {
    parts: () => [
      { name: 'body', px: 640, box: [-34, -70, 72], draw: (c) => horse(c, 0, { y: 0, coat: W.ivory, off: W.sky, cape: W.blue, legs: false, rider: LADY() }) },
      { name: 'tail', box: [-26, -6, 32], draw: (c) => c.satin(W.sky, curve([[0, 0], [-7, 2], [-10, 9], [-9, 18]]), 2.8, 4.2) },
      ...limbs(W.ivory, W.sky, 10, 8.6, W.night)],
    pose: walker(10, 0.035, [['far', 13.5, -19.6, Math.PI, false], ['far', -9.5, -19.6, 0, true], ['near', 10, -19, 0, false], ['near', -13.4, -19, Math.PI, true]], [-17, -27]),
  },
  camel: { // camels pace: both legs of one side swing together
    parts: () => [
      { name: 'body', px: 640, box: [-36, -72, 76], draw: (c) => camel(c, 0, { y: 0, coat: W.ivory, off: W.tan, cape: W.blue, legs: false, rider: { ...LADY(), tunic: W.red, arms: [[8, -20], [13, -17]] } }) },
      { name: 'tail', box: [-20, -6, 26], draw: (c) => { c.satin(W.ivory, curve([[0, 0], [-4, 4], [-4, 10]]), 1.8, 1.2); c.satin(W.brown, [[-4, 10], [-4, 13]], 2); } },
      ...limbs(W.ivory, W.tan, 11, 10.6, W.brown)],
    pose: walker(11, 0.055, [['far', 10.6, -22, Math.PI, false], ['far', -9.6, -22, Math.PI + 0.3, true], ['near', 8, -22, 0, false], ['near', -12, -22, 0.3, true]], [-16, -29]),
  },
  bicycle: {
    parts: () => [
      { name: 'body', px: 640, box: [-34, -66, 68], draw: (c) => cycle(c, 0, { y: 0, wheels: false, legs: false, rider: { ...LADY(), tunic: W.red } }) },
      { name: 'wheel', px: 320, box: [-13, -13, 26], draw: (c) => { for (let i = 0; i < 5; i++) { const a = i * Math.PI / 5; c.stem(W.ivory, [[Math.cos(a) * 10, Math.sin(a) * 10], [-Math.cos(a) * 10, -Math.sin(a) * 10]], 0.45); } c.satin(W.ivory, [...oval(0, 0, 10.4), [10.4, 0]], 1.7); c.fill(W.gold, oval(0, 0, 1.6), 0); } },
      { name: 'crank', box: [-7, -7, 14], draw: (c) => { c.satin(W.gold, [[0, -4.6], [0, 4.6]], 1.4); c.fill(W.gold, oval(0, 0, 2.2), 0); } },
      { name: 'thigh', box: [-8, -5, 22], draw: (c) => c.satin(W.gold, [[0, 0], [0, 10.6]], 4, 3) },
      { name: 'shin', box: [-8, -5, 22], draw: (c) => { c.satin(W.gold, [[0, 0], [0, 10]], 3, 2.2); c.satin(W.night, [[-0.8, 11], [3.4, 11]], 2); } }],
    pose: (r) => {
      const w = r.pace, body = turn(-0.02 * w, 0, 0), spin = r.step * 0.75, out = [];
      const leg = (off) => { // two bones from the saddle to the pedal
        const px = 1 + Math.sin(spin * 0.6 + off) * 4.6, py = -12.6 - Math.cos(spin * 0.6 + off) * 4.6, hx = -4, hy = -28.4, L = 10.6, dx = px - hx, dy = py - hy, d = Math.min(Math.hypot(dx, dy), 2 * L - 0.1), k = Math.acos(d / (2 * L)), a = Math.atan2(-dx, dy) - k, b = a + 2 * k;
        out.push(['shin', turn(b, hx - Math.sin(a) * L, hy + Math.cos(a) * L)], ['thigh', turn(a, hx, hy)]);
      };
      leg(Math.PI); out.push(['wheel', turn(spin, -16, -11.4)], ['wheel', turn(spin, 17, -11.4)], ['crank', turn(spin * 0.6, 1, -12.6)], ['body', body]); leg(0); return out;
    },
  },
  hover: {
    parts: () => [
      { name: 'body', px: 640, box: [-34, -66, 70], draw: (c) => hover(c, 0, { y: 0, flame: false, rider: LADY() }) },
      { name: 'flame', box: [-30, -10, 32], draw: (c) => { c.satin(W.orange, [[0, 0], [-20, 0]], 6.4, 0.6); c.satin(W.gold, [[0, 0], [-13, 0]], 3.4, 0.5); } }],
    pose: (r) => { const w = r.pace, body = turn(-0.07 * w + Math.sin(r.step * 0.5) * 0.02 * w, 0, -5 - 2.5 * w + Math.sin(r.step * 0.6) * 1.2 * w), f = joint(body, 0, -24, -11), k = 0.25 + w * (0.75 + 0.2 * Math.sin(r.step * 5)); f.m = f.m.map((v, i) => (i < 2 ? v * k : v)); return [['flame', f], ['body', body]]; },
  },
};
