(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  if (menuButton && nav) {
    const closeMenu = () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.querySelector('.sr-only').textContent = 'Abrir menú';
      nav.classList.remove('is-open');
    };
    menuButton.addEventListener('click', () => {
      const opening = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(opening));
      menuButton.querySelector('.sr-only').textContent = opening ? 'Cerrar menú' : 'Abrir menú';
      nav.classList.toggle('is-open', opening);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 680) closeMenu(); });
  }

  document.querySelectorAll('.myth-card').forEach(card => {
    card.addEventListener('click', () => {
      const showing = card.getAttribute('aria-pressed') === 'true';
      card.setAttribute('aria-pressed', String(!showing));
      card.querySelector('.myth-hint').firstChild.textContent = showing ? 'Toca para descubrir ' : 'Toca para ocultar ';
    });
  });
})();
