const steps = document.querySelector('.root-visit-flow');

if (steps && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    steps.dataset.animated = '';
    observer.disconnect();
  }, { threshold: 0.25 });
  reveal.observe(steps);
}
