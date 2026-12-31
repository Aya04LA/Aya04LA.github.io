import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PROJECTS, ROLES } from '../js/projects.js';
import { answer, PROOF_AR, MAIL } from '../js/bot.js';
import { told } from '../js/text.js';

test('every project is complete and has a code link or an honest note', () => {
  assert.equal(new Set(PROJECTS.map((p) => p.id)).size, PROJECTS.length);
  for (const p of PROJECTS) {
    for (const k of ['name', 'line', 'detail', 'fr']) assert.ok(p[k], `${p.id}.${k}`);
    assert.ok(p.repo || p.repoNote, p.id);
    assert.ok(p.roles.length && p.roles.every((r) => r in ROLES), p.id);
    for (const u of [p.repo, p.demo, ...(p.extra || []).map((x) => x.url)].filter(Boolean)) assert.equal(new URL(u).protocol, 'https:');
  }
});

const CASES = [
  ['What internship is she looking for?', 'en', /six months/], ['When can she start?', 'en', /start date/], ['What is her salary expectation for the internship?', 'en', /ask Aya directly/],
  ['Can I see her CV?', 'en', /CV/], ['Can she work remotely?', 'en', /remote/], ['Has she worked with LLMs?', 'en', /LLM agents/], ['Which projects are team projects?', 'en', /who worked on it/],
  ['Do you use an AI model?', 'en', /not an AI model/], ['Where should I start?', 'en', /Job Market/], ['Where did she study?', 'en', /ISMAGI/], ['What languages does she speak?', 'en', /Darija/],
  ['How can I contact her?', 'en', /@gmail/], ['Hello', 'en', /Ask me/], ['What did she do at OCP?', 'en', /inventory/], ['Is she good at Python?', 'en', /Python/],
  ['Quel stage cherche Aya ?', 'fr', /six mois/], ['Son expérience professionnelle ?', 'fr', /DCM-AG/], ['Où étudie-t-elle ?', 'fr', /ISMAGI/], ['Bonjour', 'fr', /Bonjour/], ['Présente-toi', 'fr', /Rabat/], ['Disponible en février ?', 'fr', /date de début/], ['Quelles langues parle-t-elle ?', 'fr', /darija/],
  ['شكون آية؟', 'ar', /طالبة/], ['chkoun Aya', 'ar', /طالبة/], ['شنو هي لغات البرمجة لي كتعرف؟', 'ar', /Python/], ['شنو هما المشاريع ديالها؟', 'ar', /Dispatch/], ['ما هي مهاراتها؟', 'ar', /Python/], ['أين تدرس آية؟', 'ar', /ISMAGI/], ['kifach nqder ntwasel m3aha', 'ar', /@gmail/], ['حدثني عن Dispatch', 'ar', /طابور/], ['salam', 'ar', /سلام/],
];
test('the chatbot answers recruiter questions in the language asked', () => {
  for (const [q, lang, has] of CASES) { const a = answer(q); assert.ok(!a.unknown, q); assert.equal(a.lang, lang, q); assert.match(a.text, has, q); }
});

test('it finds each project by name, and follows up on it', () => {
  for (const p of PROJECTS) assert.deepEqual(answer(`Tell me about ${p.name}`).projects, [p.id]);
  const a = answer('is there a demo?', 'raft');
  assert.deepEqual(a.projects, ['raft']); assert.ok(a.links.some(([, u]) => u.includes('systems-visualized')));
});

test('it answers technology, evidence and follow-up questions from the project data', () => {
  assert.match(answer('Which projects use Python?').text, /Job Market.*Dispatch/);
  assert.match(answer('Which projects use Docker?').text, /Dispatch.*Sunflower/);
  assert.match(answer('Does she know Kafka?').text, /Sunflower/);
  assert.match(answer('Why should I hire Aya?').text, /140 jobs/);
  assert.match(answer('What was the accuracy of Hidden in Pixels?').text, /0\.953.*0\.788/);
  assert.match(answer('Any results for Chariot RL?').text, /No measured result/);
  assert.match(answer('is there proof it works?', 'raft').text, /150 random runs/);
  assert.match(answer('et la preuve ?', 'job-market', 'fr').text, /600/);
  assert.match(answer('What was hard about it?', 'dispatch').text, /attempt number/);
  assert.match(answer('Did she build it alone?', 'stego').text, /Two people.*GitHub page/);
  assert.match(answer('Did she build it alone?', 'dispatch').text, /GitHub page/);
  const f = answer('Et le code ?', 'yemma', 'fr'); assert.equal(f.lang, 'fr'); assert.match(f.text, /n’est pas public/);
  assert.equal(answer('Dispatch ?', null, 'fr').lang, 'fr');
  assert.ok(answer('Does she know AWS?').unknown);
});

test('it refuses questions that only share a word with a real answer', () => {
  for (const q of ['Who is the president of France?', 'Who won the world cup?', 'What is the best restaurant in Rabat?', 'What school did Einstein go to?', 'Can you help me hire a plumber?', 'Write me a poem about cats', 'What is the weather in health terms today?', 'What is the capital of Peru?', 'Is she married?', 'How old is she?', 'asdfgh']) assert.ok(answer(q).unknown, `${q} -> ${answer(q).text}`);
});

test('no phone number is published', () => {
  for (const f of ['index.html', 'js/main.js', 'js/projects.js', 'js/bot.js']) assert.doesNotMatch(readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'), /\+212|\b0[5-7](?:[ .-]?\d{2}){4}\b/);
});

test('the herald gives the honest result for the CNN', () => { const a = answer('How accurate is the CNN?'); assert.deepEqual(a.projects, ['stego']); assert.match(a.text, /beat every detector trained/); });

test('questions that were once unanswered or misread', () => {
  const Q = [['When does she graduate?', 'en', /2027/], ['Quand sera-t-elle diplômée ?', 'fr', /2027/], ['امتى غادي تخرج؟', 'ar', /2027/], ['Tell me about the internship at DCM', 'en', /Mender/], ['Tell me about the internship at OCP', 'en', /inventory/], ['Où a-t-elle fait son stage ?', 'fr', /DCM-AG.*OCP/], ['أين قامت آية بالتدريب؟', 'ar', /DCM-AG/], ['fin dart stage?', 'ar', /DCM-AG/],
    ['Is the internship paid?', 'en', /isn’t covered/], ['Est-ce que le stage est rémunéré ?', 'fr', /pas indiqué/], ['واش الستاج مخلص؟', 'ar', /ما كاينش/], ['wach stage mkhelles?', 'ar', /ما كاينش/], ['شنو صعيب ف Dispatch؟', 'ar', /المحاولة/], ['s3iba dispatch?', 'ar', /المحاولة/], ['شنو أصعب حاجة ف Dispatch؟', 'ar', /المحاولة/], ['chno sa3b f canvas', 'ar', /60/], ['Qu’est-ce qui était difficile dans Dispatch ?', 'fr', /tentative/],
    ['شنو النتيجة ديال Snip؟', 'ar', /1,975,266/], ['wach khdmat b docker?', 'ar', /Docker.*Dispatch/], ['واش خدمات ب Docker؟', 'ar', /Docker.*Dispatch/], ['Is the CV analyser hers?', 'en', /Job Market/], ['Does she want a permanent job?', 'en', /PFE/], ['Quels stages a-t-elle faits ?', 'fr', /DCM-AG/], ['Quels sont ses stages précédents ?', 'fr', /DCM-AG/], ['What databases does she use?', 'en', /PostgreSQL.*MySQL.*Redis/],
    ['علاش نوظف آية؟', 'ar', /140/], ['علاش نخدّم آية؟', 'ar', /140/], ['3lach nkheddem aya', 'ar', /140/], ['عطيني السيفي ديالها', 'ar', /السيفي/], ['هل لديها سيرة ذاتية؟', 'ar', /السيفي/], ['متى يمكنها البدء؟', 'ar', /البداية/], ['ما هي خبرتها المهنية؟', 'ar', /DCM-AG/], ['هل حصلت على جوائز؟', 'ar', /Yemma/], ['شنو هي أحسن مشروع؟', 'ar', /Dispatch/], ['chno hiya ahsan projet?', 'ar', /Dispatch/], ['chno homa les projets dyal AI', 'ar', /Cognee/],
    ['chhal dyal les projets', 'ar', /20/], ['ch7al mn projet 3ndha?', 'ar', /20/], ['shkun aya', 'ar', /طالبة/], ['9raya dyalha', 'ar', /ISMAGI/], ['bghit nhder m3a aya', 'ar', /@gmail/], ['wach nta robot?', 'ar', /ماشي موديل/], ['Quelle est sa prétention salariale ?', 'fr', /pas indiqué/], ['labas?', 'ar', /سلام/], ['mchat l hackathon?', 'ar', /Yemma/], ['فين كتقرا آية؟', 'ar', /ISMAGI/]];
  const wrong = Q.filter(([q, l, r]) => { const a = answer(q); return a.lang !== l || !r.test(a.text); }).map(([q]) => `${q} -> ${answer(q).lang} ${answer(q).text}`);
  assert.deepEqual(wrong, []);
  assert.match(answer('شنو النتائج؟', 'dispatch', 'ar').text, /140/); assert.match(answer('واش كاين الكود؟', 'yemma', 'ar').text, /ماشي عمومي/);
  for (const p of PROJECTS) assert.equal(!!p.proof, !!PROOF_AR[p.id], p.id);
});

test('questions that were once answered off topic', () => {
  for (const [q, r, last] of [['Did she use AI to write this code?', /isn’t covered/, 'shinobi'], ['What is her weakest skill?', /isn’t covered/], ['Tell me about the hardest bug she solved', /attempt number/, 'shinobi'], ['How accurate is the steganography model?', /0\.953/], ['What is a PFE?', /projet de fin/], ['Is she willing to relocate to France?', /anywhere else/], ['What did she personally build in Shinobi HR?', /exact part/], ['What was hard about Raft?', /1,500/], ['What was the hardest bug in Raft?', /1,500/], ['What is her best skill?', /Python/]]) assert.match(answer(q, last || null).text, r, q);
});
test('label classes that hide on phones are only used for header labels', () => { const m = readFileSync(new URL('../js/main.js', import.meta.url), 'utf8'); assert.doesNotMatch(m, /classList\.\w+\('(long|short)'/); });

test('questions a judge asked that went wrong', () => {
  const Q = [['Is Shinobi open source?', /Shinobi HR.*isn’t public/], ['Has she got experience with React?', /React isn’t mentioned/], ['Does she have AWS experience?', /AWS isn’t mentioned/], ['Any experience in finance?', /Bankruptcy Predictor/], ['Does she know anything about security?', /VibeAudit/], ['Any experience in banking?', /Banking isn’t mentioned/], ['Does she have cloud experience?', /Cloud isn’t mentioned/], ['Did she use AI to build this site?', /Claude/],
    ['Which projects have a live demo?', /Job Market Morocco.*Hidden in Pixels.*Systems, Visualized/], ['Which project uses reinforcement learning?', /Chariot/], ['Where is she based?', /Rabat/], ['Where does she live?', /Rabat/], ['Où habite-t-elle ?', /Rabat/], ['أين تعيش؟', /الرباط/], ['Elle maîtrise quels langages ?', /Python/], ['chno t3ref aya?', /Python/], ['شنو الخبرة ديالها؟', /DCM-AG/],
    ['ما هو بريدها الإلكتروني؟', /@gmail/], ['كيف أتواصل معها؟', /@gmail/], ['هل تبحث عن عمل؟', /PFE/], ['عن ماذا تبحث؟', /PFE/], ['Que fait Snip ?', /raccourcisseur/], ['Show me the code', /public code/], ['Montre-moi le code', /est public/], ['أرني الكود', /GitHub/]];
  assert.deepEqual(Q.filter(([q, r]) => !r.test(answer(q).text)).map(([q]) => `${q} -> ${answer(q).text}`), []);
});
test('answers link to what they talk about', () => {
  const links = (q, last) => answer(q, last).links.map(([, u]) => u).join(' ');
  assert.match(links('How can I contact her?'), /mailto:.*linkedin.*github/); assert.match(links('Can I see her CV?'), /mailto:/); assert.match(links('Show me the code for Raft'), /Aya04LA\/systems-visualized/); assert.match(links('Tell me about Dispatch'), /job-queue/); assert.match(links('Show me the code'), /github\.com\/Aya04LA/);
});
test('the plain page says the same as the projects', () => {
  const page = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const p of PROJECTS) { assert.ok(page.includes(p.name) && page.includes(told(p, 'en').line), p.id); for (const u of [p.repo, p.demo]) if (u) assert.ok(page.includes(`href="${u}"`), u); }
  assert.ok(page.includes(`mailto:${MAIL}`)); assert.doesNotMatch(page, /fonts\.g/);
});
