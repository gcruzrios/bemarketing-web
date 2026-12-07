// BeMarketing — interacciones ligeras, sin dependencias
document.addEventListener('DOMContentLoaded', () => {

  // Textos del formulario según el idioma de la página (/en = inglés)
  const EN = document.documentElement.lang === 'en';
  const MSG = EN ? {
    sending: 'Sending…',
    ok: 'Thank you! We received your request.',
    fail: 'We could not send your message. Please try again or message us on WhatsApp at +506 8315-3405.',
    offline: 'Could not reach the server. Please try again or message us on WhatsApp at +506 8315-3405.'
  } : {
    sending: 'Enviando…',
    ok: '¡Gracias! Recibimos su solicitud.',
    fail: 'No pudimos enviar su mensaje. Intente de nuevo o escríbanos por WhatsApp al +506 8315-3405.',
    offline: 'Sin conexión con el servidor. Intente de nuevo o escríbanos por WhatsApp al +506 8315-3405.'
  };

  // ---------- Menú exclusivo de /agencia ----------
  const oldTop = document.querySelector('.top-bar');
  const top = document.createElement('div');
  top.className = 'top-bar';
  top.innerHTML = `
    <div class="top-bar-inner">
      <div class="top-left">
        <a href="tel:+50684925499"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8z"/></svg><span>+506 8492-5499</span></a>
        <a href="https://wa.me/50670953464" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.47 14.38c-.29-.15-1.71-.85-1.98-.94-.27-.1-.46-.15-.66.15-.2.29-.76.94-.93 1.13-.17.2-.34.22-.63.07-.29-.15-1.22-.45-2.32-1.43-.86-.76-1.44-1.71-1.61-2-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.51-.07-.15-.66-1.59-.9-2.18-.24-.57-.48-.5-.66-.5-.17-.01-.37-.01-.56-.01-.2 0-.51.07-.78.37-.27.29-1.02 1-1.02 2.44 0 1.44 1.05 2.83 1.19 3.02.15.2 2.06 3.14 4.99 4.41.7.3 1.24.48 1.67.61.7.22 1.34.19 1.84.12.56-.08 1.71-.7 1.96-1.37.24-.68.24-1.26.17-1.37-.07-.12-.26-.19-.55-.34z"/><path d="M12.02 2C6.5 2 2 6.48 2 12c0 1.85.5 3.63 1.44 5.19L2 22l4.94-1.4A9.96 9.96 0 0 0 12.02 22C17.5 22 22 17.52 22 12S17.5 2 12.02 2zm0 18.11c-1.64 0-3.24-.44-4.63-1.28l-.33-.2-3.13.89.85-3.08-.22-.32A8.09 8.09 0 0 1 3.9 12c0-4.48 3.65-8.11 8.12-8.11 4.47 0 8.11 3.63 8.11 8.11 0 4.48-3.64 8.11-8.11 8.11z"/></svg><span>WhatsApp +506 7095-3464</span></a>
      </div>
      <div class="top-right">
        <a class="top-msg" href="../index.html">Software Hospitalidad</a>
        <a class="top-msg" href="index.html" aria-current="true">Agencia MKD</a>
        <nav class="lang-switch" aria-label="Idioma"><a href="index.html" hreflang="es" lang="es" aria-current="true">ES</a></nav>
      </div>
    </div>`;
  if (oldTop) oldTop.replaceWith(top); else document.body.prepend(top);

  const oldHeader = document.querySelector('.site-header');
  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <div class="header-inner">
      <a href="index.html" class="brand" aria-label="BeMarketing — Agencia">Be<b>Marketing</b><small>Agencia de hospitalidad</small></a>
      <button class="nav-toggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="navLinks"><span></span><span></span><span></span></button>
      <nav class="nav-links" id="navLinks" aria-label="Principal">
        <a href="index.html">Inicio</a>
        <a href="nosotros.html">Nosotros</a>
        <a href="servicios.html">Servicios</a>
        <a href="marketing-digital-hoteles.html">Hoteles</a>
        <a href="marketing-digital-restaurantes.html">Restaurantes</a>
        <a href="marketing-digital-cafeterias.html">Cafeterías</a>
        <a href="social-media.html">Redes sociales</a>
        <a href="sectores.html">Sectores</a>
        <a href="casos-exito.html">Casos de éxito</a>
      </nav>
    </div>`;
  if (oldHeader) oldHeader.replaceWith(header); else top.after(header);

  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach((a) => {
    if (a.getAttribute('href') === current) a.setAttribute('aria-current', 'page');
  });

  const toggle = header.querySelector('.nav-toggle');
  const links = header.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  document.querySelectorAll('a.brand').forEach((brand) => { brand.setAttribute('href', 'index.html'); });

  if (!document.querySelector('.wa-float')) {
    const wa = document.createElement('a');
    wa.className = 'wa-float';
    wa.href = 'https://wa.me/50670953464?text=Hola%20BeMarketing%2C%20quiero%20informaci%C3%B3n%20de%20agencia';
    wa.target = '_blank';
    wa.rel = 'noopener';
    wa.setAttribute('aria-label', 'Chatear por WhatsApp con Natalia, asistente de IA');
    wa.innerHTML = `<img src="../images/natalia-avatar-v2.jpg" alt="Natalia, asistente de BeMarketing" width="64" height="64">`;
    document.body.appendChild(wa);
  }

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  // Formulario de contacto → mail/send-mail.php
  const form = document.querySelector('#contact-form');
  if (form) {
    // Origen del contacto (?origen=…): identifica la página desde la que llega la persona.
    // "social-media" además envía copia a social@bemarketingcr.com
    const ORIGENES = ['social-media', 'hoteles', 'restaurantes', 'cafeterias'];
    const originInput = form.querySelector('#form_origin');
    const origen = new URLSearchParams(window.location.search).get('origen');
    const origenValido = ORIGENES.includes(origen) ? origen : null;
    if (originInput && origenValido) originInput.value = origenValido;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = document.querySelector('#form-status');
      const btn = form.querySelector('button[type="submit"]');
      const btnLabel = btn.textContent;
      const showStatus = (ok, text) => {
        if (!status) return;
        status.textContent = text;
        status.classList.remove('ok', 'error');
        status.classList.add(ok ? 'ok' : 'error');
      };

      btn.disabled = true;
      btn.textContent = MSG.sending;
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok) {
          showStatus(true, EN ? MSG.ok : (data.message || MSG.ok));
          form.reset();
          if (originInput && origenValido) originInput.value = origenValido;
        } else {
          showStatus(false, EN ? MSG.fail : (data.message || MSG.fail));
        }
      } catch (err) {
        showStatus(false, MSG.offline);
      } finally {
        btn.disabled = false;
        btn.textContent = btnLabel;
      }
    });
  }

  // Año dinámico en footer
  document.querySelectorAll('.year').forEach(el => { el.textContent = new Date().getFullYear(); });
});
