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
    b.textContent = dir > 0 ? '‹' : '›';
    b.style.cssText = 'position:absolute;z-index:5;width:36px;height:36px;border-radius:50%;border:2px solid #fff;background:rgba(239,64,110,.92);color:#fff;font:700 24px/30px Rubik,Arial,sans-serif;padding:0 0 3px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.2);display:none;' + (dir > 0 ? 'left:4px;' : 'right:4px;');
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
    function start() { if (timer || user || !isCar(c)) return; timer = setInterval(function () { go(c, cur(c) + 1); }, INTERVAL); }
    function touched() { user = true; stop(); }
    nx.addEventListener('click', function () { touched(); go(c, cur(c) + 1); });
    pv.addEventListener('click', function () { touched(); go(c, cur(c) - 1); });
    ['touchstart', 'pointerdown', 'wheel', 'mousedown'].forEach(function (e) { c.addEventListener(e, touched, { passive: true }); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.intersectionRatio >= 0.5) { place(); start(); }
          else { stop(); if (en.intersectionRatio === 0) user = false; }
        });
      }, { threshold: [0, 0.5] }).observe(c);
    }
    place(); window.addEventListener('resize', place); window.addEventListener('load', place);
  }
  function init() { Array.prototype.forEach.call(document.querySelectorAll('.proofs.snap,.snap'), function (c) { if (!c.__sc) { c.__sc = 1; setup(c); } }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
