document.addEventListener('DOMContentLoaded', () => {
    const titleEl = document.getElementById('lesson-title');
    const chapterEl = document.getElementById('lesson-chapter');
    const statusEl = document.getElementById('lesson-status');
    const bodyEl = document.getElementById('lesson-body');
    const catalogue = window.TURBO_CATALOGUE;
    const lessonId = Number.parseInt(new URLSearchParams(window.location.search).get('id'), 10);

    function showError(title, message) {
        titleEl.textContent = title;
        chapterEl.textContent = 'Catalogue des cours';
        statusEl.replaceChildren();
        bodyEl.replaceChildren();
        const heading = document.createElement('h2');
        heading.textContent = 'Leçon introuvable';
        const paragraph = document.createElement('p');
        paragraph.textContent = message;
        bodyEl.append(heading, paragraph);
    }

    if (!catalogue || !Number.isInteger(lessonId) || lessonId < 1) {
        showError('Leçon indisponible', 'Le lien est incomplet ou les données du catalogue sont manquantes. Retournez au catalogue et sélectionnez une leçon.');
        return;
    }

    const lesson = catalogue.lessons.find(item => item.id === lessonId);
    if (!lesson) {
        showError('Leçon introuvable', 'Cette leçon n’existe pas dans le programme. Retournez au catalogue pour choisir une autre leçon.');
        return;
    }

    const chapter = catalogue.chapters.find(item => item.id === lesson.chapter_id);
    titleEl.textContent = `Leçon ${lesson.id} : ${lesson.title}`;
    chapterEl.textContent = chapter ? chapter.title : 'Cours de sécurité électronique';

    const badge = document.createElement('span');
    const available = lesson.has_content === true;
    badge.className = `status-badge ${available ? 'available' : 'pending'}`;
    badge.textContent = available ? 'Contenu disponible' : 'Contenu à intégrer';
    statusEl.replaceChildren(badge);

    bodyEl.replaceChildren();
    const heading = document.createElement('h2');
    heading.textContent = available ? 'Contenu de la leçon' : 'Cette leçon est en préparation';
    const paragraph = document.createElement('p');
    paragraph.textContent = available
        ? 'Le contenu pédagogique sera affiché dans cet espace.'
        : 'Le titre et le chapitre sont bien enregistrés dans le programme. Le support pédagogique n’a pas encore été ajouté.';
    const meta = document.createElement('div');
    meta.className = 'lesson-meta';
    meta.textContent = `Référence : leçon ${lesson.id} · ${chapter ? chapter.title : 'Chapitre non défini'}`;
    bodyEl.append(heading, paragraph, meta);
});
