/**
 * nav.js — Menú responsive (hamburguesa)
 * Maneja: toggle, cierre al hacer click fuera, cierre en resize,
 *         cierre al seleccionar un enlace, scroll-spy y header scroll.
 */

(function () {
  'use strict';

  /* ─── Elementos ─── */
  const toggle  = document.getElementById('navToggle');
  const nav     = document.getElementById('mainNav');
  const header  = document.querySelector('.header');
  const navLinks = nav ? nav.querySelectorAll('.nav__link') : [];

  if (!toggle || !nav) return; // Salida segura si no existen los elementos

  /* ═══════════════════════════════════════
     1. TOGGLE (abrir / cerrar menú)
  ═══════════════════════════════════════ */
  function openNav() {
    nav.classList.add('is-open');
    toggle.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Cerrar menú');
    document.body.style.overflow = 'hidden'; // Bloquea scroll al abrir
  }

  function closeNav() {
    nav.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
    document.body.style.overflow = '';
  }

  function isNavOpen() {
    return nav.classList.contains('is-open');
  }

  toggle.addEventListener('click', function () {
    isNavOpen() ? closeNav() : openNav();
  });

  /* ═══════════════════════════════════════
     2. CERRAR al hacer clic en un enlace
  ═══════════════════════════════════════ */
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (isNavOpen()) closeNav();
    });
  });

  /* ═══════════════════════════════════════
     3. CERRAR al hacer clic fuera del nav
  ═══════════════════════════════════════ */
  document.addEventListener('click', function (e) {
    if (!isNavOpen()) return;
    const clickedInsideNav    = nav.contains(e.target);
    const clickedInsideToggle = toggle.contains(e.target);
    if (!clickedInsideNav && !clickedInsideToggle) {
      closeNav();
    }
  });

  /* ═══════════════════════════════════════
     4. CERRAR al cambiar a pantalla grande
  ═══════════════════════════════════════ */
  const mqDesktop = window.matchMedia('(min-width: 769px)');

  function handleResize(e) {
    if (e.matches && isNavOpen()) {
      closeNav();
    }
  }

  // API moderna + fallback
  if (mqDesktop.addEventListener) {
    mqDesktop.addEventListener('change', handleResize);
  } else {
    mqDesktop.addListener(handleResize); // Safari < 14
  }

  /* ═══════════════════════════════════════
     5. HEADER — clase al hacer scroll
  ═══════════════════════════════════════ */
  if (header) {
    function handleScroll() {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Ejecutar una vez al cargar
  }

  /* ═══════════════════════════════════════
     6. SCROLL-SPY — resaltar enlace activo
  ═══════════════════════════════════════ */
  const sections = document.querySelectorAll('section[id], main[id]');

  function updateActiveLink() {
    if (sections.length === 0) return;

    const scrollY       = window.scrollY;
    const headerHeight  = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--header-h') || '70',
      10
    );
    let currentId = '';

    sections.forEach(function (section) {
      const top = section.offsetTop - headerHeight - 40;
      if (scrollY >= top) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href && href === '#' + currentId) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink(); // Ejecutar al cargar

  /* ═══════════════════════════════════════
     7. TECLA ESCAPE para cerrar el menú
  ═══════════════════════════════════════ */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isNavOpen()) {
      closeNav();
      toggle.focus(); // Devuelve el foco al botón (accesibilidad)
    }
  });

})();
