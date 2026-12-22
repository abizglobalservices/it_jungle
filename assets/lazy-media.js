/* IT JUNGLE optimization: load videos only when near the viewport */
(function () {
  function loadVideo(v) {
    if (!v.dataset.src) return;
    v.src = v.dataset.src;
    delete v.dataset.src;
    v.load();
    if (v.hasAttribute('autoplay') || v.classList.contains('ij-gif-video')) {
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    }
  }
  var videos = document.querySelectorAll('video[data-src]');
  if (!('IntersectionObserver' in window)) {
    videos.forEach(loadVideo);
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        loadVideo(e.target);
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '400px 0px' });
  videos.forEach(function (v) { io.observe(v); });
})();

/* IT JUNGLE ?v=13: floating WhatsApp button page ke sab se neeche fade out,
   oopar scroll par fade in. Saaray pages par, mobile aur desktop dono. */
(function () {
  var btn = document.querySelector('.ij-wa-btn');
  if (!btn) return;
  var ticking = false;
  function update() {
    ticking = false;
    var doc = document.documentElement;
    var remaining = doc.scrollHeight - (window.scrollY + window.innerHeight);
    if (remaining <= 120) {
      btn.classList.add('ij-wa-hidden');
    } else {
      btn.classList.remove('ij-wa-hidden');
    }
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', update);
  update();
})();

/* IT JUNGLE ?v=13: Clients carousel mobile par 2 cards ek saath aur musalsal
   smooth scroll. Sirf mobile (768px tak) par speed/ease badalta hai, tablet
   aur desktop waisa hi rehta hai. Swipe ke baad autoplay khud dobara chal
   parta hai. */
(function () {
  var el = document.getElementById('premium-carousel-d199285');
  if (!el) return;
  var mode = null;
  function apply() {
    if (!window.jQuery || !el.classList.contains('slick-initialized')) return false;
    var mobile = window.matchMedia('(max-width: 768px)').matches;
    var want = mobile ? 'mobile' : 'other';
    if (mode === want) return true;
    mode = want;
    var $el = window.jQuery(el);
    var slick = $el.slick('getSlick');
    var opts = mobile
      ? { autoplay: true, autoplaySpeed: 0, speed: 3000, cssEase: 'linear',
          slidesToScroll: 1, pauseOnHover: true, pauseOnFocus: false }
      : { autoplaySpeed: 5000, speed: 2000, cssEase: 'ease', pauseOnFocus: false };
    Object.keys(opts).forEach(function (k) {
      slick.options[k] = opts[k];
      if (slick.originalSettings) slick.originalSettings[k] = opts[k];
    });
    $el.slick('slickPlay');
    return true;
  }
  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    if (apply() || tries > 60) clearInterval(timer);
  }, 250);
  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(apply, 300);
  });
})();
