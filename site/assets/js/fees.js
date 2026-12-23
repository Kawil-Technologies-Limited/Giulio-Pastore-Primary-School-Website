// Fees page: builds the payment slip from the fees table and the class lists on the same page.
// To change a fee, edit the table in fees.html. Nothing needs to change here.
import { startList } from './lists.js';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const money = (amount) => `UGX ${amount.toLocaleString('en-US')}`;
const has = (element, code) => element.dataset.classes.split(' ').includes(code);
const texts = (box, name) => [...box.querySelectorAll(`[${name}] li`)].filter((item) => !item.dataset.only || item.dataset.only === code).map((item) => item.textContent);

const fees = $$('tr[data-fee]');
const lists = $$('.need');
const optionBox = $('[data-options]');
let code;

function showOptions() {
  const wanted = optionBox.querySelector(':checked')?.value;
  const options = fees.filter((row) => has(row, code)).map((row) => row.dataset.option);
  const chosen = options.includes(wanted) ? wanted : options[0];
  optionBox.querySelectorAll('label').forEach((label) => label.remove());
  for (const option of options) {
    const label = Object.assign(document.createElement('label'), { className: 'topic' });
    const input = Object.assign(document.createElement('input'), { type: 'radio', name: 'option', value: option, checked: option === chosen });
    label.append(input, Object.assign(document.createElement('span'), { textContent: option }));
    optionBox.append(label);
  }
}

function showSlip() {
  const option = optionBox.querySelector(':checked').value;
  const name = $('[name="class"]:checked').dataset.name;
  const row = fees.find((item) => has(item, code) && item.dataset.option === option);
  const need = lists.find((item) => has(item, code) && (!item.dataset.option || item.dataset.option === option));
  const fee = Number(row.dataset.fee);
  const cash = [...need.querySelectorAll('[data-amount]')].reduce((sum, item) => sum + Number(item.dataset.amount), 0);
  const items = [...texts(need, 'data-bring'), ...texts(need, 'data-stationery')];

  $('[data-slip-class]').textContent = name;
  $('[data-slip-option]').textContent = `${option}. One term`;
  $('[data-slip-first]').textContent = money(fee * 0.75);
  $('[data-slip-rest]').textContent = money(fee * 0.25);
  $('[data-slip-fee]').textContent = money(fee);
  $('[data-slip-cash]').textContent = money(cash);
  $('[data-slip-boarding]').hidden = !option.startsWith('Boarding');
  for (const item of fees) item.classList.toggle('is-chosen', item === row);

  // A fresh copy of the list, so each class keeps its own ticks
  const old = $('[data-slip-list]');
  const box = old.cloneNode(true);
  box.dataset.checklist = `fees-${need.dataset.classes}-${need.dataset.option ?? ''}`;
  box.querySelector('ul').replaceChildren(...items.map((text) => {
    const item = document.createElement('li');
    const label = document.createElement('label');
    label.append(Object.assign(document.createElement('input'), { type: 'checkbox', value: text }), Object.assign(document.createElement('span'), { textContent: text }));
    item.append(label);
    return item;
  }));
  old.replaceWith(box);
  startList(box);

  const message = [
    `Giulio Pastore Primary School: ${name}, ${option.toLowerCase()}`,
    `Pay before the first day: ${money(fee * 0.75)}`,
    `Pay later in the term: ${money(fee * 0.25)}`,
    `Other payments: ${texts(need, 'data-cash').join('; ')}`,
    '', 'To bring:', ...items.map((item) => `- ${item}`),
    '', `https://giuliopastore.sc.ug/fees#${code}`,
  ].join('\n');
  $('[data-slip-share]').href = `https://wa.me/?text=${encodeURIComponent(message)}`;
}

function choose(next) {
  code = next;
  $(`[name="class"][value="${code}"]`).checked = true;
  showOptions();
  showSlip();
}
const fromAddress = () => {
  const wanted = location.hash.slice(1);
  return $(`[name="class"][value="${CSS.escape(wanted)}"]`) ? wanted : undefined;
};

// The page already shows Primary One. This fills in the class from the address, if there is one
choose(fromAddress() ?? 'P1');
addEventListener('hashchange', () => { if (fromAddress()) choose(fromAddress()); });
$('.tool__choices').addEventListener('change', ({ target }) => {
  if (target.name === 'class') {
    history.replaceState(null, '', `#${target.value}`);
    choose(target.value);
  } else showSlip();
});
$('[data-slip-print]').addEventListener('click', () => print());
