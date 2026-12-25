// קטע "הצצה" בדפי ההכשרה: מוקאפ, דוגמאות משחקים, חוברות חדשות ועוד בונוסים (חן, 25.12.26)
// node _peek-25-12.mjs           -> טיוטה: <דף>/preview-p2.html
// node _peek-25-12.mjs --live    -> רק אחרי אישור של חן: p2.html (עם גיבוי), ואז a11y apply.py
import fs from 'fs';
const LIVE = process.argv.includes('--live');
const rep = (s, a, b, w) => { if (s.split(a).length !== 2) throw new Error('לא נמצא פעם אחת: ' + w); return s.replace(a, () => b); };
const css = `<style id="peekcss">#peek .pkt{max-width:760px;margin:16px auto 0}#peek .pkt img{width:100%;height:auto;display:block;border-radius:20px}#peek h3{text-align:center;margin:28px 0 14px}#peek .pk{display:grid;gap:18px}#peek .pkg{grid-template-columns:repeat(3,1fr)}#peek .pkb{grid-template-columns:repeat(4,1fr)}#peek figure{margin:0}#peek .pk img{width:100%;height:auto;display:block;border-radius:12px;box-shadow:0 4px 14px rgba(58,34,37,.14)}#peek figcaption{font-size:17px;font-weight:600;color:#3A2225;text-align:center;padding:8px 2px 0;line-height:1.35}#peek .icrows{margin-top:0;gap:0}#peek .icrow{padding:10px 0!important}#peek .icrow p{margin:0!important}#peek .icrow .ico{margin:0!important}@media(max-width:700px){#peek .pkg,#peek .pkb{grid-template-columns:repeat(2,1fr);gap:16px 12px}#peek figcaption{font-size:16px}}</style>`;
for (const d of ['teach-new', 'sale1-new']) {
  const I = d === 'teach-new' ? 'img/peek/' : '../teach-new/img/peek/';
  const fig = (f, alt, cap, w, h) => `<figure><img src="${I}${f}.jpg" width="${w}" height="${h}" loading="lazy" alt="${alt}">${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
  const G = [['trace', 'משחק כתיבה באצבע: עוקבים אחרי הקו של האות מ', 'כתיבת אות באצבע'], ['drive', 'משחק: ניידת נוסעת על כביש של אותיות א עד לתחנה', 'מסלול האותיות'], ['catch', 'משחק: ילדה אוספת פרחים עם האות א', 'איסוף אותיות'], ['apples', 'משחק: מוצאים את הפרפר שיש עליו שלושה תפוחים', 'כמה תפוחים?'], ['mole', 'משחק חידות מתחת למים: אוכלים אותו בקיץ, הוא קר ומתוק. מי זה?', 'חידות והגדרות'], ['plane', 'משחק: מטוס אוסף בלונים עם הברות בחולם', 'מטוס הניקוד']];
  const B = [['b1', 'שער החוברת אותיות בקלות', 'אותיות בקלות', 645, 912], ['b2', 'שער החוברת מספרים בקלות', 'מספרים בקלות', 645, 912], ['b3', 'שער החוברת מודעות פונולוגית ושפה בקלות', 'מודעות פונולוגית ושפה', 645, 912], ['b4', 'שער החוברת קוראים ומבינים בקלות', 'קוראים ומבינים בקלות', 645, 912], ['b5', 'עמוד מהחוברת: האותיות א עד ד עם ציורים תומכי זיכרון', ''], ['b6', 'עמוד מהחוברת: כמה יש? סופרים ומקיפים את הספרה', ''], ['b7', 'עמוד מהחוברת: מה אמר הרובוט? מחברים צלילים למילה', ''], ['b8', 'עמוד מהחוברת: קטע קריאה קצר עם שאלות הבנה', '']];
  const R = [['target', 'כלי דיגיטלי למעקב אחרי ההתקדמות של כל ילד, עם כרטיס שאפשר להדפיס'], ['cards', 'לוחות משחק להדפסה לתרגול אותיות, שפה וצלילים'], ['chat', 'כרטיסיות להורים, כדי שיידעו מה הילדים למדו היום בשיעור'], ['folder', 'הסכם להורים ותסריט לשיחת מכירה, מוכנים לעריכה'], ['booklet', 'חוברות פעילות להדפסה לחגים, וחוברות נוספות שמצטרפות לאורך השנה']];
  const sec = `<section class="band white" id="peek"><div class="wrap"><div class="center"><h2>הצצה למה שמחכה לך ולתלמידים שלך</h2><p>הכול כבר מוכן. הילדים משחקים בטאבלט או עובדים בחוברת, ואת פנויה להיות איתם.</p></div><div class="pkt"><img src="${I}teacher.jpg" width="1600" height="1066" alt="תמונת המחשה: מורה יושבת עם ילדה וילד ליד שולחן, ולכל אחד מהם טאבלט עם משחק מהתוכנית"></div>
<h3>דוגמאות מתוך מעל 500 משחקים ופעילויות דיגיטליות:</h3><div class="pk pkg">${G.map(x => fig(...x, 960, 640)).join('')}</div>
<h3>דוגמאות מהחוברות החדשות להדפסה, בצבע ובשחור לבן:</h3><div class="pk pkb">${B.map(([f, a, c]) => fig(f, a, c, 645, 912)).join('')}</div>
<h3>ועוד בונוסים שמחכים לך בפנים:</h3><div class="icrows">${R.map(([i, t]) => `<div class="icrow"><img class="ico" src="img/art/${i}.png" alt=""><p>${t}</p></div>`).join('')}</div></div></section>`;
  let h = fs.readFileSync(d + '/p2.html', 'utf8'); if (h.includes('id="peek"')) throw new Error('כבר קיים ' + d);
  h = rep(h, '</head>', css + '</head>', 'head');
  // מיד אחרי קטע הבונוסים
  const i = h.indexOf('<section class="band sky bonbg">'); const j = h.indexOf('</section>', i) + 10; if (i < 0) throw new Error('bonbg');
  h = h.slice(0, j) + sec + h.slice(j);
  h = rep(h, '<h3>חוברות עבודה להדפסה</h3><p>חוברות עבודה לתלמידים לכל נושא בגרסה להדפסה כך שלא תצטרכי להכין שום דבר מראש.</p>', '<h3>חוברות עבודה להדפסה</h3><p>חוברות עבודה לתלמידים לכל נושא: אותיות, מספרים, מודעות פונולוגית ושפה, קריאה והבנת הנקרא. הכול בגרסה להדפסה, כך שלא תצטרכי להכין שום דבר מראש.</p>', 'בונוס 2');
  if (!LIVE) h = rep(h, "<head>", "<head><meta name=\"robots\" content=\"noindex\">", "noindex"); if (LIVE) { fs.copyFileSync(d + '/p2.html', d + '/p2.html.backup-20261225-peek'); fs.writeFileSync(d + '/p2.html', h); } else fs.writeFileSync(d + '/preview-p2.html', h);
  console.log(d, h.length);
}
