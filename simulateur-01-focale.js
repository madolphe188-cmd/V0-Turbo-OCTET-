(function (window, document) {
  'use strict';

  const MODULE_NAME = 'TurboOctetSimulateurFocale';
  const DEFAULTS = { h: 3.6, distance: 10, objectHeight: 2 };
  const CHALLENGE = { h: 4.8, distance: 12, objectHeight: 3, answer: 19.2 };
  const numberFormat = new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  function formatNumber(value) {
    return numberFormat.format(value);
  }

  function calculateFocalLength(sensorHeight, distance, objectHeight) {
    if (![sensorHeight, distance, objectHeight].every(Number.isFinite)) {
      throw new TypeError('Les trois valeurs doivent être des nombres valides.');
    }
    if (sensorHeight <= 0 || distance <= 0 || objectHeight <= 0) {
      throw new RangeError('Toutes les valeurs doivent être strictement positives.');
    }
    return (sensorHeight * distance) / objectHeight;
  }

  function renderTemplate() {
    return `
      <section class="to-focale" aria-labelledby="to-focale-title">
        <div class="intro">
          <div class="eyebrow">Vidéosurveillance · Optique</div>
          <h1 id="to-focale-title">Calcul de focale</h1>
          <p class="lead">Détermine la focale théorique d'un objectif à partir de la hauteur du capteur, de la distance caméra–objet et de la hauteur de la zone à cadrer.</p>
        </div>

        <div class="layout">
          <div class="main-column">
            <section class="card" aria-labelledby="to-input-title">
              <div class="card-heading">
                <div class="heading-start">
                  <span class="step-number" aria-hidden="true">1</span>
                  <div>
                    <h2 id="to-input-title">Paramètres de l'installation</h2>
                    <p class="subheading">Saisis des valeurs positives. D et H doivent être exprimées dans la même unité.</p>
                  </div>
                </div>
              </div>

              <div class="fields">
                <div class="field">
                  <label for="to-focale-h">Hauteur du capteur <span>h · millimètres</span></label>
                  <div class="input-wrap"><input id="to-focale-h" name="sensorHeight" type="number" min="0.01" step="any" inputmode="decimal" value="3.6" autocomplete="off"><span class="unit">mm</span></div>
                  <p class="hint">Dimension verticale active du capteur, et non la diagonale.</p>
                </div>
                <div class="field">
                  <label for="to-focale-d">Distance caméra–objet <span>D · mètres</span></label>
                  <div class="input-wrap"><input id="to-focale-d" name="distance" type="number" min="0.01" step="any" inputmode="decimal" value="10" autocomplete="off"><span class="unit">m</span></div>
                  <p class="hint">Distance entre l'objectif et le plan de la zone à cadrer.</p>
                </div>
                <div class="field">
                  <label for="to-focale-H">Hauteur de la zone à cadrer <span>H · mètres</span></label>
                  <div class="input-wrap"><input id="to-focale-H" name="objectHeight" type="number" min="0.01" step="any" inputmode="decimal" value="2" autocomplete="off"><span class="unit">m</span></div>
                  <p class="hint">Hauteur réelle que l'on souhaite faire entrer dans l'image.</p>
                </div>
              </div>

              <div class="button-row">
                <button class="btn btn-primary" type="button" data-action="calculate">Calculer la focale</button>
                <button class="btn btn-secondary" type="button" data-action="example">Charger un exemple</button>
                <button class="btn btn-quiet" type="button" data-action="reset">Réinitialiser</button>
              </div>
              <p class="status" data-role="input-status" aria-live="polite"></p>
            </section>

            <section class="card exercise" aria-labelledby="to-exercise-title">
              <div class="card-heading">
                <div class="heading-start">
                  <span class="step-number" aria-hidden="true">2</span>
                  <div>
                    <h2 id="to-exercise-title">Exercice d'application</h2>
                    <p class="subheading">Essaie de résoudre le cas avant de consulter la correction.</p>
                  </div>
                </div>
              </div>
              <div class="exercise-case">
                <strong>Situation :</strong> une caméra doit cadrer verticalement une zone de <strong>3 m</strong>, située à <strong>12 m</strong> de l'objectif. La hauteur active du capteur est de <strong>4,8 mm</strong>.<br>
                <strong>Question :</strong> quelle focale théorique faut-il obtenir ?
              </div>
              <div class="field" style="margin-top:13px">
                <label for="to-focale-answer">Ta réponse <span>en millimètres</span></label>
                <div class="answer-row">
                  <div class="input-wrap"><input id="to-focale-answer" type="number" min="0" step="any" inputmode="decimal" placeholder="Ex. 19,2" autocomplete="off"><span class="unit">mm</span></div>
                  <button class="btn btn-primary" type="button" data-action="check-answer">Vérifier</button>
                </div>
              </div>
              <div class="feedback" data-role="exercise-feedback" aria-live="polite"></div>
              <div class="button-row">
                <button class="btn btn-secondary" type="button" data-action="load-challenge">Charger ce cas dans le calculateur</button>
              </div>
            </section>
          </div>

          <aside class="side-column">
            <section class="card" aria-labelledby="to-result-title">
              <div class="card-heading">
                <div class="heading-start">
                  <span class="step-number" aria-hidden="true">3</span>
                  <div>
                    <h2 id="to-result-title">Résultat de la simulation</h2>
                    <p class="subheading">Le résultat se met à jour après validation du calcul.</p>
                  </div>
                </div>
              </div>
              <div class="result-panel" role="status" aria-live="polite">
                <div class="result-label">Focale théorique calculée</div>
                <div class="result-value"><span data-role="result-value">18,00</span><small>mm</small></div>
                <div class="result-formula" data-role="result-formula">F = (3,6 × 10) / 2</div>
                <p class="result-note">Cette valeur est une estimation géométrique. Il faut ensuite choisir une focale disponible et vérifier le cadrage réel sur le site.</p>
              </div>

              <div class="diagram-box">
                <svg viewBox="0 0 520 235" role="img" aria-labelledby="to-diagram-title to-diagram-desc">
                  <title id="to-diagram-title">Schéma simplifié du calcul de focale</title>
                  <desc id="to-diagram-desc">Une caméra à gauche observe une zone verticale à droite. La distance D sépare la caméra de la zone, dont la hauteur est H.</desc>
                  <defs>
                    <linearGradient id="to-beam" x1="0" x2="1" y1="0" y2="0">
                      <stop offset="0" stop-color="#63a9dc" stop-opacity=".12"/>
                      <stop offset="1" stop-color="#63a9dc" stop-opacity=".02"/>
                    </linearGradient>
                  </defs>
                  <path d="M85 91 L430 42 L430 190 L85 91Z" fill="url(#to-beam)" stroke="#7eafd5" stroke-dasharray="5 5" stroke-width="1.5"/>
                  <path d="M62 77 h30 q12 0 12 12 v5 q0 12-12 12 H62Z" fill="#183d5d"/>
                  <rect x="48" y="81" width="18" height="21" rx="4" fill="#1769aa"/>
                  <circle cx="88" cy="91.5" r="7" fill="#d8efff" stroke="#1769aa" stroke-width="2"/>
                  <path d="M69 108 v20 h28 v-20" fill="#dbe6ef" stroke="#68839b" stroke-width="2"/>
                  <path d="M61 128 h44" stroke="#68839b" stroke-width="4" stroke-linecap="round"/>
                  <line x1="430" y1="42" x2="430" y2="190" stroke="#147d58" stroke-width="7" stroke-linecap="round"/>
                  <line x1="447" y1="42" x2="447" y2="190" stroke="#147d58" stroke-width="1.5"/>
                  <path d="M441 48 l6 -6 6 6 M441 184 l6 6 6 -6" fill="none" stroke="#147d58" stroke-width="1.5"/>
                  <line x1="87" y1="158" x2="430" y2="158" stroke="#1769aa" stroke-width="1.5"/>
                  <path d="M94 153 l-7 5 7 5 M423 153 l7 5-7 5" fill="none" stroke="#1769aa" stroke-width="1.5"/>
                  <text x="260" y="151" fill="#1769aa" font-size="13" text-anchor="middle" font-weight="700">D = <tspan data-role="diagram-distance">10</tspan> m</text>
                  <text x="464" y="121" fill="#147d58" font-size="13" font-weight="700">H</text>
                  <text x="73" y="177" fill="#53687d" font-size="11" text-anchor="middle">Caméra</text>
                  <text x="430" y="211" fill="#53687d" font-size="11" text-anchor="middle">Zone à cadrer</text>
                  <rect x="26" y="18" width="122" height="27" rx="7" fill="#eaf4fc"/>
                  <text x="87" y="36" fill="#1769aa" font-size="11" text-anchor="middle" font-weight="700">Capteur : h = <tspan data-role="diagram-sensor">3,6</tspan> mm</text>
                </svg>
                <p class="diagram-caption">Schéma de principe non à l'échelle. La formule suppose que la zone de hauteur H occupe la hauteur active h du capteur.</p>
              </div>

              <div class="formula-box">
                <span class="formula-symbol">F</span>
                <div class="formula-text">(h × D) / H<small>Focale en millimètres</small></div>
              </div>
              <ul class="info-list">
                <li><span class="info-dot"></span><span><strong>h</strong> : hauteur active du capteur, en mm.</span></li>
                <li><span class="info-dot"></span><span><strong>D</strong> : distance caméra–objet, en m.</span></li>
                <li><span class="info-dot"></span><span><strong>H</strong> : hauteur à cadrer, en m.</span></li>
              </ul>
              <p class="small-note">Hypothèses : caméra perpendiculaire au plan observé, géométrie simplifiée et dimensions D/H exprimées dans la même unité. Pour un dimensionnement professionnel, tenir aussi compte du format réel du capteur, de l'orientation, de la distorsion et du champ de vision horizontal.</p>
            </section>
          </aside>
        </div>
      </section>`;
  }

  function mount(root) {
    if (!root || root.nodeType !== 1) {
      throw new TypeError('Le simulateur doit être monté dans un élément HTML valide.');
    }
    if (root.dataset.toFocaleMounted === 'true') {
      return root.__toFocaleInstance || null;
    }

    root.innerHTML = renderTemplate();
    root.dataset.toFocaleMounted = 'true';

    const elements = {
      h: root.querySelector('#to-focale-h'),
      distance: root.querySelector('#to-focale-d'),
      objectHeight: root.querySelector('#to-focale-H'),
      answer: root.querySelector('#to-focale-answer'),
      result: root.querySelector('[data-role="result-value"]'),
      formula: root.querySelector('[data-role="result-formula"]'),
      status: root.querySelector('[data-role="input-status"]'),
      feedback: root.querySelector('[data-role="exercise-feedback"]'),
      diagramDistance: root.querySelector('[data-role="diagram-distance"]'),
      diagramSensor: root.querySelector('[data-role="diagram-sensor"]')
    };

    function readValues() {
      return {
        h: Number(elements.h.value),
        distance: Number(elements.distance.value),
        objectHeight: Number(elements.objectHeight.value)
      };
    }

    function validate(values) {
      const fields = [
        { value: values.h, label: 'La hauteur du capteur' },
        { value: values.distance, label: 'La distance caméra–objet' },
        { value: values.objectHeight, label: 'La hauteur de la zone' }
      ];
      const missing = fields.find((field) => !Number.isFinite(field.value) || field.value <= 0);
      if (missing) return `${missing.label} doit être un nombre strictement positif.`;
      return '';
    }

    function calculate(showStatus) {
      const values = readValues();
      const error = validate(values);
      if (error) {
        elements.status.textContent = error;
        return null;
      }

      const result = calculateFocalLength(values.h, values.distance, values.objectHeight);
      if (!Number.isFinite(result) || result <= 0) {
        elements.status.textContent = 'Le calcul ne peut pas être effectué avec ces valeurs.';
        return null;
      }

      elements.result.textContent = formatNumber(result);
      elements.formula.textContent = `F = (${formatNumber(values.h)} × ${formatNumber(values.distance)}) / ${formatNumber(values.objectHeight)}`;
      elements.diagramDistance.textContent = formatNumber(values.distance);
      elements.diagramSensor.textContent = formatNumber(values.h);
      elements.status.textContent = showStatus ? 'Calcul effectué. Vérifie l’unité et les hypothèses de l’exercice.' : '';
      return result;
    }

    function setValues(values) {
      elements.h.value = String(values.h);
      elements.distance.value = String(values.distance);
      elements.objectHeight.value = String(values.objectHeight);
      calculate(false);
    }

    function showFeedback(kind, message) {
      elements.feedback.className = `feedback is-visible ${kind}`;
      elements.feedback.textContent = message;
    }

    function onClick(event) {
      const button = event.target.closest('[data-action]');
      if (!button || !root.contains(button)) return;
      switch (button.dataset.action) {
        case 'calculate':
          calculate(true);
          break;
        case 'example':
          setValues(DEFAULTS);
          elements.status.textContent = 'Exemple chargé : h = 3,6 mm, D = 10 m et H = 2 m.';
          break;
        case 'reset':
          setValues(DEFAULTS);
          elements.answer.value = '';
          elements.feedback.className = 'feedback';
          elements.feedback.textContent = '';
          elements.status.textContent = 'Valeurs réinitialisées.';
          break;
        case 'load-challenge':
          setValues(CHALLENGE);
          elements.status.textContent = 'Données de l’exercice chargées dans le calculateur.';
          break;
        case 'check-answer': {
          const submitted = Number(elements.answer.value);
          if (elements.answer.value.trim() === '' || !Number.isFinite(submitted) || submitted <= 0) {
            showFeedback('try-again', 'Saisis une réponse numérique positive en millimètres.');
            return;
          }
          const difference = Math.abs(submitted - CHALLENGE.answer);
          if (difference <= 0.05) {
            showFeedback('good', 'Bonne réponse ! F = (4,8 × 12) / 3 = 19,2 mm. Tu as correctement appliqué la formule.');
          } else {
            showFeedback('try-again', 'Ce n’est pas encore exact. Reprends les données : h = 4,8 mm, D = 12 m et H = 3 m. Calcule d’abord h × D, puis divise par H.');
          }
          break;
        }
        default:
          break;
      }
    }

    function onKeydown(event) {
      if (event.key === 'Enter' && event.target.matches('input')) {
        if (event.target === elements.answer) {
          root.querySelector('[data-action="check-answer"]').click();
        } else {
          calculate(true);
        }
      }
    }

    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKeydown);

    const instance = {
      calculate: () => calculate(true),
      setValues,
      destroy() {
        root.removeEventListener('click', onClick);
        root.removeEventListener('keydown', onKeydown);
        root.innerHTML = '';
        delete root.dataset.toFocaleMounted;
        delete root.__toFocaleInstance;
      }
    };
    root.__toFocaleInstance = instance;
    calculate(false);
    return instance;
  }

  const api = Object.freeze({
    mount,
    calculateFocalLength,
    version: '1.0.0'
  });

  window[MODULE_NAME] = api;

  function autoMount() {
    const root = document.querySelector('[data-turbo-focale]');
    if (root) mount(root);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoMount, { once: true });
  } else {
    autoMount();
  }
})(window, document);
