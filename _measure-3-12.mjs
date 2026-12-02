// Full content height of each changed embed part at the live embed widths (980 desktop, 320 mobile), for the editor resize.
// Writes _newproofs/heights-3-12.json in the same format as heights.json ("<dir>/<part>D|M": {H}). usage: node _measure-1-12.mjs
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire('C:/Users/USER/.config/agents-hub/momclub-agent/package.json');
const { chromium } = require('playwright-core');
const PARTS = 'toddler-new/p1 toddler-new/p2 teach-new/p1 teach-new/p2 teach-new/p3 teach-new/p4 sale1-new/p1 sale1-new/p2 sale1-new/p3 course-new/p1 course-new/p2 course-new/p3 course-new/p4 course-new/p5 sale-new/s1 sale-new/s2 sale-new/s3 sale-new/s4 sale-new/s5 sale-new/s6 book-new/p1 book-new/p2 book-new/p3 vaad-new/p1 vaad-new/p2 vaad-new/p3'.split(' ');
const out = {};
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
try {
  const pg = await b.newPage();
  try {
    for (const [w, k] of [[980, 'D'], [320, 'M']]) {
      for (const p of PARTS) {
        await pg.setViewportSize({ width: w, height: 800 });
        await pg.goto('file:///C:/Users/USER/yy/pl/' + p + '.html', { waitUntil: 'load', timeout: 60000 }).catch(() => {});
        await pg.evaluate(() => document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager'));
        await pg.waitForFunction(() => [...document.images].every(i => i.complete), null, { timeout: 30000 }).catch(() => {});
        await pg.waitForTimeout(1500);
        const H = await pg.evaluate(() => Math.max(document.documentElement.scrollHeight, document.body.scrollHeight));
        out[p + k] = { H, bad: 0 };
        console.log(k, p, H);
      }
    }
  } finally { await pg.close(); }
} finally { await b.close(); }
fs.writeFileSync('_newproofs/heights-3-12.json', JSON.stringify(out, null, 1));
