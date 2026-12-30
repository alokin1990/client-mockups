(() => {
  const mobile = matchMedia('(max-width:767px), (max-width:950px) and (max-height:480px) and (pointer:coarse)');
  const panel = document.querySelector('#concerns');
  const trigger = document.querySelector('[aria-controls="concerns"]');
  const grid = panel.parentElement;
  const questions = [...panel.querySelectorAll('details')];

  // Keep a single set of answers in the tab order, immediately after the mobile toggle.
  function showPanel(open) {
    if (!open) questions.forEach(item => { item.open = false; });
    panel.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
  }
  function layout() {
    const focused = panel.contains(document.activeElement);
    trigger.hidden = !mobile.matches;
    if (mobile.matches) trigger.after(panel);
    else grid.append(panel);
    showPanel(!mobile.matches || focused || questions.some(q => q.open));
  }
  // Leave the visitor in the hero. Reveal only the part that a short screen cuts off.
  function revealPanel() {
    requestAnimationFrame(() => {
      if (panel.hidden || !mobile.matches) return;
      const bounds = panel.getBoundingClientRect();
      const limit = window.visualViewport?.height || window.innerHeight;
      const content = bounds.height > limit - 24
        ? (panel.querySelector('details[open]') || panel.querySelector('summary')).getBoundingClientRect()
        : bounds;
      const by = Math.min(content.bottom - limit + 12, content.top - 12);
      if (by > 1) window.scrollBy({top:by,
        behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    });
  }
  trigger.addEventListener('click', () => {
    showPanel(panel.hidden);
    if (!panel.hidden) revealPanel();
  });
  // Older browsers may not support exclusive details groups yet.
  for (const item of questions) {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      questions.forEach(other => { if (item !== other) other.open = false; });
      revealPanel();
    });
  }
  grid.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || panel.hidden) return;
    const item = questions.find(item => item.open);
    if (item) {
      item.open = false;
      item.querySelector('summary').focus({preventScroll: true});
    } else if (mobile.matches) {
      showPanel(false);
      trigger.focus({preventScroll: true});
    }
  });
  mobile.addEventListener('change', layout);
  layout();
})();

// Trace the three milestones once. The values never count up or depend on motion.
(() => {
  const timeline = document.querySelector('.result-timing');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (!timeline || reduce.matches || !('IntersectionObserver' in window)) return;
  const threshold = .85;
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= threshold)) return;
    observer.disconnect();
    if (!reduce.matches) timeline.classList.add('is-running');
  }, {threshold});
  observer.observe(timeline);
  const settle = () => timeline.classList.remove('is-running');
  timeline.addEventListener('animationend', e => {
    if (e.animationName === 'timing-value' && e.target.parentElement === timeline.lastElementChild) settle();
  });
  reduce.addEventListener('change', () => {
    if (reduce.matches) {
      observer.disconnect();
      settle();
    }
  });
})();
