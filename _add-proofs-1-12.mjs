// Hen 1.12.26: the testimonials she sent from the phone box (19.11-1.12) go into the "עוד הודעות שקיבלתי" grid of the matching pages,
// newest first. Whole screenshots, no crop. Backup of each file: <file>.backup-20261201-proofs. usage: node _add-proofs-1-12.mjs
import fs from 'node:fs';
const SRC = 'C:/Users/USER/Documents/Claude/דצמבר 2026/המלצות מהטלפון 1.12/';
const SETS = {
  training: { imgs: [['rec-19-11-1.jpg', 'np-edan.jpg'], ['rec-27-11-1.jpg', 'np-lital.jpg']], files: ['teach-new/p2.html', 'sale1-new/p2.html'] },
  book: { imgs: [['book-eliraz-1.jpg', 'np-eliraz.jpg'], ['book-stav-1.jpg', 'np-stav.jpg']], files: ['book-new/p2.html', 'vaad-new/p2.html'] },
  prep: { imgs: [['rec-23-11-1.jpg', 'np-numbers.jpg']], files: ['course-new/p2.html', 'sale-new/s2.html', 'course-new/index.html', 'sale-new/index.html'] },
};
const MARK = 'עוד הודעות שקיבלתי:</p><div class="grid g3 proofs">';
for (const [k, s] of Object.entries(SETS)) for (const rel of s.files) {
  if (!fs.existsSync(rel)) { console.log('missing', rel); continue; }
  const dir = rel.split('/')[0];
  let h = fs.readFileSync(rel, 'utf8');
  if (!h.includes(MARK)) { console.log('no proofs grid in', rel); continue; }
  const add = s.imgs.filter(([, n]) => !h.includes(`img/${n}`));
  if (!add.length) { console.log('already there', rel); continue; }
  if (!fs.existsSync(rel + '.backup-20261201-proofs')) fs.copyFileSync(rel, rel + '.backup-20261201-proofs');
  for (const [src, n] of add) { fs.mkdirSync(`${dir}/img`, { recursive: true }); if (!fs.existsSync(`${dir}/img/${n}`)) fs.copyFileSync(SRC + src, `${dir}/img/${n}`); }
  h = h.replace(MARK, MARK + add.map(([, n]) => `<figure class="shot"><img src="img/${n}" alt="" loading="lazy"></figure>`).join(''));
  fs.writeFileSync(rel, h);
  console.log('added', add.length, 'to', rel);
}
