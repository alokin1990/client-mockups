const menuButton = document.querySelector('.menu-toggle');
const menuPanel = document.querySelector('#mobile-menu');
const menuClose = document.querySelector('.menu-close');

function setMenu(open, returnFocus = true) {
  if (!menuButton || !menuPanel) return;
  menuPanel.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (open) menuClose?.focus();
  else if (returnFocus) menuButton.focus();
}

menuButton?.addEventListener('click', () => setMenu(menuPanel?.hidden));
menuClose?.addEventListener('click', () => setMenu(false));
menuPanel?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false, false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuPanel && !menuPanel.hidden) setMenu(false);
});
document.addEventListener('click', event => {
  if (menuPanel && !menuPanel.hidden && !menuPanel.contains(event.target) && !menuButton?.contains(event.target)) setMenu(false);
});
window.matchMedia('(min-width: 901px)').addEventListener('change', event => {
  if (event.matches && menuPanel && !menuPanel.hidden) setMenu(false, false);
});
