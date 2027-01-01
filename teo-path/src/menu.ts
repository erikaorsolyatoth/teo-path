export function bindMenu() {
  const button = document.querySelector<HTMLButtonElement>('header button[aria-controls="navigation"]');
  const nav = document.getElementById('navigation');
  const header = button?.closest('header');
  const icon = button?.querySelector('span');
  if (!button || !nav || !header || !icon) return;
  function toggle(open: boolean) {
    button?.setAttribute('aria-expanded', String(open));
    nav?.classList.toggle('open', open);
    if (icon) icon.textContent = open ? '×' : '☰';
  }
  button.addEventListener('click', () => toggle(!nav.classList.contains('open')));
  header.addEventListener('click', event => {
    if (event.target instanceof Element && event.target.closest('a')) toggle(false);
  });
  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      toggle(false);
      button.focus();
    }
  });
}
