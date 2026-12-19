/* كل حاجة بتتحرك هنا. مش محتاج تلمس الملف ده. */
(function () {
  var body  = document.body;
  var song  = document.getElementById('song');
  var btn   = document.getElementById('playBtn');
  var gate  = document.getElementById('gateBtn');
  var opened = false;

  function fadeIn() {
    if (opened) return;
    opened = true;
    body.classList.add('opened');
    body.classList.remove('gated');
  }

  // الأغنية بتبدأ بهدوء وتطلع في أول ثانيتين
  function startMusic() {
    if (!song) return;
    try { song.volume = 0; } catch (e) {}
    var p = song.play();
    var ramp = function () {
      var v = 0;
      var t = setInterval(function () {
        v = Math.min(1, v + 0.055);
        try { song.volume = v; } catch (e) {}
        if (v >= 1) clearInterval(t);
      }, 60);
    };
    if (p && typeof p.then === 'function') {
      p.then(function () { ramp(); btn.classList.add('is-playing'); })
       .catch(function () { btn.classList.remove('is-playing'); });
    } else {
      ramp();
      btn.classList.add('is-playing');
    }
  }

  function open() {
    if (opened) return;
    startMusic();
    fadeIn();
  }

  if (gate) gate.addEventListener('click', function (e) { e.preventDefault(); open(); });

  // أول لمسة في أي حتة في الصفحة تفتح المقدمة وتشغّل الصوت
  document.addEventListener('pointerdown', function () { if (!opened) open(); }, { passive: true });

  // لو حد نزل بالسكرول من غير ما يلمس، المقدمة تفتح برضه
  window.addEventListener('scroll', function () {
    if (!opened && window.scrollY > 40) fadeIn();
  }, { passive: true });

  if (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (!song) return;
      if (song.paused) { startMusic(); } else { song.pause(); }
    });
  }
  if (song) {
    song.addEventListener('playing', function () { btn.classList.add('is-playing'); });
    song.addEventListener('pause', function () { btn.classList.remove('is-playing'); });
  }

  // الكلام بيظهر واحد ورا التاني مع السكرول
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.22, rootMargin: '0px 0px -10% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }
})();
