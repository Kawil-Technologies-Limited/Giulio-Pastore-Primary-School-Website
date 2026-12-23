// School life page: the photo lines swing as they move, and photos open full screen.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lines = [...document.querySelectorAll('[data-line]')];

if (!calm) {
  const near = new Set();
  const watcher = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) near[isIntersecting ? 'add' : 'delete'](target);
  });
  const rest = new Map();
  const swing = (line, moved) => {
    line.style.setProperty('--swing', `${Math.max(-6, Math.min(6, moved * 0.22))}deg`);
    clearTimeout(rest.get(line));
    rest.set(line, setTimeout(() => line.style.setProperty('--swing', '0deg'), 90));
  };
  let top = scrollY;
  addEventListener('scroll', () => {
    const moved = scrollY - top;
    top = scrollY;
    for (const line of near) swing(line, moved * 0.4);
  }, { passive: true });
  for (const line of lines) {
    watcher.observe(line);
    let left = line.scrollLeft;
    line.addEventListener('scroll', () => {
      swing(line, line.scrollLeft - left);
      left = line.scrollLeft;
    }, { passive: true });
  }
}

/* The photo viewer loads when the first line comes near */
const photos = document.querySelector('[data-photos]');
new IntersectionObserver(async ([entry], observer) => {
  if (!entry.isIntersecting) return;
  observer.disconnect();
  document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: '/assets/vendor/photoswipe.css' }));
  const { default: Lightbox } = await import('/assets/vendor/photoswipe-lightbox.esm.min.js');
  const viewer = new Lightbox({ gallery: lines, children: 'a', pswpModule: () => import('/assets/vendor/photoswipe.esm.min.js'), showHideAnimationType: calm ? 'none' : 'zoom' });
  viewer.on('uiRegister', () => viewer.pswp.ui.registerElement({
    name: 'caption', order: 9, isButton: false, appendTo: 'root',
    onInit: (box, pswp) => pswp.on('change', () => { box.textContent = pswp.currSlide.data.element?.querySelector('img').alt ?? ''; }),
  }));
  viewer.init();
}, { rootMargin: '300px 0px' }).observe(photos);
