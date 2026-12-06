export function initProjectFilter() {
  const buttons =
    document.querySelectorAll<HTMLButtonElement>('[data-filter-btn]');
  const cards = document.querySelectorAll<HTMLElement>('[data-project-card]');

  if (buttons.length === 0 || cards.length === 0) return;

  const activeClasses = ['bg-[#0A0A0A]', 'text-white', 'font-semibold'];
  const inactiveClasses = [
    'text-zinc-600',
    'font-medium',
    'hover:text-[#0A0A0A]',
  ];

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filterBtn ?? 'all';

      buttons.forEach((b) => {
        const isActive = b === btn;
        b.setAttribute('aria-pressed', String(isActive));
        b.classList.remove(...(isActive ? inactiveClasses : activeClasses));
        b.classList.add(...(isActive ? activeClasses : inactiveClasses));

        const countEl = b.querySelector('span:last-child');
        if (countEl) {
          countEl.classList.toggle('text-amber-400', isActive);
          countEl.classList.toggle('text-zinc-400', !isActive);
        }
      });

      cards.forEach((card) => {
        const category = card.dataset.category;
        const show = filter === 'all' || category === filter;
        card.style.display = show ? '' : 'none';
        card.toggleAttribute('hidden', !show);
      });
    });
  });
}

initProjectFilter();
