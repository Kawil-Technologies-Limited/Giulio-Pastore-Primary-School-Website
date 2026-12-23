// Vacancies page: the chosen post, the size of the files, days left and the reference number.
// closing.js decides between the open and the closed view.
const form = document.getElementById('job-form');
const closes = Date.parse(document.querySelector('[data-closes]').dataset.closes);
const LIMIT = 7.5;

const hoursLeft = (closes - Date.now()) / 3600000;
const left = document.querySelector('[data-left]');
if (hoursLeft >= 48) left.textContent = `, ${Math.floor(hoursLeft / 24)} days from now`;
else if (hoursLeft > 1) left.textContent = `, ${Math.floor(hoursLeft)} hours from now`;

// If the page stays open past the closing time, the form closes too
const checkTime = () => { if (Date.now() >= closes) document.documentElement.dataset.vacancies = 'closed'; };
setInterval(checkTime, 30000);
form.addEventListener('submit', (event) => {
  checkTime();
  if (Date.now() < closes) return;
  event.preventDefault();
  event.stopImmediatePropagation();
}, { capture: true });

const chosen = document.querySelector('[data-chosen]');
const showPost = () => {
  const post = document.querySelector('[name="position"]:checked');
  chosen.textContent = post ? `You are applying for: ${post.value}.` : 'Choose a chair above, then fill in this form.';
};
for (const input of document.querySelectorAll('[name="position"]')) input.addEventListener('change', showPost);
showPost();

/* Files */
const files = [...form.querySelectorAll('[type="file"]')];
const meter = form.querySelector('[data-meter]');
const sizeText = form.querySelector('[data-size-text]');
const inMB = (bytes) => bytes / 1048576;
function weigh() {
  const total = inMB(files.reduce((sum, { files: [file] }) => sum + (file?.size ?? 0), 0));
  for (const input of files) {
    const [file] = input.files;
    const types = input.accept.split(',');
    const wrongType = file && !types.some((type) => file.name.toLowerCase().endsWith(type));
    input.setCustomValidity(wrongType ? `Please choose a ${types.map((type) => type.slice(1).toUpperCase()).join(' or ')} file.` : '');
    input.closest('.upload').classList.toggle('is-ready', Boolean(file) && !wrongType);
  }
  meter.value = Math.min(total, LIMIT);
  if (total > LIMIT) {
    files.findLast(({ files: [file] }) => file).setCustomValidity('Your files are too large together. Please use smaller ones.');
    sizeText.textContent = `${total.toFixed(1)} MB is too large. Take away ${(total - LIMIT).toFixed(1)} MB or more.`;
  } else {
    sizeText.textContent = total ? `${total.toFixed(1)} MB used of 7.5 MB.` : 'No files yet. You have 7.5 MB.';
  }
}
for (const input of files) input.addEventListener('change', weigh);

/* A reference number that the applicant and the school can both see */
const reference = form.elements.reference;
const newReference = () => {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const code = [...crypto.getRandomValues(new Uint8Array(6))].map((n) => letters[n % letters.length]).join('');
  reference.value = `GP-${code}`;
};
newReference();
form.addEventListener('form-done', () => {
  form.querySelector('[data-reference]').textContent = reference.value;
  form.querySelector('[data-receipt]').hidden = false;
  newReference();
  weigh();
  showPost();
});
