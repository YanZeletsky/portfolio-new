(() => {
  const home = document.getElementById('home-view');
  const yoga = document.getElementById('yoga-view');
  const sync = () => {
    const isYoga = location.hash === '#yoga';
    home.hidden = isYoga;
    yoga.hidden = !isYoga;
    const activeView = isYoga ? yoga : home;
    activeView.classList.remove('view-enter');
    window.requestAnimationFrame(() => activeView.classList.add('view-enter'));
    document.querySelectorAll('.nav a, .footer-nav a').forEach(link => {
      const current = isYoga ? link.getAttribute('href') === '#yoga' : link.getAttribute('href') === '#top';
      link.classList.toggle('active', current);
      if (current) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    document.title = isYoga ? 'Йога — Yoga Travel Life' : 'Yoga Travel Life — практикуй, путешествуй, живи';
    if (isYoga) window.scrollTo(0, 0);
  };
  window.addEventListener('hashchange', sync);
  sync();
})();
