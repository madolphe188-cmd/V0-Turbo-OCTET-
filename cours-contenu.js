(function () {
    'use strict';

    window.TURBO_COURS = window.TURBO_COURS || {};

    window.TURBO_COURS['1'] = {
        title: "Les normes d'alarmes et les niveaux de sécurité",

        description: "Comprendre le rôle des normes applicables aux systèmes d'alarme anti-intrusion, les grades de sécurité et les classes d'environnement.",

        duration: "45 à 60 minutes",
        level: "Première S.A.S. — Notions fondamentales",

        objectives: [
            "Expliquer pourquoi les systèmes d'alarme doivent respecter des exigences techniques communes.",
            "Distinguer une norme technique, une obligation réglementaire et une exigence contractuelle.",
            "Identifier le rôle général des séries EN 50131 et IEC 62642.",
            "Décrire les quatre grades de sécurité et les quatre classes d'environnement.",
            "Lire les informations essentielles d'une fiche technique."
        ],

        sections: [
            {
                heading: "1. Pourquoi existe-t-il des normes pour les alarmes ?",
                paragraphs: [
                    "Un système d'alarme anti-intrusion est un ensemble de matériels et de fonctions qui coopèrent pour détecter un événement, traiter l'information et signaler une alerte. Pour que cet ensemble soit cohérent, les fabricants, les installateurs et les utilisateurs ont besoin de critères techniques communs.",
                    "Les normes décrivent notamment les performances attendues, les fonctions du système, la compatibilité entre composants, la fiabilité, l'alimentation, les liaisons, les indications de défaut et la documentation.",
                    "Une norme ne remplace pas l'analyse du site. Le choix d'une installation dépend aussi du bâtiment, de son usage, des risques évalués, des attentes du client et des règles applicables dans le pays concerné."
                ],
                bullets: [
                    "Harmoniser le vocabulaire et les critères techniques.",
                    "Améliorer la cohérence entre les composants d'un même système.",
                    "Définir des niveaux de performance vérifiables.",
                    "Faciliter la rédaction du dossier technique et la maintenance."
                ],
                callout: "À retenir : une alarme fiable ne se résume pas à la présence d'une centrale et de détecteurs. C'est la cohérence de l'ensemble qui compte."
            },
            {
                heading: "2. Norme, règlement et exigence contractuelle",
                paragraphs: [
                    "Une norme est un document technique élaboré par un organisme de normalisation. Elle décrit des exigences, des méthodes d'essai ou des recommandations dans un domaine donné. Son application peut devenir obligatoire lorsqu'un texte réglementaire, un marché ou un contrat la rend applicable.",
                    "Un règlement est une disposition juridique adoptée par une autorité compétente. Il peut imposer des obligations relatives à la sécurité, aux bâtiments ou à l'exploitation d'une installation.",
                    "Une exigence contractuelle est une condition convenue entre les parties, par exemple dans un cahier des charges ou un contrat d'assurance.",
                    "L'installateur doit identifier les textes et documents réellement applicables au projet. Il ne doit pas supposer qu'une norme étrangère constitue automatiquement une obligation légale locale."
                ],
                bullets: [
                    "Norme : référence technique commune.",
                    "Règlement : obligation issue d'un texte juridique applicable.",
                    "Contrat : engagement convenu entre les parties."
                ]
            },
            {
                heading: "3. Les principales références techniques",
                paragraphs: [
                    "La série européenne EN 50131 concerne les systèmes d'alarme contre l'intrusion et les hold-up. Sa partie EN 50131-1 présente les exigences générales au niveau du système. Elle aborde notamment les fonctions, les composants, les grades de sécurité, la classification de l'environnement, l'alimentation, les liaisons et la documentation.",
                    "La série internationale IEC 62642 traite également des systèmes d'alarme contre l'intrusion et les hold-up. La publication IEC 62642-1:2010 porte sur les exigences système et couvre les installations utilisant des liaisons filaires ou sans fil.",
                    "Ces références ne signifient pas que chaque installation doit recevoir automatiquement le même grade. Le professionnel doit consulter l'édition applicable, les parties pertinentes de la série et les documents du fabricant.",
                    "Les normes évoluent. Avant une étude ou une installation réelle, il faut vérifier auprès de l'organisme national de normalisation ou du donneur d'ordre quelle édition et quels amendements sont applicables."
                ],
                callout: "Repère documentaire : EN 50131-1 est une référence européenne pour les exigences système ; IEC 62642-1 est une référence internationale portant également sur les exigences système."
            },
            {
                heading: "4. Les quatre grades de sécurité",
                paragraphs: [
                    "Les grades classent les performances attendues d'un système en fonction du niveau de risque pris en compte. La série EN 50131 distingue quatre grades : le grade 1 correspond au niveau le plus bas de cette classification et le grade 4 au niveau le plus élevé.",
                    "Le grade 1 est associé à un contexte de risque faible. Le grade 2 correspond à un risque faible à moyen. Le grade 3 correspond à un risque moyen à élevé. Le grade 4 correspond à un contexte de risque élevé.",
                    "Ces grades ne sont pas des notes de qualité commerciale. Un grade élevé n'est pas automatiquement nécessaire pour tous les bâtiments. Le niveau recherché doit être déterminé à partir d'une analyse du risque, des exigences du client et des prescriptions applicables.",
                    "Le grade d'un système ne se déduit pas uniquement de la référence de sa centrale. Les composants doivent être adaptés et compatibles avec le niveau de performance attendu."
                ],
                bullets: [
                    "Grade 1 : risque faible.",
                    "Grade 2 : risque faible à moyen.",
                    "Grade 3 : risque moyen à élevé.",
                    "Grade 4 : risque élevé."
                ],
                callout: "Attention : le grade doit être choisi après analyse du risque. Il ne faut pas attribuer un grade à un bâtiment uniquement en fonction de son apparence ou de sa taille."
            },
            {
                heading: "5. Les classes d'environnement",
                paragraphs: [
                    "Un composant d'alarme doit fonctionner dans les conditions physiques prévues pour son emplacement. La température, l'humidité, la poussière et les autres contraintes du milieu peuvent influencer son fonctionnement et sa durée de vie.",
                    "La classification environnementale associée à EN 50131 distingue quatre classes générales : classe I pour certains environnements intérieurs contrôlés ; classe II pour des environnements intérieurs généraux ; classe III pour des emplacements extérieurs sous abri ; classe IV pour des emplacements extérieurs exposés.",
                    "Cette classification aide à vérifier que le matériel choisi convient à l'emplacement prévu. Elle est distincte du grade de sécurité : le grade traite du niveau de performance face au risque, tandis que la classe d'environnement décrit les conditions d'utilisation du matériel."
                ],
                bullets: [
                    "Classe I : environnement intérieur contrôlé.",
                    "Classe II : environnement intérieur général.",
                    "Classe III : environnement extérieur sous abri.",
                    "Classe IV : environnement extérieur exposé."
                ],
                callout: "Ne confonds pas le grade de sécurité et la classe d'environnement : ils répondent à deux questions différentes."
            },
            {
                heading: "6. Exploiter ces informations dans un dossier technique",
                paragraphs: [
                    "Avant de retenir un matériel, le technicien consulte sa documentation officielle. Il relève la référence exacte du produit, son domaine d'emploi, son grade déclaré lorsqu'il existe, sa classe environnementale, les conditions d'alimentation et les compatibilités indiquées par le fabricant.",
                    "Il compare ensuite ces données aux exigences du cahier des charges et à l'analyse du site. Un composant adapté sur le plan environnemental n'est pas nécessairement adapté au grade recherché ; inversement, un composant d'un grade approprié peut ne pas convenir à son emplacement.",
                    "Le dossier de l'installation conserve les références des équipements, les documents de conformité disponibles, les plans et schémas, les essais de réception et les informations utiles à la maintenance."
                ],
                bullets: [
                    "Identifier précisément chaque équipement.",
                    "Vérifier le grade et la classe environnementale déclarés.",
                    "Contrôler la compatibilité avec les autres composants.",
                    "Comparer les caractéristiques aux exigences du cahier des charges.",
                    "Archiver les fiches techniques et les résultats de réception."
                ]
            },
            {
                heading: "7. Exemple pédagogique",
                paragraphs: [
                    "Une petite entreprise souhaite équiper ses locaux d'un système d'alarme. Le technicien commence par comprendre l'usage des locaux, les horaires d'occupation, les contraintes du bâtiment et les attentes du responsable. Il réalise ensuite une analyse du risque et relève les conditions d'environnement des emplacements prévus.",
                    "À partir de ces informations, il rédige les exigences du projet, compare les fiches techniques des équipements et vérifie que les composants retenus sont cohérents entre eux. Le grade final ne doit pas être choisi au hasard : il doit être justifié par l'étude et les documents applicables.",
                    "Cet exemple montre que les normes servent de cadre à une démarche professionnelle. Elles ne remplacent ni le diagnostic, ni la documentation du fabricant, ni les essais de réception."
                ]
            }
        ],

        summary: [
            "Les normes donnent des exigences techniques communes pour améliorer la cohérence et la fiabilité des systèmes d'alarme.",
            "Une norme, un règlement et une exigence contractuelle sont trois notions différentes.",
            "EN 50131-1 et IEC 62642-1 sont des références relatives aux exigences système.",
            "Les grades 1 à 4 représentent des niveaux croissants de performance associés au risque.",
            "Les classes environnementales I à IV décrivent les conditions générales d'utilisation des équipements.",
            "Le choix final doit être justifié par l'analyse du risque, les documents applicables et les fiches techniques."
        ],

        glossary: [
            {
                term: "Norme",
                definition: "Document de référence qui décrit des règles, exigences ou méthodes techniques communes."
            },
            {
                term: "Grade de sécurité",
                definition: "Niveau de performance attribué à un système d'alarme selon la classification de risque prévue par la norme applicable."
            },
            {
                term: "Classe d'environnement",
                definition: "Catégorie décrivant les conditions physiques dans lesquelles un composant est prévu pour fonctionner."
            },
            {
                term: "Compatibilité",
                definition: "Aptitude de composants à fonctionner correctement ensemble dans la configuration prévue."
            },
            {
                term: "Cahier des charges",
                definition: "Document qui formalise les besoins, contraintes, performances et conditions d'un projet."
            },
            {
                term: "Réception",
                definition: "Étape de vérification permettant de constater que l'installation répond aux exigences convenues."
            }
        ],

        references: [
            {
                label: "AFNOR — NF EN 50131-1 : exigences système",
                url: "https://www.boutique.afnor.org/fr-fr/norme/nf-en-501311/systemes-dalarme-systemes-dalarme-contre-lintrusion-et-les-holdup-partie-1-/fa136527/29051"
            },
            {
                label: "AFNOR — Suivi de la norme NF EN 50131-1",
                url: "https://norminfo.afnor.org/norme/nf-en-50131-1a2/systemes-dalarme-systemes-dalarme-contre-lintrusion-et-les-hold-up-partie-1-exigences-systeme/77518"
            },
            {
                label: "IEC — IEC 62642-1:2010, exigences système",
                url: "https://webstore.iec.ch/en/publication/7298"
            }
                ,
    {
        label: "Degrouptest - Guide des normes d'alarme",
        url: "https://www.degrouptest.com/guide/normes-alarme"
    }
        ,
    {
        label: "Degrouptest - Guide des normes d'alarme",
        url: "https://www.degrouptest.com/guide/normes-alarme"
    },
    {
        label: " Installation système d'alarmes ",
        url: "https://youtu.be/JfACZOM8r8k"
    }
        ]
    };
    /*
 * TurboOctet S.A.S. App
 * Leçon 2 : Les éléments constitutifs d'un système
 * d'alarmes anti-intrusion.
 *
 * Ajouter ce bloc après le code de la leçon 1.
 * Ne pas supprimer window.TURBO_COURS['1'].
 */

window.TURBO_COURS = window.TURBO_COURS || {};

window.TURBO_COURS['2'] = {
    title: "Les éléments constitutifs d'un système d'alarmes anti intrusion",

    description: "Découvrir le rôle des différents équipements d'un système d'alarme, comprendre comment ils coopèrent et distinguer détection, traitement, commande, alimentation et signalisation.",

    duration: "60 à 75 minutes",
    level: "Première S.A.S. — Bases des systèmes d'alarme",

    objectives: [
        "Définir un système d'alarme anti-intrusion et expliquer son objectif.",
        "Distinguer les fonctions d'entrée, de traitement et de sortie.",
        "Identifier les principaux équipements et expliquer le rôle de chacun.",
        "Décrire le rôle de la centrale, des détecteurs, des dispositifs de commande et des avertisseurs.",
        "Distinguer une liaison filaire, une liaison radio et une architecture hybride.",
        "Expliquer pourquoi l'alimentation, la compatibilité et la maintenance sont essentielles."
    ],

    images: [
        {
            src: "assets/lecon-2-chaine-fonctionnelle.svg",
            alt: "Schéma pédagogique en quatre étapes : détecter, transmettre une information, traiter et signaler une alerte.",
            caption: "Illustration 1 — La chaîne fonctionnelle d'un système d'alarme : une information détectée est traitée avant de produire une alerte."
        },
        {
            src: "assets/lecon-2-composants.svg",
            alt: "Schéma des principaux composants d'un système d'alarme autour de la centrale : détecteurs, commande, avertisseurs, transmission et alimentation.",
            caption: "Illustration 2 — Les familles d'équipements qui coopèrent autour de la centrale d'alarme."
        }
    ],

    sections: [
        {
            heading: "1. Introduction : qu'est-ce qu'un système d'alarme anti-intrusion ?",
            paragraphs: [
                "Un système d'alarme anti-intrusion est un ensemble d'équipements électroniques qui surveille un espace et signale un événement pouvant correspondre à une intrusion. Il peut protéger une maison, une boutique, un bureau, un établissement scolaire ou un local professionnel.",
                "Il ne s'agit pas d'un appareil unique. Une centrale seule ne peut pas surveiller toutes les pièces : elle a besoin de détecteurs pour recevoir des informations, de dispositifs de commande pour être utilisée et de moyens d'alerte pour prévenir les personnes concernées.",
                "On peut comparer ce système à une équipe : les détecteurs observent, la centrale analyse les informations, puis les avertisseurs ou les moyens de communication transmettent le résultat. Chaque élément a donc une mission précise."
            ],
            callout: "Idée essentielle : un système d'alarme est un ensemble organisé de composants complémentaires, et non une simple sirène ou une simple centrale."
        },

        {
            heading: "2. Le principe général : détecter, traiter et signaler",
            paragraphs: [
                "Pour comprendre l'ensemble, il faut retenir trois grandes fonctions. La première est l'entrée : un détecteur observe une situation et fournit une information au système. La deuxième est le traitement : la centrale reçoit cette information et applique les règles prévues lors de la configuration. La troisième est la sortie : le système produit une indication ou une alerte adaptée.",
                "Exemple simple : un contact installé sur une porte peut signaler que la porte vient de s'ouvrir. La centrale reçoit cette information. Selon l'état du système et les paramètres définis, elle peut enregistrer l'événement, activer un avertisseur ou transmettre une notification.",
                "Une détection ne signifie donc pas automatiquement qu'une sirène doit sonner. Le résultat dépend du contexte, de la configuration autorisée et des fonctions prévues pour l'installation."
            ],
            bullets: [
                "Entrées : les détecteurs recueillent des informations.",
                "Traitement : la centrale reçoit et interprète les informations.",
                "Sorties : les avertisseurs et les moyens de communication signalent l'événement."
            ],
            callout: "À mémoriser : ENTRÉES → TRAITEMENT → SORTIES. Ce modèle aide à comprendre la plupart des systèmes d'alarme."
        },

        {
            heading: "3. Les détecteurs : les éléments qui observent",
            paragraphs: [
                "Les détecteurs sont les équipements chargés de repérer un changement dans leur environnement. Ils transforment une observation physique en information exploitable par le système. Ils sont parfois appelés capteurs dans le langage courant.",
                "Il existe plusieurs familles. Les contacts d'ouverture surveillent l'état d'une porte ou d'une fenêtre. Les détecteurs de mouvement repèrent un changement dans une zone surveillée. D'autres équipements peuvent détecter des vibrations ou certains phénomènes liés au bris de vitre.",
                "Chaque technologie a un domaine d'emploi et des limites. Le choix dépend de la pièce, de l'environnement, de l'usage du bâtiment et du risque étudié. Un équipement mal adapté peut provoquer des alertes injustifiées ou ne pas répondre correctement au besoin.",
                "Les détecteurs d'ouverture et les détecteurs de mouvement seront étudiés plus en détail dans les leçons suivantes. Dans cette leçon, il suffit de comprendre leur fonction dans l'architecture générale."
            ],
            bullets: [
                "Contact d'ouverture : informe sur l'état d'une ouverture surveillée.",
                "Détecteur de mouvement : signale un mouvement dans sa zone de détection.",
                "Détecteur de vibration : détecte certaines vibrations selon sa technologie.",
                "Détecteur de bris de vitre : repère des caractéristiques associées à la rupture d'un vitrage."
            ],
            callout: "Un détecteur ne décide pas seul de toute la réponse du système : il fournit une information à l'équipement de traitement."
        },

        {
            heading: "4. La centrale d'alarme : le centre de traitement",
            paragraphs: [
                "La centrale d'alarme est l'équipement qui coordonne les fonctions principales du système. Elle reçoit les informations envoyées par les détecteurs et les autres équipements, applique la configuration prévue et commande les sorties correspondantes.",
                "Elle peut gérer plusieurs zones ou secteurs. Une zone est une partie logique de l'installation à laquelle sont associés un ou plusieurs équipements. Cette organisation permet de décrire les événements de façon plus claire et d'adapter l'utilisation du système aux besoins du bâtiment.",
                "La centrale peut également mémoriser des événements, signaler certains défauts et surveiller l'état général de l'installation. Les fonctions exactes varient selon le modèle et les caractéristiques déclarées par le fabricant.",
                "La centrale est parfois appelée unité de contrôle et de signalisation. Dans la documentation technique, on peut rencontrer l'abréviation anglaise CIE, pour Control and Indicating Equipment."
            ],
            bullets: [
                "Recevoir les informations des détecteurs.",
                "Traiter les événements selon la configuration du système.",
                "Commander les sorties d'alarme et les indications.",
                "Mémoriser certains événements et signaler les défauts prévus."
            ],
            callout: "La centrale est le centre de coordination du système. Elle ne remplace ni les détecteurs ni les avertisseurs : elle travaille avec eux."
        },

        {
            heading: "5. Les dispositifs de commande et d'utilisation",
            paragraphs: [
                "Les dispositifs de commande permettent à une personne autorisée d'utiliser le système. Le clavier est un exemple courant : il présente des informations et permet d'effectuer les opérations prévues par le fabricant et la configuration de l'installation.",
                "Selon le système, l'utilisateur peut aussi disposer d'une télécommande, d'un badge, d'une application ou d'une interface déportée. Tous ces équipements n'ont pas nécessairement les mêmes fonctions.",
                "L'interface utilisateur doit être compréhensible. Elle peut afficher un état, confirmer une action ou signaler une anomalie. Les consignes d'utilisation doivent être expliquées aux personnes autorisées et les identifiants doivent rester personnels et confidentiels."
            ],
            bullets: [
                "Clavier : interface permettant de consulter et de commander le système.",
                "Télécommande : commande portable compatible avec le système.",
                "Badge ou identifiant : moyen reconnu par un équipement prévu à cet effet.",
                "Application : interface logicielle disponible uniquement si le système la prend en charge."
            ]
        },

        {
            heading: "6. Les dispositifs d'avertissement : rendre l'alerte visible ou audible",
            paragraphs: [
                "Lorsqu'un événement doit être signalé, le système peut utiliser un dispositif d'avertissement. Une sirène intérieure produit un signal sonore dans le bâtiment. Une sirène extérieure peut rendre l'alerte perceptible depuis l'extérieur, selon les règles applicables et les caractéristiques de l'équipement.",
                "Certains équipements utilisent également un signal lumineux, par exemple un flash. Une indication lumineuse peut compléter un signal sonore ou faciliter le repérage d'un état particulier.",
                "Il faut distinguer l'avertissement local, perçu dans ou autour du bâtiment, et la transmission à distance. Une sirène attire l'attention sur place ; elle ne remplace pas nécessairement une notification destinée à une personne distante."
            ],
            bullets: [
                "Sirène intérieure : avertissement sonore à l'intérieur.",
                "Sirène extérieure : avertissement sonore prévu pour l'extérieur.",
                "Dispositif lumineux : signal visuel complémentaire, selon le modèle."
            ],
            callout: "Le rôle d'un avertisseur est de signaler un événement. Il ne réalise pas la détection et ne remplace pas la centrale."
        },

        {
            heading: "7. Les moyens de transmission et de communication",
            paragraphs: [
                "Certains systèmes peuvent transmettre une information à distance. Cette fonction peut permettre à une application, à un utilisateur autorisé ou à un centre de réception d'être informé d'un événement, selon le service prévu et la configuration choisie.",
                "La transmission peut utiliser différents moyens de communication, par exemple un réseau IP ou une liaison mobile lorsque les équipements sont conçus pour cela. La présence d'une connexion Internet n'est pas une caractéristique obligatoire de tous les systèmes d'alarme : certaines installations assurent uniquement une signalisation locale.",
                "La transmission dépend de plusieurs éléments : équipement compatible, moyen de communication disponible, service configuré et alimentation suffisante. Une notification distante ne doit donc jamais être considérée comme garantie sans vérifier les conditions du service."
            ],
            bullets: [
                "Signalisation locale : information donnée dans le bâtiment.",
                "Transmission à distance : information envoyée vers un destinataire ou un service prévu.",
                "Centre de réception : structure qui reçoit et traite des événements transmis, lorsqu'un tel service est prévu."
            ]
        },

        {
            heading: "8. L'alimentation électrique : fournir l'énergie nécessaire",
            paragraphs: [
                "Les équipements électroniques ont besoin d'énergie pour fonctionner. De nombreux systèmes utilisent une alimentation principale, généralement fournie par le réseau électrique du bâtiment, et peuvent disposer d'une source secondaire de secours, comme une batterie adaptée.",
                "La source secondaire est destinée à maintenir certaines fonctions pendant une durée prévue lorsque l'alimentation principale devient indisponible. Son autonomie dépend notamment du matériel, de l'état de la batterie, de la consommation des équipements et des conditions d'utilisation.",
                "Une batterie n'est pas éternelle. Elle doit être contrôlée et remplacée selon les instructions du fabricant et les résultats de la maintenance. Une alimentation inadaptée peut provoquer des défauts ou empêcher le bon fonctionnement du système."
            ],
            callout: "Notion importante : alimentation principale et alimentation de secours ont des rôles complémentaires. Toute intervention électrique doit respecter les consignes du fabricant et être réalisée par une personne qualifiée."
        },

        {
            heading: "9. Les liaisons entre les équipements : filaire, radio ou hybride",
            paragraphs: [
                "Les composants doivent échanger des informations. Dans une architecture filaire, une partie des équipements communique au moyen de câbles. Cette solution peut être adaptée à un bâtiment neuf ou à une installation où le passage des câbles a été prévu.",
                "Dans une architecture sans fil, certains équipements communiquent par radio. Cette solution peut limiter les travaux de câblage, mais elle dépend des caractéristiques radio, de l'environnement, de la portée prévue et de l'état des batteries des équipements concernés.",
                "Une architecture hybride combine des équipements filaires et sans fil. Elle permet de répondre à des contraintes différentes dans un même projet. Le choix ne doit pas être fait uniquement en fonction de la facilité d'installation : il faut aussi vérifier la compatibilité, la fiabilité, la maintenance et les exigences du site."
            ],
            bullets: [
                "Filaire : communication au moyen de câbles adaptés.",
                "Sans fil : communication radio entre équipements compatibles.",
                "Hybride : association de liaisons filaires et sans fil."
            ]
        },

        {
            heading: "10. Les accessoires et les éléments complémentaires",
            paragraphs: [
                "Selon la taille et la conception de l'installation, certains accessoires peuvent être nécessaires : boîtiers de protection, modules d'extension, alimentations complémentaires, interfaces de communication ou éléments de fixation.",
                "Ces accessoires ne sont pas présents dans tous les systèmes. Leur rôle est de répondre à une fonction précise ou à une contrainte de l'installation. Il faut toujours vérifier qu'ils sont prévus pour fonctionner avec les équipements concernés.",
                "La documentation du fabricant permet d'identifier les fonctions, les limites, les conditions d'emploi et les compatibilités déclarées. Le technicien ne doit pas supposer que deux appareils de marques ou de générations différentes sont automatiquement compatibles."
            ]
        },

        {
            heading: "11. Exemple concret : comprendre l'équipement d'une petite boutique",
            paragraphs: [
                "Imaginons une petite boutique qui souhaite surveiller ses locaux lorsqu'elle est fermée. Le projet comprend une centrale, des détecteurs adaptés aux besoins identifiés, une interface de commande, un avertisseur et une alimentation conforme à la documentation des équipements.",
                "Pendant l'utilisation, un détecteur fournit une information à la centrale. Celle-ci traite l'événement selon la configuration définie. Elle peut alors commander l'avertisseur prévu et, si une fonction de transmission a été installée et configurée, envoyer une information à distance.",
                "Le responsable doit savoir utiliser l'interface, comprendre les indications principales et connaître la procédure à suivre lorsqu'un défaut est signalé. Le professionnel conserve les documents utiles et explique les limites du système.",
                "Cet exemple montre que chaque équipement répond à une fonction. La qualité de l'installation dépend de leur bonne sélection, de leur compatibilité, de leur configuration et de leur suivi."
            ],
            callout: "À observer dans cet exemple : détecteur = information ; centrale = traitement ; sirène ou notification = signalisation."
        },

        {
            heading: "12. Les erreurs fréquentes à éviter",
            paragraphs: [
                "Une première erreur consiste à croire qu'une centrale suffit à elle seule. Sans équipements de détection adaptés et sans moyens de signalisation correspondant au besoin, le système ne remplit pas correctement sa mission.",
                "Une autre erreur consiste à confondre détection et avertissement. Le détecteur observe un phénomène ; l'avertisseur signale un événement. Ces deux fonctions sont différentes.",
                "Il est également incorrect de penser que tous les systèmes utilisent obligatoirement Internet, une application ou une batterie identique. Les caractéristiques dépendent du modèle et du projet.",
                "Enfin, un matériel choisi uniquement parce qu'il est moins cher ou facile à installer peut être inadapté. Il faut vérifier les fiches techniques, les conditions d'emploi, les compatibilités et les consignes de maintenance."
            ],
            bullets: [
                "Ne pas réduire le système à la seule centrale.",
                "Ne pas confondre détecteur, centrale et avertisseur.",
                "Ne pas supposer qu'Internet est toujours nécessaire.",
                "Ne pas ignorer les contraintes d'alimentation et de maintenance.",
                "Ne pas mélanger des équipements sans vérifier leur compatibilité."
            ]
        },

        {
            heading: "13. Sécurité et bonnes pratiques professionnelles",
            paragraphs: [
                "L'étude d'un système commence par la compréhension du besoin et des caractéristiques du bâtiment. Le matériel est ensuite sélectionné en fonction des exigences du projet et des documents du fabricant.",
                "La pose, le raccordement, les essais et la maintenance doivent être réalisés selon les instructions applicables et par des personnes ayant la formation et l'autorisation nécessaires. Les opérations qui concernent l'alimentation du bâtiment ou des circuits électriques ne doivent pas être improvisées par un élève.",
                "Un professionnel explique les fonctions du système à l'utilisateur, documente les équipements installés, vérifie les résultats des essais prévus et signale les limites connues. Il respecte également les règles de confidentialité et les dispositions applicables aux données personnelles lorsque des services connectés sont utilisés."
            ],
            callout: "En classe, l'objectif est de comprendre les fonctions et l'architecture. Les manipulations électriques réelles sont réservées à un encadrement et à des conditions de sécurité adaptés."
        },

        {
            heading: "14. Vérification des acquis : questions et corrigés",
            paragraphs: [
                "Question 1 : Quelles sont les trois grandes fonctions d'un système d'alarme ?",
                "Correction : les entrées (détection), le traitement (centrale) et les sorties (avertissement ou transmission).",
                "Question 2 : Quel est le rôle principal de la centrale ?",
                "Correction : recevoir les informations, les traiter selon la configuration et commander les indications ou sorties prévues.",
                "Question 3 : Quelle différence existe-t-il entre un détecteur et une sirène ?",
                "Correction : le détecteur observe un phénomène et fournit une information ; la sirène signale un événement par un avertissement sonore.",
                "Question 4 : Quelle est la différence entre un système filaire et un système sans fil ?",
                "Correction : dans un système filaire, les échanges concernés utilisent des câbles ; dans un système sans fil, ils utilisent une liaison radio prévue par le fabricant.",
                "Question 5 : Pourquoi un système peut-il posséder une alimentation de secours ?",
                "Correction : pour maintenir certaines fonctions pendant une durée prévue lorsque l'alimentation principale est indisponible, dans les limites du matériel et de la batterie.",
                "Question 6 : Est-ce que tous les systèmes doivent être connectés à Internet ?",
                "Correction : non. Certains systèmes assurent une signalisation locale ; la transmission à distance est une fonction supplémentaire lorsqu'elle est prévue et configurée.",
                "Exercice d'application : dans une installation comprenant un détecteur, une centrale, un clavier et une sirène, classe chaque équipement selon sa fonction.",
                "Corrigé : le détecteur appartient aux entrées ; la centrale assure le traitement ; le clavier sert à l'utilisation et à la commande ; la sirène fait partie des sorties d'avertissement."
            ]
        }
    ],
    summary: [
        "Un système d'alarme est un ensemble de composants qui coopèrent.",
        "Les détecteurs observent l'environnement et fournissent des informations.",
        "La centrale reçoit et traite les informations selon la configuration prévue.",
        "Les interfaces permettent aux utilisateurs autorisés de consulter et commander le système.",
        "Les avertisseurs rendent l'alerte audible ou visible.",
        "Les moyens de transmission permettent, lorsqu'ils existent, d'informer un destinataire à distance.",
        "L'alimentation principale et une éventuelle alimentation de secours assurent l'énergie nécessaire.",
        "Les liaisons peuvent être filaires, sans fil ou hybrides.",
        "La compatibilité, les documents du fabricant et la maintenance sont indispensables."
    ]
    };
})();