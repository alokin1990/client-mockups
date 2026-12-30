(() => {
  const office = document.querySelector('.brio-office-reference');
  const grid = office.querySelector('.brio-grid--three');
  const tile = grid.querySelector('.brio-tile');
  const photo = grid.querySelector('.brio-figure');
  const hours = tile.querySelector('.office-hours');
  const extras = [...tile.children].filter(el => el.matches('p'));
  const mobile = matchMedia('(max-width:767px)');
  tile.append(photo);
  function update() {
    if (mobile.matches) {
      grid.after(hours, ...extras);
      office.classList.add('office-phone');
    } else {
      office.classList.remove('office-phone');
      tile.append(hours, ...extras);
    }
  }
  mobile.addEventListener('change', update);
  update();
})();

(() => {
  const photo = document.querySelector('.brio-office-reference .brio-figure img');
  if (!photo || !window.HTMLDialogElement) return;
  const style = document.createElement('style');
  style.textContent = `
    .brio-office-reference .brio-figure:has(.entrance-expand) {position:relative}
    .brio-office-reference button.entrance-expand {
      position:absolute; inset:0; width:100%; height:100%; background:transparent; border:0;
      padding:0; margin:0; cursor:zoom-in; border-radius:inherit; box-shadow:none;
    }
    .entrance-expand svg {position:absolute; right:4px; bottom:4px; background:#173a32da; color:white;
      padding:4px; width:23px; height:23px; border-radius:50%; box-sizing:border-box}
    .entrance-expand:focus-visible {outline:3px solid white; outline-offset:-4px}
    dialog.entrance-view {padding:0; border:0; margin:auto; width:fit-content; height:fit-content;
      max-width:94vw; max-height:94dvh; border-radius:14px; overflow:hidden; background:#173a32}
    .entrance-view::backdrop {background:rgb(12 25 34 / .8)}
    dialog.entrance-view img {display:block; width:auto; height:auto; max-width:94vw; max-height:94dvh; object-fit:contain}
    dialog.entrance-view button {position:absolute; top:10px; right:10px; border-radius:50%;
      width:44px; height:44px; padding:0; border:1px solid white; color:white; background:#173a32;
      cursor:pointer; font:28px/1 system-ui}
    dialog.entrance-view button:focus-visible {outline:2px solid white; outline-offset:2px}
    html:has(dialog.entrance-view[open]) {overflow:hidden}
  `;
  document.head.append(style);
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'entrance-expand';
  trigger.setAttribute('aria-label', 'Enlarge Springfield office photo');
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5"/></svg>';
  photo.after(trigger);
  const dialog = document.createElement('dialog');
  dialog.className = 'entrance-view';
  dialog.setAttribute('aria-label', 'Springfield office entrance');
  const full = photo.cloneNode();
  full.loading = 'eager';
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', 'Close photo');
  dialog.append(full, close);
  document.body.append(dialog);
  trigger.onclick = () => dialog.showModal();
  close.onclick = () => dialog.close();
  dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
})();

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
