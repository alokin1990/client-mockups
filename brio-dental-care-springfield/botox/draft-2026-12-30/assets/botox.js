(() => {
  const mobile = matchMedia('(max-width:767px), (max-width:950px) and (max-height:480px) and (pointer:coarse)');
  const panel = document.getElementById('concerns');
  const link = document.querySelector('.brio-hero-cue');
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = link.className;
  trigger.replaceChildren(...link.childNodes);
  trigger.setAttribute('aria-controls', panel.id);
  link.replaceWith(trigger);
  const reveal = open => {
    panel.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
  };
  const sync = () => reveal(!mobile.matches);
  mobile.addEventListener('change',sync);
  sync();
  trigger.addEventListener('click', () => {
    reveal(panel.hidden);
    if (!panel.hidden) panel.scrollIntoView({block:'nearest'});
  });
  panel.addEventListener('click', e => {
    if (mobile.matches && e.target.closest('a')) reveal(false);
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && mobile.matches && !panel.hidden) {
      reveal(false);
      trigger.focus();
    }
  });
})();
