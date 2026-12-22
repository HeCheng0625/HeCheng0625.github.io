(() => {
  const root = document.documentElement;
  const menu = document.querySelector('.navbar-toggler');
  menu.addEventListener('click', () => {
    const open = document.getElementById('navbarNav').classList.toggle('show');
    menu.classList.toggle('collapsed', !open);
    menu.setAttribute('aria-expanded', String(open));
  });
  const toggle = document.getElementById('light-toggle');
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  function currentTheme() {
    return root.dataset.theme || (systemDark.matches ? 'dark' : 'light');
  }
  toggle.addEventListener('click', () => {
    root.dataset.theme = currentTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.themeSetting = root.dataset.theme;
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  });

  const query = document.getElementById('query');
  if (!query) return;
  const groups = Array.from(document.querySelectorAll('#papers ol.bibliography'), list => ({
    list,
    heading: list.previousElementSibling,
    entries: Array.from(list.querySelectorAll('article'), article => ({
      item: article.closest('li'),
      text: [article.dataset.name, article.dataset.year, article.textContent].join(' ').toLowerCase()
    }))
  }));
  function filter() {
    const terms = query.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    groups.forEach(({ list, heading, entries }) => {
      const before = count;
      entries.forEach(({ item, text }) => {
        item.hidden = !terms.every(term => text.includes(term));
        if (!item.hidden) count++;
      });
      list.hidden = heading.hidden = before === count;
    });
    document.getElementById('result').textContent = count ? count + (count === 1 ? ' paper' : ' papers') : 'No matches';
  }
  document.querySelector('.search-tools').hidden = false;
  query.addEventListener('input', filter);
  filter();
})();
