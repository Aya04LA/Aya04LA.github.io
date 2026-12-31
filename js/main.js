import { PROJECTS, byId } from './projects.js';
import { answer, MAIL } from './bot.js';
import { Cloth, WOOL } from './stitch.js';
import { weave, enter, STORY, PARTS, START, WIDE, END, LAST } from './scenes.js';
import { createLoom } from './loom.js';
import { WORLDS, HOME } from './worlds.js';
import { RIDES } from './rides.js';
import { TEXT, LANGS, CAPTIONS, told } from './text.js';
import { Music } from './music.js';

const $ = (id) => document.getElementById(id), root = document.body, page = document.documentElement;
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.filter(Boolean)); return e; };
const out = (text, href, className = '') => el('a', { textContent: text, href, className, target: '_blank', rel: 'noopener noreferrer' });
const calm = matchMedia('(prefers-reduced-motion: reduce)'), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
const tab = { get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* private mode */ } } }, lost = Number(tab.get('lost')) || 0; // how often the graphics card gave up in the last minute: after three, the page goes on without the cloth
class Spring { constructor(x, r) { this.x = this.to = x; this.v = 0; this.r = r; } step(dt) { const w = 6.2832 / this.r, d = this.x - this.to, e = Math.exp(-w * dt), k = (this.v + w * d) * dt; this.v = (this.v - w * k) * e; this.x = this.to + (d + k) * e; if (Math.abs(this.x - this.to) + Math.abs(this.v) < 0.0008) { this.x = this.to; this.v = 0; return false; } return true; } }

// ---------- which language, which world ----------
const asked = new URLSearchParams(location.search), one = (v, list) => (v && Object.hasOwn(list, v) ? v : null);
let lang = one(asked.get('lang') ?? store.get('lang'), LANGS) || 'en', world = one(asked.get('world') ?? (asked.has('lang') ? null : store.get('world')), WORLDS) || HOME[lang], T = TEXT[lang];
if (asked.has('lang') || asked.has('world')) { store.set('lang', lang); store.set('world', world); } // a link's choice survives a reload
let quiet = store.get('sound') === 'off', role = 'all';
const rtl = () => lang === 'ar', music = new Music(), ids = ['start', ...STORY.map((s) => s.id), 'end'], N = ids.length;
const LEADS = PROJECTS.filter((p) => p.lead).sort((a, b) => a.lead - b.lead), partOf = (id) => PARTS.findIndex((p) => p[1].includes(id)), nameOf = (id) => byId.get(id)?.name || T.stops[id] || { ocp: 'OCP Group', dcm: 'DCM-AG' }[id], captionOf = (s) => CAPTIONS[lang]?.[s.id] || s.title;
const address = (id) => { const q = new URLSearchParams(); if (lang !== 'en') q.set('lang', lang); if (world !== HOME[lang]) q.set('world', world); return `${location.pathname}${q.size ? `?${q}` : ''}${id && id !== 'start' ? `#${id}` : ''}`; };

const hint = (e) => e.classList.toggle('more', e.scrollHeight - e.clientHeight - e.scrollTop > 6); // fades the last line while more text waits below
// ---------- words under each picture ----------
const NOTES = {
  start: () => [el('h1', { textContent: T.name }), el('p', { className: 'big', textContent: T.intro }), el('p', { className: 'cue', textContent: T.cue }), el('p', { className: 'pick' }, `${T.pick} `, ...LEADS.flatMap((p) => [el('a', { href: `#${p.id}`, textContent: p.name, dir: 'ltr' }), ' '])), el('p', { className: 'start-links' }, el('a', { href: `mailto:${MAIL}`, textContent: T.reach }), ' ', out('GitHub', 'https://github.com/Aya04LA'), ' ', out('LinkedIn', 'https://www.linkedin.com/in/ayalaajoul/'))],
  study: () => [el('h2', { textContent: T.study[0] }), el('p', { className: 'line', textContent: T.study[1] }), el('p', { className: 'soft', textContent: T.study[2] }), el('p', { className: 'stack', dir: 'ltr', textContent: T.study[3] })],
  ocp: () => [el('h2', { textContent: 'OCP Group', dir: 'ltr' }), el('p', { className: 'line', textContent: T.ocp[0] }), el('p', { className: 'soft', textContent: T.ocp[1] }), el('p', { className: 'stack', dir: 'ltr', textContent: 'ASP.NET MVC, SQL' })],
  dcm: () => [el('h2', { textContent: 'DCM-AG', dir: 'ltr' }), el('p', { className: 'line', textContent: T.dcm[0] }), el('p', { className: 'soft', textContent: T.dcm[1] })],
  ask: () => {
    const log = el('div', { id: 'log', role: 'log', ariaLive: 'polite', tabIndex: -1 }, el('p', { textContent: T.askMe })), q = el('input', { id: 'q', autocomplete: 'off', maxLength: 200, placeholder: T.placeholder }), form = el('form', { id: 'question' }, el('label', { htmlFor: 'q', textContent: T.question }), q, el('button', { textContent: T.ask })); let last = null, spoken = lang;
    const say = (t) => { const a = answer(t, last, spoken); spoken = a.lang; if (a.projects.length === 1) last = a.projects[0]; const refs = [...(a.links || []).map(([x, u]) => out(x, u)), ...a.projects.map((id) => el('button', { type: 'button', textContent: byId.get(id).name, onclick: () => go(id, true, true) }))]; log.replaceChildren(el('p', { className: 'you', textContent: t, dir: 'auto' }), el('p', { textContent: a.text, dir: 'auto', lang: a.lang }), ...(refs.length ? [el('div', { className: 'refs' }, ...refs)] : [])); log.scrollTop = 0; chips.hidden = true; };
    const chips = el('div', { id: 'chips' }, ...T.chips.map((t) => el('button', { type: 'button', textContent: t, onclick: () => { say(t); log.focus({ preventScroll: true }); } })));
    form.onsubmit = (e) => { e.preventDefault(); if (q.value.trim()) { say(q.value.trim()); q.value = ''; } };
    const more = () => { hint(log); log.tabIndex = log.scrollHeight - log.clientHeight > 6 ? 0 : -1; }; log.onscroll = more; new MutationObserver(() => requestAnimationFrame(more)).observe(log, { childList: true }); // fade the last line while more of an answer waits below
    return [log, chips, form, el('p', { className: 'fine', textContent: T.fine })];
  },
  end: () => [el('h2', { textContent: T.end[0] }), el('p', { className: 'line', textContent: T.end[1] }), el('a', { className: 'mail', href: `mailto:${MAIL}`, textContent: MAIL, dir: 'ltr' }), el('p', { className: 'soft', textContent: T.askCv }), el('p', { className: 'links' }, out('GitHub', 'https://github.com/Aya04LA'), out('LinkedIn', 'https://www.linkedin.com/in/ayalaajoul/'), out('Hugging Face', 'https://huggingface.co/yayALAA'))],
};
const links = (p, strong = '') => [p.demo && out(T.demo, p.demo, strong), p.repo ? out(T.code, p.repo, p.demo ? '' : strong) : el('span', { textContent: T[p.repoNote] })];
function project(p) {
  const w = told(p, lang), line = el('p', { className: 'line', textContent: w.line }), proof = w.proof && el('p', { className: 'proof', textContent: w.proof }), more = el('button', { type: 'button', textContent: T.how, ariaExpanded: 'false' });
  more.onclick = () => { const open = more.ariaExpanded !== 'true'; more.ariaExpanded = String(open); more.textContent = open ? T.less : T.how; line.textContent = open ? w.detail : w.line; line.classList.toggle('unfolded', open); hint(more.closest('section')); };
  return [el('h2', { textContent: p.name, dir: 'ltr' }), line, proof, el('p', { className: 'stack', dir: 'ltr', textContent: p.stack.join(', ') }), el('div', { className: 'acts' }, ...links(p, 'first'), more)];
}

// ---------- the page in one language ----------
let sections = [], knots = [], chapter = -1, hung = false;
function speak() {
  T = TEXT[lang]; page.lang = lang; page.dir = rtl() ? 'rtl' : 'ltr'; document.title = T.title; chapter = -1; hung = false;
  $('home').textContent = T.name; for (const [id, long, short] of [['whole', T.all, T.allShort], ['herald', T.herald, T.heraldShort]]) { $(id).replaceChildren(el('span', { className: 'long', textContent: long }), el('span', { className: 'short', textContent: short })); }
  $('langs').ariaLabel = T.langs; for (const b of $('langs').children) b.ariaPressed = String(b.dataset.lang === lang);
  $('tale').replaceChildren(...ids.map((id) => el('section', { id, tabIndex: -1, ariaLabel: id === 'start' ? T.name : id === 'end' ? `${T.stops.end}: ${T.gate}` : `${nameOf(id)}: ${captionOf(STORY.find((s) => s.id === id))}`, onscroll: (e) => hint(e.currentTarget) }, ...(NOTES[id] ? NOTES[id]() : project(byId.get(id))).filter(Boolean)))); sections = [...$('tale').children];
  // the thread: every stop is a knot, to press or to slide along
  knots = []; $('thread').ariaLabel = T.story;
  $('thread').replaceChildren(el('p', { className: 'now', ariaHidden: 'true' }), ...PARTS.map(([t, list, k]) => { const g = el('div', { className: `part ${k}` }, t !== null && el('a', { className: 'part-name', href: `#${t === 4 ? 'end' : list[0]}`, textContent: T.parts[t] })), row = el('div', { className: 'knots' }); g.style.flexGrow = list.length; for (const id of list) { const i = ids.indexOf(id), b = el('a', { href: `#${id}`, className: byId.get(id)?.lead ? 'knot lead' : 'knot', ariaLabel: nameOf(id) }); b.onpointerenter = (e) => e.pointerType === 'mouse' && showTip(i); b.onfocus = () => b.matches(':focus-visible') && showTip(i); b.onpointerleave = b.onblur = () => slide || hideTip(); knots[i] = b; row.append(b); } g.append(row); return g; }), tip);
  // the hall
  $('hall-title').textContent = T.all; $('fields').ariaLabel = T.filter; $('banners').replaceChildren(); $('fields').replaceChildren(...Object.entries(T.roles).map(([id, t]) => el('button', { type: 'button', textContent: t, ariaPressed: String(id === role), onclick: (e) => sort(id, e.currentTarget) })));
  worldNames();
}
const dated = () => `${T.worlds[world]}${rtl() ? '،' : ','} ${WORLDS[world].year}`;
function worldNames() {
  root.dataset.world = world; $('world').replaceChildren(el('i', { className: `swatch ${world}` }), el('span', { className: 'long', textContent: dated() })); $('world').ariaLabel = `${T.world}: ${dated()}`;
  $('worlds').ariaLabel = T.world; $('worlds').replaceChildren(...Object.entries(WORLDS).map(([id, w]) => el('button', { type: 'button', ariaPressed: String(id === world), onclick: () => { openWorlds(false); $('world').focus(); if (id !== world) travel(lang, id); } }, el('i', { className: `swatch ${id}` }), el('span', { textContent: T.worlds[id] }), el('small', { textContent: w.year })))); sounds();
}
const tip = el('span', { className: 'tip', ariaHidden: 'true' }); let slide = null;
const showTip = (i) => { const b = knots[i].getBoundingClientRect(); tip.textContent = nameOf(ids[i]); tip.style.left = `${clamp(b.left + b.width / 2, tip.offsetWidth / 2 + 8, innerWidth - tip.offsetWidth / 2 - 8)}px`; tip.classList.add('on'); }, hideTip = () => tip.classList.remove('on');
const nearest = (x) => knots.reduce((m, b, i) => { const q = b.getBoundingClientRect(), d = Math.abs(q.left + q.width / 2 - x); return d < m.d ? { i, d } : m; }, { i: 0, d: 1e9 }).i;
$('thread').addEventListener('pointerdown', (e) => { if (e.target.closest('.part-name') || e.button) return; slide = { x: e.clientX, moved: false }; if (e.pointerType !== 'mouse') showTip(nearest(e.clientX)); });
addEventListener('pointermove', (e) => { if (!slide) return; if (Math.abs(e.clientX - slide.x) > 6 && !slide.moved) { slide.moved = true; $('thread').setPointerCapture(e.pointerId); } if (slide.moved) { const i = nearest(e.clientX); showTip(i); if (i !== Math.round(where())) move(i); } });
for (const k of ['pointerup', 'pointercancel']) addEventListener(k, () => { if (slide) { setTimeout(hideTip, 700); setTimeout(() => { slide = null; }); } });
$('thread').addEventListener('click', (e) => {
  if (slide?.moved) { e.preventDefault(); e.stopPropagation(); return; }
  if (innerWidth < 700 && e.detail) { e.preventDefault(); e.stopPropagation(); const i = nearest(e.clientX), k = partOf(ids[i]); go(k === partOf(ids[Math.round(where())]) ? ids[i] : PARTS[k][1][0], true); } // on phones a whole section is one target; inside it, each knot is
}, true); $('thread').addEventListener('dragstart', (e) => e.preventDefault());

// ---------- the road: vertical scroll becomes travel along the cloth ----------
let pace = 1, p = 4.6, narrow = false, lane = false, road = 0, size = 1, hall = false, loom = null, stops = [], sewn = [], rides = [], anchor = 0;
const top = () => $('bar').offsetHeight, where = () => (loom ? clamp(scrollY / pace, 0, N - 1) : Math.max(0, sections.findIndex((s) => s.getBoundingClientRect().bottom > innerHeight / 2)));
function measure() {
  if (!loom && !root.classList.contains('first')) return; const W = innerWidth, H = innerHeight, flat = H < 500; narrow = W < 700; root.classList.toggle('squat', flat); root.classList.remove('cramped', 'brief');
  if ($('bar').scrollWidth > W || $('whole').parentElement.getBoundingClientRect()[rtl() ? 'left' : 'right'] !== clamp($('whole').parentElement.getBoundingClientRect()[rtl() ? 'left' : 'right'], 0, W)) root.classList.add('brief'); // short labels when large text overfills the header
  for (const s of sections) s.style.maxHeight = 'none'; const need = Math.max(...sections.map((s) => (s.id === 'ask' ? 0 : s.offsetHeight))) + 4; for (const s of sections) s.style.maxHeight = '';
  if (need > H * 0.73 - top() - $('thread').offsetHeight + 12 && !flat) root.classList.add('cramped'); const least = root.classList.contains('cramped') || (flat && H < 350) ? 0.2 : flat ? 0.3 : 0.27; // very large text: the words win over the thread and the picture
  const low = $('thread').offsetHeight, room = H - top() - low - need, want = narrow ? Math.min(W / 124, H * 0.44 / 104) : Math.min(H * 0.54 / 104, W / 150); // the words get their space first, then the picture
  p = Math.max(Math.min(want, room / 107), Math.min(want, H * least / 107)); pace = Math.min(H * 0.55, 520); lane = W / p < 245; const roomy = room > 139 * p; size = lane ? (roomy ? 0.52 : 0.34) : W / p < 292 ? 0.75 : 1; road = lane ? (roomy ? 134 : 103) : 0; // beside the picture if there is room, else on a road of its own
  page.style.setProperty('--under', `${Math.round(top() + (road > 110 ? 139 : 107) * p)}px`); page.style.setProperty('--low', `${low}px`); page.style.setProperty('--top', `${top()}px`); sections.forEach(hint); $('road').style.height = `${pace * (N - 1) + H}px`;
  stops = [narrow ? 74 : 132, ...STORY.map((_, i) => START + (i + 0.5) * WIDE), END + 72]; rides = [196, ...STORY.map((_, i) => START + (i + 1) * WIDE + (i === STORY.length - 1 ? 22 : 47)), END + 54]; sewn = [START - 4, ...STORY.map((_, i) => START + (i + 1) * WIDE - 3), LAST + 80];
}
const move = (i) => { anchor = clamp(i, 0, N - 1); scrollTo({ top: anchor * pace, behavior: 'instant' }); }; // the scroll jumps; the springs below make it a journey
const land = (i) => sections[i]?.focus({ preventScroll: true });
// `visit` is a deliberate click: it adds a step to the browser's history, so Back returns to where the visitor was, the hall included
function go(id, focus = false, visit = false) { const i = ids.indexOf(id); if (i < 0) return; if (visit && (hall || i !== Math.round(where()))) { if (hall) setHall(false, true); clearTimeout(linkTimer); history.pushState(null, '', address(id)); } else if (hall) setHall(false); if (!loom) { $(id).scrollIntoView(); if (focus) land(i); return; } move(i); if (focus) land(i); }
document.addEventListener('click', (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; const a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); go(a.hash.slice(1), true, true); } });
document.addEventListener('focusin', (e) => { const s = e.target.closest('#tale section'); if (s && loom && ids.indexOf(s.id) !== Math.round(where())) move(ids.indexOf(s.id)); });
addEventListener('hashchange', () => { if (!history.state?.hall) go(location.hash.slice(1) || 'start', true); }); // going back to the hall keeps it open
$('herald').onclick = () => { go('ask', false, true); $('q').focus({ preventScroll: true }); };

// ---------- the hall: every project as a hanging banner ----------
const order = (li) => { const q = byId.get(li.dataset.id); return (q.lead || 9) * 100 + ids.indexOf(q.id); };
function sort(to, button = [...$('fields').children][Object.keys(T.roles).indexOf(to)]) {
  role = to; for (const b of $('fields').children) b.ariaPressed = String(b === button); const own = (li) => role === 'all' || byId.get(li.dataset.id).roles[0] === role; let n = 0;
  $('banners').append(...[...$('banners').children].sort((a, b) => b.classList.contains('lead') - a.classList.contains('lead') || own(b) - own(a) || order(a) - order(b))); for (const li of $('banners').children) { li.hidden = !(role === 'all' || byId.get(li.dataset.id).roles.includes(role)); if (!li.hidden) li.style.setProperty('--n', n++); } $('hall').scrollTop = 0;
}
let closing = false, hanging; function hang() { // the pictures are sewn for the banners the first time they are needed
  hung = !!cloth; clearTimeout(hanging); $('banners').replaceChildren(); const queue = [], from = cloth; // before the cloth is ready the banners hang without pictures
  for (const q of PROJECTS) { const w = told(q, lang), c = el('canvas', { width: 590, height: 300, ariaHidden: 'true' }), li = el('li', { className: `banner ${q.roles[0]}${q.lead ? ' lead' : ''}` }, el('div', { className: 'cloth' }, c, el('h3', {}, el('a', { href: `#${q.id}`, textContent: q.name, dir: 'ltr' })), el('p', { className: 'what', textContent: w.line }), q.lead && w.proof && el('p', { className: 'proof', textContent: w.proof }), el('p', { className: 'stack', dir: 'ltr', textContent: q.stack.slice(0, 4).join(', ') }), el('p', { className: 'acts' }, ...links(q)))); li.dataset.id = q.id; queue.push([c, STORY.findIndex((s) => s.id === q.id), li]); }
  queue.sort((a, b) => order(a[2]) - order(b[2])).forEach(([, , li], n) => { li.style.setProperty('--n', n); $('banners').append(li); });
  if (role !== 'all') sort(role);
  let step = null; const sew = () => { if (!queue.length || !from || from !== cloth) return; const [c, i] = queue[0]; step ||= from.tile(START + i * WIDE + 7, 27, 118, 590); const done = step(performance.now() + 8); if (done) { const g = c.getContext('2d'); if (from.mirror) { g.translate(590, 0); g.scale(-1, 1); } g.drawImage(done, 0, 0); if (from.mirror) g.clearRect(0, 0, 590, 9); /* the tail of an Arabic title */ c.classList.add('sewn'); queue.shift(); step = null; } hanging = setTimeout(sew, 4); }; sew();
}
function setHall(on, back = false) {
  if (on === hall || !loom) return; if (on && !hung) hang(); hall = on; $('hall').hidden = !on; $('tale').inert = $('thread').inert = on; root.classList.toggle('in-hall', on); $('whole').classList.toggle('on', on);
  $('whole').firstChild.textContent = on ? T.back : T.all; $('whole').lastChild.textContent = on ? T.backShort : T.allShort;
  if (on) { if (!back) history.pushState({ hall: true }, '', location.href); $('hall').scrollTop = 0; $('hall-title').focus({ preventScroll: true }); } else { if (!back && history.state?.hall) { closing = true; history.back(); } $('whole').focus({ preventScroll: true }); wake(); }
}
$('whole').onclick = () => setHall(!hall); addEventListener('popstate', () => { const ours = closing, here = ids[Math.round(where())], h = location.hash.slice(1) || 'start'; closing = false; setHall(!!history.state?.hall, true); if (hall) return; if (ours || h === here) history.replaceState(null, '', address(ids[Math.round(where())])); else go(h, true); }); // the language may have changed inside

// ---------- changing language or world ----------
for (const [id, [long, short]] of Object.entries(LANGS)) { const b = el('button', { type: 'button', lang: id, ariaLabel: long, onclick: () => id !== lang && travel(id, HOME[id]) }, el('span', { className: 'long', textContent: long }), el('span', { className: 'short', textContent: short })); b.dataset.lang = id; $('langs').append(b); }
const openWorlds = (on) => { $('worlds').hidden = !on; $('world').ariaExpanded = String(on); if (on) $('worlds').querySelector('[aria-pressed=true]').focus(); };
$('world').onclick = () => openWorlds($('worlds').hidden); document.addEventListener('pointerdown', (e) => { if (!e.target.closest('#switch')) openWorlds(false); });
$('switch').addEventListener('focusout', (e) => { if (e.relatedTarget && !$('switch').contains(e.relatedTarget)) openWorlds(false); });
addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (!$('worlds').hidden) { openWorlds(false); $('world').focus(); } else if (hall) setHall(false); });
function sounds() { $('sound').ariaLabel = T.music; $('sound').title = music.on ? T.soundOff : T.soundOn; $('sound').ariaPressed = String(music.on); }
$('sound').onclick = () => { try { if (music.on) music.stop(); else music.play(world); } catch { /* no sound on this device */ } quiet = !music.on; store.set('sound', quiet ? 'off' : 'on'); sounds(); };
const settleIn = () => { const i = Math.round(where()); measure(); move(i); if (hall && !hung) hang(); }; // keep wherever the visitor has got to meanwhile
async function travel(l, w) {
  const at = Math.round(where()), open = hall; const sameTongue = l === lang; lang = l; world = w; store.set('lang', lang); store.set('world', world);
  if (!quiet) { try { music.play(world); } catch { /* no sound on this device */ } }
  if (sameTongue) { T = TEXT[lang]; worldNames(); hung = false; $('banners').replaceChildren(); } else speak();
  history.replaceState(history.state, '', address(ids[at])); if (!loom) { sections[at].scrollIntoView(); if (rtl()) needFont(ARABIC); page.style.setProperty('--display', rtl() ? `"${ARABIC}"` : '"Texturina"'); return; } if (open) { $('whole').firstChild.textContent = T.back; $('whole').lastChild.textContent = T.backShort; }
  await dress(); settleIn(); wake();
}
const ARABIC = 'Aref Ruqaa';
const needFont = async (name) => { await Promise.race([document.fonts.load(`700 40px "${name}"`, T.first + T.last).then(() => name === ARABIC && Promise.all([500, 600].map((w) => document.fonts.load(`${w} 20px "Markazi Text"`, T.first)))).catch(() => {}), new Promise((r) => setTimeout(r, 2000))]); };
let cloth = null, sewTimer, turn = 0, veil;
let awaited = null; const sharp = (font) => [...document.fonts].some((f) => f.family.replace(/["']/g, '') === font && f.status === 'loaded');
async function dress() { // hang a cloth for this language and world, and sew it from where the visitor stands
  const mine = ++turn, w = WORLDS[world], font = rtl() ? ARABIC : w.font; clearTimeout(sewTimer); clearTimeout(veil); root.classList.add('changing'); root.classList.toggle('first', !cloth); if (!cloth) place(where()); $('veil').textContent = cloth ? `${T.sewing}: ${dated()}` : T.name;
  await Promise.all([needFont(font), new Promise((r) => setTimeout(r, begun ? 260 : 0))]); if (mine !== turn) return;
  page.style.setProperty('--display', `"${font}"`); enter(world, w.wool); cloth = new Cloth(); cloth.mirror = rtl();
  weave(cloth, `"${font}", serif`, { first: T.first, last: T.last, end: T.gate, story: Object.fromEntries(STORY.map((s) => [s.id, captionOf(s)])) });
  const ride = RIDES[w.ride]; loom.dress(cloth, w, { pose: ride.pose, pieces: ride.parts().map((q) => { const c = new Cloth(); q.draw(c); return { ...q, cloth: c }; }) }, world === 'normandy' ? WOOL.leaf : WOOL.gold, rtl());
  awaited = sharp(font) ? null : font;
  begun = hung = false; entry.x = entry.to = where() > 0.5 ? 1 : 0; entry.v = 0; wasAt = null; sewing();
}

// ---------- drawing ----------
let raf = 0, before = 0, time = 0, begun = false, step = 0, wasAt = null, linkTimer; const wake = () => { if (loom && cloth && !raf) { before = performance.now(); raf = requestAnimationFrame(frame); } };
const walk = new Spring(0, 0.7), entry = new Spring(0, 2.1), wind = new Spring(1, 1.1), yaw = new Spring(0, 0.8), mx = new Spring(0, 0.9), trot = new Spring(0, 0.35), face = new Spring(1, 0.45);
const across = () => innerWidth / p, path = (x) => 50 + 25 * Math.sin(x * 0.047) + 7 * Math.sin(x * 0.13);
function place(u) {
  root.classList.toggle('away', u > 0.4); const now = Math.round(u);
  if (now !== chapter) { chapter = now; knots.forEach((b, i) => { b.classList.toggle('past', i <= now); if (i === now) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); }); const k = PARTS[partOf(ids[now])][0]; $('thread').firstChild.textContent = k === null ? '' : `${T.parts[k]}`; clearTimeout(linkTimer); linkTimer = setTimeout(() => { const to = address(ids[now]); if (!hall && now === Math.round(where()) && new URL(to, location.href).href !== location.href) history.replaceState(history.state, '', to); /* an address that is old, or already there, would undo a Back pressed at this moment */ }, 400); }
  sections.forEach((s, i) => { const o = 1 - clamp((Math.abs(u - i) - 0.2) / 0.3); s.style.opacity = o; s.style.pointerEvents = o > 0.5 ? 'auto' : 'none'; /* still there for Tab and screen readers */ if (o > 0.02) s.style.transform = `translateX(${(narrow || !cloth ? innerWidth / 2 : loom.toScreen(stops[i], 104)[0]) - s.offsetWidth / 2}px)`; });
}
function frame(now) {
  raf = 0; const dt = Math.min(0.05, (now - before) / 1000), still = calm.matches; before = now; time += dt; let busy = false; const spring = (s) => { if (still) { s.x = s.to; s.v = 0; } else busy = s.step(dt) || busy; };
  walk.to = still ? Math.round(where()) : where(); if (begun) entry.to = 1; spring(walk); spring(entry); spring(mx);
  const u = walk.x, i = clamp(Math.floor(u), 0, N - 2), t = ease((u - i - 0.12) / 0.76), x = mix(stops[i], stops[i + 1], t), edge = u < 1 ? mix(-30, sewn[0], entry.x) : 0, front = i === 0 ? mix(edge, sewn[1], t) : mix(sewn[i], sewn[i + 1], t);
  const speed = clamp(Math.abs(walk.v) * 0.9 + Math.abs(entry.v) * 0.5, 0, 1); wind.to = 1 + speed; yaw.to = clamp(walk.v * 0.09, -0.16, 0.16) + mx.x * 0.035 * (rtl() ? -1 : 1); spring(wind); spring(yaw);
  // the rider: legs and wheels follow the ground really covered, and everything turns round when you go back
  const rx = lane ? x - (road > 110 ? 0 : across() * 0.3) : i === 0 && u < 0.001 ? rides[0] - (1 - entry.x) * 150 : mix(rides[i], rides[i + 1], t) - Math.max(0, 114 + 30 * size - across() / 2) * Math.min(1, u) - (i === 0 ? (1 - entry.x) * 150 : 0), moved = wasAt === null ? 0 : rx - wasAt; wasAt = rx;
  if (!still) { step += moved / (size * 7.2); if (Math.abs(moved) > 0.05) face.to = moved > 0 ? 1 : -1; else if (Math.abs(walk.v) < 0.02) face.to = 1; trot.to = clamp(Math.abs(moved) / Math.max(dt, 0.008) / (size * 60)); } else trot.to = 0; spring(trot); spring(face);
  const nx = front + 9, H = innerHeight, y = (H / 2 - top()) / p, slope = Math.atan(path(nx + 1) - path(nx)) * 0.5 + 0.12;
  loom.draw({ x, y, p, yaw: still ? 0 : yaw.x, wind: still ? 1 : wind.x, t: time, sewn: front, tip: [nx, path(nx), 5 + 3.4 * Math.sin(nx * 0.42)], ang: slope, path, needle: 1, road: road > 110 ? road + 0.5 : 0, rider: { x: rx, y: lane ? road : 84.5, size, face: face.x, step, pace: trot.x } });
  place(u); if (busy) raf = requestAnimationFrame(frame);
}
function sewing() { // prepare the cloth in small slices, nearest pictures first
  if (!loom || loom.done()) return; const x = stops[Math.round(where())] ?? 0, moving = Math.abs(walk.v) > 0.02 && loom.ready(x - 180, x + 330); // while travelling, only sew what is about to be seen
  if (!moving) loom.sew(x + 40, performance.now() + (begun ? 5 : 14));
  if (!begun && loom.ready(Math.max(-60, x - 160), x + 160)) { begun = true; root.classList.remove('changing'); $('veil').textContent = ''; refit(); wake(); } if (!moving) wake(); sewTimer = setTimeout(sewing, begun ? 12 : 0);
}

// ---------- ways to travel ----------
addEventListener('keydown', (e) => {
  if (!loom || hall || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input, #worlds') || (e.key === ' ' && e.target.closest('a, button'))) return; const on = rtl() ? -1 : 1;
  const way = { ArrowDown: 1, ArrowUp: -1, PageDown: 1, PageUp: -1, ' ': e.shiftKey ? -1 : 1 }[e.key], box = way && [document.activeElement.closest('#log'), sections[anchor]].find((b) => b && (way > 0 ? b.scrollHeight - b.clientHeight - b.scrollTop : b.scrollTop) > 12);
  if (box) { e.preventDefault(); box.scrollBy({ top: way * box.clientHeight * 0.6 }); return; } // read the rest of a long text before moving on
  const d = { ArrowRight: on, ArrowLeft: -on, ArrowDown: 1, ArrowUp: -1, PageDown: 1, PageUp: -1, ' ': e.shiftKey ? -1 : 1 }[e.key]; const to = d ? anchor + d : e.key === 'Home' ? 0 : e.key === 'End' ? N - 1 : null; if (to === null) return; e.preventDefault(); const i = clamp(to, 0, N - 1); move(i); land(i);
});
// The cloth runs sideways, so sideways input works too: trackpads and swipes.
addEventListener('wheel', (e) => { if (loom && !hall && !e.ctrlKey && Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); scrollBy({ top: e.deltaX * (rtl() ? -1 : 1), behavior: 'instant' }); } }, { passive: false });
let touch = null, down = false; addEventListener('touchstart', (e) => { down = true; clearTimeout(restTimer); const t = e.touches[0]; touch = loom && !hall && e.touches.length === 1 && !e.target.closest('input, #thread, header') ? { x: t.clientX, y: t.clientY, from: anchor, way: null } : null; }, { passive: true });
addEventListener('touchmove', (e) => { if (!touch) return; const t = e.touches[0], dx = (t.clientX - touch.x) * (rtl() ? -1 : 1), dy = t.clientY - touch.y; if (!touch.way && Math.hypot(dx, dy) > 10) { touch.way = Math.abs(dx) > Math.abs(dy) ? 'side' : 'down'; touch.y0 = scrollY; } if (touch.way === 'side') { e.preventDefault(); touch.dx = dx; touch.v = 0.7 * (touch.v || 0) + 0.3 * (dx - (touch.last ?? dx)); touch.last = dx; scrollTo({ top: touch.y0 - dx / innerWidth * pace, behavior: 'instant' }); } }, { passive: false });
for (const k of ['touchend', 'touchcancel']) addEventListener(k, () => { down = false; if (touch?.way === 'side') { const d = touch.dx + touch.v * 12; move(touch.from + (Math.abs(d) > innerWidth * 0.18 ? -Math.sign(d) : 0)); } else rest(); touch = null; });
// Stopping between two pictures finishes the trip: a clear push moves on, a nudge springs back.
let restTimer; const rest = () => { clearTimeout(restTimer); restTimer = setTimeout(() => {
  if (!loom || hall || down || slide) return; const d = scrollY - anchor * pace; if (Math.abs(d) > 2) move(anchor + (Math.abs(d) < 40 ? 0 : Math.sign(d) * Math.max(1, Math.ceil(Math.abs(d) / pace - 0.2))));
  const f = document.activeElement; if (f === document.body || (f?.closest('#tale section') && f.closest('#tale section') !== sections[anchor])) land(anchor); // so Tab starts from the scene on screen
}, 150); };
addEventListener('scroll', () => { rest(); if (calm.matches && loom && Math.round(where()) !== walk.x) { $('cloth').classList.add('dip'); setTimeout(() => $('cloth').classList.remove('dip'), 160); } wake(); }, { passive: true });
let timer; const refit = () => { clearTimeout(timer); timer = setTimeout(() => { if (!loom) return; if (down) { refit(); return; } /* not under a moving finger */ const i = anchor; measure(); loom.resize(); move(i); wake(); }, 90); }; addEventListener('resize', refit); document.fonts.addEventListener?.('loadingdone', () => { if (loom && awaited && sharp(awaited)) dress().then(settleIn); else refit(); }); // lettering that arrives late is sewn again in the right hand
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !calm.matches) { mx.to = e.clientX / innerWidth * 2 - 1; wake(); } });
$('cloth').addEventListener('webglcontextlost', (e) => { e.preventDefault(); tab.set('lost', lost + 1); location.reload(); }); calm.addEventListener('change', wake);

// ---------- begin ----------
root.classList.remove('failed'); speak(); history.scrollRestoration = 'manual';
(async () => {
  const h = location.hash.slice(1), at = Math.max(0, ids.indexOf(h));
  root.classList.add('first'); $('veil').textContent = T.name; measure(); place(at); await new Promise((r) => { requestAnimationFrame(() => setTimeout(r)); setTimeout(r, 200); }); // the words are on screen before the heavy work
  try { loom = lost < 3 ? await createLoom($('cloth'), LAST) : null; if (loom) { setTimeout(() => tab.set('lost', 0), 60000); measure(); move(at); walk.x = walk.to = at; if (history.state?.hall) setHall(true, true); await dress(); settleIn(); } } catch (e) { console.error(e); loom = null; }
  if (!loom) { for (const s of sections) s.removeAttribute('style'); /* the plain page needs none of the cloth's positions */ root.classList.add('flat'); root.classList.remove('changing', 'first'); $('veil').textContent = ''; needFont(rtl() ? ARABIC : 'Texturina').then(() => page.style.setProperty('--display', rtl() ? `"${ARABIC}"` : '"Texturina"')); if (at) sections[at].scrollIntoView(); } else wake();
})();
window.__tale = { go: (i) => move(i), travel, music, sewAll() { const t = performance.now(); while (loom.sew(0, Infinity)); begun = true; root.classList.remove('changing'); return Math.round(performance.now() - t); }, settle(n = 200) { for (let i = 0; i < n; i++) { cancelAnimationFrame(raf); before = 0; frame(16.7); } return [+walk.x.toFixed(2), loom.error()]; }, ids, get rider() { return { step, pace: trot.x, face: face.x, lane, size, p }; } };
