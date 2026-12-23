// Hen 24.12.26: two new training-box testimonials from the phone ("הילד שאני עובדת איתו" + "יעל מעטוף הכשרה 5")
// go into the "עוד הודעות שקיבלתי" grid of the training pages, newest first. Whole screenshot, no crop.
// Backup of each file: <file>.backup-20261224-proofs. usage: node _add-proofs-24-12.mjs
import fs from 'node:fs';
const SRC = 'C:/Users/USER/Documents/Claude/דצמבר 2026/המלצות מהטלפון/';
const SETS = {
  teach: { imgs: [['rec-ff2702d7-1.jpg', 'np-ff2702d7.jpg'], ['rec-4ee45586-1.jpg', 'np-4ee45586.jpg']], files: ['teach-new/p2.html', 'sale1-new/p2.html'] },
};
const MARK = 'עוד הודעות שקיבלתי:</p><div class="grid g3 proofs">';
for (const [k, s] of Object.entries(SETS)) for (const rel of s.files) {
  if (!fs.existsSync(rel)) { console.log('missing', rel); continue; }
  const dir = rel.split('/')[0];
  let h = fs.readFileSync(rel, 'utf8');
  if (!h.includes(MARK)) { console.log('no proofs grid in', rel); continue; }
  const add = s.imgs.filter(([, n]) => !h.includes(`img/${n}`));
  if (!add.length) { console.log('already there', rel); continue; }
  if (!fs.existsSync(rel + '.backup-20261224-proofs')) fs.copyFileSync(rel, rel + '.backup-20261224-proofs');
  for (const [src, n] of add) { fs.mkdirSync(`${dir}/img`, { recursive: true }); if (!fs.existsSync(`${dir}/img/${n}`)) fs.copyFileSync(SRC + src, `${dir}/img/${n}`); }
  h = h.replace(MARK, MARK + add.map(([, n]) => `<figure class="shot"><img src="img/${n}" alt="" loading="lazy"></figure>`).join(''));
  fs.writeFileSync(rel, h);
  console.log('added', add.length, 'to', rel);
}
