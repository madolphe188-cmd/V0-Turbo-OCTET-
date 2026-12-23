# État de l’authentification TurboOctet

L'application reste consultable tant que Supabase n'est pas configuré. La page « Connexion / Mon compte » signale cet état au lieu de prétendre qu'un compte est connecté.

Pour activer réellement les comptes, remplacer dans `supabase-config.js` :
- `https://VOTRE_PROJECT_REF.supabase.co` par l'URL du projet Supabase ;
- `VOTRE_CLE_PUBLISHABLE_OU_ANON` par la clé publique `publishable` ou `anon` du projet.

Ne jamais placer de clé `service_role` ou de secret dans le JavaScript livré au navigateur. Il faut aussi déclarer les URL de redirection autorisées dans le tableau de bord Supabase et activer les fournisseurs OAuth souhaités avant de les utiliser.

Les pages principales et les simulateurs utilisent maintenant le même garde d'accès. Lorsque Supabase est configuré, une session est exigée ; sans configuration, l'accès libre reste actif.
