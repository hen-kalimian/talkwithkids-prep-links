import { createRequire } from 'node:module';
const require = createRequire('C:/Users/USER/yy/wixauth/package.json');
const { chromium } = require('playwright-core');
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
for (const w of [1366, 390]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  await p.goto(process.argv[2], { waitUntil: 'load', timeout: 60000 });
  await p.waitForTimeout(5000);
  const read = () => p.evaluate(() => [...document.querySelectorAll('.set.on iframe')].map(f => [f.offsetHeight, f.contentDocument.body.scrollHeight]));
  console.log(w, 'after', JSON.stringify(await read()));
  await p.click('#b0'); await p.waitForTimeout(4000);
  console.log(w, 'before', JSON.stringify(await read()));
  await p.click('#b1'); await p.waitForTimeout(1500);
  await p.screenshot({ path: process.argv[3] + `/live${w}.png` });
  await p.close();
}
console.log('done'); process.exit(0);
