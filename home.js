(function () {
  var $ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Videos only run while they're on screen.
  if (!calm && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { var p = e.target.play(); if (p) p.catch(function () {}); } else e.target.pause(); });
    }, { rootMargin: '200px' });
    $('video[data-play]').forEach(function (v) { io.observe(v); });
  }
  var films = $('.films')[0], turn = $('.turn')[0], hand = null, last = null;
  var armor = $('.armor')[0], men = $('.man>*'), steps = $('.steps>div'), bars = $('.bar b'), at = -1;
  function far(el) { var r = el.getBoundingClientRect(); return (56 - r.top) / (r.height - innerHeight + 56); }
  function size() {
    var L = turn.offsetHeight, st = turn.parentNode;
    films.style.setProperty('--k', Math.min(st.offsetWidth / L, st.offsetHeight / turn.offsetWidth, 1100 / L) * 0.94);
  }
  function show(list, i) { list.forEach(function (x, n) { x.classList.toggle('on', n === i); }); }
  function move() {
    var side = far(films) > 0.42;
    if (side !== last) { last = side; hand = null; }
    films.classList.toggle('turned', hand === null ? side : hand);
    var i = Math.max(0, Math.min(steps.length - 1, Math.floor(far(armor) * steps.length)));
    if (i !== at) { at = i; show(steps, i); show(men, i); bars.forEach(function (b, n) { b.classList.toggle('on', n < i); }); }
  }
  turn.addEventListener('click', function () { hand = !films.classList.contains('turned'); films.classList.toggle('turned', hand); });
  var due = false;
  addEventListener('scroll', function () { if (!due) { due = true; requestAnimationFrame(function () { due = false; move(); }); } }, { passive: true });
  addEventListener('resize', function () { size(); move(); });
  size(); move();
  var bg = $('.bg'), big = $('.big')[0];
  function press(all, b) { all.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }
  $('.sw').forEach(function (b, i, all) { b.addEventListener('click', function () { press(all, b); show(bg, i); }); });
  $('.ft').forEach(function (b, i, all) {
    b.addEventListener('click', function () {
      press(all, b); var f = b.dataset.f.split('|');
      ['--f', '--fw', '--fs', '--fl'].forEach(function (k, n) { big.style.setProperty(k, f[n]); });
    });
  });
})();
