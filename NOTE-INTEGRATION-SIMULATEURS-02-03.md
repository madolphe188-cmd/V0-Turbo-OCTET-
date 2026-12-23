# Livraison — Simulateurs 02 et 03

Cette livraison ajoute deux modules autonomes et active leurs cartes dans `exercices.html`.

## Fichiers ajoutés

- `turbooctet-simulateur-02/index.html`
- `turbooctet-simulateur-02/simulateur-02.css`
- `turbooctet-simulateur-02/simulateur-02.js`
- `turbooctet-simulateur-02/README.md`
- `turbooctet-simulateur-03/index.html`
- `turbooctet-simulateur-03/simulateur-03.css`
- `turbooctet-simulateur-03/simulateur-03.js`
- `turbooctet-simulateur-03/README.md`

## Fichier modifié

- `exercices.html` : les cartes 02 et 03 sont cliquables et marquées « Disponible ».

## Fonctionnalités

### Simulateur 02
- Explication du principe d’une boucle NF.
- Résistance de fin de ligne expliquée dans un schéma pédagogique.
- Trois liaisons à compléter en touchant les bornes sur mobile.
- Test de boucle et observation de l’ouverture du contact.
- Mini-évaluation corrigée.

### Simulateur 03
- Identification interactive des six fonctions de conducteurs.
- Schéma fonctionnel à quatre conducteurs avec quatre liaisons à compléter.
- Mini-évaluation corrigée.
- Avertissement explicite : la conversion n’est pas universelle et ne doit pas supprimer l’autoprotection.

## Compatibilité

HTML, CSS et JavaScript natifs. Aucun framework, aucune bibliothèque externe, aucune API et aucune connexion Internet nécessaires. Les chemins sont relatifs et les modules s’ouvrent depuis `exercices.html`.

## Contrôles réalisés

- Vérification syntaxique JavaScript avec `node --check`.
- Vérification de l’existence des liens HTML, feuilles CSS et scripts locaux.
- Conservation des fichiers du projet déjà présents ; seul `exercices.html` est modifié parmi les fichiers existants.

## Remarque technique importante

Les schémas sont des modèles pédagogiques. Les bornes, valeurs et architectures de câblage réelles dépendent du matériel et de sa documentation. Le Simulateur 03 ne prétend pas fournir une conversion universelle 6 fils vers 4 fils.
