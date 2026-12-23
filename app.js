/* TurboOctet — interactions de l'accueil. */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const menu = document.querySelector('.menu-grid');
  const toast = document.getElementById('toast');
  let toastTimeout = 0;

  if (!menu) return;

  const sectionNames = {
    epreuves: 'Les épreuves et liens',
    contact: 'La rubrique contact',
    autres: 'Les autres applications'
  };

  function showToast(message) {
    if (!toast) return;
    window.clearTimeout(toastTimeout);
    toast.textContent = message;
    toast.classList.add('show');
    toastTimeout = window.setTimeout(() => toast.classList.remove('show'), 2600);
  }

  menu.addEventListener('click', (event) => {
    const source = event.target instanceof Element ? event.target : event.target?.parentElement;
    const card = source?.closest('.card[data-href], .card[data-target]');
    if (!card || !menu.contains(card) || card.matches('a')) return;

    const destination = card.dataset.href;
    if (destination) {
      if (window.TurboNavigation?.navigate(destination)) return;
      window.location.assign(destination);
      return;
    }

    const target = card.dataset.target;
    showToast(`${sectionNames[target] || 'Cette rubrique'} sera disponible prochainement.`);
  });
});
