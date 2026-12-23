// School life page: the photo lines swing as they move. photos.js opens the photos.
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
