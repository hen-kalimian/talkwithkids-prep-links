import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
const require = createRequire('C:/Users/USER/yy/wixauth/package.json');
const { chromium } = require('playwright-core');
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const out = process.argv[2], base = process.argv[3];
for (const [tag, w, ua] of [['pc', 1366], ['ph', 390, 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148']]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 }, ...(ua ? { userAgent: ua, isMobile: true } : {}) });
  for (const n of [1, 2, 3, 4]) {
    await p.goto(base + `clean-p${n}.html`, { waitUntil: 'load' });
    await p.evaluate(async () => { document.querySelectorAll('img').forEach(i => i.loading = 'eager'); document.querySelectorAll('.rv').forEach(e => e.classList.add('in')); await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))); });
    await p.screenshot({ path: `${out}/${tag}${n}.png`, fullPage: true });
    console.log(tag, n, JSON.stringify(await p.evaluate(() => ({ h: document.body.scrollHeight, over: document.documentElement.scrollWidth - innerWidth, broken: [...document.images].filter(i => !i.naturalWidth).length }))));
  }
  await p.close();
}
await b.close();
