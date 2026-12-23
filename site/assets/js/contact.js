// Contact page: office hours, help for each topic, the paper plane and the map.
const $ = (selector) => document.querySelector(selector);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Office hours, always in Kitgum time. Change the times here and in contact-us.html. */
const WEEKDAY = { opens: 7.5, closes: 17 };
const HOURS = { Monday: WEEKDAY, Tuesday: WEEKDAY, Wednesday: WEEKDAY, Thursday: WEEKDAY, Friday: WEEKDAY, Saturday: { opens: 9, closes: 13 } };
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const clock = (time) => `${Math.floor(time) % 12 || 12}:${String(Math.round((time % 1) * 60)).padStart(2, '0')} ${time < 12 ? 'am' : 'pm'}`;

function kitgumNow() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Kampala', weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (type) => parts.find((part) => part.type === type).value;
  return { day: get('weekday'), time: Number(get('hour')) + Number(get('minute')) / 60 };
}
function officeLine({ day, time }) {
  const today = HOURS[day];
  if (today && time >= today.opens && time < today.closes) return `The office is usually open now, until ${clock(today.closes)}.`;
  if (today && time < today.opens) return `The office opens today at ${clock(today.opens)}.`;
  let next = DAYS.indexOf(day);
  do next = (next + 1) % 7; while (!HOURS[DAYS[next]]);
  const tomorrow = next === (DAYS.indexOf(day) + 1) % 7;
  return `The office is closed now. It opens ${tomorrow ? 'tomorrow' : `on ${DAYS[next]}`} at ${clock(HOURS[DAYS[next]].opens)}.`;
}
const sun = Object.assign(document.createElement('span'), { className: 'hours__sun' });
function showHours() {
  const now = kitgumNow();
  $('[data-office-now]').textContent = officeLine(now);
  $('[data-office-line]').textContent = `In Kitgum it is ${now.day}, ${clock(now.time)}.`;
  for (const row of document.querySelectorAll('[data-day]')) row.classList.toggle('is-today', row.dataset.day === now.day);
  // The track runs from 6 am to 6 pm
  sun.style.setProperty('--now', `${((now.time - 6) / 12) * 100}%`);
  sun.hidden = now.time < 6 || now.time > 18;
  $(`[data-day="${now.day}"] .hours__track`).append(sun);
}
showHours();
setInterval(showHours, 30000);

/* Some topics are quicker by phone */
const help = {
  Fees: ['For a quick answer on fees, call the bursar on ', '0775 948 075', 'tel:+256775948075'],
  'Partnership or donation': ['To talk about working together, call the director on ', '0782 848 653', 'tel:+256782848653'],
  Admission: ['You can also ask about places on WhatsApp, ', '0774 232 363', 'https://wa.me/256774232363'],
};
const helpLine = $('[data-topic-help]');
const form = $('form[data-app-form]');
form.addEventListener('change', ({ target }) => {
  if (target.name !== 'subject') return;
  const found = help[target.value];
  helpLine.hidden = !found;
  if (found) helpLine.replaceChildren(found[0], Object.assign(document.createElement('a'), { textContent: found[1], href: found[2] }), '.');
});
form.addEventListener('reset', () => { helpLine.hidden = true; });

/* The message leaves as a paper plane */
const load = (name) => new Promise((resolve, reject) => {
  const script = Object.assign(document.createElement('script'), { src: `/assets/vendor/${name}.min.js`, onload: resolve, onerror: reject });
  document.head.append(script);
});
form.addEventListener('focusin', () => {
  if (!calm) load('gsap').then(() => load('MotionPathPlugin')).catch(() => { /* the form works without the plane */ });
}, { once: true });
form.addEventListener('form-done', () => {
  if (calm || !window.MotionPathPlugin) return;
  const plane = $('[data-plane]');
  gsap.registerPlugin(MotionPathPlugin);
  gsap.killTweensOf(plane);
  plane.classList.add('is-flying');
  const far = innerWidth;
  gsap.timeline({ onComplete: () => { plane.classList.remove('is-flying'); gsap.set(plane, { clearProps: 'all' }); } })
    .to(plane, { x: -18, y: 10, rotation: -6, duration: 0.35, ease: 'power2.out' })
    .to(plane, { duration: 1.9, ease: 'power1.in', motionPath: { path: [{ x: -18, y: 10 }, { x: far * 0.25, y: 60 }, { x: far * 0.5, y: -140 }, { x: far * 1.1, y: -520 }], curviness: 1.3 } })
    .to(plane, { rotation: -22, duration: 1.4, ease: 'sine.inOut' }, 0.6)
    .set(plane, { x: 0, y: 0, rotation: 0, opacity: 0 })
    .to(plane, { opacity: innerWidth < 1024 ? 0 : 1, duration: innerWidth < 1024 ? 0 : 0.6 });
});

/* Google's map loads only when asked for, to save data */
const mapButton = $('[data-show-map]');
mapButton.hidden = false;
mapButton.addEventListener('click', () => {
  if (!navigator.onLine) {
    mapButton.textContent = 'The map needs internet. Tap to try again';
    return;
  }
  const map = Object.assign(document.createElement('iframe'), {
    title: 'Google map of Giulio Pastore Primary School',
    src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2749.7791573451873!2d32.883528632922996!3d3.2902849931191547!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1773ef4e43dd04a7%3A0x5d9eba382f922c45!2sGIULIO%20PASTORE%20PRIMARY%20SCHOOL!5e1!3m2!1sen!2sus!4v1787470540071!5m2!1sen!2sus',
    allowFullscreen: true,
    referrerPolicy: 'strict-origin-when-cross-origin',
  });
  $('[data-map]').replaceChildren(map);
  map.focus();
  mapButton.hidden = true;
});
