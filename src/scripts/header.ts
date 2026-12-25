/** Opens and closes the mobile menu, which is a native modal dialog. */
export function initHeader() {
  const drawer = document.querySelector<HTMLDialogElement>('[data-drawer]');
  const openButton = document.querySelector<HTMLButtonElement>('[data-drawer-open]');
  if (!drawer || !openButton) return;

  openButton.addEventListener('click', () => {
    drawer.showModal();
    openButton.setAttribute('aria-expanded', 'true');
  });
  drawer.querySelector('[data-drawer-close]')?.addEventListener('click', () => drawer.close());
  drawer.addEventListener('close', () => {
    openButton.setAttribute('aria-expanded', 'false');
    openButton.focus();
  });
  drawer.addEventListener('click', (event) => {
    if (event.target === drawer) drawer.close();
  });
  window.matchMedia('(min-width: 64rem)').addEventListener('change', (event) => {
    if (event.matches && drawer.open) drawer.close();
  });
}
