const siteHeader = document.querySelector(".site-header");
const siteNavigation = siteHeader.querySelector(".site-nav");
const bookingAction = siteHeader.querySelector(".header-action");
const mobileHeader = matchMedia("(max-width: 880px)");

function syncHeaderOrder() {
  const bookingShouldComeFirst = mobileHeader.matches;
  const bookingComesFirst = siteNavigation.previousElementSibling === bookingAction;
  if (bookingShouldComeFirst === bookingComesFirst) return;
  const bookingWasFocused = document.activeElement === bookingAction;
  if (bookingShouldComeFirst) siteNavigation.before(bookingAction);
  else siteNavigation.after(bookingAction);
  if (bookingWasFocused) bookingAction.focus({preventScroll: true});
}

syncHeaderOrder();
mobileHeader.addEventListener("change", syncHeaderOrder);
