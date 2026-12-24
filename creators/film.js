// The clip at the top of the Creators page: plays by itself (silent) while it's on screen, with a
// pause button. People who ask for reduced motion get the still picture and press play themselves.
// Without this script the video keeps the browser's own controls.
(function () {
  var film = document.getElementById('creator-film');
  var btn = document.getElementById('film-toggle');
  if (!film || !btn) return;
  film.removeAttribute('controls');
  btn.hidden = false;

  var wanted = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show() {
    btn.classList.toggle('playing', !film.paused);
    btn.setAttribute('aria-label', film.paused ? 'Play video' : 'Pause video');
  }
  function play() {
    var p = film.play();
    if (p && p.catch) p.catch(show); // low power mode can refuse; the play button stays
  }

  film.addEventListener('play', show);
  film.addEventListener('pause', show);
  btn.addEventListener('click', function () {
    wanted = film.paused;
    if (wanted) play(); else film.pause();
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      if (!entries[entries.length - 1].isIntersecting) film.pause();
      else if (wanted) play();
    }, { threshold: 0.25 }).observe(film);
  } else if (wanted) play();
  show();
})();
