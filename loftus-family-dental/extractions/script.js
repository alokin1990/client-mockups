const toggle = document.querySelector('.menu-toggle');
const viewportHero = document.querySelector('[data-viewport-hero]');
if (viewportHero) {
  let measurementFrame = 0;
  const measureFirstScreen = () => {
    const documentTop = viewportHero.getBoundingClientRect().top + window.scrollY;
    viewportHero.style.setProperty('--first-screen-offset', `${Math.max(0, documentTop).toFixed(2)}px`);
    let fits = false;
    for (const density of ['comfortable', 'compact', 'tight']) {
      viewportHero.setAttribute('data-hero-density', density);
      fits = viewportHero.scrollHeight <= viewportHero.clientHeight + 1;
      if (fits) break;
    }
    viewportHero.setAttribute('data-first-screen-fit', String(fits));
    viewportHero.setAttribute('data-first-screen-ready', 'true');
  };
  const scheduleMeasurement = () => {
    cancelAnimationFrame(measurementFrame);
    measurementFrame = requestAnimationFrame(measureFirstScreen);
  };
  scheduleMeasurement();
  addEventListener('resize', scheduleMeasurement, { passive: true });
  document.fonts?.ready.then(scheduleMeasurement);
}
const mobileMenu = document.getElementById('mobile-menu');
if (toggle && mobileMenu) {
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.hidden = !open;
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  mobileMenu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileMenu.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
}
