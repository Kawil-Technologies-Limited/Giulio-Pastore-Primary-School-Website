// Offline page: the lamp, and a message when the internet returns.
const lamp = document.querySelector('[data-lamp]');
lamp.addEventListener('click', () => lamp.setAttribute('aria-pressed', lamp.getAttribute('aria-pressed') !== 'true'));

const message = document.querySelector('[data-net]');
const back = () => { message.textContent = 'You are back online. Tap “Try again” to open the page you wanted.'; };
addEventListener('online', back);
