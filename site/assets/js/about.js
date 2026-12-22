// Our story: the sun shows the year being read, and turns a little for each one.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const events = [...document.querySelectorAll('[data-year]:is(li)')];
const yearText = document.querySelector('[data-dial-year]');
const rays = document.querySelector('[data-dial-rays]');
let shown = 1974;
let counting;

const show = (item) => {
  for (const other of events) other.classList.toggle('is-now', other === item);
  const target = Number(item.dataset.year);
  if (target === shown) return;
  rays.style.transform = `rotate(${(events.indexOf(item) * 360) / events.length}deg)`;
  cancelAnimationFrame(counting);
  if (calm) {
    shown = target;
    yearText.textContent = target;
    return;
  }
  const from = shown;
  const start = performance.now();
  const count = (now) => {
    const part = Math.min((now - start) / 600, 1);
    shown = Math.round(from + (target - from) * part);
    yearText.textContent = shown;
    if (part < 1) counting = requestAnimationFrame(count);
  };
  counting = requestAnimationFrame(count);
};

const watcher = new IntersectionObserver((entries) => {
  for (const entry of entries) if (entry.isIntersecting) show(entry.target);
}, { rootMargin: '-40% 0px -59% 0px' });
events.forEach((item) => watcher.observe(item));

// The chosen value slides in
if (!calm) {
  for (const panel of document.querySelectorAll('.value')) {
    new MutationObserver(() => {
      if (!panel.hidden) panel.animate([{ transform: 'translateY(1rem)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'ease-out' });
    }).observe(panel, { attributeFilter: ['hidden'] });
  }
}
