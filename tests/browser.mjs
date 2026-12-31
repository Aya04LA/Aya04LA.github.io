// Opens the real page in Chromium, whole and with parts of it broken. Run: npm run test:browser (needs Playwright).
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const PORT = 8147, HOME = `http://localhost:${PORT}/`;
const server = spawn(process.execPath, ['serve.mjs'], { env: { ...process.env, PORT }, stdio: 'inherit' });
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });

/** A fresh visitor. `errors` collects uncaught errors, `outside` every request to another site. */
async function visit(path, { before, ready = 'body:not(.changing)', ...options } = {}) {
  const context = await browser.newContext({ viewport: { width: 1000, height: 700 }, reducedMotion: 'reduce', ...options }), page = await context.newPage(), errors = [], outside = [];
  page.on('pageerror', (e) => errors.push(e.message)); page.on('request', (r) => { if (!r.url().startsWith(HOME) && !/^(data|blob):/.test(r.url())) outside.push(r.url()); });
  await before?.(page); await page.goto(HOME + path); if (ready) await page.waitForSelector(ready, { timeout: 40000 });
  return { page, errors, outside, done: () => context.close() };
}
const seen = (page, selector) => page.$eval(selector, (e) => Number(getComputedStyle(e).opacity));
const still = (page) => page.waitForFunction(() => getComputedStyle(document.getElementById('tale')).opacity === '1'); // faded in
const plainIsShown = async (page) => { await page.waitForSelector('.failed #plain'); await still(page); await page.click('#plain a[href^="mailto:"]', { trial: true, timeout: 5000 }); assert.ok(await page.locator('#plain >> text=Dispatch').isVisible()); };

const TESTS = {
  async 'the tapestry opens in every language, on the scene asked for, and asks nothing of other sites'() {
    await Promise.all([['', 'start', 'Aya Laajoul'], ['?lang=fr#raft', 'raft', 'Un consensus'], ['?lang=ar#sunflower', 'sunflower', 'مستشعرات']].map(async ([path, id, text]) => {
      const { page, errors, outside, done } = await visit(path); await page.waitForFunction((s) => Number(getComputedStyle(document.getElementById(s)).opacity) > 0.9, id);
      assert.ok((await page.textContent(`#${id}`)).includes(text)); assert.equal(await page.locator('#tale > section').count(), 26); assert.equal(await page.locator('#end .mail').getAttribute('href'), 'mailto:laajoulaya@gmail.com');
      assert.deepEqual(errors, []); assert.deepEqual(outside, []); await done();
    }));
  },
  async 'without WebGL every project can still be read'() {
    const { page, errors, done } = await visit('', { before: (p) => p.addInitScript(() => { const get = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (kind, ...rest) { return kind === 'webgl2' ? null : get.call(this, kind, ...rest); }; }), ready: '.flat' });
    await still(page); for (const id of ['start', 'job-market', 'end']) assert.equal(await seen(page, `#${id}`), 1, id);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no sideways overflow'); await page.click('.pick a', { timeout: 5000 }); assert.ok(await page.locator('#job-market h2').isVisible()); assert.deepEqual(errors, []); await done();
  },
  async 'a missing or broken file leaves the plain page, not an empty one'() {
    await Promise.all([['js/music.js', { status: 404 }], ['js/main.js', { status: 404 }], ['js/main.js', { contentType: 'text/javascript', body: 'this is not JavaScript' }]].map(async ([file, answer]) => { const { page, done } = await visit('', { before: (p) => p.route(`**/${file}`, (r) => r.fulfill(answer)), ready: null }); await plainIsShown(page); await done(); }));
  },
  async 'without JavaScript the plain page shows'() {
    const { page, done } = await visit('', { javaScriptEnabled: false, ready: null }); await page.click('#plain a[href^="mailto:"]', { trial: true, timeout: 5000 }); await done();
  },
  async 'a graphics card that keeps failing ends on the page without the cloth'() {
    const { page, done } = await visit('', { before: (p) => p.addInitScript(() => { const get = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (kind, ...rest) { const gl = get.call(this, kind, ...rest); if (kind === 'webgl2') setTimeout(() => gl.getExtension('WEBGL_lose_context').loseContext(), 200); return gl; }; }), ready: null });
    await page.waitForSelector('.flat', { timeout: 40000 }); assert.equal(await seen(page, '#job-market'), 1); await done();
  },
  async 'Back returns from a project to the hall, and from the hall to the story'() {
    const { page, errors, done } = await visit(''); const shown = (id) => page.waitForFunction((s) => Number(getComputedStyle(document.getElementById(s)).opacity) > 0.9 && document.getElementById('hall').hidden, id);
    await page.click('#whole'); await page.click('#banners a[href="#canvas"]'); await shown('canvas'); assert.match(page.url(), /#canvas$/);
    await page.goBack(); await page.waitForSelector('#hall:not([hidden])'); await page.goBack(); await shown('start');
    await page.click('.pick a[href="#raft"]'); await shown('raft'); await page.goBack(); await shown('start'); assert.deepEqual(errors, []); await done();
  },
  async 'pressing Back just as the address is about to be updated still goes back'() {
    const { page, errors, done } = await visit(''); await page.waitForTimeout(600);
    for (const busy of [600, 0, 600, 200]) { // the timer runs before the browser goes back, or just after
      // The page writes the address 0.4 s after it reaches a picture. Press Back, then keep it busy around that moment.
      await page.evaluate(async (busy) => {
        const at = (id) => Number(getComputedStyle(document.getElementById(id)).opacity) > 0.9, turn = () => new Promise((r) => setTimeout(r, 1));
        document.querySelector('.pick a[href="#raft"]').click(); while (!at('raft')) await turn();
        history.back(); const t = performance.now(); while (performance.now() - t < busy);
      }, busy);
      await page.waitForFunction(() => !location.hash && Number(getComputedStyle(document.getElementById('start')).opacity) > 0.9, null, { timeout: 15000 });
    }
    assert.deepEqual(errors, []); await done();
  },
  async 'the herald answers, with links'() {
    const { page, errors, done } = await visit('#ask'); await page.fill('#q', 'How can I contact her?'); await page.press('#q', 'Enter'); assert.equal(await page.locator('#log a[href^="mailto:"]').count(), 1); assert.deepEqual(errors, []); await done();
  },
};

let failed = 0;
await Promise.all(Object.entries(TESTS).map(async ([name, run]) => { try { await run(); console.log(`ok: ${name}`); } catch (e) { failed++; console.log(`FAILED: ${name}\n${e.stack}`); } }));
await browser.close(); server.kill(); process.exit(failed ? 1 : 0);
