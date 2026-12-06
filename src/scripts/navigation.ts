export function initNavigation() {
  const header = document.getElementById('site-header');
  const headerInner = document.getElementById('header-inner');
  const navPill = document.getElementById('nav-pill');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  menuBtn?.addEventListener('click', () => {
    mobileMenu?.classList.toggle('hidden');
  });

  document.querySelectorAll('.mobile-nav-link').forEach((el) => {
    el.addEventListener('click', () => {
      mobileMenu?.classList.add('hidden');
    });
  });

  if (!header || !headerInner || !navPill) return;

  let lastScrollY = window.scrollY;
  let ticking = false;

  const pillScrolledClasses = [
    'bg-white/75',
    'backdrop-blur-md',
    'shadow-sm',
    'shadow-black/5',
    'ring-1',
    'ring-black/6',
  ];

  const updateHeader = () => {
    const currentY = window.scrollY;
    const isMenuOpen = mobileMenu && !mobileMenu.classList.contains('hidden');

    // Near top: completely borderless & blended with the hero canvas
    if (currentY < 48) {
      header.classList.remove('-translate-y-full', 'opacity-0', 'pointer-events-none');
      headerInner.classList.remove('py-3');
      headerInner.classList.add('py-5');
      navPill.classList.remove(...pillScrolledClasses);
    } else {
      headerInner.classList.remove('py-5');
      headerInner.classList.add('py-3');
      navPill.classList.add(...pillScrolledClasses);

      // Scrolling down: hide smoothly so navbar doesn't stick in the way
      if (currentY > lastScrollY + 6 && currentY > 110 && !isMenuOpen) {
        header.classList.add('-translate-y-full', 'opacity-0', 'pointer-events-none');
      } else if (currentY < lastScrollY - 4) {
        // Scrolling up: reveal subtly as blended floating pill
        header.classList.remove('-translate-y-full', 'opacity-0', 'pointer-events-none');
      }
    }

    lastScrollY = currentY;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateHeader();
}

initNavigation();
