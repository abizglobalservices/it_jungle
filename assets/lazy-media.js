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
