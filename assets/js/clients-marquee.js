/* Clients marquee: smooth hover slow-down + centre spotlight */
(function () {
  var mq = document.getElementById('clMarquee'), track = document.getElementById('clTrack');
  if (!mq || !track) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var tiles = Array.prototype.slice.call(track.querySelectorAll('.cl-tile'));
  var slide = mq.closest('.slide');
  var anim = null, rate = 1, target = 1, lit = null, visible = true, raf = 0, last = 0;
  function getAnim() { if (!anim && track.getAnimations) anim = track.getAnimations()[0] || null; return anim; }
  function hidden() { return !visible || (slide && getComputedStyle(slide).visibility === 'hidden'); }
  function tick(now) {
    raf = 0;
    if (hidden()) { last = 0; return; }
    var dt = last ? Math.min(now - last, 100) : 16; last = now;
    rate += (target - rate) * (1 - Math.exp(-dt / 220));
    if (Math.abs(target - rate) < 0.002) rate = target;
    var a = getAnim(); if (a) a.playbackRate = rate;
    var box = mq.getBoundingClientRect(), cx = box.left + box.width / 2, best = null, bd = 1e9;
    for (var i = 0; i < tiles.length; i++) {
      var r = tiles[i].getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - cx);
      if (d < bd) { bd = d; best = tiles[i]; }
    }
    if (best !== lit) { if (lit) lit.classList.remove('is-lit'); if (best) best.classList.add('is-lit'); lit = best; }
    loop();
  }
  function loop() { if (!raf) raf = requestAnimationFrame(tick); }
  var fine = window.matchMedia('(hover: hover)').matches;
  if (fine) {
    mq.addEventListener('mouseenter', function () { target = 0; if (lit) { lit.classList.remove('is-lit'); } });
    mq.addEventListener('mouseleave', function () { target = 1; loop(); });
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) loop(); }).observe(mq);
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) loop(); });
  /* in slide mode, resume when the About slide becomes current */
  if (slide && 'MutationObserver' in window) new MutationObserver(loop).observe(slide, { attributes: true, attributeFilter: ['class'] });
  loop();
})();
