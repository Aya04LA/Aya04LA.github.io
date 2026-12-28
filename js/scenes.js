// Every picture on the tapestry. Each scene is 132 wide; the picture band is 100 high and people stand at y = 84.
import { WOOL as W, curve, oval, box } from './stitch.js';
export const WIDE = 132, START = 262, FOOT = 84;
const T = Math.PI, BASE = { ...W };
let world = 'normandy'; // which world is being sewn; the same scenes dress for it
export function enter(id, wool) { world = id; Object.assign(W, BASE, wool); }

// ---------- people, beasts and buildings ----------
function person(c, x, { y = FOOT, s = 1, flip = false, tunic = W.blue, hose = W.gold, hair = W.brown, skin = W.skin, robe = false, arms = [[6, -20], [9, -15]], arms2 = null, hat = null, sit = false, legs = true } = {}) {
  c.place(x, y, s, flip, () => {
    if (sit === 'ground') { c.satin(hose, curve([[0, -12], [9, -15], [17, -10.6]]), 3.2, 2.4); c.satin(hose, [[0, -11.4], [15, -10.4]], 3, 2.2); c.satin(W.night, [[17.4, -13], [17.8, -9.8]], 2); }
    else if (sit && !legs) { /* sewn separately, so they can move */ }
    else if (sit) { c.satin(hose, [[0, -12], [7, -12], [8, -1]], 3.2, 2.4); c.satin(W.night, [[7, -0.6], [11, -0.6]], 1.8); }
    else if (!robe) { c.satin(hose, [[-2, -12], [-3.4, -1.5]], 3, 2); c.satin(hose, [[2, -12], [3.4, -1.5]], 3, 2); c.satin(W.night, [[-4, -0.7], [-0.4, -0.7]], 1.9); c.satin(W.night, [[2.8, -0.7], [6.6, -0.7]], 1.9); }
    if (arms2) c.satin(tunic, curve([[-1, -25], ...arms2]), 3, 2.2), c.fill(skin, oval(...arms2.at(-1), 1.4), 0.5, W.night, 0.5);
    const hem = robe ? -0.5 : sit ? -10 : -10, hw = robe ? 8.5 : sit ? 5 : 7;
    c.fill(tunic, curve([[-2.4, -28.5], [2.4, -28.5], [5, -26], [4, -19], [hw, hem], [0, hem + 0.7], [-hw, hem], [-4, -19], [-5, -26]], true, 4), 1.25);
    c.satin(W.gold, [[-3.9, -18.6], [3.9, -18.6]], 1.3);
    if (robe) c.satin(W.ivory, curve([[-hw + 0.7, -2], [0, -1.2], [hw - 0.7, -2]]), 1.6);
    c.satin(skin, [[0.3, -28], [0.4, -30.5]], 2.6);
    c.fill(hair, oval(-0.7, -34.2, 4.1, 4.5), 0.9); c.fill(skin, oval(0.9, -33.4, 3.1, 3.8), 0.2, W.night, 0.5);
    c.stem(W.night, [[2.2, -34.2], [2.5, -34]], 0.8); c.stem(W.red, [[2, -31.5], [3, -31.7]], 0.55);
    const old = world === 'normandy' || hat === 'crown';
    if (world === 'sahara' && (hat === 'cap' || hat === 'helm')) { const k = hat === 'cap' ? W.ivory : W.sky; c.satin(k, curve([[-5.4, -36], [0, -39.4], [5.2, -36.4]]), 4.4); c.satin(k, curve([[-4, -39.6], [0, -41.6], [4, -39.4]]), 3); c.satin(k, curve([[-4.6, -35], [-6.4, -30], [-5.4, -25]]), 2.6, 1.6); }
    if (world === 'sahara' && (hat === 'hood' || hat === 'veil')) c.fill(hat === 'hood' ? tunic : W.ivory, curve([[-5.4, -27], [-5.6, -35], [-1, -40], [4, -38], [1.4, -35.6], [-0.4, -31], [3.4, -29.6], [3, -27]], true, 4), 1);
    if (world === 'paris' && (hat === 'cap' || hat === 'helm')) { const k = hat === 'cap' ? W.night : W.blue; if (k === W.night) { c.fill(k, [[-3.8, -36.6], [-4.2, -46], [4.4, -46], [4, -36.6]], 0, W.ivory, 0.5); c.satin(W.red, [[-3.6, -38.4], [3.8, -38.4]], 1.4); c.satin(k, [[-6.8, -36.4], [7, -36.4]], 1.8); } else { c.satin(k, [[-4.4, -38], [4.8, -38]], 4.4); c.satin(W.gold, [[1, -36], [7.4, -36]], 1.4); } }
    if (world === 'paris' && (hat === 'hood' || hat === 'veil')) { c.satin(W.ivory, curve([[-8.4, -36.6], [0, -39], [8.8, -36.2]]), 2.2); c.fill(hat === 'hood' ? tunic : W.rose, curve([[-4.4, -38.4], [-3, -43], [3, -43], [4.6, -38.2]], true, 4), 0.2); c.satin(W.red, curve([[-3, -41], [-8, -44], [-11, -40]]), 2, 0.8); }
    if (world === 'moon' && hat !== 'crown') { c.stem(W.sky, [...oval(0.4, -34, 7), [7.4, -34]], 0.9); c.stem(W.ivory, curve([[-3.6, -38], [-1.4, -39.6], [1, -39.8]]), 0.8); c.satin(W.tan, [[-4.4, -27.6], [5, -27.6]], 2); }
    if (hat === 'crown') c.fill(W.gold, [[-4, -36.5], [-4.6, -42], [-1.8, -39], [0, -43], [1.8, -39], [4.6, -42], [4, -36.5]], 1.4);
    if (old && hat === 'hood') { c.fill(tunic, curve([[-5.4, -27], [-5.6, -35], [-1, -40], [3.4, -37.6], [0.6, -35.5], [-0.6, -30], [2, -27]], true, 4), 1); }
    if (old && hat === 'cap') { c.fill(W.red, curve([[-5, -36], [-3, -40.5], [3, -41], [5.2, -37], [0, -36]], true, 4), 0.3); c.stem(W.ivory, curve([[-2, -40], [-6, -43], [-9, -41]]), 1); }
    if (old && hat === 'veil') c.fill(W.ivory, curve([[-1.5, -39], [3, -38.4], [1.4, -36.6], [-1.6, -34], [-2.4, -28], [-7, -24], [-5.6, -34]], true, 4), 1.2);
    if (old && hat === 'helm') { c.fill(W.sky, curve([[-4.6, -35.6], [-0.4, -43], [4.6, -35.6]], false, 5), 1.3); c.satin(W.sky, [[3.6, -36], [3.8, -32.5]], 1.2); }
    c.satin(tunic, curve([[1.5, -25.2], ...arms]), 3.1, 2.3); c.fill(skin, oval(...arms.at(-1), 1.45), 0.5, W.night, 0.5);
  });
}
// One hump, a long neck, and a saddle cloth with tassels.
export function camel(c, x, { y = FOOT, s = 1, flip = false, coat = W.tan, off = W.brown, rider = null, legs = true, cape = W.red } = {}) {
  c.place(x, y, s * 0.88, flip, () => {
    const L = [[[11, -22], [19, -13], [22, -1]], [[-10, -22], [-18, -12], [-24, -2]], [[8, -22], [7, -11], [13, -1]], [[-12, -22], [-9, -11], [-15, -1]]];
    if (legs) { for (const [i, k] of [[0, off], [1, off], [2, coat], [3, coat]]) { c.satin(k, curve(L[i]), 4.6, 2.4); c.satin(W.brown, [[L[i][2][0] - 1.2, L[i][2][1] + 0.5], [L[i][2][0] + 2, L[i][2][1] + 0.6]], 2); } c.satin(coat, curve([[-16, -29], [-21, -24], [-20, -17]]), 1.8, 1.2); }
    c.fill(coat, curve([[-17, -22], [-17.5, -29], [-10, -34], [-4, -42], [2, -42.6], [6, -35], [11, -29], [16, -27], [19, -33], [20, -44], [23, -50.6], [28, -51.6], [35, -48], [34, -44.6], [27, -44.6], [25.6, -36], [23, -25], [16, -19.4], [8, -18.6], [-4, -17.6], [-12, -18]], true, 5), 0.25);
    c.fill(coat, [[22.6, -50], [21, -53.4], [25, -51.4]], 1.4); c.stem(W.night, [[28, -48.6], [28.9, -48.5]], 1); c.stem(W.red, [[29.4, -51], [29.8, -45]], 0.9); c.stem(W.red, curve([[29.6, -46], [18, -40], [8, -37]]), 0.8); c.satin(off, curve([[21.4, -27], [23.6, -34], [24, -40]]), 1.8, 1);
    c.fill(cape, curve([[-9, -36], [0, -41], [8, -34], [9, -22], [0, -20.6], [-9, -22]], true, 4), 1.4); c.satin(W.gold, [[-8.4, -24.4], [8.6, -24.4]], 1.4); for (let i = 0; i < 6; i++) c.satin(i % 2 ? W.gold : W.red, [[-7.6 + i * 3, -21.6], [-7.6 + i * 3, -17.6]], 1.3, 1.9);
    if (rider) { c.satin(rider.hose || W.gold, curve([[0, -38], [5, -33], [4, -26]]), 3.4, 2.4); c.satin(W.night, [[3, -25.4], [7, -25.2]], 1.8); person(c, -1, { y: -28, s: 0.96, sit: true, ...rider, hose: rider.hose || W.gold }); }
  });
}
export function cycle(c, x, { y = FOOT, s = 1, flip = false, wheels = true, legs = true, rider = null } = {}) {
  c.place(x, y, s, flip, () => {
    if (wheels) for (const w of [-16, 17]) { for (let i = 0; i < 5; i++) { const a = i * T / 5; c.stem(W.ivory, [[w + Math.cos(a) * 10, -11.4 + Math.sin(a) * 10], [w - Math.cos(a) * 10, -11.4 - Math.sin(a) * 10]], 0.45); } c.satin(W.ivory, [...oval(w, -11.4, 10.4), [w + 10.4, -11.4]], 1.7); }
    const k = W.sky; c.satin(k, [[-16, -11.4], [1, -12.6]], 1.5); c.satin(k, [[-16, -11.4], [-5, -24]], 1.5); c.satin(k, [[1, -12.6], [-6, -26]], 1.8); c.satin(k, [[1, -12.6], [12.4, -25]], 1.8); c.satin(k, [[-5, -23.6], [12, -26.4]], 1.8); c.satin(k, [[17, -11.4], [11.4, -30]], 1.8); c.satin(W.gold, curve([[8.6, -31.6], [12, -31.4], [14.6, -29.4]]), 1.8); c.satin(W.brown, [[-9, -26.8], [-1.6, -26.8]], 2.4);
    c.fill(W.brown, [[14, -29], [23, -29], [22, -22], [15, -22]], 0.2); c.stem(W.gold, [[14.4, -26.6], [22.4, -26.6]], 0.7);
    if (rider) { if (legs) { c.satin(rider.hose || W.gold, [[-4, -28], [4, -23], [0, -9]], 3.4, 2.2); c.satin(W.night, [[-0.6, -8], [3.4, -8]], 1.8); } person(c, -5, { y: -16.6, s: 0.94, sit: true, legs: false, ...rider }); }
  });
}
export function hover(c, x, { y = FOOT, s = 1, flip = false, flame = true, rider = null } = {}) {
  c.place(x, y, s, flip, () => {
    if (flame) { c.satin(W.orange, [[-24, -11], [-36, -11]], 6.4, 0.6); c.satin(W.gold, [[-24, -11], [-32, -11]], 3.4, 0.5); }
    if (rider) person(c, -4, { y: -8, sit: true, legs: false, ...rider });
    c.fill(W.tan, curve([[-24, -8], [-24, -15], [-12, -18], [4, -17], [16, -19], [28, -12], [22, -6], [0, -4], [-16, -5]], true, 5), 0.1); c.satin(W.sky, curve([[-20, -11], [0, -10], [22, -12]]), 2); c.satin(W.ivory, curve([[13, -18], [18, -25], [21, -28]]), 1.6, 1); c.fill(W.sky, curve([[10, -18.6], [14, -29], [18, -30], [20, -18]], true, 4), 1.2); c.satin(W.rose, [[-26, -14.6], [-26, -7.4]], 2.6); for (const k of [-10, 8]) c.satin(W.gold, [[k - 4, -2.4], [k + 4, -2.4]], 1.4);
  });
}
export function horse(c, x, o = {}) { // whatever carries people in this world
  if (world === 'sahara') return camel(c, x, { ...o, coat: o.coat === W.ivory ? W.ivory : W.tan, off: o.coat === W.ivory ? W.tan : W.brown });
  if (world === 'paris' && o.rider && o.legs !== false) return cycle(c, x, { ...o, legs: true });
  if (world === 'moon' && o.rider && o.legs !== false) return hover(c, x, o);
  return steed(c, x, o);
}
function steed(c, x, { y = FOOT, s = 1, flip = false, coat = W.tan, off = W.blue, run = true, rider = null, legs = true, cape = W.red } = {}) {
  c.place(x, y, s, flip, () => {
    const L = run ? { a: [[11, -20], [21, -16], [27, -8]], b: [[-14, -21], [-21, -12], [-30, -6]], c: [[9, -19], [15, -10], [23, -3]], d: [[-12, -19], [-17, -8], [-24, -1]] } : { a: [[13, -20], [14, -10], [14, -1]], b: [[-11, -21], [-12, -10], [-11, -1]], c: [[9, -20], [9, -10], [10, -1]], d: [[-15, -20], [-17, -10], [-16, -1]] };
    if (legs) { c.satin(off, curve(L.a), 4.2, 2.4); c.satin(off, curve(L.b), 5, 2.4); }
    if (legs) c.satin(off, curve(run ? [[-17, -27], [-25, -29], [-33, -23]] : [[-17, -27], [-22, -22], [-21, -11]]), 2.6, 3.6);
    c.fill(coat, curve([[-17, -20], [-18.5, -26], [-13, -30.5], [0, -28.5], [8, -31], [12.5, -39], [17, -45.5], [21, -45], [28, -37], [26.5, -33.6], [20.5, -35.6], [18, -29], [15, -21], [8, -17.4], [-3, -16], [-11, -16.6]], true, 5), 0.25);
    if (legs) c.satin(coat, curve(L.c), 4.6, 2.5); if (legs) c.satin(coat, curve(L.d), 5.4, 2.5); if (legs) for (const l of [L.a, L.b, L.c, L.d]) c.satin(W.night, [[l[2][0] - 1.2, l[2][1] + 0.6], [l[2][0] + 1.8, l[2][1] + 0.8]], 2);
    for (let i = 0; i < 6; i++) c.satin(off, [[8.5 + i * 1.6, -32 - i * 2.4], [5 + i * 1.6, -31 - i * 2.6]], 2.1, 1.2);
    c.fill(coat, [[16.4, -45], [16.6, -49.6], [19.4, -45.6]], 1.4); c.stem(W.night, [[21.6, -41.4], [22.3, -41.2]], 1); c.stem(W.gold, [[23.5, -36], [22, -42.5]], 0.9); c.stem(W.gold, curve([[23.8, -36.5], [15, -34], [6, -33]]), 0.8);
    c.fill(cape, curve([[-7, -30], [5, -29.5], [6.5, -20], [-6, -19]], true, 4), 1.4); c.satin(W.gold, [[-6, -19.6], [6, -20.2]], 1.2);
    if (rider) { c.satin(rider.hose || W.gold, curve([[0, -30], [4, -23], [3, -14]]), 3.4, 2.4); c.satin(W.night, [[2, -13.4], [6, -13.2]], 1.8); person(c, -1, { y: -18.5, sit: true, ...rider, hose: rider.hose || W.gold }); }
  });
}
const wall = (c, x, y, w, h, col, roof = null) => { // a tower with battlements or a roof
  c.fill(col, [[x, y], [x, y - h], ...(roof ? [] : Array.from({ length: 3 }, (_, i) => { const u = w / 5, k = x + i * 2 * u; return [[k, y - h - 4], [k + u, y - h - 4], [k + u, y - h], ...(i < 2 ? [[k + 2 * u, y - h]] : [])]; }).flat()), [x + w, y - h], [x + w, y]], T / 2);
  for (let r = 0; r < h / 7 - 1; r++) c.stem(W.night, [[x + 1, y - 7 - r * 7], [x + w - 1, y - 7 - r * 7]], 0.45);
  const m = x + w / 2, top = y - h; if (!roof) return;
  if (world === 'sahara') { c.fill(roof, curve([[x - 0.5, top], [x - 1, top - w * 0.4], [m - w * 0.2, top - w * 0.72], [m, top - w * 1.05], [m + w * 0.2, top - w * 0.72], [x + w + 1, top - w * 0.4], [x + w + 0.5, top]], false, 4), 0.9); c.stem(W.gold, [[m, top - w], [m, top - w - 4]], 0.9); }
  else if (world === 'paris') { c.fill(roof, [[x - 2, top], [x + 1.6, top - w * 0.72], [x + w - 1.6, top - w * 0.72], [x + w + 2, top]], T / 2); c.fill(W.gold, box(m - 1.5, top - w * 0.5, 3, w * 0.34), 0); c.satin(W.brown, [[x + w * 0.78, top - w * 0.72], [x + w * 0.78, top - w]], 2); }
  else if (world === 'moon') { c.fill(roof, [[x - 1, top], ...curve([[x - 1, top], [x + w * 0.16, top - w * 0.5], [m, top - w * 0.66], [x + w * 0.84, top - w * 0.5], [x + w + 1, top]], false, 4)], 0.9); c.stem(W.ivory, [[m, top - w * 0.66], [m, top - w * 1.1]], 0.8); c.fill(W.red, oval(m, top - w * 1.14, 1.2), 0, null); }
  else c.fill(roof, [[x - 2.5, top], [m, top - w * 0.95], [x + w + 2.5, top]], 0.9);
};
const door = (c, x, y, w, h, col = W.night) => c.fill(col, [[x, y], [x, y - h * 0.6], ...curve([[x, y - h * 0.6], [x + w * 0.2, y - h * 0.9], [x + w / 2, y - h], [x + w * 0.8, y - h * 0.9], [x + w, y - h * 0.6]]), [x + w, y]], T / 2);
const flag = (c, x, y, col, d = 1, h = 14) => { c.stem(W.gold, [[x, y], [x, y - h]], 1); c.fill(col, curve([[x, y - h], [x + 6 * d, y - h + 1.4], [x + 13 * d, y - h - 0.6], [x + 10 * d, y - h + 3], [x + 13 * d, y - h + 7], [x + 6 * d, y - h + 7.6], [x, y - h + 6.6]], true, 4), 0.2); };
const scroll = (c, x, y, w, h, lines = 3) => { c.fill(W.ivory, box(x, y, w, h), 0.05); c.satin(W.tan, [[x - 1, y], [x + w + 1, y]], 1.8); c.satin(W.tan, [[x - 1, y + h], [x + w + 1, y + h]], 1.8); for (let i = 0; i < lines; i++) c.stem(W.night, [[x + 2, y + (i + 1) * h / (lines + 1)], [x + w - 2 - (i % 2) * w * 0.2, y + (i + 1) * h / (lines + 1)]], 0.6); };
const flower = (c, x, y, s = 1, col = W.rose, mid = W.gold) => { c.stem(W.leaf, curve([[x, y], [x + s, y - 4 * s], [x, y - 8 * s]]), 0.8); c.satin(W.leaf, [[x + 0.4 * s, y - 3 * s], [x + 4 * s, y - 5 * s]], 1.8 * s, 0.6); for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * T - 1.5; c.satin(col, [[x, y - 9 * s], [x + Math.cos(a) * 3.1 * s, y - 9 * s + Math.sin(a) * 3.1 * s]], 1.6 * s, 2 * s); } c.fill(mid, oval(x, y - 9 * s, 1.2 * s), 0.4, null); };
const oak = (c, x, { y = FOOT, h = 50, a = W.leaf, b = W.green } = {}) => { // braided boughs, after the Bayeux trees
  c.satin(W.brown, curve([[x - 2, y], [x + 1.6, y - h * 0.25], [x - 1.4, y - h * 0.52]]), 6, 3.6); c.satin(W.gold, curve([[x + 3, y], [x - 1.6, y - h * 0.25], [x + 1.6, y - h * 0.52]]), 3.6, 2.6);
  for (const [d, r, k, col] of [[-1, 17, 0.72, b], [1, 18, 0.7, a], [-1, 11, 0.9, a], [1, 10, 0.96, b], [-1, 3, 1.02, b]]) { c.satin(W.brown, curve([[x, y - h * 0.5], [x + d * r * 0.4, y - h * (k - 0.12)], [x + d * r, y - h * k]]), 2.4, 1.2); for (let i = 0; i < 5; i++) { const g = -1.57 + (i - 2) * 0.72 + d * 0.35; c.satin(i % 2 ? a : col, [[x + d * r, y - h * k], [x + d * r + Math.cos(g) * 8, y - h * k + Math.sin(g) * 8]], 1.4, 3.6); } }
};
const palm = (c, x, { y = FOOT, h = 50 } = {}) => {
  c.satin(W.brown, curve([[x - 3, y], [x + 1, y - h * 0.35], [x, y - h * 0.8]]), 5, 3.2); const Y = y - h * 0.8; for (const [a, b] of [[-19, 6], [-17, -7], [-9, -15], [2, -18], [12, -13], [18, -5], [18, 8]]) { c.satin(a % 2 ? W.leaf : W.green, curve([[x, Y], [x + a * 0.55, Y + b * 0.62 - 5], [x + a, Y + b]]), 3.4, 1); } for (const [a, b] of [[-3, 3], [0, 4.4], [3, 3]]) c.fill(W.orange, oval(x + a, Y + b, 1.7), 0.4);
};
const lamp = (c, x, { y = FOOT, h = 50 } = {}) => { c.satin(W.green, [[x, y], [x, y - h * 0.8]], 3, 1.8); c.satin(W.green, [[x - 5, y - 1], [x + 5, y - 1]], 2.6); c.stem(W.green, curve([[x - 9, y - h * 0.72], [x - 5, y - h * 0.84], [x, y - h * 0.74], [x + 5, y - h * 0.84], [x + 9, y - h * 0.72]]), 1.1); for (const [a, b] of [[-9, 0.8], [9, 0.8], [0, 0.96]]) { c.fill(W.gold, oval(x + a, y - h * b, 3.6, 4), 0.6); c.satin(W.green, [[x + a - 2.4, y - h * b - 4.4], [x + a + 2.4, y - h * b - 4.4]], 1.6); } };
const eiffel = (c, x, { y = FOOT, h = 58 } = {}) => {
  const at = (t) => 17 * (1 - t) ** 2.1 + 0.9, side = (d) => Array.from({ length: 9 }, (_, i) => [x + d * at(i / 8), y - h * i / 8]);
  c.stem(W.gold, curve([[x - 12, y], [x - 7, y - 9], [x, y - 11.5], [x + 7, y - 9], [x + 12, y]]), 1.3); for (let i = 0; i < 7; i++) { const a = i / 8, b = (i + 1) / 8; if (i) { c.stem(W.tan, [[x - at(a), y - h * a], [x + at(b), y - h * b]], 0.7); c.stem(W.tan, [[x + at(a), y - h * a], [x - at(b), y - h * b]], 0.7); } }
  for (const d of [-1, 1]) { c.satin(W.gold, side(d), 3.6, 1.4); c.stem(W.gold, [[x + d * 12, y], [x + d * 7.4, y - h * 0.24]], 1.1); } for (const [t, w] of [[0.24, 3], [0.46, 2.4]]) c.satin(W.orange, [[x - at(t) - 1.6, y - h * t], [x + at(t) + 1.6, y - h * t]], w); c.stem(W.gold, [[x, y - h], [x, y - h - 5]], 0.9); c.fill(W.ivory, oval(x, y - h - 1, 1.7), 0);
};
const rocket = (c, x, { y = FOOT, h = 52 } = {}) => { for (const d of [-1, 1]) c.fill(W.red, curve([[x + d * 6, y - h * 0.34], [x + d * 13, y - h * 0.14], [x + d * 12, y - 1], [x + d * 6, y - h * 0.12]], true, 4), 0.6); c.fill(W.ivory, curve([[x - 6, y - h * 0.1], [x - 8, y - h * 0.45], [x - 5, y - h * 0.76], [x, y - h], [x + 5, y - h * 0.76], [x + 8, y - h * 0.45], [x + 6, y - h * 0.1]], true, 5), T / 2); c.satin(W.red, [[x - 5, y - h * 0.76], [x + 5, y - h * 0.76]], 2.4); c.fill(W.sky, oval(x, y - h * 0.56, 3.6), 0.3); c.satin(W.tan, [[x - 6, y - h * 0.09], [x + 6, y - h * 0.09]], 2.6); };
const dish = (c, x, { y = FOOT, h = 50 } = {}) => { c.satin(W.tan, [[x - 8, y], [x, y - h * 0.5]], 2.2); c.satin(W.tan, [[x + 8, y], [x, y - h * 0.5]], 2.2); c.fill(W.ivory, curve([[x - 14, y - h * 0.9], [x - 10, y - h * 0.6], [x + 2, y - h * 0.46], [x + 13, y - h * 0.56], [x, y - h * 0.68]], true, 5), 0.6); c.stem(W.gold, [[x + 0, y - h * 0.66], [x + 7, y - h * 0.94]], 1); c.fill(W.red, oval(x + 7.4, y - h * 0.96, 1.8), 0); };
const tree = (c, x, o) => ({ normandy: oak, sahara: palm, paris: lamp, moon: dish })[world](c, x, o);
const star = (n, x, y, R, q) => Array.from({ length: n * 2 }, (_, i) => { const a = i * T / n - T / 2, k = i % 2 ? q : R; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });
const speck = (c, x, y, s, col, mid) => { // the small things scattered between scenes
  if (world === 'normandy') return flower(c, x, y, s, col, mid);
  if (world === 'sahara') return y > 58 ? [-3, 0, 3].forEach((d) => c.stem(W.leaf, curve([[x, 82], [x + d * 0.6, 79], [x + d, 76]]), 0.7)) : c.fill(W.ivory, star(8, x, y - 6, 2.6 * s + 0.6, 1.1), 0.4, null);
  if (y > 58) return; if (world === 'moon' && mid === W.red) { c.fill(col, oval(x, y - 6, 3), 0.5); c.stem(W.gold, curve([[x - 5.4, y - 4.4], [x, y - 4.6], [x + 5.4, y - 7.6]]), 0.7); } else c.fill(world === 'moon' ? W.ivory : W.gold, star(4, x, y - 6, 4.2 * s + 0.6, 0.8), 0.4, null);
};
const crescent = (c, x, y, r) => c.fill(W.ivory, [...Array.from({ length: 17 }, (_, i) => { const a = 0.9 + i / 16 * 4.5; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }), ...Array.from({ length: 13 }, (_, i) => { const a = 5 - i / 12 * 3.7; return [x + r * 0.42 + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8]; })], 0.5);
const bird = (c, x, y, s = 1, flip = false, col = W.ivory, note = true) => c.place(x, y, s, flip, () => { c.fill(col, curve([[-9, 1], [-3, -2], [3, -3], [6, -5.4], [9, -4], [11.5, -3], [8.6, -1.8], [5, 2.4], [-1, 3]], true, 4), 0.2); c.fill(W.sky, curve([[-2, -1.6], [-7, -11], [-1, -9], [4, -2]], true, 4), 1.1); c.stem(W.night, [[8, -3.8], [8.5, -3.7]], 0.8); if (note) { c.stem(W.gold, [[3, 2], [4, 6]], 0.7); c.fill(W.ivory, box(1.4, 6, 6, 4), 0); c.fill(W.red, oval(4.4, 8, 0.9), 0, null); } });
const cat = (c, x, s = 1, flip = false, col = W.gold) => c.place(x, FOOT, s, flip, () => { c.satin(col, curve([[-8, -3], [-15, -6], [-14, -16], [-18, -20]]), 2.4, 1.8); c.fill(col, curve([[-9, 0], [-10, -8], [-4, -16], [2, -19], [6, -14], [7, 0]], true, 5), 1.2); c.fill(col, [...curve([[1, -18], [0.4, -25], [2, -26]]), [2.4, -30.5], [5.6, -26.6], [8.4, -26.6], [11.4, -30.5], [12, -24], ...curve([[12, -24], [11, -18], [6, -16], [1, -18]])], 0.3); for (const e of [4.4, 9]) c.fill(W.green, oval(e, -22.6, 1), 0, W.night, 0.4); c.stem(W.red, [[6.2, -19.8], [7.4, -19.8]], 0.8); for (const d of [-1, 1]) c.stem(W.ivory, [[6.8 + d * 2, -19.6], [6.8 + d * 8, -20.8]], 0.4); });
const dog = (c, x, s = 1, flip = false, col = W.ivory, wolf = false) => c.place(x, FOOT, s, flip, () => { c.satin(col, curve([[-15, -16], [-21, -19], [-22, -26]]), wolf ? 4.6 : 2.6, wolf ? 2.4 : 1.4); for (const [a, b, o] of [[-12, -13, 1], [9, 10, 1], [-9, -8, 0], [12, 14, 0]]) c.satin(o ? W.sky : col, curve([[a, -12], [a + (a < 0 ? -1.6 : 1), -6], [b, -0.6]]), 3.4, 2); c.fill(col, curve([[-15, -17], [-8, -19.6], [4, -18], [9, -22], [12, -28], [17, -30], [20, -27], [27, -24], [26, -21], [19, -20], [16, -14], [12, -10], [2, -9.6], [-9, -10], [-15, -11]], true, 5), 0.2); if (wolf) c.fill(col, [[11.6, -27], [12, -34.5], [16.4, -29.4]], 1.3); else c.satin(W.tan, curve([[13.6, -28], [10, -25], [10.4, -20]]), 3.4, 2.6); c.stem(W.night, [[18.6, -26.4], [19.3, -26.2]], 1); c.satin(W.night, [[25.6, -23.8], [26.8, -23.4]], 1.6); if (!wolf) c.satin(W.red, [[10, -21], [15, -17.5]], 1.8); });
const sun = (c, x, y, r) => { for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * T; c.satin(i % 2 ? W.gold : W.orange, [[x + Math.cos(a) * r * 1.15, y + Math.sin(a) * r * 1.15], [x + Math.cos(a) * r * (i % 2 ? 1.6 : 1.9), y + Math.sin(a) * r * (i % 2 ? 1.6 : 1.9)]], 2.2, 0.7); } c.fill(W.gold, oval(x, y, r), 0.8); };
const barrel = (c, x, y, s = 1, col = W.tan) => c.place(x, y, s, false, () => { c.fill(col, curve([[-4, 0], [-5.4, -6], [-4, -12], [4, -12], [5.4, -6], [4, 0]], true, 4), T / 2); c.satin(W.night, [[-4.7, -3], [4.7, -3]], 0.9); c.satin(W.night, [[-4.7, -9], [4.7, -9]], 0.9); });
const wheel = (c, x, y, r) => { for (let i = 0; i < 4; i++) { const a = i * T / 4; c.satin(W.gold, [[x + Math.cos(a) * r, y + Math.sin(a) * r], [x - Math.cos(a) * r, y - Math.sin(a) * r]], 1.2); } c.satin(W.orange, [...oval(x, y, r), [x + r, y]], 2); c.fill(W.night, oval(x, y, 1.6), 0); };

// ---------- the story, left to right ----------
export const STORY = [
  { id: 'study', title: 'Here I learn the craft', draw(c) {
    tree(c, 34, { h: 50 }); person(c, 62, { robe: true, tunic: W.blue, hat: 'veil', arms: [[6, -21], [10, -20]], arms2: [[5, -18], [10, -18]] }); c.fill(W.ivory, [[69, 60], [77, 57], [77, 67], [69, 69]], 0.1); c.fill(W.ivory, [[77, 57], [85, 60], [85, 69], [77, 67]], 0.1); for (const i of [0, 1, 2]) { c.stem(W.red, [[71, 62.6 + i * 2], [75, 61.4 + i * 2]], 0.5); c.stem(W.night, [[79, 61.4 + i * 2], [83, 62.6 + i * 2]], 0.5); }
    c.fill(W.brown, box(96, 50, 22, 34), T / 2); for (let i = 0; i < 3; i++) { let x = 97.5; for (const [w, k] of [[3, W.gold], [2.6, W.blue], [3.4, W.rose], [2.4, W.ivory], [3, W.leaf], [3.2, W.orange]]) { c.fill(k, box(x, 53 + i * 10.4, w, 8), T / 2, W.night, 0.4); x += w + 0.25; } } } },
  { id: 'ocp', title: 'Here I count the stores', draw(c) {
    wall(c, 58, FOOT, 62, 34, W.ivory); c.fill(W.orange, [[54, 50], [68, 30], [110, 30], [124, 50]], 0.9); for (const i of [0, 1, 2]) door(c, 63 + i * 19, FOOT, 14, 28); for (const [x, y] of [[67, 84], [73, 84], [70, 73]]) barrel(c, x, y, 0.72); for (const [x, y] of [[86, 84], [92, 84]]) barrel(c, x, y, 0.72, W.gold); for (const x of [104, 111]) c.fill(W.leaf, curve([[x - 3.4, 84], [x - 3.6, 77], [x - 1, 73.4], [x + 1, 73.4], [x + 3.6, 77], [x + 3.4, 84]], true, 4), 1);
    person(c, 34, { tunic: W.green, hose: W.rose, hat: 'cap', arms: [[6, -20], [11, -22]] }); scroll(c, 43, 54, 9, 17, 5); barrel(c, 14, FOOT, 1); barrel(c, 22, FOOT, 0.8, W.gold); } },
  { id: 'dcm', title: 'Here I send word to far towers', draw(c) {
    person(c, 18, { tunic: W.orange, hose: W.blue, hat: 'hood', arms: [[6, -28], [11, -34]] }); bird(c, 39, 47, 1); bird(c, 58, 40, 0.8); bird(c, 80, 41, 0.7);
    for (const [x, h, k, r] of [[60, 20, W.sky, W.blue], [78, 28, W.ivory, W.orange], [96, 22, W.rose, W.green], [113, 34, W.gold, W.blue]]) { wall(c, x, FOOT, 12, h, k, r); c.fill(W.night, oval(x + 6, FOOT - h + 7, 2, 2.8), T / 2, null); } } },
  { id: 'job-market', title: 'Here the market tells its needs', draw(c) {
    for (const [x, a, b] of [[34, W.red, W.ivory], [84, W.blue, W.gold]]) { c.satin(W.brown, [[x - 17, 84], [x - 17, 46]], 2); c.satin(W.brown, [[x + 17, 84], [x + 17, 46]], 2); for (let i = 0; i < 6; i++) c.fill(i % 2 ? b : a, [[x - 14 + i * 4.7, 34], [x - 9.3 + i * 4.7, 34], [x - 13 + (i + 1) * 6.4 - 1.3, 48], [x - 20.7 + (i + 1) * 6.4 - 0, 48]], T / 2, W.night, 0.5); c.fill(W.brown, box(x - 19, 68, 38, 6), 0); }
    person(c, 34, { y: 80, tunic: W.gold, hose: W.blue, hat: 'cap', arms: [[6, -20], [10, -17]] }); person(c, 84, { y: 80, flip: true, robe: true, tunic: W.leaf, hat: 'veil', arms: [[6, -20], [10, -17]] }); for (const [x, y] of [[34, 34], [84, 84]]) c.fill(y === 34 ? W.brown : W.brown, box(x - 19, 68, 38, 6), 0);
    for (const [x, k] of [[20, W.orange], [25, W.orange], [44, W.leaf], [49, W.leaf], [70, W.rose], [75, W.rose], [97, W.gold]]) c.fill(k, oval(x, 65.4, 2.8), 0.6); for (const [x, n] of [[22, 5], [46, 3], [72, 4], [96, 2]]) for (let i = 0; i < n; i++) c.stem(W.ivory, [[x - 5 + i * 2.4, 76.4], [x - 5 + i * 2.4, 81.6]], 0.9);
    person(c, 59, { tunic: W.sky, hose: W.red, hat: 'hood', arms: [[6, -21], [9, -19]] }); scroll(c, 65, 57, 7, 12, 4); person(c, 116, { flip: true, tunic: W.orange, hose: W.ivory, arms: [[5, -22], [9, -24]] }); } },
  { id: 'stego', title: 'Here secrets hide in a picture', draw(c) {
    c.satin(W.brown, [[58, 84], [66, 42]], 2.4); c.satin(W.brown, [[92, 84], [84, 42]], 2.4); c.fill(W.gold, box(50, 30, 50, 38), 0.8); const K = [W.sky, W.blue, W.leaf, W.green, W.rose, W.ivory, W.orange];
    for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) { const e = (i === 5 && j > 0 && j < 5) || (j === 1 && i > 3 && i < 6) || (j === 4 && i > 4 && i < 7); c.fill(e ? W.night : K[(i * 3 + j * 5 + i * j) % 7], box(53.2 + i * 5.45, 33 + j * 5.35, 5.45, 5.35), (i + j) % 2 ? 0 : T / 2, null); }
    person(c, 30, { robe: true, tunic: W.brown, hat: 'hood', arms: [[7, -25], [13, -27]] }); c.satin(W.gold, [[44, 56], [50, 51]], 1.8); c.satin(W.ivory, [...oval(56, 47, 6.4), [62.4, 47]], 2); person(c, 114, { flip: true, tunic: W.rose, hose: W.blue, arms: [[6, -26], [10, -30]] }); } },
  { id: 'cognee', title: 'Here talk becomes memory', draw(c) {
    for (const [x, k, h, f, t] of [[14, W.green, W.gold, false, 'cap'], [34, W.orange, W.sky, true, 'veil'], [50, W.blue, W.rose, false, null]]) person(c, x, { tunic: k, hose: h, flip: f, hat: t, robe: t === 'veil', arms: [[5, -22], [8, -26]] });
    for (const [a, b, k] of [[20, 40, W.gold], [36, 33, W.rose], [54, 38, W.sky]]) { c.stem(k, curve([[a, b], [a + 14, b - 7], [a + 30, b - 1], [a + 42, b + 8], [98, 60]]), 1.1); }
    person(c, 88, { robe: true, tunic: W.red, hat: 'hood', arms: [[6, -20], [12, -20]] }); c.fill(W.brown, [[96, 84], [98, 68], [120, 64], [120, 84]], T / 2); c.fill(W.ivory, [[97, 66], [108, 61], [109, 65], [98, 70]], 0.3); c.fill(W.ivory, [[109, 60.6], [120, 58], [120.6, 62], [109.6, 64.6]], 0.3); c.stem(W.sky, curve([[101, 64], [105, 56], [110, 51]]), 1.4); } },
  { id: 'yemma', title: 'Here a mother finds answers', draw(c) {
    c.fill(W.blue, [[8, 84], [8, 44], ...curve([[8, 44], [22, 30], [36, 28], [50, 30], [64, 44]]), [64, 84]], T / 2, W.gold, 1.4); for (const [x, y] of [[18, 48], [30, 38], [44, 42], [54, 52]]) c.fill(W.gold, oval(x, y, 1.2), 0, null); person(c, 28, { robe: true, tunic: W.rose, hat: 'veil', arms: [[8, -18], [15, -13]] }); c.fill(W.gold, curve([[42, 70], [44, 80], [52, 83], [62, 80], [64, 68]], false, 4), 0.2); c.fill(W.ivory, curve([[44, 71], [50, 66], [62, 69], [60, 74], [48, 75]], true, 4), 0.1); c.fill(W.skin, oval(49, 68.4, 2.8), 0.2); c.satin(W.brown, curve([[41, 82], [53, 87], [65, 81]]), 2);
    person(c, 90, { flip: true, robe: true, tunic: W.green, hair: W.night, arms: [[7, -24], [13, -26]] }); for (let i = 0; i < 4; i++) c.stem([W.gold, W.sky, W.ivory, W.leaf][i], curve([[75, 55 + i], [70, 50 - i * 2], [66 - i, 46 - i * 5]]), 0.8); for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * T; c.satin(i % 2 ? W.leaf : W.gold, [[114 + Math.cos(a) * 9, 44 + Math.sin(a) * 9], [114 + Math.cos(a + 0.45) * 12.5, 44 + Math.sin(a + 0.45) * 12.5]], 1.6, 3); } c.words('III', 114, 48.4, 11, W.ivory, { font: c.font }); c.stem(W.gold, [[114, 58], [114, 84]], 1.6); } },
  { id: 'shinobi', title: 'Here a council weighs each name', draw(c) {
    for (const [x, k, h] of [[18, W.night, 'hood'], [36, W.blue, 'crown'], [54, W.green, 'hood']]) person(c, x, { y: 76, tunic: k, robe: true, hat: h, arms: [[6, -19], [10, -17]] }); c.fill(W.brown, box(6, 64, 62, 5), 0); for (const x of [9, 36, 62]) c.satin(W.brown, [[x, 69], [x, 84]], 3); c.fill(W.red, box(12, 65, 50, 11), T / 2); for (const x of [18, 34, 50]) scroll(c, x, 56, 8, 8, 2);
    c.stem(W.gold, [[76, 84], [76, 46]], 1.6); c.satin(W.gold, [[68, 47], [84, 44]], 1.4); c.stem(W.gold, [[68, 47], [65, 55]], 0.6); c.stem(W.gold, [[68, 47], [71, 55]], 0.6); c.satin(W.gold, curve([[64, 55], [68, 58], [72, 55]]), 1.6); c.stem(W.gold, [[84, 44], [81, 52]], 0.6); c.stem(W.gold, [[84, 44], [87, 52]], 0.6); c.satin(W.gold, curve([[80, 52], [84, 55], [88, 52]]), 1.6);
    for (const [x, k, h] of [[97, W.orange, W.sky], [109, W.leaf, W.rose], [121, W.sky, W.gold]]) person(c, x, { flip: true, s: 0.92, tunic: k, hose: h, arms: [[4, -20], [6, -16]] }); } },
  { id: 'chariot', title: 'Here a cart learns the road', draw(c) {
    c.stem(W.gold, curve([[4, 78], [22, 74], [40, 79], [60, 86], [90, 82], [126, 86]]), 1); horse(c, 74, { s: 0.92, coat: W.ivory, off: W.sky, cape: W.blue }); c.satin(W.brown, [[30, 66], [62, 62]], 2); c.fill(W.red, curve([[12, 72], [9, 54], [17, 56], [22, 63], [36, 62], [37, 72]], true, 4), 0.5); person(c, 25, { y: 71, s: 0.85, tunic: W.gold, hose: W.blue, hat: 'helm', arms: [[8, -22], [14, -20]] }); c.stem(W.gold, curve([[37, 53], [60, 50], [92, 52]]), 0.7); wheel(c, 24, 75, 9);
    c.fill(W.leaf, curve([[108, 84], [107, 76], [113, 72], [121, 73], [125, 84]], true, 4), 0.4); c.stem(W.ivory, curve([[112, 66], [118, 60], [124, 66]]), 1.2); c.stem(W.ivory, [[124, 66], [124.4, 61.6]], 1.1); c.stem(W.ivory, [[124, 66], [119.8, 65.8]], 1.1); } },
  { id: 'sunflower', title: 'Here the field speaks', draw(c) {
    sun(c, 116, 40, 6); for (const [x, h] of [[14, 34], [31, 43], [70, 44], [87, 36], [103, 28]]) { const y = FOOT - h; c.satin(W.green, curve([[x, FOOT], [x + 2, FOOT - h / 2], [x, y]]), 2.2, 1.6); c.fill(W.leaf, curve([[x + 1, FOOT - h * 0.3], [x + 7, FOOT - h * 0.46], [x + 11, FOOT - h * 0.36], [x + 6, FOOT - h * 0.26]], true, 4), 0.3); c.fill(W.leaf, curve([[x + 1, FOOT - h * 0.46], [x - 6, FOOT - h * 0.6], [x - 10, FOOT - h * 0.5], [x - 5, FOOT - h * 0.42]], true, 4), 0.3); for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * T; c.satin(i % 2 ? W.gold : W.orange, [[x + Math.cos(a) * 4.6, y + Math.sin(a) * 4.6], [x + Math.cos(a) * 10, y + Math.sin(a) * 10]], 2.4, 1.2); } c.fill(W.brown, oval(x, y, 5), 0.7); c.stem(W.ivory, curve([[x + 8, y - 11], [x + 12, y - 7], [x + 12.6, y - 2]]), 0.7); }
    person(c, 50, { tunic: W.blue, hose: W.rose, hat: 'cap', arms: [[-2, -27], [2, -31.5]], arms2: [[-6, -22], [-9, -16]] }); c.satin(W.sky, curve([[37, 70], [40, 74], [44, 70]]), 4); } },
  { id: 'wolf', title: 'Here late news changes the tale', draw(c) {
    dog(c, 34, 1.15, false, W.sky, true); c.fill(W.brown, box(74, 66, 30, 4), 0); c.satin(W.brown, [[78, 70], [78, 84]], 2.6); c.satin(W.brown, [[100, 70], [100, 84]], 2.6); scroll(c, 78, 46, 20, 18, 4); c.satin(W.red, [[80, 49], [96, 62]], 1.8); c.satin(W.red, [[96, 49], [80, 62]], 1.8); person(c, 114, { flip: true, robe: true, tunic: W.green, hat: 'hood', arms: [[6, -22], [13, -26]] }); c.stem(W.ivory, curve([[100, 57], [96, 50], [92, 44]]), 1.4); c.fill(W.ivory, box(62, 50, 9, 6), 0); c.fill(W.red, oval(66.5, 53, 1.4), 0, null); c.fill(W.gold, oval(16, 32, 8), 0.4); c.fill(W.ivory, oval(19, 30.6, 6.4), 0.4, null); } },
  { id: 'dispatch', title: 'Here a rider falls, the letter rides on', draw(c) {
    person(c, 18, { y: FOOT + 9.5, sit: 'ground', tunic: W.orange, hose: W.blue, arms: [[6, -27], [4, -35]], arms2: [[-6, -19], [-9, -11]] }); c.fill(W.red, curve([[42, 83.6], [44, 79], [50, 78.6], [52.4, 82], [47, 83.8]], true, 4), 0.3); for (const [x, y] of [[10, 47], [19, 42], [28, 47]]) c.fill(W.gold, [[x, y - 3.4], [x + 1, y - 1], [x + 3.4, y], [x + 1, y + 1], [x, y + 3.4], [x - 1, y + 1], [x - 3.4, y], [x - 1, y - 1]], 0.4, null);
    c.stem(W.gold, curve([[36, 64], [46, 54], [56, 52]]), 0.9); horse(c, 88, { coat: W.brown, off: W.gold, cape: W.blue, rider: { tunic: W.leaf, hat: 'hood', arms: [[9, -27], [15, -31]] } }); c.place(...({ paris: [-4, 5], moon: [-2, 13], sahara: [0, 2] }[world] || [0, 0]), 1, false, () => { c.fill(W.ivory, box(100.5, 29, 10, 7), 0); c.stem(W.night, [[100.5, 29], [105.5, 33], [110.5, 29]], 0.6); c.fill(W.red, oval(105.5, 33, 1.5), 0, null); }); } },
  { id: 'raft', title: 'Here five towers choose a leader', draw(c) {
    const S = [[8, 26, W.sky], [32, 32, W.rose], [57, 38, W.gold], [84, 32, W.leaf], [108, 26, W.ivory]]; for (const [x, h, k] of S) if (x !== 57) c.stem(W.ivory, curve([[x + 8, FOOT - h - 8], [(x + 66) / 2 + 2, FOOT - h - 17], [66, FOOT - 46]]), 0.9); for (const [x, h, k] of S) { const m = x === 57; wall(c, x, FOOT, m ? 20 : 16, h, k); door(c, x + (m ? 6.5 : 5), FOOT, m ? 7 : 6, 11); flag(c, x + (m ? 10 : 8), FOOT - h - 4, m ? W.red : W.blue, x > 60 ? -1 : 1, m ? 12 : 9); } } },
  { id: 'canvas', title: 'Here two hands weave one cloth', draw(c) {
    c.satin(W.brown, [[38, 84], [38, 30]], 3.4); c.satin(W.brown, [[94, 84], [94, 30]], 3.4); c.satin(W.brown, [[34, 33], [98, 33]], 3.4); const K = [W.blue, W.gold, W.rose, W.ivory, W.green, W.orange, W.sky]; for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) if (i + Math.abs(j - 1.5) < 6.4 || true) c.fill(K[(i + j * 2) % 7], [[43 + i * 6.6, 39 + j * 8], [46.3 + i * 6.6, 35 + j * 8], [49.6 + i * 6.6, 39 + j * 8], [46.3 + i * 6.6, 43 + j * 8]], j % 2 ? 0 : T / 2, W.night, 0.4); for (let i = 0; i < 15; i++) c.stem(W.ivory, [[42 + i * 3.4, 67], [42 + i * 3.4, 79]], 0.6);
    person(c, 20, { robe: true, tunic: W.orange, hat: 'veil', arms: [[8, -24], [17, -27]] }); person(c, 112, { flip: true, robe: true, tunic: W.blue, hat: 'hood', arms: [[8, -24], [17, -27]] }); } },
  { id: 'ratelimiter', title: 'Here the gate lets few pass', draw(c) {
    wall(c, 64, FOOT, 16, 38, W.ivory); wall(c, 104, FOOT, 16, 38, W.ivory); c.fill(W.sky, box(80, 47, 24, 37), T / 2); door(c, 82, FOOT, 20, 32); for (let i = 0; i < 5; i++) c.satin(W.gold, [[84.4 + i * 3.8, 58], [84.4 + i * 3.8, 72]], 1, 0.5); for (const y of [61, 66]) c.satin(W.gold, [[83, y], [101, y]], 0.9); flag(c, 72, 42, W.gold, 1, 12); flag(c, 112, 42, W.gold, 1, 12);
    person(c, 58, { flip: true, tunic: W.red, hose: W.blue, hat: 'helm', arms: [[7, -24], [11, -24]] }); c.stem(W.gold, [[47, 84], [47, 40]], 1.3); c.fill(W.sky, [[45, 41], [47, 34], [49, 41]], 1.4); for (const [x, k, h] of [[36, W.leaf, W.orange], [26, W.rose, W.blue], [16, W.gold, W.green], [6, W.sky, W.red]]) person(c, x, { s: 0.9, tunic: k, hose: h, arms: [[4, -21], [6, -18]] }); person(c, 92, { s: 0.72, tunic: W.orange, hose: W.ivory, arms: [[5, -20], [8, -17]] }); } },
  { id: 'votes', title: 'Here cats and dogs go to the vote', draw(c) {
    cat(c, 14, 0.9, false, W.gold); cat(c, 34, 1.05, false, W.orange); dog(c, 98, 1, true, W.ivory); dog(c, 122, 0.8, true, W.tan); c.fill(W.brown, box(54, 62, 22, 22), 0); c.satin(W.gold, [[54, 62], [76, 62]], 2.4); c.satin(W.gold, [[65, 62], [65, 84]], 2); c.fill(W.ivory, [[60, 60], [62, 48], [70, 49], [69, 60]], 0.1); c.stem(W.red, [[63, 54], [65, 56.6], [68, 51.6]], 1); flag(c, 40, 48, W.orange, 1, 18); flag(c, 90, 48, W.blue, -1, 18); } },
  { id: 'snip', title: 'Here the long road is cut short', draw(c) {
    wall(c, 6, FOOT, 14, 24, W.rose, W.blue); wall(c, 112, FOOT, 14, 24, W.leaf, W.orange); c.satin(W.tan, curve([[20, 80], [34, 78], [40, 64], [28, 54], [34, 40], [52, 38], [58, 50], [50, 62]]), 4.4); c.satin(W.tan, curve([[82, 62], [74, 50], [80, 38], [98, 40], [104, 54], [92, 64], [98, 78], [112, 80]]), 4.4); c.satin(W.gold, [[21, 82.4], [111, 82.4]], 3);
    c.satin(W.sky, [[56, 72], [74, 40]], 3, 1); c.satin(W.sky, [[76, 72], [58, 40]], 3, 1); c.fill(W.gold, oval(66, 55.6, 1.5), 0); c.satin(W.red, [...oval(53, 76, 4.6), [57.6, 76]], 2.2); c.satin(W.red, [...oval(79, 76, 4.6), [83.6, 76]], 2.2); } },
  { id: 'ask', title: 'Here a herald answers for me', draw(c) {
    person(c, 58, { tunic: W.red, hose: W.gold, hat: 'cap', arms: [[6, -27], [12, -30]], arms2: [[-6, -20], [-10, -14]] }); c.satin(W.gold, [[66, 53], [92, 45]], 1.8, 2.4); c.fill(W.gold, [[91, 42.6], [101, 37], [103, 49], [93, 47.6]], 0.2); c.fill(W.blue, [[72, 52], [88, 47], [88, 62], [80, 66.5], [72, 65]], T / 2); c.fill(W.gold, oval(80, 57, 3), 0.4, null); for (const [i, r] of [[0, 6], [1, 11], [2, 16]]) c.stem([W.gold, W.rose, W.sky][i], curve([[105 + r * 0.6, 42 - r * 0.9], [106 + r, 42], [105 + r * 0.6, 42 + r * 0.9]]), 1.4); dog(c, 24, 0.72, false, W.ivory); } },
];
export const END = START + STORY.length * WIDE, LAST = END + 178;

const BORDER = {
  normandy: (c, x, y, i, k) => { if (i % 4 === 3) c.place(x, y + 1.6, 0.42, i % 8 === 3, () => bird(c, 0, 0, 1, false, [W.ivory, W.gold][i % 2], false)); else { c.fill(k, [[x - 4.4, y], [x, y - 3.6], [x + 4.4, y], [x, y + 3.6]], 0.6, W.night, 0.5); c.fill(W.ivory, oval(x, y, 1.1), 0, null); } },
  sahara: (c, x, y, i, k) => { if (i % 3 === 2) { c.fill(W.ivory, star(8, x, y, 4, 2.7), 0.4, W.night, 0.5); c.fill(W.red, oval(x, y, 1.2), 0, null); } else for (const d of [-3, 3]) { c.fill(d < 0 ? k : W.red, [[x + d - 2.9, y + 3.4], [x + d, y - 3.4], [x + d + 2.9, y + 3.4]], 0, W.night, 0.4); } },
  paris: (c, x, y, i, k) => { const d = i % 2 ? 1 : -1; c.stem(W.gold, curve([[x - 6, y + d * 2.4], [x - 2, y - d * 3], [x + 2, y - d * 0.4], [x, y + d * 1.4], [x - 1, y]]), 0.8); if (i % 2) { for (const a of [-2.4, -1.57, -0.74]) c.satin(k === W.blue ? W.rose : k, [[x + 4, y + 2.6], [x + 4 + Math.cos(a) * 4.4, y + 2.6 + Math.sin(a) * 4.4]], 1.4, 2); } },
  moon: (c, x, y, i, k) => { c.stem(W.sky, [[x - 6, y], [x + 6, y]], 0.6); if (i % 4 === 3) { c.fill(W.rose, oval(x, y, 2.6), 0.5, W.night, 0.4); c.stem(W.gold, curve([[x - 5, y + 1.4], [x, y + 1], [x + 5, y - 1.4]]), 0.7); } else c.fill(k === W.blue ? W.sky : k, star(3, x, y, 3.8, 3.2), 0.5, W.night, 0.4); },
};
const GATE = {
  normandy(c) { sun(c, 114, 40, 6); wall(c, 86, FOOT, 16, 34, W.sky, W.blue); wall(c, 126, FOOT, 16, 34, W.sky, W.blue); wall(c, 102, FOOT, 24, 28, W.ivory); door(c, 105, FOOT, 18, 25, W.gold); },
  sahara(c) { sun(c, 114, 38, 6); wall(c, 102, FOOT, 24, 26, W.tan); for (const x of [84, 126]) { wall(c, x, FOOT, 18, 36, W.rose); for (let i = 0; i < 3; i++) c.fill(W.orange, [[x + 2 + i * 5, 58], [x + 4.5 + i * 5, 53], [x + 7 + i * 5, 58]], 0, null); } door(c, 105, FOOT, 18, 23, W.blue); for (let i = 0; i < 4; i++) c.fill(W.ivory, [[103 + i * 5.7, 60], [105.6 + i * 5.7, 55.4], [108.2 + i * 5.7, 60]], 0, null); },
  paris(c) { crescent(c, 88, 42, 6); eiffel(c, 116, { h: 52 }); for (const x of [94, 142]) lamp(c, x, { h: 30 }); },
  moon(c) { c.fill(W.blue, oval(88, 44, 8), 0.4); c.fill(W.leaf, curve([[83, 41], [88, 38], [90, 43], [86, 47]], true, 4), 0.6, null); c.fill(W.green, oval(92, 48, 2.2, 1.6), 0.6, null); c.fill(W.sky, [[96, 84], ...curve([[96, 84], [99, 68], [114, 60], [129, 68], [132, 84]])], 0.9); c.stem(W.ivory, curve([[104, 72], [109, 66], [115, 64]]), 1); door(c, 109, FOOT, 10, 13, W.gold); rocket(c, 145, { h: 46 }); },
};
export const fit = (text, most, room = 236) => Math.min(most, room / text.length);

// `words` holds the name and every caption in the language being sewn: { first, last, end, story: { id: caption } }
// The thread at the bottom: [part name, its scenes in the order of STORY, colour].
export const PARTS = [[null, ['start'], 'ivory'], [0, ['study', 'ocp', 'dcm'], 'rose'], [1, ['job-market', 'stego', 'cognee', 'yemma', 'shinobi', 'chariot'], 'gold'], [2, ['sunflower', 'wolf'], 'leaf'], [3, ['dispatch', 'raft', 'canvas', 'ratelimiter', 'votes', 'snip'], 'sky'], [4, ['ask', 'end'], 'ivory']];
export function weave(c, font, words) {
  c.font = font; const ar = c.mirror;
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, K = [W.rose, W.ivory, W.gold, W.sky, W.orange];
  for (let x = -60; x < LAST + 60; x += 21) for (const y of [36, 60]) if (r() < 0.5 && !(x > 0 && x < 136)) speck(c, x + r() * 14, y + r() * 12, 0.55 + r() * 0.2, K[Math.floor(r() * 5)], r() < 0.5 ? W.gold : W.red);
  for (const y of [3, 13, 88, 98]) for (let x = -60; x < LAST + 60; x += 60) c.stem(W.gold, [[x, y], [x + 60, y]], 1.1); // short lengths, so a tile only sews its own
  for (let x = -54, i = 0; x < LAST + 60; x += 12, i++) for (const y of [8, 93]) BORDER[world](c, x, y, i, [W.blue, W.green, W.orange][(i + (y > 50)) % 3]);
  // the ground the story walks on
  const soil = { normandy: W.leaf, sahara: W.gold, paris: W.tan, moon: W.tan }[world]; for (let x = -60; x < LAST + 60; x += 66) c.stem(soil, curve([[x, FOOT + 1], [x + 18, FOOT + 0.2], [x + 40, FOOT + 1.6], [x + 66, FOOT + 1]]), 1.4);
  // opening
  c.words(words.first, 74, ar ? 45 : 46, ar ? 32 : 33, W.ivory, { font }); c.words(words.last, 74, 77, ar ? 36 : 31, W.gold, { font });
  dog(c, 150, 0.55, false, W.gold); ({ normandy: oak, sahara: palm, paris: eiffel, moon: rocket })[world](c, 244, { h: 52 }); if (world === 'sahara') palm(c, 226, { h: 38 });
  STORY.forEach((q, i) => c.place(START + i * WIDE, 0, 1, false, () => { const t = words.story[q.id]; c.words(t, WIDE / 2, 24, fit(t, ar ? 9 : 7, ar ? 300 : 236), W.ivory, { font, thread: 0.7 }); q.draw(c); }));
  c.place(END, 0, 1, false, () => { c.words(words.end, 70, 24, ar ? 9.5 : 8, W.ivory, { font, thread: 0.7 }); tree(c, 12, { h: 46 }); GATE[world](c); });
}
