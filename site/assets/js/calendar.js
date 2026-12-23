// Events page: draws the wall calendar from the lists on the page, moves finished events to
// "Past events", and makes a calendar file for the visitor's phone.
const DAY = 86400000;
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const toDate = (text) => new Date(`${text}T00:00:00Z`);
const toText = (date) => date.toISOString().slice(0, 10);
const today = toText(new Date(Date.now() + 3 * 3600000)); // Kitgum is three hours ahead of UTC
const long = (text) => toDate(text).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });

const upcoming = document.querySelector('[data-upcoming]');
const items = [...document.querySelectorAll('.event')].map((item) => ({
  item,
  from: item.dataset.from,
  to: item.dataset.to ?? item.dataset.from,
  kind: item.dataset.kind ?? 'event',
  title: item.querySelector('h3').textContent,
}));

/* Finished events go to their year */
const past = document.querySelector('[data-past]');
for (const { item, from, to } of items) {
  if (item.parentElement !== upcoming || to >= today) continue;
  const year = from.slice(0, 4);
  let box = past.querySelector(`[data-year="${year}"]`);
  if (!box) {
    box = Object.assign(document.createElement('details'), { className: 'question', open: true });
    box.dataset.year = year;
    box.append(Object.assign(document.createElement('summary'), { textContent: year }), Object.assign(document.createElement('ul'), { className: 'events' }));
    past.prepend(box);
  }
  box.querySelector('ul').prepend(item);
}

/* What happens on each day */
const terms = items.filter(({ kind }) => kind === 'term');
const days = new Map();
const mark = (day, kind, text) => days.set(day, { kind, text: [...(days.get(day)?.text ?? []), text] });
for (const { from, to, kind, title } of items) {
  if (kind === 'term') {
    mark(from, 'term', `${title} starts`);
    mark(to, 'term', `${title} ends`);
  } else {
    for (let day = from; day <= to; day = toText(new Date(+toDate(day) + DAY))) mark(day, kind, title);
  }
}

/* The calendar */
const calendar = document.querySelector('[data-calendar]');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const monthOf = (text) => Number(text.slice(0, 4)) * 12 + Number(text.slice(5, 7)) - 1;
const first = Math.min(...items.map(({ from }) => monthOf(from)));
const last = Math.max(monthOf(today), ...items.map(({ to }) => monthOf(to)));
let shown = monthOf(today);

function untilNext() {
  const next = [...days].filter(([day, { kind }]) => day >= today && kind !== 'holiday').sort(([a], [b]) => a.localeCompare(b))[0];
  if (!next) return null;
  const left = Math.round((toDate(next[0]) - toDate(today)) / DAY);
  return { day: next[0], text: next[1].text.join(', '), when: left === 0 ? 'Today' : left === 1 ? 'Tomorrow' : `In ${left} days` };
}

function draw() {
  const year = Math.floor(shown / 12);
  const month = shown % 12;
  const page = Object.assign(document.createElement('div'), { className: 'calendar__page' });
  page.append(Object.assign(document.createElement('h2'), { textContent: `${months[month]} ${year}` }));
  const grid = Object.assign(document.createElement('div'), { className: 'month' });
  for (const name of ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']) grid.append(Object.assign(document.createElement('b'), { textContent: name }));
  const note = Object.assign(document.createElement('p'), { className: 'calendar__note' });
  note.setAttribute('role', 'status');
  const say = (title, text) => note.replaceChildren(Object.assign(document.createElement('strong'), { textContent: title }), text);

  for (let date = new Date(Date.UTC(year, month, 1)); date.getUTCMonth() === month; date = new Date(+date + DAY)) {
    const day = toText(date);
    const info = days.get(day);
    const cell = Object.assign(document.createElement(info ? 'button' : 'span'), { textContent: date.getUTCDate() });
    if (date.getUTCDate() === 1) cell.style.gridColumnStart = ((date.getUTCDay() + 6) % 7) + 1;
    if (terms.some(({ from, to }) => day >= from && day <= to)) cell.classList.add('in-term');
    if (day === today) cell.classList.add('is-today');
    if (info) {
      cell.type = 'button';
      cell.classList.add('day', `day--${info.kind}`);
      cell.setAttribute('aria-pressed', false);
      cell.setAttribute('aria-label', `${long(day)}: ${info.text.join(', ')}`);
      cell.addEventListener('click', () => {
        for (const other of grid.querySelectorAll('.day')) other.setAttribute('aria-pressed', other === cell);
        say(info.text.join(', '), long(day));
      });
    }
    grid.append(cell);
  }
  const next = untilNext();
  const inTerm = terms.find(({ from, to }) => monthOf(from) <= shown && monthOf(to) >= shown);
  if (shown === monthOf(today) && next) say(`${next.when}: ${next.text}`, long(next.day));
  else if (inTerm) say(inTerm.title, `${long(inTerm.from)} to ${long(inTerm.to)}`);
  else if (grid.querySelector('.day')) say('Tap a marked day', 'See what happens on it.');
  else say('School holidays', 'Nothing is planned this month.');
  page.append(grid, note);
  return page;
}

function turn(step) {
  if (shown + step < first || shown + step > last) return;
  shown += step;
  const old = calendar.querySelector('.calendar__page:not(.is-torn)');
  const page = draw();
  old.after(page);
  for (const button of calendar.querySelectorAll('[data-turn]')) button.disabled = shown + Number(button.dataset.turn) < first || shown + Number(button.dataset.turn) > last;
  if (calm) return old.remove();
  // Forwards tears a page off. Backwards puts one back.
  const moving = step > 0 ? old : page;
  if (step < 0) old.remove();
  moving.classList.add('is-torn');
  moving.inert = true;
  const under = step < 0 ? old : page;
  if (step < 0) moving.after(under);
  const flight = [
    { transform: 'none', opacity: 1 },
    { transform: 'rotateX(14deg) rotate(3deg) translateY(2%)', opacity: 1, offset: 0.35 },
    { transform: 'rotateX(35deg) rotate(16deg) translate(12%, 95%)', opacity: 0 },
  ];
  moving.animate(flight, { duration: 620, easing: 'cubic-bezier(0.5, 0, 0.7, 0.6)', direction: step > 0 ? 'normal' : 'reverse', fill: 'both' }).finished.then((animation) => {
    animation.cancel();
    if (step > 0) return moving.remove();
    under.remove();
    moving.classList.remove('is-torn');
    moving.inert = false;
  });
}

const arrow = (step, label, path) => `<button class="calendar__turn" type="button" data-turn="${step}" aria-label="${label}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg></button>`;
calendar.innerHTML = `<div class="calendar__rings" aria-hidden="true">${'<i></i>'.repeat(6)}</div>${arrow(-1, 'Month before', 'M15 5l-7 7 7 7')}${arrow(1, 'Next month', 'M9 5l7 7-7 7')}`;
calendar.append(draw());
calendar.addEventListener('click', (event) => {
  const button = event.target.closest('[data-turn]');
  if (button) turn(Number(button.dataset.turn));
});
let startX;
calendar.addEventListener('touchstart', ({ touches }) => { startX = touches[0].clientX; }, { passive: true });
calendar.addEventListener('touchend', ({ changedTouches }) => {
  const moved = changedTouches[0].clientX - startX;
  if (Math.abs(moved) > 50) turn(moved < 0 ? 1 : -1);
});

/* A calendar file that phones and computers can open */
const compact = (text) => text.replaceAll('-', '');
const clean = (text) => text.replace(/[\\;,]/g, '\\$&');
document.querySelector('[data-save]').addEventListener('click', () => {
  const entries = [...days].filter(([day]) => day >= today).map(([day, { text }]) => [
    'BEGIN:VEVENT',
    `UID:${compact(day)}@giuliopastore.sc.ug`,
    `DTSTAMP:${compact(today)}T000000Z`,
    `DTSTART;VALUE=DATE:${compact(day)}`,
    `DTEND;VALUE=DATE:${compact(toText(new Date(+toDate(day) + DAY)))}`,
    `SUMMARY:${clean(`Giulio Pastore: ${text.join(', ')}`)}`,
    'END:VEVENT',
  ].join('\r\n'));
  const file = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Giulio Pastore Primary School//Website//EN', ...entries, 'END:VCALENDAR', ''].join('\r\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([file], { type: 'text/calendar' }));
  link.download = 'giulio-pastore-dates.ics';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
});
