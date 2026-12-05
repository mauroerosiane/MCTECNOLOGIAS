/* ================================
   MC TECNOLOGIAS — Interações
   ================================ */

(function() {
  'use strict';

  /* ===== YEAR ===== */
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ===== NAV SCROLL EFFECT ===== */
  const nav = document.querySelector('.nav');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > 20) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
    lastScroll = y;
  }, { passive: true });

  /* ===== MOBILE MENU ===== */
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ===== COMMAND CENTER CLOCK ===== */
  const clock = document.getElementById('cc-time');
  function updateClock() {
    if (!clock) return;
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    clock.textContent = `${h}:${m}:${s}`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ===== COUNTERS ===== */
  const counters = document.querySelectorAll('.count');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.target) || 0;
        const duration = 1800;
        const start = performance.now();
        const isInt = Number.isInteger(target);

        function tick(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // easeOutQuart
          const eased = 1 - Math.pow(1 - progress, 4);
          const value = target * eased;
          el.textContent = isInt ? Math.round(value) : value.toFixed(1);
          if (progress < 1) requestAnimationFrame(tick);
          else el.textContent = isInt ? target : target.toFixed(1);
        }
        requestAnimationFrame(tick);
        countObserver.unobserve(el);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach(c => countObserver.observe(c));

  /* ===== REVEAL ON SCROLL ===== */
  const revealSelectors = [
    '.section-head',
    '.svc-card',
    '.how-step',
    '.fw-card',
    '.price-card',
    '.pricing-note',
    '.pt-content',
    '.pt-phone',
    '.testi',
    '.faq-head',
    '.faq-list',
    '.cta-inner',
    '.stat'
  ];
  const revealEls = document.querySelectorAll(revealSelectors.join(','));
  revealEls.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${Math.min(i * 40, 240)}ms`;
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ===== SMOOTH SCROLL ENHANCED ===== */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href.length < 2) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.pageYOffset - 70;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ===== NAV LINK ACTIVE STATE ===== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => spyObserver.observe(s));

  /* ===== PARALLAX RADAR ===== */
  const radar = document.querySelector('.radar');
  if (radar) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < 900) {
        radar.style.transform = `translateY(calc(-50% + ${y * 0.15}px))`;
      }
    }, { passive: true });
  }

})();
