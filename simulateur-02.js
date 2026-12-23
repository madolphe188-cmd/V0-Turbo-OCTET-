(() => {
  'use strict';
  const root = document;
  const diagram = root.getElementById('loop-diagram');
  if (!diagram) return;

  const points = {
    zone: [198, 166],
    'contact-in': [320, 155],
    'contact-out': [530, 155],
    'res-in': [650, 155],
    'res-out': [810, 155],
    com: [198, 211]
  };
  const links = [
    { a: 'zone', b: 'contact-in', color: 'wire-1', path: 'M198 166 C245 166 260 155 320 155' },
    { a: 'contact-out', b: 'res-in', color: 'wire-2', path: 'M530 155 C575 155 600 155 650 155' },
    { a: 'res-out', b: 'com', color: 'wire-3', path: 'M810 155 C875 155 875 255 198 255 C150 255 160 211 198 211' }
  ];
  const completed = new Set();
  const wiresLayer = root.getElementById('wires-layer');
  const status = root.getElementById('connection-status');
  const progressText = root.getElementById('progress-text');
  const progressFill = root.getElementById('progress-fill');
  const testButton = root.getElementById('test-loop');
  const toggleButton = root.getElementById('toggle-contact');
  const result = root.getElementById('loop-result');
  const terminals = [...diagram.querySelectorAll('[data-port]')];
  let selected = null;
  let contactOpen = false;
  let tested = false;

  const samePair = (a, b, link) => (a === link.a && b === link.b) || (a === link.b && b === link.a);
  const announce = (message, kind = '') => {
    status.textContent = message;
    status.className = `status-box ${kind}`;
  };

  function renderWires() {
    wiresLayer.replaceChildren();
    links.forEach((link, index) => {
      if (!completed.has(index)) return;
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', link.path);
      path.setAttribute('class', `wire-path ${link.color}`);
      path.setAttribute('aria-label', `Liaison ${index + 1} validée`);
      wiresLayer.appendChild(path);
    });
    terminals.forEach(el => {
      const id = el.dataset.port;
      const isConnected = links.some((link, index) => completed.has(index) && (link.a === id || link.b === id));
      el.classList.toggle('connected', isConnected);
      el.classList.toggle('selected', selected === id);
    });
    progressText.textContent = `${completed.size} / 3`;
    progressFill.style.width = `${(completed.size / 3) * 100}%`;
    testButton.disabled = completed.size !== 3;
    toggleButton.disabled = completed.size !== 3;
    if (completed.size === 3) {
      announce('Les trois liaisons sont en place. Tu peux maintenant tester la boucle.', 'success');
    }
  }

  function selectPort(id) {
    if (completed.size === 3) {
      announce('Le parcours est déjà complet. Recommence pour refaire les liaisons.');
      return;
    }
    if (!selected) {
      selected = id;
      const names = { zone: 'ZONE', 'contact-in': 'entrée du contact NF', 'contact-out': 'sortie du contact NF', 'res-in': 'entrée de la résistance', 'res-out': 'sortie de la résistance', com: 'COM' };
      announce(`Départ sélectionné : ${names[id]}. Choisis maintenant la borne d’arrivée.`);
      renderWires();
      return;
    }
    if (selected === id) {
      selected = null;
      announce('Sélection annulée. Choisis une borne de départ.');
      renderWires();
      return;
    }
    const index = links.findIndex((link, i) => !completed.has(i) && samePair(selected, id, link));
    if (index >= 0) {
      completed.add(index);
      selected = null;
      announce('Bonne liaison ! Le chemin est correctement complété.', 'success');
      renderWires();
    } else {
      selected = null;
      announce('Cette liaison ne suit pas le parcours du schéma. Observe les éléments dans l’ordre : centrale, contact NF, résistance, retour COM.', 'warning');
      renderWires();
    }
  }

  terminals.forEach(el => {
    el.addEventListener('click', () => selectPort(el.dataset.port));
    el.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectPort(el.dataset.port);
      }
    });
  });

  function updateContactState() {
    diagram.classList.toggle('contact-open', contactOpen);
    root.getElementById('contact-state-label').textContent = contactOpen ? 'CONTACT OUVERT' : 'CONTACT FERMÉ';
    root.getElementById('state-lamp').classList.toggle('off', contactOpen);
    root.getElementById('state-title').textContent = contactOpen ? 'Boucle ouverte simulée' : 'État normal simulé';
    root.getElementById('state-description').textContent = contactOpen
      ? 'Le contact NF est ouvert : le modèle signale une interruption de la boucle.'
      : 'Le contact NF est fermé : la boucle est représentée comme continue.';
    toggleButton.textContent = contactOpen ? 'Refermer le contact' : 'Ouvrir le contact';
    if (completed.size === 3 && tested) {
      result.textContent = contactOpen
        ? 'Résultat : le contact est ouvert. Dans ce modèle, la centrale détecte un changement d’état de la boucle.'
        : 'Résultat : le contact est fermé. Dans ce modèle, la boucle est dans son état normal.';
      result.className = `result-panel ${contactOpen ? 'warning' : 'success'}`;
    }
  }

  root.getElementById('reset-wiring').addEventListener('click', () => {
    completed.clear(); selected = null; contactOpen = false; tested = false;
    announce('Sélectionne la borne ZONE pour commencer.');
    result.textContent = 'Termine les trois liaisons pour activer le test de fonctionnement.';
    result.className = 'result-panel';
    updateContactState();
    renderWires();
  });

  testButton.addEventListener('click', () => {
    if (completed.size !== 3) return;
    tested = true;
    result.textContent = 'Test effectué : le modèle reconnaît le trajet complet. Le contact NF est actuellement fermé.';
    result.className = 'result-panel success';
    toggleButton.disabled = false;
  });

  toggleButton.addEventListener('click', () => {
    if (!tested) {
      result.textContent = 'Effectue d’abord le test de la boucle.';
      result.className = 'result-panel warning';
      return;
    }
    contactOpen = !contactOpen;
    updateContactState();
  });

  root.getElementById('quiz-form').addEventListener('submit', event => {
    event.preventDefault();
    const answers = { q1: 'a', q2: 'a', q3: 'b' };
    let score = 0;
    Object.entries(answers).forEach(([name, answer]) => {
      const chosen = root.querySelector(`input[name="${name}"]:checked`);
      if (chosen && chosen.value === answer) score += 1;
    });
    root.getElementById('quiz-score').textContent = `Résultat : ${score} / 3 ${score === 3 ? '— Excellent !' : '— Relis la synthèse et réessaie.'}`;
  });

  updateContactState();
  renderWires();
})();
