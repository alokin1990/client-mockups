(() => {
  const office = document.querySelector('.brio-office-reference');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!office || reduced.matches || !window.IntersectionObserver || !Element.prototype.animate) return;

  const running = new Set();
  const delays = new Map();
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (target.matches(':focus-within') || reduced.matches) continue;
      const routes = target.matches('.brio-nearby-routes');
      const animation = target.animate([
        {opacity: routes ? .55 : .32, translate: routes ? '0 6px' : '0 14px'},
        {opacity: 1, translate: '0 0'}
      ], {
        duration: routes ? 390 : 540, delay: delays.get(target),
        easing: 'cubic-bezier(.2,.72,.22,1)', fill: 'backwards'
      });
      running.add(animation);
      animation.onfinish = animation.oncancel = () => running.delete(animation);
    }
  }, {rootMargin: '0px 0px -5% 0px'});
  function reveal(selector, delay = 0) {
    const node = office.querySelector(selector);
    if (!node) return;
    delays.set(node, delay);
    observer.observe(node);
  }
  reveal('.brio-section-label');
  reveal('h2', 35);
  reveal('.brio-tile', 65);
  reveal('.brio-office-map-tile--embedded', 105);
  if (office.classList.contains('office-phone')) reveal('.office-hours');
  else reveal('.brio-figure', 145);
  reveal('.brio-nearby-routes', 120);

  function finish() {
    for (const animation of running) animation.cancel();
  }
  office.addEventListener('focusin', finish);
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      observer.disconnect();
      finish();
    }
  });
})();