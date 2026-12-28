(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || !window.IntersectionObserver || !Element.prototype.animate) return;

  // Keep backgrounds stationary. Each content group moves once, without hiding
  // anything before the observer runs or blocking navigation during motion.
  const targets = new WeakMap();
  const running = new Map();
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (target.matches(':focus-within') || reduced.matches) continue;
      const {delay, hero} = targets.get(target);
      const animation = target.animate([
        {opacity: hero ? .75 : .42, translate: hero ? '0 7px' : '0 14px'},
        {opacity: 1, translate: '0 0'}
      ], {
        duration: hero ? 390 : 530, delay,
        easing: 'cubic-bezier(.2,.72,.22,1)', fill: 'backwards'
      });
      running.set(target, animation);
      animation.onfinish = animation.oncancel = () => running.delete(target);
    }
  }, {rootMargin: '0px 0px -5% 0px'});

  // The office and interactive tooth diagram have their own timelines.
  for (const section of document.querySelectorAll('main > section:not(.brio-office-reference)')) {
    const hero = section.matches('.hero');
    const wrapper = section.children.length === 1 ? section.firstElementChild : section;
    let index = 0;
    function observe(node, delay) {
      targets.set(node, {delay, hero});
      observer.observe(node);
    }
    for (const node of wrapper.children) {
      if (node.matches('.root-canal-demo, script, style')) continue;
      if (node.matches('.brio-reading__grid, .brio-review-grid, .brio-care-costs')) {
        Array.from(node.children).forEach((card, i) => observe(card, Math.min(3, i+1)*45));
      } else {
        const intro = node.matches('h2, .brio-section-label, .brio-lead, .section-intro');
        observe(node, intro ? 0 : Math.min(3, index++)*45);
      }
    }
  }
  function settle(event) {
    for (const [node, animation] of running) {
      if (node.contains(event.target)) animation.cancel();
    }
  }
  document.addEventListener('focusin', settle);
  document.addEventListener('pointerdown', settle, {passive:true});
  reduced.addEventListener('change', () => {
    if (!reduced.matches) return;
    observer.disconnect();
    for (const animation of running.values()) animation.cancel();
  });
})();
