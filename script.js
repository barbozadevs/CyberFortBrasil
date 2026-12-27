(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const progress = $('.page-progress');
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? Math.min(100, scrollY / max * 100) : 0) + '%';
  };
  addEventListener('scroll', updateProgress, { passive: true });
  addEventListener('resize', updateProgress);
  updateProgress();
  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  // Sons discretos, desativados por padrão e habilitados apenas por escolha do visitante.
  let audioOn = false;
  let context = null;
  const soundButton = $('.sound-toggle');
  const tone = (frequency = 520, duration = .055) => {
    if (!audioOn) return;
    try {
      context = context || new (window.AudioContext || window.webkitAudioContext)();
      if (context.state === 'suspended') context.resume();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.frequency.value = frequency;
      oscillator.type = 'sine';
      gain.gain.setValueAtTime(.012, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(.0001, context.currentTime + duration);
      oscillator.connect(gain); gain.connect(context.destination);
      oscillator.start(); oscillator.stop(context.currentTime + duration);
    } catch (_) { /* Áudio é opcional; falhas nunca afetam a navegação. */ }
  };
  if (soundButton) {
    soundButton.addEventListener('click', async () => {
      audioOn = !audioOn;
      if (audioOn && context && context.state === 'suspended') await context.resume();
      soundButton.classList.toggle('active', audioOn);
      soundButton.setAttribute('aria-label', audioOn ? 'Desativar efeitos sonoros' : 'Ativar efeitos sonoros');
      soundButton.title = audioOn ? 'Desativar efeitos sonoros' : 'Ativar efeitos sonoros';
      tone(620, .075);
    });
  }
  $$('.button, .nav-cta').forEach(element => element.addEventListener('click', () => tone(420, .04)));
  $$('.menu-toggle, .nav-trigger').forEach(element => element.addEventListener('click', () => tone(350, .055)));

  const cookie = $('.cookie-banner');
  try { if (cookie && !localStorage.getItem('cf-cookie-choice')) cookie.hidden = false; } catch (_) {}
  $$('[data-cookie]').forEach(button => button.addEventListener('click', () => {
    try { localStorage.setItem('cf-cookie-choice', button.dataset.cookie); } catch (_) {}
    if (cookie) cookie.hidden = true;
  }));

  // Formulários só confirmam o envio após resposta positiva do endpoint configurado.
  $$('[data-lead-form]').forEach(form => form.addEventListener('submit', async event => {
    event.preventDefault();
    const status = $('.form-status', form);
    const endpoint = window.CYBERFORT_CONFIG?.formEndpoint;
    if (!form.reportValidity()) return;
    if (!endpoint) {
      if (status) { status.textContent = 'Envio não configurado. Entre em contato pelo WhatsApp ou e-mail institucional.'; status.style.color = '#e2a0a5'; }
      return;
    }
    const submit = $('button[type="submit"]', form);
    if (submit) { submit.disabled = true; submit.textContent = 'Enviando…'; }
    if (status) status.textContent = '';
    try {
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (!response.ok) throw new Error('Falha no envio');
      if (status) { status.textContent = 'Solicitação enviada. Obrigado pelo contato.'; status.style.color = '#8bc6a5'; }
      tone(760, .09);
      form.reset();
    } catch (_) {
      if (status) { status.textContent = 'Não foi possível confirmar o envio. Tente pelo WhatsApp ou e-mail.'; status.style.color = '#e2a0a5'; }
    } finally {
      if (submit) { submit.disabled = false; submit.innerHTML = 'Enviar solicitação <span>↗</span>'; }
    }
  }));

  // Busca rápida de conteúdo local via Ctrl/Cmd + K.
  addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      const query = prompt('Pesquisar no site CyberFort:');
      if (query) {
        const target = $$('a').find(link => link.textContent.toLowerCase().includes(query.toLowerCase()));
        if (target) location.href = target.href;
        else alert('Nenhuma correspondência direta encontrada. Consulte o menu ou a Central de Conhecimento.');
      }
    }
  });
})();
