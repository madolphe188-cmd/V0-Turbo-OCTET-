/* TurboOctet — navigation fluide et animations partagées. */
(() => {
  'use strict';

  const root = document.documentElement;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  let navigationPending = false;

  function navigate(destination, options = {}) {
    let url;
    try {
      url = new URL(destination, window.location.href);
    } catch (error) {
      console.warn('Navigation ignorée : adresse invalide.', error);
      return false;
    }

    if (url.href === window.location.href) return false;
    if (navigationPending) return true;
    navigationPending = true;

    const changePage = () => {
      if (options.replace) window.location.replace(url.href);
      else window.location.assign(url.href);
    };

    if (reducedMotion) {
      changePage();
      return true;
    }

    root.classList.add('is-leaving');
    window.setTimeout(changePage, 155);
    return true;
  }

  // Exposé pour les boutons de navigation pilotés par JavaScript.
  window.TurboNavigation = Object.freeze({ navigate });

  // Interception des liens internes uniquement. Les téléchargements,
  // liens externes, ancres, nouveaux onglets et clics modifiés restent natifs.
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const origin = event.target instanceof Element ? event.target : event.target?.parentElement;
    const link = origin?.closest('a[href]');
    if (!link || link.hasAttribute('download')) return;
    if (link.target && link.target.toLowerCase() !== '_self') return;

    const rawHref = link.getAttribute('href') || '';
    if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('javascript:')) return;

    let url;
    try {
      url = new URL(link.href, window.location.href);
    } catch (error) {
      return;
    }

    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname && url.search === window.location.search) return;

    event.preventDefault();
    navigate(url.href);
  });

  // Animation d'arrivée progressive des zones visibles.
  function initializeMotion() {
    if (reducedMotion) return;

    root.classList.add('motion-ready');
    const selectors = [
      '.app-header', '.page-header', '.d2-header', '.section-heading',
      '.menu-grid > .card', '.d2-intro-panel', '.d2-toolbar',
      '.d2-chapter-section', '.lesson-card', '.hero', '.learning-grid > *',
      '.workbench', '.topbar', '.visual-content'
    ].join(',');
    const elements = [...document.querySelectorAll(selectors)];

    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      root.classList.add('motion-ready');
      return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    elements.forEach((element, index) => {
      if (element.closest('[hidden]')) return;
      element.classList.add('motion-reveal');
      element.style.setProperty('--motion-delay', `${Math.min(index % 6, 5) * 42}ms`);
      observer.observe(element);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeMotion, { once: true });
  } else {
    initializeMotion();
  }

  // Restaure l'état visuel lors d'un retour depuis le cache du navigateur.
  window.addEventListener('pageshow', () => {
    navigationPending = false;
    root.classList.remove('is-leaving');
  });
})();
