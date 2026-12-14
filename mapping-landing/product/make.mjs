// product picture of the paid mapping: real screens + her own Canva art. run: node make.mjs
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url';
const HOME = os.homedir(), DIR = import.meta.dirname, IMG = path.join(DIR, '..', 'img');
const { chromium } = createRequire(path.join(HOME, '.config', 'agents-hub', 'brolls-agent', 'package.json'))('playwright-core');
const u = f => pathToFileURL(path.join(IMG, f)).href;
const fonts = fs.readFileSync(path.join(HOME, '.nlcai-dashboard', 'style', 'hen-fonts-embedded.css'), 'utf8');
const html = `<!doctype html><html><meta charset="utf-8"><style>${fonts}
*{margin:0;padding:0;box-sizing:border-box}body{width:1200px;height:1200px;overflow:hidden;position:relative;font-family:Rubik;background:linear-gradient(165deg,#FEF6F5 0%,#FDE1EA 55%,#FBC5D6 100%)}
.dot{position:absolute;border-radius:50%}
h1{position:absolute;top:62px;width:100%;text-align:center;font-weight:800;font-size:104px;color:#B8236B;line-height:1.1}
h2{position:absolute;top:196px;width:100%;text-align:center;font-weight:800;font-size:52px;color:#3A2225}
.tab{position:absolute;left:70px;top:314px;width:1060px;background:#fff;border-radius:52px;padding:28px;box-shadow:0 34px 60px rgba(184,35,107,.28);border:3px solid #FBC5D6}
.tab img{display:block;width:100%;aspect-ratio:1320/528;object-fit:cover;object-position:top;border-radius:28px}
.sheet{position:absolute;right:88px;top:756px;width:420px;background:#fff;border-radius:20px;padding:14px;transform:rotate(5deg);box-shadow:0 20px 40px rgba(184,35,107,.25);border:3px solid #BFE6D3}
.sheet img{display:block;width:100%}
.chest{position:absolute;left:104px;top:752px;width:380px;filter:drop-shadow(0 18px 20px rgba(184,35,107,.3))}
</style><body>
<div class="dot" style="width:190px;height:190px;background:#BFE6D3;left:-60px;top:-50px"></div>
<div class="dot" style="width:110px;height:110px;background:#BEDDF5;right:52px;top:262px"></div>
<div class="dot" style="width:240px;height:240px;background:#BFE6D3;right:-90px;bottom:-90px;opacity:.85"></div>
<div class="dot" style="width:70px;height:70px;background:#fff;left:86px;top:236px"></div>
<h1 dir="rtl">מיפוי דיגיטלי</h1><h2 dir="rtl">מוכנות לכיתה א'</h2>
<div class="tab"><img src="${u('journey.jpg')}"></div>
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
