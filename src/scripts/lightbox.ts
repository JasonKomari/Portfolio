interface LightboxItem {
  src: string;
  caption: string;
  section: string;
}

export function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const dataEl = document.getElementById('lightbox-data');
  const imgEl = document.getElementById('lightbox-img') as HTMLImageElement | null;
  const captionEl = document.getElementById('lightbox-caption');
  const sectionEl = document.getElementById('lightbox-section');
  const counterEl = document.getElementById('lightbox-counter');

  if (!lightbox || !dataEl || !imgEl) return;

  const images: LightboxItem[] = JSON.parse(dataEl.textContent || '[]');
  let currentIndex = 0;

  function showImage(index: number) {
    if (!images.length || !imgEl) return;
    currentIndex = (index + images.length) % images.length;
    const item = images[currentIndex];
    imgEl.src = item.src;
    imgEl.alt = item.caption;
    if (sectionEl) sectionEl.textContent = item.section;
    if (captionEl) captionEl.textContent = item.caption;
    if (counterEl) {
      counterEl.textContent = `${currentIndex + 1} / ${images.length}`;
    }
  }

  function openLightbox(index: number) {
    showImage(index);
    lightbox?.classList.remove('hidden');
    lightbox?.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox?.classList.add('hidden');
    lightbox?.classList.remove('flex');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.lightbox-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-lightbox-index') || 0);
      openLightbox(idx);
    });
  });

  document
    .getElementById('lightbox-close')
    ?.addEventListener('click', closeLightbox);
  document
    .getElementById('lightbox-prev')
    ?.addEventListener('click', () => showImage(currentIndex - 1));
  document
    .getElementById('lightbox-next')
    ?.addEventListener('click', () => showImage(currentIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
    if (e.key === 'ArrowRight') showImage(currentIndex + 1);
  });
}

initLightbox();
