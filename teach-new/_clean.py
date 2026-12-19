import re
CSS = r'''<style id="clean">
/* 13.12.26: fewer boxes; sections are told apart by full-width colour bands */
.band{padding:36px 0 !important}@media(max-width:820px){.band{padding:28px 0 !important}}@media(max-width:480px){.band{padding:24px 0 !important}}
.band.white,.band.white.hero{background:#fff !important}
.band.pink,.band.pink.hero{background:#FDEAF0 !important}
.band.mint{background:#E9F6F0 !important}
.band.sky,.band.giftbg{background:#EAF4FC !important}
.band.hero{padding-top:28px !important}
.band.dlband{padding:8px 0 22px !important}.band.fineband{padding:8px 0 18px !important}
.band h2:after{content:'';display:block;width:56px;height:4px;border-radius:4px;background:#EF406E;margin:10px auto 0}
.card,.mech,.cmpcol,.faq details,.tri li,.trio span,.icrow,.step,.ticks li,.inclg>div,.gives,.bridge,.badge,.guarband .guar{background:transparent !important;border:0 !important;box-shadow:none !important}
.card,.mech{padding-left:0 !important;padding-right:0 !important;padding-top:6px !important;padding-bottom:6px !important}
.icrow,.step,.inclg>div{border-radius:0 !important;padding:12px 2px !important;border-bottom:1px solid rgba(184,35,107,.16) !important}
.icrows>.icrow:last-child,.steps>.step:last-child{border-bottom:0 !important}
.ticks li{padding-top:2px !important;padding-bottom:2px !important}.ticks li:before{top:2px !important}
.trio span,.badge,.gives{padding-left:0 !important;padding-right:0 !important}
.faq details{border-radius:0 !important;border-bottom:1px solid rgba(184,35,107,.22) !important;margin-bottom:0 !important;padding:14px 2px !important}
.cmpcol{border-radius:0 !important;padding:10px 14px !important}.cmpcol.new{border-inline-start:3px solid #EF406E !important}
.guarband .guar{padding:4px 0 !important}
.heroImg img,.heroImg .pointer,.shot img,.vbox,.pv,.welcome,.ilana iframe{border:0 !important;box-shadow:0 6px 18px rgba(39,65,60,.09) !important;border-radius:16px !important}
.th{box-shadow:none !important}
.stat{border:0 !important;box-shadow:none !important}
.yn{display:none}
</style></head>'''
names = ['p1','p2','p3','p4']
for n in names:
    s = open(n+'.html', encoding='utf-8').read()
    assert s.count('</head>') >= 1
    open('clean-'+n+'.html','w',encoding='utf-8').write(s.replace('</head>', CSS, 1))
page = '''<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>דף ההכשרה: לפני ואחרי</title>
<style>body{margin:0;font-family:Rubik,Arial,sans-serif;background:#fff}header{position:sticky;top:0;z-index:9;background:#27413C;color:#fff;padding:10px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;align-items:center}
button{font:700 16px Rubik,Arial,sans-serif;border:0;border-radius:30px;padding:8px 22px;cursor:pointer;background:#fff;color:#27413C}button.on{background:#EF406E;color:#fff}
.set{display:none}.set.on{display:block}iframe{display:block;width:100%;border:0;height:900px}.form{margin:0 auto;padding:22px;text-align:center;color:#8a7a80;font-size:14px;background:#fff}</style></head><body>
<header><button id="b1" class="on">אחרי: בלי תיבות</button><button id="b0">לפני: כמו היום</button></header>
'''
for sid, pre, cls in (('new','clean-','set on'), ('old','', 'set')):
    page += '<div id="%s" class="%s">' % (sid, cls)
    page += '<div class="form">כאן נמצא הטופס של האתר</div>'.join('<iframe scrolling="no" src="%s%s.html"></iframe>' % (pre, n) for n in names)
    page += '</div>\n'
page += '''<script>
function fit(){document.querySelectorAll('.set.on iframe').forEach(function(f){var d=f.contentDocument;if(!d||!d.body)return;f.style.height=Math.ceil(d.body.getBoundingClientRect().height)+'px';d.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')})})}
document.querySelectorAll('iframe').forEach(function(f){f.addEventListener('load',fit)});addEventListener('resize',fit);setInterval(fit,700);
function show(a){document.getElementById('new').classList.toggle('on',a);document.getElementById('old').classList.toggle('on',!a);b1.classList.toggle('on',a);b0.classList.toggle('on',!a);scrollTo(0,0);setTimeout(fit,50)}
b1.onclick=function(){show(true)};b0.onclick=function(){show(false)};
</script></body></html>'''
open('clean.html','w',encoding='utf-8').write(page)
print('ok')
