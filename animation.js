(() => {
  const body = document.body;
  const languageButtons = document.querySelectorAll('[data-lang]');
  const setLanguage = (lang) => {
    if (!['mr', 'hi', 'en'].includes(lang)) return;
    body.classList.remove('mr', 'hi', 'en');
    body.classList.add(lang);
    document.documentElement.lang = lang;
    languageButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
    try { localStorage.setItem('talbid-language', lang); } catch (_) { /* storage is optional */ }
  };
  languageButtons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  try {
    const saved = localStorage.getItem('talbid-language');
    if (saved) setLanguage(saved);
  } catch (_) { /* storage is optional */ }

  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const progress = document.createElement('div');
  progress.id = 'progress';
  progress.setAttribute('aria-hidden', 'true');
  body.appendChild(progress);
  let ticking = false;
  const updateProgress = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0})`;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { window.requestAnimationFrame(updateProgress); ticking = true; }
  }, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  const items = document.querySelectorAll('main section h2, main section p, main section figure, main section article, main section .stat, main section .timeline li');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('hide');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    items.forEach((item) => { item.classList.add('reveal', 'hide'); observer.observe(item); });
  }

  // Missing local photographs are shown as labelled placeholders, never broken icons.
  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      const fallback = document.createElement('div');
      fallback.className = 'media-missing';
      fallback.setAttribute('role', 'img');
      fallback.dataset.fallback = img.alt || 'Photo to be added';
      img.replaceWith(fallback);
    }, { once: true });
  });
  document.querySelectorAll('video').forEach((video) => {
    video.addEventListener('error', () => {
      const note = document.createElement('p');
      note.className = 'media-missing';
      note.textContent = 'Video file to be added';
      video.replaceWith(note);
    }, { once: true });
  });
})();
