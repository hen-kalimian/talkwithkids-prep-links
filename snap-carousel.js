/* 19.12.26: auto-advance (to the left, RTL) + prev/next arrows for the mobile carousels (.snap) of the landing parts.
   The arrows are absolutely positioned, so the part's height does not change. */
(function () {
  if (window.__snapCar) return; window.__snapCar = 1;
  var INTERVAL = 3600;
  function isCar(c) { var cs = getComputedStyle(c); return cs.overflowX === 'auto' || cs.overflowX === 'scroll'; }
  function cards(c) { return Array.prototype.filter.call(c.children, function (k) { return k.offsetWidth > 0; }); }
  function cur(c) {
    var cr = c.getBoundingClientRect(), mid = cr.left + cr.width / 2, ks = cards(c), best = 0, bd = 1e9;
    ks.forEach(function (k, i) { var r = k.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = i; } });
    return best;
  }
  function go(c, i) {
    var ks = cards(c); if (!ks.length) return;
    i = (i + ks.length) % ks.length;
    var cr = c.getBoundingClientRect(), r = ks[i].getBoundingClientRect();
    c.scrollBy({ left: (r.left + r.width / 2) - (cr.left + cr.width / 2), behavior: 'smooth' });
  }
  function arrow(dir) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('aria-label', dir > 0 ? 'הבא' : 'הקודם');
    b.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" style="display:block;margin:auto" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="' + (dir > 0 ? 'M15 4 7 12l8 8' : 'M9 4l8 8-8 8') + '"/></svg>';
    b.style.cssText = 'position:absolute;z-index:5;width:36px;height:36px;border-radius:50%;border:2px solid #fff;background:rgba(239,64,110,.92);color:#fff;padding:0;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.2);display:none;direction:ltr;unicode-bidi:isolate;' + (dir > 0 ? 'left:4px;' : 'right:4px;');
    return b;
  }
  function setup(c) {
    var p = c.parentNode; if (!p) return;
    if (getComputedStyle(p).position === 'static') p.style.position = 'relative';
    var nx = arrow(1), pv = arrow(-1); p.appendChild(nx); p.appendChild(pv);
    var timer = null, user = false;
    function place() {
      var on = isCar(c) && cards(c).length > 1;
      [nx, pv].forEach(function (b) { b.style.display = on ? 'block' : 'none'; if (on) b.style.top = (c.offsetTop + c.offsetHeight / 2 - 18) + 'px'; });
      if (!on) stop();
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    var resume = null;
    function start() { if (timer || user || !isCar(c)) return; timer = setInterval(function () { go(c, cur(c) + 1); }, INTERVAL); }
    // user took over: pause, and resume by itself after 9 seconds without interaction
    function touched() { user = true; stop(); if (resume) clearTimeout(resume); resume = setTimeout(function () { user = false; var r = c.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight * 2) start(); }, 9000); }
    nx.addEventListener('click', function () { touched(); go(c, cur(c) + 1); });
    pv.addEventListener('click', function () { touched(); go(c, cur(c) - 1); });
    // only a horizontal swipe counts as taking over (a vertical page scroll over the carousel does not)
    var sx = 0, sy = 0;
    c.addEventListener('touchstart', function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; }, { passive: true });
    c.addEventListener('touchmove', function (e) { var t = e.touches[0]; if (Math.abs(t.clientX - sx) > Math.abs(t.clientY - sy) + 6) touched(); }, { passive: true });
    ['wheel', 'mousedown'].forEach(function (e) { c.addEventListener(e, function (ev) { if (e === 'wheel' && Math.abs(ev.deltaX) <= Math.abs(ev.deltaY)) return; touched(); }, { passive: true }); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.intersectionRatio >= 0.25) { place(); start(); }
          else { stop(); if (en.intersectionRatio === 0) user = false; }
        });
      }, { threshold: [0, 0.25] }).observe(c);
    }
    place(); window.addEventListener('resize', place); window.addEventListener('load', place);
  }
  function init() { Array.prototype.forEach.call(document.querySelectorAll('.proofs.snap,.snap'), function (c) { if (!c.__sc) { c.__sc = 1; setup(c); } }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
