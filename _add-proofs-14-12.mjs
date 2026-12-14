// Hen 14.12.26: three new testimonials from the phone box go into the "עוד הודעות שקיבלתי" grid of the training pages,
// newest first. Whole screenshots, no crop. Backup of each file: <file>.backup-20261214-proofs. usage: node _add-proofs-14-12.mjs
import fs from 'node:fs';
const SRC = 'C:/Users/USER/Documents/Claude/דצמבר 2026/המלצות מהטלפון 14.12/';
const SETS = {
  training: { imgs: [['rec-a-1.jpg', 'np-liav.jpg'], ['rec-b-1.jpg', 'np-lotan.jpg'], ['rec-c-1.jpg', 'np-naama2.jpg']], files: ['teach-new/p2.html', 'sale1-new/p2.html'] },
};
const MARK = 'עוד הודעות שקיבלתי:</p><div class="grid g3 proofs">';
for (const [k, s] of Object.entries(SETS)) for (const rel of s.files) {
  if (!fs.existsSync(rel)) { console.log('missing', rel); continue; }
  const dir = rel.split('/')[0];
  let h = fs.readFileSync(rel, 'utf8');
  if (!h.includes(MARK)) { console.log('no proofs grid in', rel); continue; }
  const add = s.imgs.filter(([, n]) => !h.includes(`img/${n}`));
  if (!add.length) { console.log('already there', rel); continue; }
  if (!fs.existsSync(rel + '.backup-20261214-proofs')) fs.copyFileSync(rel, rel + '.backup-20261214-proofs');
  for (const [src, n] of add) { fs.mkdirSync(`${dir}/img`, { recursive: true }); if (!fs.existsSync(`${dir}/img/${n}`)) fs.copyFileSync(SRC + src, `${dir}/img/${n}`); }
  h = h.replace(MARK, MARK + add.map(([, n]) => `<figure class="shot"><img src="img/${n}" alt="" loading="lazy"></figure>`).join(''));
  fs.writeFileSync(rel, h);
  console.log('added', add.length, 'to', rel);
}
