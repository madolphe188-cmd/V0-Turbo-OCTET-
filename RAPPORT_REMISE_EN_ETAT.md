# Rapport de remise en état — TurboOctet

**Date : 23 décembre 2026**  
**Archives examinées :** `TurboOctet_SAS_Ameliore.zip` et `Turbo_Octet_Ameliore.zip`.

## Corrections communes

1. **Navigation principale** : accès direct au catalogue depuis l'accueil ; ajout de la couche de navigation fluide dans les deux versions ; liens internes harmonisés jusque dans les trois simulateurs.
2. **Anciennes adresses de cours** : `cours.html?id=...` et `lecon.html?id=...` conservent l'identifiant et renvoient vers la véritable vue de leçon dans le catalogue.
3. **Retour à la liste** : correction de l'historique pour qu'un utilisateur arrivé directement sur `catalogue.html#lecon-N` puisse revenir à la liste au lieu de quitter involontairement l'application.
4. **Accueil** : correction du HTML mal imbriqué de la carte Contact dans la version S.A.S. ; le contact utilise un lien WhatsApp valide, comme dans l'autre archive.
5. **Connexion** : ajout d'un accès visible « Connexion / Mon compte » ; l'interface n'affiche plus « Compte connecté » ni Déconnexion lorsqu'aucune session n'a été vérifiée.
6. **Accès aux pages** : le même garde d'accès est chargé sur l'accueil, le catalogue, les exercices et les trois simulateurs. Le chemin de redirection vers `connexion.html` est calculé depuis le vrai dossier de `auth-guard.js`, ce qui évite l'erreur de redirection à l'intérieur d'un sous-dossier de simulateur.
7. **Mode sans compte** : tant que Supabase n'est pas configuré, la navigation reste libre. La page de connexion indique clairement ce qui manque et permet de revenir à la plateforme.
8. **Illustrations** : quatre fichiers d'image absents ont été remplacés par quatre schémas SVG locaux, afin d'éviter les images brisées dans les leçons 1 et 2.

## État réel de la connexion

Les deux archives contiennent toujours des valeurs de remplacement dans `supabase-config.js` : `VOTRE_PROJECT_REF` et `VOTRE_CLE_PUBLISHABLE_OU_ANON`. Il n'existe donc pas encore de connexion réelle à un projet Supabase. Aucun identifiant ni aucune clé n'a été inventé.

Pour activer les comptes, le propriétaire du projet devra renseigner l'URL Supabase et sa clé publique `publishable` ou `anon`, configurer les URL de redirection autorisées et activer les fournisseurs OAuth souhaités. Une clé `service_role` ou un secret ne doit jamais être placé dans le JavaScript côté navigateur.

## Contenu pédagogique restant

Le catalogue comprend **3 chapitres et 16 leçons**. Les fichiers de contenu détaillé trouvés dans les archives couvrent actuellement les leçons **1 et 2 seulement**. Les 14 autres leçons restent accessibles dans le catalogue, mais leur statut demeure « En préparation ». Leur contenu ne peut pas être reconstitué fidèlement à partir des fichiers présents.

Les rubriques « Épreuves & liens » et « Autres applications » restent des rubriques annoncées comme à venir ; elles affichent un message et ne correspondent pas encore à des pages fonctionnelles.

## Contrôles réalisés

- Intégrité ZIP contrôlée après création.
- Vérification de syntaxe réussie pour les 14 fichiers JavaScript de chaque archive.
- Vérification des scripts intégrés aux pages HTML et des quatre SVG réussie.
- Vérification des 9 pages HTML par archive : aucune référence locale manquante, aucun ID HTML dupliqué, aucune cible `label` absente.
- Vérification des références d'illustrations des leçons : aucune image locale manquante.
- Test isolé du garde d'accès : mode sans configuration, affichage d'une session authentifiée et redirection depuis un sous-dossier de simulateur validés.

**Limite de validation :** l'exécution d'un navigateur de test sur les fichiers/serveurs locaux a été bloquée par l'environnement (`ERR_BLOCKED_BY_ADMINISTRATOR`). Les parcours visuels et tactiles doivent donc encore être vérifiés sur un navigateur Android après installation ou hébergement. La connexion réelle ne pourra être testée qu'après configuration du projet Supabase.
