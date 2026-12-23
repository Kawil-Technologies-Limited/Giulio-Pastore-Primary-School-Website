// Lists to tick, such as what to bring. Ticks are kept on this phone only.
const saved = (key) => { try { return JSON.parse(localStorage.getItem(key)) ?? []; } catch { return []; } };
const save = (key, values) => { try { localStorage.setItem(key, JSON.stringify(values)); } catch { /* not saved */ } };

export function startList(box) {
  const key = `list-${box.dataset.checklist}`;
  const inputs = [...box.querySelectorAll('.checklist input')];
  const foot = box.querySelector('.checklist__foot');
  const before = new Set(saved(key));
  const count = () => {
    const ready = inputs.filter((input) => input.checked);
    foot.querySelector('[data-count]').textContent = ready.length === inputs.length ? 'Everything is ready' : `${ready.length} of ${inputs.length} ready`;
    return ready;
  };
  for (const input of inputs) input.checked = before.has(input.value);
  foot.hidden = false;
  count();
  box.addEventListener('change', () => save(key, count().map((input) => input.value)));
  foot.querySelector('button').addEventListener('click', () => {
    for (const input of inputs) input.checked = false;
    box.dispatchEvent(new Event('change'));
  });
}
for (const box of document.querySelectorAll('[data-checklist]')) startList(box);
