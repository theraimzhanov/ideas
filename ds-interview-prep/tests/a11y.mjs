// Accessibility check: axe-core on every screen, light + dark, desktop + phone, plus horizontal overflow.
// Run: npm run serve (in another terminal), then npm run a11y. Prints nothing when clean.
import { createRequire } from 'module'; const require = createRequire('/tmp/x.js');
import fs from 'fs';
const { chromium } = require('playwright');
const axe = fs.readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const BASE = process.env.BASE || 'http://localhost:8080/';
const routes = ['#/today','#/bank/all','#/bank/sql','#/q/stats-pvalue','#/q/ai-window-frame','#/cards/all','#/mock','#/mock/phone-screen','#/sql/sql-t-countries','#/python/py-t-mean-ci','#/plan','#/stories','#/trends','#/settings'];
const b = await chromium.launch();
const out = {};
for (const scheme of ['light','dark']) {
  for (const vp of [{width:1200,height:900,n:'desk'},{width:390,height:844,n:'mobile'}]) {
    const ctx = await b.newContext({ viewport: vp, colorScheme: scheme });
    const p = await ctx.newPage(); const errs=[]; p.on('pageerror', e=>errs.push(e.message));
    for (const r of routes) {
      await p.goto(BASE + r); await p.waitForTimeout(700);
      const sw = await p.evaluate(() => document.documentElement.scrollWidth);
      await p.addScriptTag({ content: axe });
      const res = await p.evaluate(async () => { const r = await axe.run(document, { resultTypes: ['violations'] }); return r.violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length, ex: v.nodes.slice(0,2).map(x => x.target.join(' ') + ' | ' + (x.failureSummary||'').split('\n')[1]) })); });
      for (const v of res) { const k = `${v.id} [${v.impact}]`; (out[k] ||= new Set()).add(`${scheme}/${vp.n} ${r} x${v.n} :: ${v.ex.join(' ;; ')}`); }
      if (sw > vp.width) (out['OVERFLOW'] ||= new Set()).add(`${scheme}/${vp.n} ${r} scrollWidth=${sw}`);
      if (errs.length) (out['JSERR'] ||= new Set()).add(`${r} ${errs.splice(0).join('|')}`);
    }
    await ctx.close();
  }
}
for (const [k, s] of Object.entries(out)) { console.log('## ' + k + ' (' + s.size + ')'); [...s].slice(0, 6).forEach(x => console.log('  ' + x.slice(0, 300))); }
await b.close();
if (Object.keys(out).length) process.exitCode = 1; else console.log('a11y: no violations');
