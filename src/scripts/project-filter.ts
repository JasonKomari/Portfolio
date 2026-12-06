export function initProjectFilter() {
  const tabsContainer = document.getElementById('project-filter-tabs');
  const indicator = document.getElementById('filter-pill-indicator');
  const buttons =
    document.querySelectorAll<HTMLButtonElement>('[data-filter-btn]');
  const cards = document.querySelectorAll<HTMLElement>('[data-project-card]');

  if (!tabsContainer || !indicator || buttons.length === 0 || cards.length === 0)
    return;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const activeTextClasses = ['text-white', 'font-semibold'];
  const inactiveTextClasses = [
    'text-zinc-600',
    'font-medium',
    'hover:text-[#0A0A0A]',
  ];

  let activeFilter = 'all';
  let transitionToken = 0;

  const moveIndicator = (targetBtn: HTMLButtonElement, immediate = false) => {
    if (immediate) {
      indicator.style.transition = 'none';
    }
    indicator.style.width = `${targetBtn.offsetWidth}px`;
    indicator.style.transform = `translateX(${targetBtn.offsetLeft}px)`;
    if (immediate) {
      // Force reflow before restoring CSS transition
      void indicator.offsetWidth;
      indicator.style.transition = '';
    }
  };

  // Initial pill position
  const initialBtn =
    Array.from(buttons).find((b) => b.getAttribute('aria-pressed') === 'true') ??
    buttons[0];
  moveIndicator(initialBtn, true);

  window.addEventListener(
    'resize',
    () => {
      const current = Array.from(buttons).find(
        (b) => b.dataset.filterBtn === activeFilter
      );
      if (current) moveIndicator(current, true);
    },
    { passive: true }
  );

  const applyFilter = async (filter: string) => {
    const token = ++transitionToken;

    if (prefersReducedMotion) {
      cards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? '' : 'none';
        card.toggleAttribute('hidden', !show);
      });
      return;
    }

    // 1. Fade out currently visible cards gently
    const visibleNow = Array.from(cards).filter(
      (c) => c.style.display !== 'none' && !c.hasAttribute('hidden')
    );

    const outAnimations = visibleNow.map((card) =>
      card.animate(
        [
          { opacity: 1, transform: 'translateY(0) scale(1)' },
          { opacity: 0, transform: 'translateY(8px) scale(0.985)' },
        ],
        {
          duration: 150,
          easing: 'cubic-bezier(0.4, 0, 1, 1)',
          fill: 'forwards',
        }
      )
    );

    await Promise.all(
      outAnimations.map((a) => a.finished.catch(() => undefined))
    );

    if (token !== transitionToken) return;

    // 2. Toggle visibility and collect cards to show
    const toShow: HTMLElement[] = [];
    cards.forEach((card) => {
      card.getAnimations().forEach((a) => a.cancel());
      const show = filter === 'all' || card.dataset.category === filter;
      card.style.display = show ? '' : 'none';
      card.toggleAttribute('hidden', !show);
      if (show) toShow.push(card);
    });

    // 3. Staggered fade + lift entrance for matching cards
    toShow.forEach((card, idx) => {
      card.animate(
        [
          { opacity: 0, transform: 'translateY(16px) scale(0.98)' },
          { opacity: 1, transform: 'translateY(0) scale(1)' },
        ],
        {
          duration: 340,
          delay: idx * 55,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'backwards',
        }
      );
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filterBtn ?? 'all';
      if (filter === activeFilter) return;

      activeFilter = filter;
      moveIndicator(btn);

      buttons.forEach((b) => {
        const isActive = b === btn;
        b.setAttribute('aria-pressed', String(isActive));
        b.classList.remove(
          ...(isActive ? inactiveTextClasses : activeTextClasses)
        );
        b.classList.add(
          ...(isActive ? activeTextClasses : inactiveTextClasses)
        );

        const countEl = b.querySelector('span:last-child');
        if (countEl) {
          countEl.classList.toggle('text-amber-400', isActive);
          countEl.classList.toggle('text-zinc-400', !isActive);
        }
      });

      void applyFilter(filter);
    });
  });
}

initProjectFilter();
