(() => {
    'use strict';

    document.addEventListener('DOMContentLoaded', () => {
        // ------------------------------------------------------------
        // Éléments HTML existants : la structure de la page est conservée.
        // ------------------------------------------------------------
        const catalogueList = document.getElementById('catalogue-list');
        const searchInput = document.getElementById('search-input');
        const resultsCount = document.getElementById('results-count');
        const catalogueView = document.getElementById('view-catalogue');
        const lessonView = document.getElementById('view-lesson');
        const lessonDetail = document.getElementById('lesson-detail');
        const backToListButton = document.getElementById('btn-back-list');

        if (
            !catalogueList ||
            !searchInput ||
            !resultsCount ||
            !catalogueView ||
            !lessonView ||
            !lessonDetail
        ) {
            console.error('Éléments HTML du catalogue introuvables. Vérifie les identifiants dans catalogue.html.');
            return;
        }

        let catalogueData = null;
        let currentLesson = null;

        // ------------------------------------------------------------
        // Normalisation des textes et des données.
        // ------------------------------------------------------------
        const normalize = (value) => String(value ?? '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLocaleLowerCase('fr')
            .trim();

        function normalizeData(data) {
            if (
                !data ||
                !Array.isArray(data.chapters) ||
                !Array.isArray(data.lessons)
            ) {
                throw new Error('Le format du catalogue est invalide : chapters et lessons doivent être des tableaux.');
            }

            const chapters = data.chapters
                .map((chapter) => ({
                    id: Number(chapter.id),
                    title: String(chapter.title ?? 'Chapitre sans titre').trim()
                }))
                .filter((chapter) => Number.isFinite(chapter.id));

            const lessons = data.lessons
                .map((lesson) => {
                    const id = Number(lesson.id);
                    const chapterId = Number(lesson.chapterId ?? lesson.chapter_id);
                    const order = Number(lesson.order ?? id);

                    return {
                        id,
                        chapterId,
                        title: String(lesson.title ?? 'Leçon sans titre').trim(),
                        description: String(
                            lesson.description ?? 'Consultez cette leçon du programme.'
                        ).trim(),
                        content: typeof lesson.content === 'string'
                            ? lesson.content
                            : '',
                        // Ce champ reste conservé pour compatibilité avec le JSON,
                        // mais ne suffit pas à lui seul à déclarer un cours disponible.
                        hasContent:
                            lesson.has_content === true ||
                            lesson.hasContent === true,
                        order: Number.isFinite(order) ? order : id
                    };
                })
                .filter((lesson) =>
                    Number.isFinite(lesson.id) &&
                    Number.isFinite(lesson.chapterId)
                );

            if (!chapters.length || !lessons.length) {
                throw new Error('Le catalogue ne contient aucun chapitre ou aucune leçon valide.');
            }

            return { chapters, lessons };
        }

        // Données locales de secours : catalogue.js doit déclarer TURBO_CATALOGUE.
        function getFallbackData() {
            if (!window.TURBO_CATALOGUE) return null;

            try {
                return normalizeData(window.TURBO_CATALOGUE);
            } catch (error) {
                console.warn('Données locales de secours invalides :', error);
                return null;
            }
        }

        // Récupération du cours détaillé associé à une leçon.
        function getCourse(lesson) {
            const courses = window.TURBO_COURS;
            if (!courses || !lesson) return null;

            const course = courses[String(lesson.id)] ?? courses[lesson.id] ?? null;
            return course && typeof course === 'object' ? course : null;
        }

        function hasUsefulText(value) {
            const text = normalize(String(value ?? '').replace(/<[^>]*>/g, ' '));
            if (!text) return false;

            return !/(en cours de redaction|a integrer|sera integre|prochainement|contenu a venir|a completer|bientot disponible)/.test(text);
        }

        // Une leçon est disponible uniquement si elle contient réellement
        // du contenu pédagogique affichable. Le booléen has_content seul
        // ne doit jamais produire un faux statut « disponible ».
        function isContentReady(lesson) {
            if (!lesson) return false;

            const course = getCourse(lesson);

            if (course) {
                // La description seule ne constitue pas le cours : il faut
                // un développement réel ou des éléments pédagogiques affichables.
                const hasCourseText =
                    hasUsefulText(course.content) ||
                    hasUsefulText(course.htmlContent);

                const hasUsefulSection = Array.isArray(course.sections) &&
                    course.sections.some((section) => {
                        if (!section || typeof section !== 'object') return false;

                        const hasParagraph = Array.isArray(section.paragraphs) &&
                            section.paragraphs.some(hasUsefulText);
                        const hasBullet = Array.isArray(section.bullets) &&
                            section.bullets.some(hasUsefulText);

                        return hasParagraph || hasBullet || hasUsefulText(section.callout);
                    });

                const hasUsefulObjectives = Array.isArray(course.objectives) &&
                    course.objectives.some(hasUsefulText);

                const hasUsefulSummary = Array.isArray(course.summary) &&
                    course.summary.some(hasUsefulText);

                if (
                    hasCourseText ||
                    hasUsefulSection ||
                    hasUsefulObjectives ||
                    hasUsefulSummary
                ) {
                    return true;
                }
            }

            return hasUsefulText(lesson.content);
        }

        // ------------------------------------------------------------
        // Création sécurisée des éléments HTML.
        // ------------------------------------------------------------
        function createElement(tag, className, text) {
            const element = document.createElement(tag);

            if (className) {
                element.className = className;
            }

            if (text !== undefined && text !== null) {
                element.textContent = String(text);
            }

            return element;
        }

        function appendCourseList(parent, items) {
            if (!Array.isArray(items) || !items.length) return;

            const validItems = items.filter((item) =>
                item !== null && item !== undefined && String(item).trim() !== ''
            );

            if (!validItems.length) return;

            const list = createElement('ul', 'd2-course-list');

            validItems.forEach((item) => {
                list.appendChild(createElement('li', '', item));
            });

            parent.appendChild(list);
        }

        function isAllowedImageSource(source) {
            if (typeof source !== 'string') return false;

            const src = source.trim();
            if (!src) return false;

            // Images locales dans assets/ ou images HTTPS uniquement.
            if (/^assets\/[a-z0-9_./-]+$/i.test(src)) return true;

            try {
                const url = new URL(src, window.location.href);
                return url.protocol === 'https:';
            } catch (error) {
                return false;
            }
        }

        function appendCourseImages(parent, images) {
            if (!Array.isArray(images) || !images.length) return;

            const gallery = createElement('div', 'd2-course-gallery');
            let addedImages = 0;

            images.slice(0, 3).forEach((item) => {
                if (!item || !isAllowedImageSource(item.src)) return;

                const figure = createElement('figure', 'd2-course-figure');
                const image = document.createElement('img');

                image.src = item.src.trim();
                image.alt = String(item.alt || 'Illustration du cours');
                image.loading = 'lazy';
                image.decoding = 'async';

                image.addEventListener('error', () => figure.remove(), { once: true });

                figure.appendChild(image);

                if (item.caption) {
                    figure.appendChild(
                        createElement('figcaption', '', item.caption)
                    );
                }

                gallery.appendChild(figure);
                addedImages += 1;
            });

            if (addedImages > 0) {
                parent.appendChild(gallery);
            }
        }

        // Affichage HTML limité à une liste de balises sans attributs dangereux.
        function appendSafeLessonContent(target, html) {
            if (typeof html !== 'string' || !html.trim()) return;

            const allowedTags = new Set([
                'P', 'BR', 'STRONG', 'B', 'EM', 'I',
                'UL', 'OL', 'LI', 'H3', 'H4',
                'CODE', 'PRE', 'BLOCKQUOTE', 'A'
            ]);

            const parser = new DOMParser();
            const parsed = parser.parseFromString(`<div>${html}</div>`, 'text/html');
            const source = parsed.body.firstElementChild;

            if (!source) return;

            function copyNode(node, parent) {
                if (node.nodeType === Node.TEXT_NODE) {
                    parent.appendChild(document.createTextNode(node.textContent));
                    return;
                }

                if (node.nodeType !== Node.ELEMENT_NODE) return;

                // Les balises non autorisées sont retirées, mais leur texte reste.
                if (!allowedTags.has(node.tagName)) {
                    Array.from(node.childNodes).forEach((child) => copyNode(child, parent));
                    return;
                }

                const cleanElement = document.createElement(node.tagName.toLowerCase());

                // Seuls les liens HTTPS sont conservés. Aucun autre attribut HTML
                // (onclick, style, onerror, etc.) n'est recopié.
                if (node.tagName === 'A') {
                    const href = node.getAttribute('href') || '';
                    try {
                        const url = new URL(href, window.location.href);
                        if (url.protocol === 'https:') {
                            cleanElement.href = url.href;
                            cleanElement.target = '_blank';
                            cleanElement.rel = 'noopener noreferrer';
                        }
                    } catch (error) {
                        // L'élément devient un texte si l'adresse n'est pas valide.
                    }
                }

                Array.from(node.childNodes).forEach((child) => copyNode(child, cleanElement));
                parent.appendChild(cleanElement);
            }

            Array.from(source.childNodes).forEach((node) => copyNode(node, target));
        }

        function appendCourseContent(parent, course) {
            if (!course || typeof course !== 'object') return;

            // Informations générales.
            if (course.duration || course.level) {
                const meta = createElement('div', 'd2-course-meta');

                if (course.duration) {
                    meta.appendChild(
                        createElement('span', 'd2-meta-chip', `Durée : ${course.duration}`)
                    );
                }

                if (course.level) {
                    meta.appendChild(
                        createElement('span', 'd2-meta-chip', course.level)
                    );
                }

                parent.appendChild(meta);
            }

            // Objectifs pédagogiques.
            if (Array.isArray(course.objectives) && course.objectives.length) {
                const panel = createElement('section', 'd2-course-section');
                panel.appendChild(createElement('h2', '', 'Objectifs pédagogiques'));
                appendCourseList(panel, course.objectives);
                if (panel.childElementCount > 1) parent.appendChild(panel);
            }

            // Illustrations.
            appendCourseImages(parent, course.images);

            // Contenu riche éventuel fourni sous forme HTML.
            if (typeof course.content === 'string' && course.content.trim()) {
                const panel = createElement('section', 'd2-course-section');
                panel.appendChild(createElement('h2', '', 'Développement du cours'));
                const richContent = createElement('div', 'd2-rich-content');
                appendSafeLessonContent(richContent, course.content);
                if (richContent.childNodes.length) {
                    panel.appendChild(richContent);
                    parent.appendChild(panel);
                }
            } else if (typeof course.htmlContent === 'string' && course.htmlContent.trim()) {
                const panel = createElement('section', 'd2-course-section');
                panel.appendChild(createElement('h2', '', 'Développement du cours'));
                const richContent = createElement('div', 'd2-rich-content');
                appendSafeLessonContent(richContent, course.htmlContent);
                if (richContent.childNodes.length) {
                    panel.appendChild(richContent);
                    parent.appendChild(panel);
                }
            }

            // Développement par sections.
            if (Array.isArray(course.sections)) {
                course.sections.forEach((sectionData) => {
                    if (!sectionData || typeof sectionData !== 'object') return;

                    const panel = createElement('section', 'd2-course-section');
                    const heading = String(sectionData.heading || sectionData.title || 'Développement');
                    panel.appendChild(createElement('h2', '', heading));

                    if (Array.isArray(sectionData.paragraphs)) {
                        sectionData.paragraphs.forEach((paragraph) => {
                            if (hasUsefulText(paragraph)) {
                                panel.appendChild(createElement('p', '', paragraph));
                            }
                        });
                    }

                    appendCourseList(panel, sectionData.bullets);

                    if (hasUsefulText(sectionData.callout)) {
                        panel.appendChild(
                            createElement('blockquote', 'd2-course-callout', sectionData.callout)
                        );
                    }

                    if (panel.childElementCount > 1) {
                        parent.appendChild(panel);
                    }
                });
            }

            // Résumé.
            if (Array.isArray(course.summary) && course.summary.length) {
                const panel = createElement('section', 'd2-course-section');
                panel.appendChild(createElement('h2', '', 'À retenir'));
                appendCourseList(panel, course.summary);
                if (panel.childElementCount > 1) parent.appendChild(panel);
            }

            // Vocabulaire technique.
            if (Array.isArray(course.glossary) && course.glossary.length) {
                const validEntries = course.glossary.filter((entry) =>
                    entry && hasUsefulText(entry.term) && hasUsefulText(entry.definition)
                );

                if (validEntries.length) {
                    const panel = createElement('section', 'd2-course-section');
                    panel.appendChild(createElement('h2', '', 'Vocabulaire technique'));
                    const glossary = createElement('dl', 'd2-glossary');

                    validEntries.forEach((entry) => {
                        glossary.append(
                            createElement('dt', '', entry.term),
                            createElement('dd', '', entry.definition)
                        );
                    });

                    panel.appendChild(glossary);
                    parent.appendChild(panel);
                }
            }

            // Références documentaires.
            if (Array.isArray(course.references) && course.references.length) {
                const validReferences = course.references.filter((reference) =>
                    reference && (reference.label || reference.url)
                );

                if (validReferences.length) {
                    const panel = createElement('section', 'd2-course-section');
                    panel.appendChild(createElement('h2', '', 'Références documentaires'));
                    const list = createElement('ul', 'd2-course-list');

                    validReferences.forEach((reference) => {
                        const item = document.createElement('li');
                        const label = String(reference.label || reference.url || 'Référence');

                        if (typeof reference.url === 'string') {
                            try {
                                const url = new URL(reference.url);
                                if (url.protocol === 'https:') {
                                    const link = createElement('a', '', label);
                                    link.href = url.href;
                                    link.target = '_blank';
                                    link.rel = 'noopener noreferrer';
                                    item.appendChild(link);
                                } else {
                                    item.textContent = label;
                                }
                            } catch (error) {
                                item.textContent = label;
                            }
                        } else {
                            item.textContent = label;
                        }

                        list.appendChild(item);
                    });

                    panel.appendChild(list);
                    parent.appendChild(panel);
                }
            }
        }

        // ------------------------------------------------------------
        // Affichage du catalogue.
        // ------------------------------------------------------------
        function renderCatalogue() {
            if (!catalogueData) return;

            const query = normalize(searchInput.value);
            const fragment = document.createDocumentFragment();
            let visibleCount = 0;

            catalogueData.chapters.forEach((chapter) => {
                const lessons = catalogueData.lessons
                    .filter((lesson) => lesson.chapterId === chapter.id)
                    .filter((lesson) => {
                        const searchText =
                            `${chapter.title} ${lesson.title} ${lesson.description} ${lesson.id}`;
                        return normalize(searchText).includes(query);
                    })
                    .sort((a, b) => a.order - b.order);

                if (!lessons.length) return;

                const section = createElement('section', 'd2-chapter-section');
                const headingRow = createElement('div', 'd2-chapter-heading');
                const heading = createElement('h2', 'd2-chapter-title', chapter.title);
                const chapterCount = createElement(
                    'span',
                    'd2-chapter-count',
                    `${lessons.length} leçon${lessons.length > 1 ? 's' : ''}`
                );

                headingRow.append(heading, chapterCount);

                const grid = createElement('div', 'd2-lessons-grid');

                lessons.forEach((lesson) => {
                    const card = createElement('button', 'd2-lesson-card');
                    card.type = 'button';
                    card.setAttribute(
                        'aria-label',
                        `Ouvrir la leçon ${lesson.id} : ${lesson.title}`
                    );

                    const top = createElement('span', 'd2-card-top');
                    const number = createElement(
                        'span',
                        'd2-lesson-number',
                        `LEÇON ${String(lesson.id).padStart(2, '0')}`
                    );
                    const arrow = createElement('span', 'd2-card-arrow', '↗');
                    top.append(number, arrow);

                    const title = createElement('span', 'd2-lesson-title', lesson.title);
                    const description = createElement('span', 'd2-lesson-desc', lesson.description);
                    const footer = createElement('span', 'd2-card-footer');

                    const available = isContentReady(lesson);
                    const status = createElement(
                        'span',
                        `d2-status-badge ${available ? 'is-ready' : 'is-pending'}`,
                        available ? 'Contenu disponible' : 'En préparation'
                    );

                    footer.appendChild(status);
                    card.append(top, title, description, footer);
                    card.addEventListener('click', () => openLesson(lesson));
                    grid.appendChild(card);
                });

                section.append(headingRow, grid);
                fragment.appendChild(section);
                visibleCount += lessons.length;
            });

            // Aucun résultat.
            if (visibleCount === 0) {
                const empty = createElement('div', 'd2-empty-state');
                empty.append(
                    createElement('span', 'd2-empty-icon', '⌕'),
                    createElement('h2', '', 'Aucun résultat'),
                    createElement(
                        'p',
                        '',
                        'Essayez un autre mot-clé ou vérifiez l’orthographe.'
                    )
                );
                fragment.appendChild(empty);
            }

            catalogueList.replaceChildren(fragment);
            resultsCount.textContent =
                `${visibleCount} leçon${visibleCount > 1 ? 's' : ''} dans le programme`;
        }

        // ------------------------------------------------------------
        // Ouverture d'une leçon avec son véritable contenu pédagogique.
        // ------------------------------------------------------------
        function openLesson(lesson, updateHistory = true) {
            if (!lesson || !catalogueData) return;

            currentLesson = lesson;

            const chapter = catalogueData.chapters.find(
                (item) => item.id === lesson.chapterId
            );
            const course = getCourse(lesson);
            const available = isContentReady(lesson);

            // En-tête.
            const header = createElement('div', 'd2-detail-header');
            header.append(
                createElement(
                    'span',
                    'd2-detail-number',
                    `LEÇON ${String(lesson.id).padStart(2, '0')}`
                ),
                createElement(
                    'span',
                    'd2-detail-chapter',
                    chapter ? chapter.title : 'Programme de formation'
                )
            );

            // Titre et description.
            const title = createElement('h1', 'd2-detail-title', lesson.title);
            const description = createElement(
                'p',
                'd2-detail-description',
                course?.description || lesson.description
            );

            // État de disponibilité.
            const status = createElement(
                'span',
                `d2-status-badge ${available ? 'is-ready' : 'is-pending'}`,
                available ? 'Cours disponible' : 'Contenu à rédiger'
            );
            const statusRow = createElement('div', 'd2-detail-status');
            statusRow.appendChild(status);

            // Contenu pédagogique.
            const contentArea = createElement('div', 'd2-course-content');

            if (available && course) {
                appendCourseContent(contentArea, course);
            } else if (available && lesson.content.trim()) {
                const content = createElement('div', 'd2-rich-content');
                appendSafeLessonContent(content, lesson.content);
                contentArea.appendChild(content);
            } else {
                const pending = createElement('section', 'd2-content-panel');
                pending.append(
                    createElement('h2', '', 'Cours en préparation'),
                    createElement(
                        'p',
                        '',
                        'Le titre et la description de cette leçon sont enregistrés dans le programme. Le support pédagogique complet sera affiché ici après sa rédaction et sa validation.'
                    )
                );
                contentArea.appendChild(pending);
            }

            // Référence.
            const reference = createElement(
                'p',
                'd2-detail-reference',
                `TurboOctet S.A.S. App · Leçon ${lesson.id} · ${
                    chapter ? chapter.title : 'Programme de sécurité électronique'
                }`
            );

            // Assemblage dans le conteneur déjà présent dans le HTML.
            lessonDetail.replaceChildren(
                header,
                title,
                description,
                statusRow,
                contentArea,
                reference
            );

            // Navigation catalogue → leçon.
            catalogueView.classList.remove('active');
            catalogueView.hidden = true;
            lessonView.hidden = false;
            lessonView.classList.add('active');

            document.title = `${lesson.title} — TurboOctet`;

            if (updateHistory) {
                history.pushState(
                    { view: 'lesson', lessonId: lesson.id },
                    '',
                    `#lecon-${lesson.id}`
                );
            }

            window.scrollTo({ top: 0, behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        }

        // ------------------------------------------------------------
        // Retour au catalogue.
        // ------------------------------------------------------------
        function showCatalogue() {
            currentLesson = null;

            lessonView.classList.remove('active');
            lessonView.hidden = true;
            catalogueView.hidden = false;
            catalogueView.classList.add('active');

            document.title = 'Catalogue des cours — TurboOctet S.A.S.';
            window.scrollTo({ top: 0, behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        }

        function restoreViewFromHistory() {
            const state = history.state;

            if (state && state.view === 'lesson' && catalogueData) {
                const lesson = catalogueData.lessons.find(
                    (item) => item.id === Number(state.lessonId)
                );

                if (lesson) {
                    openLesson(lesson, false);
                    return;
                }
            }

            showCatalogue();
        }

        // Bouton retour.
        if (backToListButton) {
            backToListButton.addEventListener('click', () => {
                const state = history.state;
                if (state && state.view === 'lesson' && !state.direct) {
                    history.back();
                    return;
                }

                showCatalogue();
                if (window.location.hash.startsWith('#lecon-')) {
                    history.replaceState(
                        { view: 'catalogue' },
                        '',
                        `${window.location.pathname}${window.location.search}`
                    );
                }
            });
        }

        // Boutons physiques / navigation du navigateur.
        window.addEventListener('popstate', restoreViewFromHistory);

        // Recherche en temps réel.
        searchInput.addEventListener('input', renderCatalogue);

        // Raccourcis clavier : / pour rechercher, Échap pour revenir.
        document.addEventListener('keydown', (event) => {
            const target = event.target;
            const typing = target instanceof HTMLElement && (
                target.isContentEditable ||
                ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
            );

            if (
                event.key === '/' &&
                !typing &&
                catalogueView.classList.contains('active')
            ) {
                event.preventDefault();
                searchInput.focus();
            }

            if (event.key === 'Escape' && !lessonView.hidden) {
                if (history.state && history.state.view === 'lesson') {
                    history.back();
                } else {
                    showCatalogue();
                }
            }
        });

        // ------------------------------------------------------------
        // Chargement du catalogue.
        // catalogue.json est prioritaire ; catalogue.js sert de secours
        // lorsque le navigateur ne peut pas effectuer fetch (file://).
        // ------------------------------------------------------------
        async function initialize() {
            const fallback = getFallbackData();

            if (fallback) {
                catalogueData = fallback;
                renderCatalogue();
            }

            try {
                const response = await fetch('./catalogue.json', {
                    cache: 'no-cache'
                });

                if (!response.ok) {
                    throw new Error(`Impossible de charger catalogue.json (HTTP ${response.status}).`);
                }

                const remoteData = normalizeData(await response.json());
                catalogueData = remoteData;
                renderCatalogue();

            } catch (error) {
                if (!catalogueData) {
                    catalogueList.replaceChildren(
                        createElement(
                            'p',
                            'd2-error-state',
                            'Impossible de charger le programme. Vérifiez que catalogue.json est présent à côté de catalogue.html et ouvrez le projet depuis un serveur local ou un hébergement web.'
                        )
                    );

                    resultsCount.textContent = 'Catalogue indisponible';
                    console.error('Erreur de chargement du catalogue :', error);
                } else {
                    // Le catalogue local reste utilisable si fetch échoue,
                    // notamment lorsque la page est ouverte directement.
                    console.info('Catalogue chargé depuis les données locales de secours.');
                }
            }

            // Gestion d'un lien direct du type #lecon-4.
            const match = window.location.hash.match(/^#lecon-(\d+)$/);
            if (match && catalogueData) {
                const requestedId = Number(match[1]);
                const lesson = catalogueData.lessons.find(
                    (item) => item.id === requestedId
                );

                if (lesson) {
                    history.replaceState(
                        { view: 'lesson', lessonId: lesson.id, direct: true },
                        '',
                        `#lecon-${lesson.id}`
                    );
                    openLesson(lesson, false);
                }
            }
        }

        initialize();
    });
})();