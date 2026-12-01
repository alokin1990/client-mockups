(() => {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const items = [...document.querySelectorAll('.afd-reveal')];
  if (!items.length) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.06, rootMargin: '0px 0px -28px 0px' });

  items.forEach((item, index) => {
    item.style.setProperty('--afd-delay', `${index % 3 * 80}ms`);
    observer.observe(item);
  });
  document.documentElement.classList.add('afd-motion-ready');
})();
