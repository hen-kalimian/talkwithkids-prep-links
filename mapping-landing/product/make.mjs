// product picture of the paid mapping (no title): treasure chest, code, report form. run: node make.mjs
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url';
const HOME = os.homedir(), DIR = import.meta.dirname, IMG = path.join(DIR, '..', 'img');
const { chromium } = createRequire(path.join(HOME, '.config', 'agents-hub', 'brolls-agent', 'package.json'))('playwright-core');
const u = f => pathToFileURL(path.join(IMG, f)).href;
const fonts = fs.readFileSync(path.join(HOME, '.nlcai-dashboard', 'style', 'hen-fonts-embedded.css'), 'utf8');
const html = `<!doctype html><html><meta charset="utf-8"><style>${fonts}
*{margin:0;padding:0;box-sizing:border-box}body{width:1200px;height:1200px;overflow:hidden;position:relative;font-family:Rubik;background:linear-gradient(165deg,#FEF6F5 0%,#FDE1EA 55%,#FBC5D6 100%)}
.dot{position:absolute;border-radius:50%}
.code{position:absolute;top:78px;width:100%;display:flex;justify-content:center;gap:30px;direction:ltr}
.code b{width:150px;height:172px;display:grid;place-items:center;border-radius:38px;background:#fff;border:6px solid #FBC5D6;box-shadow:0 18px 30px rgba(184,35,107,.22);font-weight:800;font-size:104px;color:#B8236B}
.sheet{position:absolute;right:66px;top:318px;width:720px;background:#fff;border-radius:30px;padding:20px;transform:rotate(4deg);box-shadow:0 34px 60px rgba(184,35,107,.28);border:4px solid #BFE6D3}
.sheet img{display:block;width:100%;aspect-ratio:1200/1100;object-fit:cover;object-position:top}
.chest{position:absolute;left:40px;bottom:38px;width:560px;filter:drop-shadow(0 24px 26px rgba(184,35,107,.34))}
</style><body>
<div class="dot" style="width:190px;height:190px;background:#BFE6D3;left:-60px;top:-50px"></div>
<div class="dot" style="width:110px;height:110px;background:#BEDDF5;right:52px;top:262px"></div>
<div class="dot" style="width:240px;height:240px;background:#BFE6D3;right:-90px;bottom:-90px;opacity:.85"></div>
<div class="dot" style="width:70px;height:70px;background:#fff;left:86px;top:236px"></div>
<div class="code"><b>2</b><b>4</b><b>8</b><b>1</b><b>6</b></div>
<div class="sheet"><img src="${u('report.jpg')}"></div>
<img class="chest" src="${u('chest-open.png')}">
</body></html>`;
const page_html = path.join(DIR, 'product.html'); fs.writeFileSync(page_html, html);
const b = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const p = await b.newPage({ viewport: { width: 1200, height: 1200 } });
  await p.goto(pathToFileURL(page_html).href, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(IMG, 'product.jpg'), type: 'jpeg', quality: 92 });
} finally { await b.close(); }
console.log('ok');
