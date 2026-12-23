document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('catalogue-container');
    const searchInput = document.getElementById('search-input');
    const resultsCount = document.getElementById('results-count');
    const catalogue = window.TURBO_CATALOGUE;

    if (!container || !searchInput || !resultsCount || !catalogue) {
        if (container) container.innerHTML = '<p class="error-panel">Le catalogue n’a pas pu être initialisé. Vérifiez les fichiers du projet.</p>';
        return;
    }

    const normalize = value => String(value)
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLocaleLowerCase('fr')
        .trim();

    function createLessonCard(lesson) {
        const card = document.createElement('a');
        card.className = 'lesson-card';
        card.href = `lecon.html?id=${encodeURIComponent(lesson.id)}`;

        const number = document.createElement('span');
        number.className = 'lesson-number';
        number.textContent = `Leçon ${lesson.id}`;

        const title = document.createElement('h3');
        title.className = 'lesson-title';
        title.textContent = lesson.title;

        const footer = document.createElement('span');
        footer.className = 'lesson-footer';
        const badge = document.createElement('span');
        const available = lesson.has_content === true;
        badge.className = `status-badge ${available ? 'available' : 'pending'}`;
        badge.textContent = available ? 'Disponible' : 'À intégrer';
        footer.appendChild(badge);
        card.append(number, title, footer);
        return card;
    }

    function renderCatalogue() {
        const query = normalize(searchInput.value);
        const fragment = document.createDocumentFragment();
        let total = 0;

        catalogue.chapters.forEach(chapter => {
            const matches = catalogue.lessons.filter(lesson => {
                if (lesson.chapter_id !== chapter.id) return false;
                return normalize(`${lesson.title} ${chapter.title} Leçon ${lesson.id}`).includes(query);
            });
            if (matches.length === 0) return;

            const section = document.createElement('section');
            section.className = 'chapter-section';
            const heading = document.createElement('h2');
            heading.className = 'chapter-title';
            heading.textContent = chapter.title;
            const grid = document.createElement('div');
            grid.className = 'lessons-grid';
            matches.forEach(lesson => grid.appendChild(createLessonCard(lesson)));
            section.append(heading, grid);
            fragment.appendChild(section);
            total += matches.length;
        });

        if (total === 0) {
            const empty = document.createElement('p');
            empty.className = 'no-results';
            empty.textContent = 'Aucune leçon ne correspond à votre recherche.';
            fragment.appendChild(empty);
        }

        container.replaceChildren(fragment);
        resultsCount.textContent = `${total} leçon${total > 1 ? 's' : ''} sur ${catalogue.lessons.length}`;
    }

    searchInput.addEventListener('input', renderCatalogue);
    renderCatalogue();
});
