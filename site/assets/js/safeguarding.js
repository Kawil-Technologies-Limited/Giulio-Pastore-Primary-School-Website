// Child safeguarding: writes the names of trusted adults on the fingers of the hand.
// Nothing is saved or sent.
const form = document.querySelector('[data-hand-form]');
const LENGTHS = { 1: 88, 2: 104, 3: 120, 4: 102, 5: 80 }; // room on each finger

function write(input) {
  const finger = input.dataset.finger;
  const text = document.querySelector(`[data-name="${finger}"]`);
  text.textContent = input.value.trim() || finger;
  text.removeAttribute('textLength');
  if (text.getComputedTextLength() > LENGTHS[finger]) {
    text.setAttribute('textLength', LENGTHS[finger]);
    text.setAttribute('lengthAdjust', 'spacingAndGlyphs');
  }
}
const inputs = [...form.querySelectorAll('input')];
for (const input of inputs) input.addEventListener('input', () => write(input));
document.fonts.ready.then(() => inputs.forEach(write));

const print = form.querySelector('[data-print]');
const wipe = form.querySelector('[data-wipe]');
print.hidden = wipe.hidden = false;
print.addEventListener('click', () => window.print());
wipe.addEventListener('click', () => {
  form.reset();
  inputs.forEach(write);
  inputs[0].focus();
});
form.addEventListener('submit', (event) => event.preventDefault());
