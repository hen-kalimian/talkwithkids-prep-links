// שימוש: node set-part.mjs <מספר פרק 1-8> <קישור וימאו>  (מקבל גם קישור עם מזהה פרטי h=...)
// חשוב: בוימאו בהגדרות הסרטון לכבות "אפשר הורדה", ולהגביל הטמעה לכתובת hen-kalimian.github.io (שם הדף יושב! /piramid רק מעביר אליו). בלי זה מופיע Because of its privacy settings. אחרי העלאה לבדוק בדף החי שהסרטון מתנגן ושהמהירות משתנה.
import fs from 'fs';
const n = process.argv[2], link = process.argv[3] || '';
if (!/^[1-8]$/.test(n || '')) { console.log('צריך מספר פרק בין 1 ל-8'); process.exit(1); }
const m = link.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]+))?/i) || link.match(/player\.vimeo\.com\/video\/(\d+)/i);
if (!m) { console.log('לא נמצא מזהה וימאו בקישור'); process.exit(1); }
const hm = link.match(/[?&]h=([0-9a-f]+)/i);
const h = m[2] || (hm && hm[1]);
const q = (h ? `h=${h}&` : '') + 'title=0&byline=0&portrait=0&dnt=1';
const url = `https://player.vimeo.com/video/${m[1]}?${q}`;
const f = new URL('./index.html', import.meta.url);
let s = fs.readFileSync(f, 'utf8');
const mm = s.match(/\/\*VIMEO-START\*\/var VIMEO_PARTS=(\{.*?\});\/\*VIMEO-END\*\//);
const o = JSON.parse(mm[1]); o[n] = url;
s = s.replace(mm[0], `/*VIMEO-START*/var VIMEO_PARTS=${JSON.stringify(o)};/*VIMEO-END*/`);
fs.writeFileSync(f, s);
console.log('פרק', n, 'הוגדר:', url);
