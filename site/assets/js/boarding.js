// Boarding page: ticked items drop into the trunk. lists.js keeps the ticks.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const box = document.querySelector('[data-checklist="boarding"]');
const trunk = box.querySelector('[data-trunk]');
const inside = box.querySelector('[data-inside]');
const label = box.querySelector('[data-trunk-label]');
const inputs = [...box.querySelectorAll('.checklist input')];
const packed = new Map();

function pack(moving) {
  for (const input of inputs) {
    if (!input.checked) {
      packed.get(input)?.remove();
      packed.delete(input);
    } else if (!packed.has(input)) {
      const item = Object.assign(document.createElement('span'), { textContent: input.dataset.short });
      inside.append(item);
      packed.set(input, item);
      if (moving && !calm) {
        const from = input.getBoundingClientRect();
        const to = item.getBoundingClientRect();
        const x = from.left - to.left;
        const y = from.top - to.top;
        item.animate([
          { transform: `translate(${x}px, ${y}px) scale(0.7)` },
          { transform: `translate(${x * 0.4}px, ${Math.min(y, 0) - 90}px) rotate(-8deg)`, offset: 0.55 },
          { transform: 'none' },
        ], { duration: 700, easing: 'cubic-bezier(0.4, 0, 0.3, 1)' });
      }
    }
  }
  const left = inputs.length - packed.size;
  label.textContent = !packed.size ? 'Empty' : left ? `${left} to go` : 'Ready for school';
  clearTimeout(pack.timer);
  pack.timer = setTimeout(() => trunk.classList.toggle('is-full', !left), moving && !left && !calm ? 750 : 0);
}
box.addEventListener('change', () => pack(true));
pack(false);
