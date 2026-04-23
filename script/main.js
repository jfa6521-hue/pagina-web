/**
 * main.js — Scripts generales del sitio
 * Incluye: año dinámico en footer, animaciones de entrada (IntersectionObserver).
 */

(function () {
  'use strict';

  /* ═══════════════════════════════════════
     1. AÑO DINÁMICO en el footer
  ═══════════════════════════════════════ */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ═══════════════════════════════════════
     2. ANIMACIÓN DE ENTRADA (fade-in-up)
        con IntersectionObserver
  ═══════════════════════════════════════ */

  // Inyectar los estilos de animación dinámicamente
  const style = document.createElement('style');
  style.textContent = `
    .animate-hidden {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1),
                  transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .animate-visible {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(style);

  // Elementos a animar
  const animateTargets = document.querySelectorAll(
    '.article, .aside__widget, .gallery__item, .hero__content'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, i) {
          if (entry.isIntersecting) {
            // Delay escalonado según el índice en el DOM
            const delay = Array.from(animateTargets).indexOf(entry.target) * 60;
            setTimeout(function () {
              entry.target.classList.remove('animate-hidden');
              entry.target.classList.add('animate-visible');
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    animateTargets.forEach(function (el) {
      el.classList.add('animate-hidden');
      observer.observe(el);
    });
  } else {
    // Fallback: mostrar todo si no soporta IntersectionObserver
    animateTargets.forEach(function (el) {
      el.classList.add('animate-visible');
    });
  }

  /* ═══════════════════════════════════════
     3. SMOOTH SCROLL — soporte extra
        para navegadores antiguos
  ═══════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

})();
