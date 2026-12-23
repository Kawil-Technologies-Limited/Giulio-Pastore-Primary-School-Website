// Vacancies page: chooses the open or the closed view before the page is drawn, so nothing jumps.
document.documentElement.dataset.vacancies = Date.now() < Date.parse(document.currentScript.dataset.closes) ? 'open' : 'closed';
