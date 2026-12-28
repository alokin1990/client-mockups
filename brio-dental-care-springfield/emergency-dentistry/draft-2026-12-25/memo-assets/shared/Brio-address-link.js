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