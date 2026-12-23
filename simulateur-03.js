(() => {
  'use strict';
  const doc = document;
  const sourceWires = [...doc.querySelectorAll('[data-wire]')];
  const targets = [...doc.querySelectorAll('[data-target]')];
  const classStatus = doc.getElementById('class-status');
  const classProgress = doc.getElementById('class-progress');
  const classFill = doc.getElementById('class-fill');
  const assigned = new Set();
  let selectedWire = null;

  const announceClass = (text, type = '') => {
    classStatus.textContent = text;
    classStatus.className = `status-box ${type}`;
  };
  function updateClassification() {
    classProgress.textContent = `${assigned.size} / 6`;
    classFill.style.width = `${assigned.size / 6 * 100}%`;
    sourceWires.forEach(wire => {
      const id = wire.dataset.wire;
      const done = assigned.has(id);
      wire.classList.toggle('done', done);
      wire.classList.toggle('selected', selectedWire === id);
      wire.querySelector('em').textContent = done ? 'Identifié' : 'À classer';
      wire.disabled = done;
    });
    targets.forEach(target => {
      const done = assigned.has(target.dataset.target);
      target.classList.toggle('correct', done);
      target.classList.toggle('active', selectedWire !== null && !done);
      target.querySelector('em').textContent = done ? 'Correct' : 'Déposer ici';
      target.disabled = done;
    });
    if (assigned.size === 6) announceClass('Bravo ! Les six conducteurs ont été correctement identifiés. Passe au schéma fonctionnel à quatre conducteurs.', 'success');
  }
  sourceWires.forEach(wire => wire.addEventListener('click', () => {
    if (wire.disabled) return;
    selectedWire = wire.dataset.wire;
    const label = wire.querySelector('b').textContent;
    announceClass(`${label} sélectionné. Choisis la fonction correspondante à droite.`);
    updateClassification();
  }));
  targets.forEach(target => target.addEventListener('click', () => {
    if (!selectedWire || target.disabled) {
      announceClass('Sélectionne d’abord un conducteur dans la colonne de gauche.', 'warning');
      return;
    }
    const targetId = target.dataset.target;
    if (selectedWire === targetId) {
      assigned.add(selectedWire);
      selectedWire = null;
      announceClass('Bonne réponse : la fonction du conducteur est correctement identifiée.', 'success');
    } else {
      selectedWire = null;
      announceClass('Ce n’est pas la bonne fonction. Relis le rôle indiqué par le conducteur et réessaie.', 'warning');
    }
    updateClassification();
  }));
  doc.getElementById('reset-classification').addEventListener('click', () => {
    assigned.clear(); selectedWire = null;
    sourceWires.forEach(w => { w.disabled = false; });
    targets.forEach(t => { t.disabled = false; });
    announceClass('Sélectionne un conducteur, puis sa fonction correspondante.');
    updateClassification();
  });

  // Le parcours 4 fils est une représentation fonctionnelle approuvée par notice,
  // et non une table universelle de raccordement entre bornes de matériels réels.
  const links = [
    { a: 'src-plus', b: 'dev-plus', color: 'wire-blue', path: 'M220 185 C350 185 570 173 720 173' },
    { a: 'src-minus', b: 'dev-minus', color: 'wire-purple', path: 'M220 232 C360 232 565 207 720 207' },
    { a: 'src-a', b: 'dev-a', color: 'wire-orange', path: 'M220 279 C350 279 565 268 720 268' },
    { a: 'src-b', b: 'dev-b', color: 'wire-green', path: 'M220 305 C350 305 565 303 720 303' }
  ];
  const doneLinks = new Set();
  const diagram = doc.getElementById('four-wire-diagram');
  const ports = [...diagram.querySelectorAll('[data-port]')];
  const wireLayer = doc.getElementById('wires-layer');
  const wireStatus = doc.getElementById('wire-status');
  const wireProgress = doc.getElementById('wire-progress');
  const wireFill = doc.getElementById('wire-fill');
  const validateButton = doc.getElementById('validate-wiring');
  const result = doc.getElementById('final-result');
  let selectedPort = null;

  function renderConnections() {
    wireLayer.replaceChildren();
    links.forEach((link, index) => {
      if (!doneLinks.has(index)) return;
      const path = doc.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', link.path);
      path.setAttribute('class', `wire-path ${link.color}`);
      wireLayer.appendChild(path);
    });
    ports.forEach(port => {
      const id = port.dataset.port;
      const connected = links.some((link, index) => doneLinks.has(index) && (link.a === id || link.b === id));
      port.classList.toggle('connected', connected);
      port.classList.toggle('selected', selectedPort === id);
    });
    wireProgress.textContent = `${doneLinks.size} / 4`;
    wireFill.style.width = `${doneLinks.size / 4 * 100}%`;
    validateButton.disabled = doneLinks.size !== 4;
    if (doneLinks.size === 4) wireStatus.textContent = 'Les quatre liaisons fonctionnelles sont en place. Tu peux valider le schéma.';
  }
  function choosePort(id) {
    if (doneLinks.size === 4) return;
    if (!selectedPort) {
      selectedPort = id;
      const labels = { 'src-plus': '+V de la centrale', 'src-minus': '0 V de la centrale', 'src-a': 'Boucle A de la centrale', 'src-b': 'Boucle B de la centrale', 'dev-plus': '+V du détecteur', 'dev-minus': '0 V du détecteur', 'dev-a': 'Entrée A de la boucle surveillée', 'dev-b': 'Entrée B de la boucle surveillée' };
      wireStatus.textContent = `${labels[id]} sélectionné. Choisis la borne correspondante sur le détecteur.`;
      renderConnections();
      return;
    }
    if (selectedPort === id) {
      selectedPort = null;
      wireStatus.textContent = 'Sélection annulée. Choisis une borne de départ.';
      renderConnections();
      return;
    }
    const index = links.findIndex((link, i) => !doneLinks.has(i) && ((link.a === selectedPort && link.b === id) || (link.b === selectedPort && link.a === id)));
    if (index >= 0) {
      doneLinks.add(index);
      selectedPort = null;
      wireStatus.textContent = 'Bonne liaison ! Tu as associé les deux bornes de même fonction.';
    } else {
      selectedPort = null;
      wireStatus.textContent = 'Association incorrecte. Relie chaque fonction à son équivalent : +V, 0 V, boucle A ou boucle B.';
    }
    renderConnections();
  }
  ports.forEach(port => {
    port.addEventListener('click', () => choosePort(port.dataset.port));
    port.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        choosePort(port.dataset.port);
      }
    });
  });

  doc.getElementById('reset-wiring').addEventListener('click', () => {
    doneLinks.clear(); selectedPort = null;
    wireStatus.textContent = 'Commence par la borne +V du panneau de contrôle.';
    result.textContent = 'Les quatre liaisons doivent être terminées pour valider le modèle.';
    result.className = 'result-panel';
    renderConnections();
  });
  validateButton.addEventListener('click', () => {
    if (doneLinks.size !== 4) return;
    result.textContent = 'Schéma validé ! Les quatre fonctions sont reliées : alimentation positive, retour 0 V et boucle surveillée A/B. Cette architecture n’est valable que si la documentation du matériel autorise explicitement la surveillance commune de l’alarme et de l’autoprotection.';
    result.className = 'result-panel success';
  });

  doc.getElementById('quiz-form').addEventListener('submit', event => {
    event.preventDefault();
    const answers = { q1: 'a', q2: 'b', q3: 'a' };
    let score = 0;
    Object.entries(answers).forEach(([name, answer]) => {
      const chosen = doc.querySelector(`input[name="${name}"]:checked`);
      if (chosen && chosen.value === answer) score += 1;
    });
    doc.getElementById('quiz-score').textContent = `Résultat : ${score} / 3 ${score === 3 ? '— Excellent !' : '— Relis la synthèse et réessaie.'}`;
  });
  updateClassification();
  renderConnections();
})();
