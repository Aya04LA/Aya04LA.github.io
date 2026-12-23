// The worlds the tapestry can be sewn in. Each language opens one of them, and any mix is allowed.
// `wool` recolours the threads, `ground` and `land` colour the cloth, `ride` is what the rider travels on.
export const WORLDS = {
  normandy: { year: 1070, land: 0, ground: [0.60, 0.082, 0.15], far: [0, 0, 0], dim: 0.42, ride: 'horse', font: 'Texturina', wool: {} },
  sahara: { year: 1352, land: 1, ground: [0.62, 0.225, 0.075], far: [0.86, 0.50, 0.17], dim: 0.60, ride: 'camel', font: 'Texturina',
    wool: { gold: '#ffd166', blue: '#24439a', sky: '#5fb4c0', green: '#1f7a72', leaf: '#6f9440', rose: '#f2b7a0', orange: '#c23b1e', brown: '#5e3018', tan: '#dba566', red: '#a81d32', skin: '#d79a6a' } },
  paris: { year: 1900, land: 2, ground: [0.085, 0.125, 0.34], far: [0.15, 0.20, 0.47], dim: 0.45, ride: 'bicycle', font: 'Abril Fatface',
    wool: { gold: '#f4c556', blue: '#4a72d8', sky: '#9ccbea', green: '#3c8f74', leaf: '#8dbb7c', rose: '#f3a3ad', orange: '#e8784a', brown: '#94603c', red: '#cf2d45', night: '#0b0d2b' } },
  moon: { year: 2400, land: 3, ground: [0.105, 0.075, 0.215], far: [0.34, 0.30, 0.50], dim: 0.35, ride: 'hover', font: 'Oxanium',
    wool: { ivory: '#eef1ff', gold: '#ffd34d', blue: '#4d62ff', sky: '#6be0f0', green: '#22b48e', leaf: '#a4ec6a', rose: '#ff86c8', orange: '#ff8b42', brown: '#6d5c98', tan: '#aa9fd2', red: '#ef3a6c', night: '#100a26' } },
};
export const HOME = { en: 'normandy', fr: 'paris', ar: 'sahara' };
