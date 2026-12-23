// Privacy page: shows what the website has saved on this phone, and empties it.
import './outbox.js';
import { answer, setAnswer } from './visits.js';

const pocket = document.querySelector('[data-pocket]');
const said = pocket.querySelector('[data-pocket-said]');
const listKeys = () => Object.keys(localStorage).filter((key) => key.startsWith('list-'));
const quietly = async (read) => { try { return await read(); } catch { return 0; } };

const count = {
  pages: async () => (await (await caches.open('school-pages')).keys()).length,
  ticks: () => listKeys().reduce((sum, key) => sum + JSON.parse(localStorage.getItem(key)).length, 0),
  forms: async () => (await self.outbox.all()).length,
  opened: () => Number(localStorage.getItem('page-views') ?? 0),
};
const empty = {
  pages: () => caches.delete('school-pages'),
  ticks: () => listKeys().forEach((key) => localStorage.removeItem(key)),
  forms: () => self.outbox.clear(),
  opened: () => localStorage.removeItem('page-views'),
};

async function look() {
  for (const [name, read] of Object.entries(count)) {
    const total = await quietly(read);
    pocket.querySelector(`[data-${name}]`).textContent = total;
    pocket.querySelector(`[data-empty="${name}"]`).disabled = !total;
  }
}
for (const button of pocket.querySelectorAll('[data-empty]')) {
  button.addEventListener('click', async () => {
    await quietly(empty[button.dataset.empty]);
    await look();
    said.textContent = 'Removed from this phone.';
  });
}
const visits = pocket.querySelector('[data-count-switch]');
visits.checked = answer() === 'yes';
visits.addEventListener('change', () => {
  setAnswer(visits.checked);
  said.textContent = visits.checked ? 'Thank you. Your visits will be counted.' : 'Your visits will not be counted.';
});

pocket.querySelector('[data-pocket-wait]').remove();
pocket.querySelector('.pocket__list').hidden = false;
look();
