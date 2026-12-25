const header = document.querySelector('.site-header');
const booking = header.querySelector('.header-action');
const navigation = header.querySelector('nav');
const compactHeader = matchMedia('(max-width: 800px)');

function syncHeaderOrder() {
  const move = compactHeader.matches
    ? booking.nextElementSibling !== navigation
    : navigation.nextElementSibling !== booking;
  if (!move) return;

  const restoreFocus = document.activeElement === booking;
  if (compactHeader.matches) header.insertBefore(booking, navigation);
  else navigation.after(booking);
  if (restoreFocus) booking.focus({ preventScroll: true });
}

compactHeader.addEventListener('change', syncHeaderOrder);
syncHeaderOrder();
