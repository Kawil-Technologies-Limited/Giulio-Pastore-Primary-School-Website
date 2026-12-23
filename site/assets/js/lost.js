// Page not found: guesses the page from the address, such as /admision or /old/Fees.html
const PAGES = {
  'about-us': 'About us', 'academic-program': 'Academics', admissions: 'Admissions', boarding: 'Boarding', circulars: 'Parent circulars',
  'contact-us': 'Contact us', fees: 'Fees and requirements', 'golden-jubilee-celebration-2024': 'Golden Jubilee', 'job-application': 'Vacancies',
  privacy: 'Privacy', safeguarding: 'Child safeguarding', 'school-events': 'Events and term dates', 'school-gallery': 'Photo gallery',
  'school-life': 'School life', 'school-news': 'School news', 'school-staff': 'Staff and leadership',
};
const OTHER_WORDS = {
  about: 'about-us', history: 'about-us', academics: 'academic-program', subjects: 'academic-program', admission: 'admissions', apply: 'admissions',
  register: 'admissions', dormitory: 'boarding', circular: 'circulars', contact: 'contact-us', contacts: 'contact-us', requirements: 'fees', payment: 'fees',
  jubilee: 'golden-jubilee-celebration-2024', jobs: 'job-application', job: 'job-application', vacancies: 'job-application', careers: 'job-application',
  events: 'school-events', calendar: 'school-events', term: 'school-events', gallery: 'school-gallery', photos: 'school-gallery', sports: 'school-life',
  clubs: 'school-life', news: 'school-news', blog: 'school-news', staff: 'school-staff', teachers: 'school-staff',
};

// How many letters must change to turn one word into the other
function difference(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
    row = next;
  }
  return row[b.length];
}

const asked = location.pathname.toLowerCase().split('/').filter(Boolean).pop()?.replace(/\.\w+$/, '').replace(/[_\s]|%20/g, '-') ?? '';
const words = [...Object.keys(PAGES).map((page) => [page, page]), ...Object.entries(OTHER_WORDS)];
const best = words
  .map(([word, page]) => ({ page, score: Math.min(...[asked, ...asked.split('-')].filter((part) => part.length > 2).map((part) => difference(part, word) / word.length)) }))
  .sort((a, b) => a.score - b.score)[0];

if (best.score <= 0.34) {
  const guess = document.querySelector('[data-guess]');
  const link = guess.querySelector('a');
  link.href = `/${best.page}.html`;
  link.textContent = PAGES[best.page];
  guess.hidden = false;
}
