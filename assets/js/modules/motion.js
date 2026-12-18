window.WA = window.WA || {};

window.WA.motion = (function () {
  'use strict';

  function init() {
    if (!('IntersectionObserver' in window)) return;
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    if (!motion.matches) return;

    // Só anima uma vez, sem ocultar previamente nem atrasar saltos por âncora.
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        observer.unobserve(element);
        if (!motion.matches || entry.boundingClientRect.top < 0) return;
        element.classList.add('is-entering');
        function finish(event) {
          if (event.target !== element) return;
          element.classList.remove('is-entering');
          element.removeEventListener('animationend', finish);
          element.removeEventListener('animationcancel', finish);
        }
        element.addEventListener('animationend', finish);
        element.addEventListener('animationcancel', finish);
      });
    });

    document.querySelectorAll(
      '.card, .section-head, .app-card, .about-text, .stat, .contact-head, .social, .pres-shot'
    ).forEach(function (element) { observer.observe(element); });
  }

  return { init: init };
})();
