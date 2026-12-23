// Shared behaviour for every page. The site still works if this file fails to load.
document.documentElement.classList.add('js');

for (const el of document.querySelectorAll('span[data-year]')) {
  el.textContent = new Date().getFullYear();
}

// Mark the current page in the menus
const here = location.pathname.replace(/index\.html$/, '').replace(/\.html$/, '') || '/';
for (const link of document.querySelectorAll('.main-nav a, .thumb-bar a:not([data-menu-open]), .menu-sheet a')) {
  const url = new URL(link.href);
  if (url.origin === location.origin && url.pathname.replace(/\.html$/, '') === here) {
    link.setAttribute('aria-current', 'page');
  }
}

// Phone menu
const menu = document.getElementById('menu-sheet');
if (menu?.showModal) {
  document.querySelector('[data-menu-open]').addEventListener('click', (event) => {
    event.preventDefault();
    menu.showModal();
  });
  menu.addEventListener('click', (event) => {
    if (event.target === menu || event.target.closest('[data-menu-close], [data-install], a')) menu.close();
  });
}

// Class finder. It follows the standard tab pattern: arrow keys move between classes.
for (const finder of document.querySelectorAll('[data-class-finder]')) {
  const tabs = [...finder.querySelectorAll('[role="tab"]')];
  const choose = (tab, focus) => {
    for (const item of tabs) {
      const on = item === tab;
      item.setAttribute('aria-selected', on);
      item.tabIndex = on ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !on;
    }
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => choose(tab));
    tab.addEventListener('keydown', (event) => {
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      choose(tabs.at(next % tabs.length), true);
    });
  });
  choose(tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') ?? tabs[0]);
}
