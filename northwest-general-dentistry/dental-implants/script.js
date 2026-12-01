const menuTrigger = document.querySelector('[data-menu-trigger]');
const mobileMenu = document.querySelector('[data-menu]');

if (menuTrigger && mobileMenu) {
  const closeMenu = () => {
    mobileMenu.hidden = true;
    menuTrigger.setAttribute('aria-expanded', 'false');
  };

  menuTrigger.addEventListener('click', () => {
    const opening = menuTrigger.getAttribute('aria-expanded') !== 'true';
    mobileMenu.hidden = !opening;
    menuTrigger.setAttribute('aria-expanded', String(opening));
  });

  mobileMenu.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !mobileMenu.hidden) {
      closeMenu();
      menuTrigger.focus();
    }
  });

  window.matchMedia('(min-width: 801px)').addEventListener('change', event => {
    if (event.matches) closeMenu();
  });
}
