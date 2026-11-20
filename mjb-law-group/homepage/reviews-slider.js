(() => {
  const root = document.querySelector('#employment-client-reviews');
  if (!root || root.dataset.sliderReady) return;
  const track = root.querySelector('.mjb-reviews-grid');
  const cards = [...track.querySelectorAll('.mjb-review-card')];
  const controls = root.querySelector('.mjb-review-controls');
  const previous = controls.querySelector('[data-review-previous]');
  const next = controls.querySelector('[data-review-next]');
  const status = controls.querySelector('[data-review-status]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let start = 0;

  const dimensions = () => {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = cards[0].getBoundingClientRect().width + gap;
    const visible = Math.min(cards.length, Math.max(1, Math.round((track.clientWidth + gap) / step)));
    return { step, visible, last: cards.length - visible };
  };
  const sync = () => {
    const { step, visible, last } = dimensions();
    start = Math.max(0, Math.min(last, Math.round(track.scrollLeft / step)));
    previous.disabled = start === 0;
    next.disabled = start === last;
    status.textContent = visible === 1
      ? `Review ${start + 1} of ${cards.length}`
      : `Reviews ${start + 1} to ${Math.min(cards.length, start + visible)} of ${cards.length}`;
  };
  const moveTo = index => {
    const { step, last } = dimensions();
    track.scrollTo({ left: Math.max(0, Math.min(last, index)) * step, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  };
  previous.addEventListener('click', () => moveTo(start - 1));
  next.addEventListener('click', () => moveTo(start + 1));
  track.addEventListener('scroll', sync, { passive: true });
  track.addEventListener('keydown', event => {
    if (event.target !== track) return;
    const destinations = { ArrowLeft: start - 1, ArrowRight: start + 1, Home: 0, End: cards.length - 1 };
    if (!(event.key in destinations)) return;
    event.preventDefault();
    moveTo(destinations[event.key]);
  });
  new ResizeObserver(sync).observe(track);
  root.dataset.sliderReady = 'true';
  track.scrollLeft = 0;
  controls.hidden = false;
  sync();
})();
