/* The story order's motion, 27 Nov 2026. Each block checks its element exists first. */
(function () {
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function seen(el, cb, margin) {
    if (!el) return;
    if (still || !('IntersectionObserver' in window)) { cb(); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); cb(); } });
    }, { rootMargin: margin || '0px 0px -20% 0px' });
    io.observe(el);
  }

  /* The brain: the three new facts light up, then the counts tick as he learns */
  var brain = document.getElementById('fs-brain');
  seen(brain, function () {
    brain.classList.add('on');
    if (still) return;
    var t = document.getElementById('fs-b-today'), w = document.getElementById('fs-b-week'), a = document.getElementById('fs-b-all');
    if (!t || !w || !a) return;
    var n = 0;
    var tick = setInterval(function () {
      n += 1;
      t.textContent = String(+t.textContent + 1);
      w.textContent = String(+w.textContent + 1);
      a.textContent = String(+a.textContent + 1);
      if (n >= 4) clearInterval(tick);
    }, 2600);
  });

  /* The bot's run log: each step lands in turn */
  var log = document.getElementById('fs-log');
  seen(log, function () {
    var rows = log.querySelectorAll('li');
    if (still) { rows.forEach(function (r) { r.classList.add('on'); }); return; }
    var i = 0;
    var step = setInterval(function () {
      if (i >= rows.length) { clearInterval(step); return; }
      rows[i].classList.add('on');
      i += 1;
    }, 520);
  });

  /* Assessment boxes: a bare "mybusiness.co.za" is fine; assess.html adds https */
  document.querySelectorAll('form.fs-assess').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      var input = f.querySelector('input[name="url"]');
      if (input && !input.value.trim()) { e.preventDefault(); input.focus(); }
    });
  });
})();
