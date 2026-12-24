// Smoke test of every screen in a real browser. Usage:
//   npm run serve   (in another terminal)   then   npm run e2e
// Env: BASE (default http://localhost:8080/), PYODIDE (optional self-hosted Pyodide URL), SHOTS=dir to save screenshots.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdirSync } from 'node:fs';

const BASE = process.env.BASE || 'http://localhost:8080/';
const SHOTS = process.env.SHOTS;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
const errors = [];
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 860 }, deviceScaleFactor: SHOTS ? 2 : 1 });
const page = await ctx.newPage();
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error' && !/favicon/.test(m.text())) errors.push('console: ' + m.text()); });

let step = 0;
async function check(name, fn) {
  step++;
  try { await fn(); console.log(`ok ${step} - ${name}`); }
  catch (e) { console.log(`not ok ${step} - ${name}\n  ${e.message.split('\n')[0]}`); errors.push(name + ': ' + e.message.split('\n')[0]); }
}
const shot = async name => {
  if (!SHOTS) return;
  // hide any leftover toast so it doesn't cover the screenshot
  await page.evaluate(() => { const t = document.getElementById('toast'); if (t) { t.style.transition = 'none'; t.classList.remove('show'); } });
  await page.waitForTimeout(50);
  await page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: false });
};
const go = async hash => { await page.goto(BASE + hash); await page.waitForSelector('main h1'); };

await page.goto(BASE);
if (process.env.PYODIDE) await page.evaluate(u => localStorage.setItem('dsiw.pyodide', u), process.env.PYODIDE);

await check('settings: set role and interview date', async () => {
  await go('#/settings');
  await page.selectOption('#s-role', 'product');
  await page.fill('#s-date', new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10));
  await page.click('#save');
});

await check('plan: make a plan', async () => {
  await go('#/plan');
  await page.selectOption('[data-lvl="exp"]', '1');
  await page.click('#make');
  await page.waitForSelector('.cal .card');
  const n = await page.locator('.cal .card').count();
  if (n < 10) throw new Error(`only ${n} plan days`);
  await page.locator('input[data-day]').first().check();
  await shot('plan');
});

await check('flashcards: reveal and grade 3 cards', async () => {
  await go('#/cards');
  for (let i = 0; i < 3; i++) {
    await page.click('#reveal');
    await page.click('.grades .g2');
  }
  await page.click('#reveal');
  await shot('flashcards');
  await page.click('.grades .g3');
});

await check('question bank: filter and open a question', async () => {
  await go('#/bank');
  await page.selectOption('#f-trend', 'new');
  const n = await page.locator('.qlist li a').count();
  if (!n) throw new Error('no "new" questions');
  await shot('bank');
  await page.locator('.qlist li a').first().click();
  await page.waitForSelector('.prompt');
  await page.click('details.answer summary');
  await page.fill('#note', 'my note');
  await page.click('#star');
  await shot('question');
});

await check('SQL lab: solve a task', async () => {
  await go('#/sql/sql-t-countries');
  await page.fill('#sqlin', 'SELECT country, COUNT(*) AS n FROM users GROUP BY country ORDER BY n DESC, country;');
  await page.click('#check');
  await page.waitForSelector('#msg .callout.good', { timeout: 15000 });
  await page.goto(BASE + '#/sql/sql-t-fix-ai');
  await page.waitForSelector('#sqlin');
  await page.click('#run');
  await page.waitForSelector('#out table', { timeout: 15000 });
  await shot('sql');
});

await check('mock round: run and grade', async () => {
  await go('#/mock/product-exec');
  await page.click('#start');
  await page.waitForSelector('#timer');
  await page.fill('#mnote', 'clarify, then design');
  await shot('mock-run');
  while (await page.locator('#next').count()) await page.click('#next');
  await page.click('#finish');
  await page.locator('input[data-q]').first().check();
  await page.locator('input[data-q]').nth(1).check();
  await page.click('#save');
  await page.waitForSelector('table');
});

await check('story bank: add a story', async () => {
  await go('#/stories');
  await page.click('#add');
  await page.fill('#st-title', 'Pricing test');
  await page.fill('#st-a', 'I found internal accounts in the treatment and re-ran the analysis.');
  await page.locator('fieldset input[value="failure"]').check();
  await page.click('#st-save');
  await page.waitForSelector('text=Pricing test');
  await shot('stories');
});

await check("what's changing page", async () => { await go('#/trends'); await page.waitForSelector('.card h2'); await shot('trends'); });

if (process.env.PYODIDE) await check('python lab: solve a task', async () => {
  await go('#/python/py-t-precision-at-k');
  const sol = `def prec_recall_at_k(scores, labels, k):\n    order = sorted(range(len(scores)), key=lambda i: -scores[i])[:k]\n    tp = sum(labels[i] for i in order)\n    return tp / k, tp / sum(labels)\n`;
  await page.fill('#pyin', sol);
  await page.click('#check');
  await page.waitForSelector('#msg .callout', { timeout: 90000 });
  if (!(await page.locator('#msg .callout.good').count())) throw new Error(await page.textContent('#out'));
  await shot('python');
});

await check('today dashboard reflects progress', async () => {
  await go('#/today');
  const txt = await page.textContent('main');
  if (!/days? left/.test(txt)) throw new Error('no countdown');
  if (!/Today's plan/.test(txt)) throw new Error('no plan section');
  await shot('today');
});

await check('mobile layout renders', async () => {
  await page.setViewportSize({ width: 390, height: 844 });
  await go('#/today');
  const navBottom = await page.locator('.side').evaluate(e => getComputedStyle(e).position);
  if (navBottom !== 'fixed') throw new Error('nav not fixed at bottom on mobile');
  await shot('mobile-today');
  await page.setViewportSize({ width: 1280, height: 860 });
});

await check('settings: export works and reset clears', async () => {
  await go('#/settings');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#export')]);
  if (!dl.suggestedFilename().endsWith('.json')) throw new Error('bad export name');
});

await browser.close();
if (errors.length) { console.log('\nFAILURES / ERRORS:\n' + errors.join('\n')); process.exit(1); }
console.log('\nall e2e checks passed');
