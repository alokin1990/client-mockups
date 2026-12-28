const link = document.querySelector('.brio-hero-cue');
const panel = document.querySelector(link.hash);
const mobile = matchMedia('(max-width: 767px), (max-width: 950px) and (max-height: 480px) and (pointer: coarse)');
const trigger = document.createElement('button');
trigger.type = 'button';
trigger.className = link.className;
trigger.innerHTML = link.innerHTML;
trigger.setAttribute('aria-controls', panel.id);

function setExpanded(open) {
  trigger.setAttribute('aria-expanded', String(open));
  panel.hidden = !open;
}

function syncLayout() {
  if (mobile.matches) {
    link.replaceWith(trigger);
    setExpanded(location.hash === link.hash);
  } else {
    trigger.replaceWith(link);
    panel.hidden = false;
  }
}

trigger.addEventListener('click', () => {
  setExpanded(panel.hidden);
  if (!panel.hidden) panel.scrollIntoView({block: 'nearest'});
});
window.addEventListener('hashchange', () => {
  if (mobile.matches && location.hash === link.hash) {
    setExpanded(true);
    panel.scrollIntoView();
  }
});
mobile.addEventListener('change', syncLayout);
syncLayout();
