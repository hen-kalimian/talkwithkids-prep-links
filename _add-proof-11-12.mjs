// Hen 11.12.26: new phone testimonial (עדי יחיא, הכשרה) into the "עוד הודעות שקיבלתי" grid of the training pages, newest first.
// Whole screenshot, no crop. Backup of each file: <file>.backup-20261211-proof. usage: node _add-proof-11-12.mjs
import fs from 'node:fs';
const SRC = 'C:/Users/USER/Documents/Claude/דצמבר 2026/המלצות מהטלפון/rec-11-12-1.jpg';
const NAME = 'np-adi-yahia2.jpg';
const FILES = ['teach-new/p2.html', 'sale1-new/p2.html'];
const MARK = 'עוד הודעות שקיבלתי:</p><div class="grid g3 proofs">';
for (const rel of FILES) {
  if (!fs.existsSync(rel)) { console.log('missing', rel); continue; }
  const dir = rel.split('/')[0];
  let h = fs.readFileSync(rel, 'utf8');
  if (!h.includes(MARK)) { console.log('no proofs grid in', rel); continue; }
  if (h.includes(`img/${NAME}`)) { console.log('already there', rel); continue; }
  if (!fs.existsSync(rel + '.backup-20261211-proof')) fs.copyFileSync(rel, rel + '.backup-20261211-proof');
  fs.mkdirSync(`${dir}/img`, { recursive: true });
  if (!fs.existsSync(`${dir}/img/${NAME}`)) fs.copyFileSync(SRC, `${dir}/img/${NAME}`);
  h = h.replace(MARK, MARK + `<figure class="shot"><img src="img/${NAME}" alt="" loading="lazy"></figure>`);
  fs.writeFileSync(rel, h);
  console.log('added to', rel);
}
