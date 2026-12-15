// שימוש: node set-video.mjs <קישור וימאו>  (מקבל גם קישור עם מזהה פרטי h=...)
import fs from 'fs';
const link = process.argv[2] || '';
const m = link.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]+))?/i) || link.match(/player\.vimeo\.com\/video\/(\d+)/i);
if (!m) { console.log('לא נמצא מזהה וימאו בקישור'); process.exit(1); }
const hm = link.match(/[?&]h=([0-9a-f]+)/i);
const h = m[2] || (hm && hm[1]);
const url = `https://player.vimeo.com/video/${m[1]}` + (h ? `?h=${h}` : '');
const f = new URL('./index.html', import.meta.url);
let s = fs.readFileSync(f, 'utf8');
s = s.replace(/\/\*VIMEO-START\*\/.*?\/\*VIMEO-END\*\//, `/*VIMEO-START*/var VIMEO_URL="${url}";/*VIMEO-END*/`);
fs.writeFileSync(f, s);
console.log('הסרטון הוגדר:', url);
