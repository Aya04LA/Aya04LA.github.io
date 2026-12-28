import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STORY, PARTS, weave, enter } from '../js/scenes.js';
import { Cloth } from '../js/stitch.js';
import { PROJECTS } from '../js/projects.js';

test('every project has a scene on the tapestry, and nothing else is left over', () => {
  assert.deepEqual(STORY.map((s) => s.id).filter((id) => !['study', 'ocp', 'dcm', 'ask'].includes(id)).sort(), PROJECTS.map((p) => p.id).sort());
  for (const s of STORY) assert.match(s.title, /^Here /);
});
import { WORLDS, HOME } from '../js/worlds.js';
import { RIDES } from '../js/rides.js';
import { TEXT, LANGS, CAPTIONS, WORK } from '../js/text.js';
import { TUNES, pitch } from '../js/music.js';
globalThis.Path2D ??= class { moveTo() {} lineTo() {} closePath() {} };
test('the thread at the bottom has every scene, in order', () => assert.deepEqual(PARTS.flatMap((p) => p[1]), ['start', ...STORY.map((s) => s.id), 'end']));
test('every world can be sewn, with its own ride', () => {
  for (const [id, w] of Object.entries(WORLDS)) {
    enter(id, w.wool); const c = new Cloth(); weave(c, 'serif', { first: 'Aya', last: 'Laajoul', end: 'x', story: Object.fromEntries(STORY.map((s) => [s.id, s.title])) }); assert.ok(c.jobs.length > 1500, id); for (const j of c.jobs) assert.ok(j.box.every(Number.isFinite), id);
    const names = new Set(RIDES[w.ride].parts().map((p) => { const k = new Cloth(); p.draw(k); assert.ok(k.jobs.length); return p.name; }));
    for (const step of [0, 1, 2.5, 9]) for (const pace of [0, 1]) for (const [n, at] of RIDES[w.ride].pose({ step, pace })) { assert.ok(names.has(n), n); assert.ok([...at.m, ...at.b].every(Number.isFinite), `${id} ${n}`); }
  }
});
test('every language says everything, and opens a world of its own', () => {
  const shape = (o) => (Array.isArray(o) ? o.map(shape) : o && typeof o === 'object' ? Object.fromEntries(Object.keys(o).sort().map((k) => [k, shape(o[k])])) : typeof o);
  for (const l of Object.keys(LANGS)) { assert.deepEqual(shape(TEXT[l]), shape(TEXT.en), l); assert.ok(HOME[l] in WORLDS); assert.deepEqual(Object.keys(TEXT[l].worlds), Object.keys(WORLDS)); }
  for (const l of ['fr', 'ar']) { for (const s of STORY) assert.ok(CAPTIONS[l][s.id], `${l} ${s.id}`); for (const p of PROJECTS) { const w = WORK[l][p.id]; assert.ok(w?.[0] && w[1], `${l} ${p.id}`); assert.equal(!!w[2], !!p.proof, `${l} ${p.id} proof`); } }
});
test('translated results carry the same numbers as the English ones', () => {
  const nums = (t) => (t.replace(/(?<=[1-9]\d{0,2})[\s,\u202f](?=\d{3})/g, '').replace(/(\d),(\d)/g, '$1.$2').match(/\d+(\.\d+)?/g) || []).sort();
  for (const l of ['fr', 'ar']) for (const p of PROJECTS) if (p.proof) assert.deepEqual(nums(WORK[l][p.id][2]), nums(p.proof), `${l} ${p.id}`);
});
test('every tune fits its bars', () => { for (const [id, t] of Object.entries(TUNES)) { assert.ok(id in WORLDS); assert.equal(t.melody.reduce((s, [, d]) => s + d, 0) % t.bar, 0, id); for (const [n] of t.melody) if (n) assert.ok(pitch(n) > 60 && pitch(n) < 1500, n); for (const c of t.chords || []) for (const n of c.split(' ')) assert.ok(pitch(n) > 60, n); } });
