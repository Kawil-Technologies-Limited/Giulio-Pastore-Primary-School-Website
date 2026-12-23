// Staff page: find people by name, job or team. The cards slide to their new places.
const $ = (selector) => document.querySelector(selector);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finder = $('[data-finder]');
const search = $('#find-person');
const teams = [...document.querySelectorAll('[data-team]')];
const people = [...document.querySelectorAll('[data-find]')];

// "nurse" finds the nurse, not the nursery. Part of a word is used only when no whole word matches
const whole = (card, word) => card.dataset.find.split(/[^a-z]+/).includes(word);
const matches = (word) => (people.some((card) => whole(card, word)) ? (card) => whole(card, word) : (card) => card.dataset.find.includes(word));

function find() {
  const words = search.value.toLowerCase().split(/\s+/).filter(Boolean).map(matches);
  const team = finder.querySelector(':checked').value;
  const before = new Map(people.filter((card) => card.offsetParent).map((card) => [card, card.getBoundingClientRect()]));

  let found = 0;
  for (const group of teams) {
    let shown = 0;
    for (const card of group.querySelectorAll('[data-find]')) {
      card.hidden = !words.every((match) => match(card));
      if (!card.hidden) shown++;
    }
    group.hidden = !shown || (team !== '' && team !== group.dataset.team);
    if (!group.hidden) found += shown;
  }
  $('[data-found]').textContent = found ? `${found} ${found === 1 ? 'person' : 'people'}` : 'No one matches. Try a shorter word, or choose Everyone.';
  if (calm) return;

  for (const card of people) {
    if (!card.offsetParent) continue;
    const now = card.getBoundingClientRect();
    if (now.top > innerHeight || now.bottom < 0) continue;
    const old = before.get(card);
    const start = old ? { transform: `translate(${old.left - now.left}px, ${old.top - now.top}px)` } : { transform: 'scale(0.85)', opacity: 0 };
    card.animate([start, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
  }
}

finder.hidden = false;
finder.addEventListener('submit', (event) => event.preventDefault());
finder.addEventListener('input', find);
find();
