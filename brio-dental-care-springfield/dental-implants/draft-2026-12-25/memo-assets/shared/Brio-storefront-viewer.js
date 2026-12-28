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