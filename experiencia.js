(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const header = $('.site-header');
  const menu = $('.menu-toggle');
  const nav = $('.main-nav');
  const loader = $('.cf-loader');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Abertura única por sessão: a navegação entre páginas não repete a introdução.
  if (loader) {
    let alreadySeen = false;
    try { alreadySeen = sessionStorage.getItem('cf-intro-seen') === '1'; } catch (_) {}
    if (alreadySeen || reduceMotion) {
      loader.remove();
    } else {
      try { sessionStorage.setItem('cf-intro-seen', '1'); } catch (_) {}
      const started = performance.now();
      const percent = $('.cf-loader-meta strong', loader);
      let raf;
      const tick = now => {
        const progress = Math.min(100, Math.round(((now - started) / 4800) * 100));
        if (percent) percent.textContent = String(progress).padStart(2, '0') + '%';
        if (progress < 100) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      const finish = () => {
        const wait = Math.max(0, 5000 - (performance.now() - started));
        setTimeout(() => {
          cancelAnimationFrame(raf);
          if (percent) percent.textContent = '100%';
          loader.classList.add('done');
          loader.classList.add('is-leaving');
          try { sessionStorage.setItem('cf-intro-seen', '1'); } catch (_) {}
          setTimeout(() => loader.remove(), 950);
        }, wait);
      };
      if (document.readyState === 'complete') finish();
      else addEventListener('load', finish, { once: true });
      // Fallback: nenhum recurso externo pode manter a página bloqueada.
      setTimeout(() => { if (loader.isConnected && !loader.classList.contains('is-leaving')) finish(); }, 5400);
    }
  }

  const updateHeader = () => {
    if (header) header.classList.toggle('scrolled', scrollY > 24);
  };
  addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  if (menu && nav) {
    const closeMenu = () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Abrir menu');
    };
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      nav.classList.toggle('open', open);
    });
    $$('.main-nav a', nav).forEach(link => link.addEventListener('click', closeMenu));
    addEventListener('resize', () => { if (innerWidth > 1050) closeMenu(); });
  }

  // Menus expansíveis por teclado e toque, sem bloquear o link de visão geral.
  $$('.nav-group').forEach(group => {
    const trigger = $('.nav-trigger', group);
    if (!trigger) return;
    trigger.addEventListener('click', event => {
      if (innerWidth <= 1050) {
        event.preventDefault();
        group.classList.toggle('open');
      }
    });
  });

  // Revelação progressiva; conteúdo continua visível caso IntersectionObserver não exista.
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    }), { threshold: .12, rootMargin: '0px 0px -35px 0px' });
    $$('.section, .page-hero, .final-cta, .story-section, .story-name-section, .story-values, .story-timeline, .story-future, .story-founder, .story-end, .service-list>a, .timeline-track article').forEach((el, index) => {
      el.classList.add('reveal');
      if (el.matches('.service-list>a,.timeline-track article')) el.style.transitionDelay = `${Math.min(index % 6, 5) * 55}ms`;
      observer.observe(el);
    });
  }

  // Movimento de profundidade sutil no símbolo, apenas em desktop e sem reduzir acessibilidade.
  const art = $('.hero-art');
  const shield = $('.hero-shield');
  if (art && shield && !reduceMotion && matchMedia('(pointer:fine)').matches) {
    art.addEventListener('pointermove', event => {
      const rect = art.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      shield.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 4}deg) translateY(-3px)`;
    });
    art.addEventListener('pointerleave', () => { shield.style.transform = ''; });
  }
})();
