// all embedded landing parts at the live embed widths (980 / 320), for the editor resize. usage: node _measure-13-12.mjs
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire('C:/Users/USER/yy/wixauth/package.json');
const { chromium } = require('playwright-core');
const DIRS = process.argv[2] ? process.argv[2].split(',') : ['teach-new', 'sale1-new', 'course-new', 'sale-new', 'book-new', 'vaad-new', 'toddler-new'];
const F = '_newproofs/heights-13-12.json';
const out = process.argv[2] && fs.existsSync(F) ? JSON.parse(fs.readFileSync(F, 'utf8')) : {};
const b = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const pg = await b.newPage();
  for (const [w, k] of [[980, 'D'], [320, 'M']]) for (const d of DIRS) for (const n of fs.readdirSync(d).filter((x) => /^[ps]\d\.html$/.test(x)).sort()) {
    await pg.setViewportSize({ width: w, height: 40 });
    await pg.goto('file:///C:/Users/USER/yy/pl/' + d + '/' + n, { waitUntil: 'load', timeout: 60000 }).catch(() => {});
    await pg.evaluate(() => document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager')));
    await pg.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 30000 }).catch(() => {});
    await pg.waitForTimeout(1500);
    const r = await pg.evaluate(() => ({ H: Math.max(document.documentElement.scrollHeight, document.body.scrollHeight), over: document.documentElement.scrollWidth - innerWidth, bad: [...document.images].filter((i) => !i.naturalWidth).length }));
    out[d + '/' + n.replace('.html', '') + k] = r;
    console.log(k, d, n, r.H, r.over > 1 ? 'OVER ' + r.over : '', r.bad ? 'BADIMG ' + r.bad : '');
  }
} finally { await b.close(); }
fs.writeFileSync('_newproofs/heights-13-12.json', JSON.stringify(out, null, 1));
