// Admissions page: the height chart reads its classes from the table under it.
const $ = (selector) => document.querySelector(selector);
const rows = [...document.querySelectorAll('[data-ages]')];
const classChoice = $('[data-class-choice]');
let current;

function show(age) {
  const row = rows.find((item) => item.dataset.ages.split(' ').includes(String(age)));
  const [name, usualAge, learns] = [...row.cells].map((cell) => cell.textContent);
  current = name.replace(/ \(.*/, '');
  $('[data-class-name]').textContent = current;
  $('[data-class-age]').textContent = `Usual age: ${usualAge}`;
  $('[data-class-learns]').textContent = learns;
  $('[data-class-fees]').href = `/fees.html#${row.dataset.code}`;
  $('#age').setAttribute('aria-valuetext', `${age} years, ${current}`);

  // A two-year-old is about half as tall as a pupil of thirteen
  const grow = 0.52 + ((age - 2) / 11) * 0.48;
  $('[data-child]').style.setProperty('--grow', grow);
  $('[data-mark]').style.setProperty('--top', `${360 - 302 * 1.08 * grow}px`);
  $('[data-age-text]').textContent = `${age} years`;
}

$('[data-measure]').hidden = false;
$('[data-ages-table]').open = false;
$('#age').addEventListener('input', ({ target }) => show(target.value));
$('[data-class-apply]').addEventListener('click', () => { classChoice.value = current; });
show($('#age').value);
