// גובה מוקדם: מודיע לאתר את הגובה מיד כשהדף נבנה (רק הגדלה), בלי לחכות לכל התמונות. autoh ממשיך לדייק אחר כך.
import fs from 'fs';
const S = `<script id="earlyh">(function(){if(window.top===window)return;function g(){var h=Math.ceil(document.body.getBoundingClientRect().height)+3;if(h>3000&&h>innerHeight+2)parent.postMessage({wgHubH:h},"*")}[0,300,800,1500,2500,4000,6000,9000].forEach(function(t){setTimeout(g,t)})})()</script>`;
for (const d of ['teach-new', 'sale1-new']) { const f = d + '/p2.html'; let t = fs.readFileSync(f, 'utf8'); t = t.replace(/<script id="earlyh">[\s\S]*?<\/script>/, ''); if (!t.includes('<script id="autoh">')) throw f; t = t.replace('<script id="autoh">', () => S + '<script id="autoh">'); fs.writeFileSync(f, t); }
