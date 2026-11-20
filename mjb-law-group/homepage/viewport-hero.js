(() => {
  const hero = document.querySelector('[data-viewport-hero]');
  if (!hero) return;
  let frame = 0;
  const measure = () => {
    const top = hero.getBoundingClientRect().top + window.scrollY;
    hero.style.setProperty('--first-screen-offset', `${Math.max(0, top)}px`);
    let fit = false;
    for (const density of ['comfortable', 'compact', 'tight']) {
      hero.setAttribute('data-hero-density', density);
      fit = hero.scrollHeight <= hero.clientHeight + 1;
      if (fit) break;
    }
    hero.setAttribute('data-first-screen-fit', String(fit));
    hero.setAttribute('data-first-screen-ready', 'true');
  };
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(measure);
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', schedule, { once: true });
  } else schedule();
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('orientationchange', schedule, { passive: true });
  document.fonts?.ready.then(schedule);
})();
