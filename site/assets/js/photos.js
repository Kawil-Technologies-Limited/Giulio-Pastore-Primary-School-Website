// Full-screen photo viewer. Put data-photos around the photos and data-album on each group.
// Each photo is a link to its large copy, with data-pswp-width and data-pswp-height.
// The viewer loads when the photos come near.
const area = document.querySelector('[data-photos]');
new IntersectionObserver(async ([entry], observer) => {
  if (!entry.isIntersecting) return;
  observer.disconnect();
  document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: '/assets/vendor/photoswipe.css' }));
  const { default: Lightbox } = await import('/assets/vendor/photoswipe-lightbox.esm.min.js');
  const viewer = new Lightbox({
    gallery: [...area.querySelectorAll('[data-album]')],
    children: 'a[data-pswp-width]',
    pswpModule: () => import('/assets/vendor/photoswipe.esm.min.js'),
    showHideAnimationType: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'none' : 'zoom',
  });
  viewer.on('uiRegister', () => viewer.pswp.ui.registerElement({
    name: 'caption', order: 9, isButton: false, appendTo: 'root',
    onInit: (box, pswp) => pswp.on('change', () => { box.textContent = pswp.currSlide.data.element?.querySelector('img').alt ?? ''; }),
  }));
  viewer.init();
}, { rootMargin: '300px 0px' }).observe(area);
