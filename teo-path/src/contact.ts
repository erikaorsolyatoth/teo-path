// Keep the floating shortcut out of the way of the full contact buttons.
export function bindContactShortcut() {
  const shortcut = document.querySelector<HTMLElement>('.whatsapp-floating');
  if (!shortcut || !('IntersectionObserver' in window)) return;
  const visible = new Set<Element>();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    shortcut.classList.toggle('has-visible-button', visible.size > 0);
  }, { rootMargin: '-80px 0px 0px' });
  document.querySelectorAll('.whatsapp-button').forEach(button => observer.observe(button));
}
