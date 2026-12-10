(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navigation');
  const closeMenu = () => { menuButton.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open'); menuButton.setAttribute('aria-label', 'Abrir menu'); };
  menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') !== 'true'; menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); navigation.classList.toggle('is-open', open); });
  navigation.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') { closeMenu(); menuButton.focus(); } });
  document.addEventListener('click', e => { if (!e.target.closest('.header-inner')) closeMenu(); });
  window.matchMedia('(min-width: 901px)').addEventListener('change', closeMenu);
  document.querySelectorAll('[data-whatsapp], [data-area]').forEach(a => {
    const message = a.dataset.area ? `Olá! Gostaria de informações sobre atendimento em ${a.dataset.area}.` : 'Olá! Gostaria de informações sobre o atendimento da Bastos&Barros Advocacia.';
    a.href = `https://wa.me/5561984011331?text=${encodeURIComponent(message)}`;
  });
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    document.body.classList.add('motion-ready');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach((el, i) => { el.style.setProperty('--reveal-delay', `${Math.min(i % 3 * 85, 170)}ms`); observer.observe(el); });
    reduceMotion.addEventListener('change', e => { if (e.matches) { document.body.classList.remove('motion-ready'); observer.disconnect(); } });
  }
  let ticking = false;
  const updateScroll = () => { const total = document.documentElement.scrollHeight - innerHeight; document.querySelector('.scroll-progress').style.transform = `scaleX(${total > 0 ? scrollY / total : 0})`; document.querySelector('.site-header').classList.toggle('is-scrolled', scrollY > 24); const showContact = scrollY > document.querySelector('.hero').offsetHeight * .7; const floating = document.querySelector('.floating-contact'); floating.classList.toggle('is-visible', showContact); floating.tabIndex = showContact ? 0 : -1; floating.setAttribute('aria-hidden', String(!showContact)); ticking = false; };
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(updateScroll); ticking = true; } }, { passive: true });
  updateScroll();
  document.querySelectorAll('.faq-list details').forEach(detail => detail.addEventListener('toggle', () => { if (detail.open) document.querySelectorAll('.faq-list details').forEach(other => { if (other !== detail) other.open = false; }); }));
  const dialog = document.querySelector('#privacy-dialog');
  document.querySelector('.privacy-open').addEventListener('click', () => dialog.showModal());
  document.querySelector('.privacy-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); });
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
