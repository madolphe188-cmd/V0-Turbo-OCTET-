
/*
 TURBOOCTET S.A.S. APP
 Base pédagogique indépendante du catalogue.
 Chaque clé correspond à l'identifiant d'une leçon.
*/

window.TURBO_COURS = {

  "1": {
    description:
      "Étude des normes applicables aux systèmes d'alarme anti-intrusion, des grades de sécurité et des classes environnementales.",

    duration: "30 à 40 minutes",
    level: "Initiation technique",

    objectives: [
      "Comprendre le rôle des normes techniques.",
      "Identifier les principales normes des systèmes d'alarme.",
      "Distinguer les grades de sécurité.",
      "Différencier les grades et les classes environnementales.",
      "Comprendre la conformité d'une installation."
    ],

    images: [
      {
        src: "assets/images/cours/lecon-01-architecture.svg",
        alt: "Architecture d'un système d'alarme avec centrale, détecteurs, clavier et avertisseur",
        caption: "Figure 1 — Architecture fonctionnelle d'un système d'alarme."
      },
      {
        src: "assets/images/cours/lecon-01-environnement.svg",
        alt: "Illustration des quatre classes environnementales",
        caption: "Figure 2 — Classification des environnements."
      }
    ],

    sections: [

      {
        heading: "1. Introduction",

        paragraphs: [
          "Un système d'alarme anti-intrusion est un ensemble de dispositifs électroniques destiné à détecter un événement suspect, à transmettre une information à une centrale et à déclencher une réaction adaptée.",

          "Une installation peut comporter des détecteurs, une centrale, des dispositifs de commande, des avertisseurs, une alimentation électrique et un système de transmission.",

          "La fiabilité ne dépend pas uniquement de la qualité des appareils. Elle dépend aussi de la conception, de la compatibilité des équipements, de leur installation et de leur maintenance.",

          "Les normes techniques permettent de définir des exigences communes et des méthodes de vérification."
        ]
      },

      {
        heading: "2. La série EN 50131",

        paragraphs: [
          "La série EN 50131 concerne les systèmes d'alarme contre l'intrusion et les hold-up. Sa partie EN 50131-1 établit les exigences générales applicables au système.",

          "Elle traite notamment des caractéristiques de fonctionnement, des grades de sécurité, de la classification environnementale et des exigences fonctionnelles.",

          "Le technicien doit consulter les références applicables avant de sélectionner ses équipements."
        ],

        bullets: [
          "EN 50131-1 : exigences générales du système.",
          "EN 50131-6 : exigences relatives aux alimentations.",
          "Les autres parties traitent de composants et de fonctions spécifiques."
        ]
      },

      {
        heading: "3. Les quatre grades de sécurité",

        paragraphs: [
          "La classification EN 50131 distingue quatre grades, du grade 1 au grade 4. Ils correspondent à différents niveaux d'exigence associés au risque et aux capacités supposées d'un intrus.",

          "Le grade doit être choisi à partir d'une analyse des risques. Il ne doit pas être déterminé uniquement par le prix ou la marque du matériel."
        ],

        bullets: [
          "Grade 1 : risque faible.",
          "Grade 2 : risque faible à moyen.",
          "Grade 3 : risque moyen à élevé.",
          "Grade 4 : risque élevé."
        ],

        callout:
          "Un appareil de grade élevé ne suffit pas à rendre toute une installation conforme à ce grade. Il faut vérifier l'ensemble de la conception et des équipements."
      },

      {
        heading: "4. Les classes environnementales",

        paragraphs: [
          "Le grade de sécurité et la classe environnementale sont deux notions différentes. Le grade concerne le niveau d'exigence de sécurité, tandis que la classe environnementale décrit les conditions de fonctionnement prévues pour les équipements.",

          "Un détecteur intérieur et un détecteur extérieur ne sont pas nécessairement conçus pour supporter les mêmes conditions.",

          "À Douala, il faut notamment tenir compte de la chaleur, de l'humidité, des pluies, des poussières et de l'exposition au soleil."
        ],

        bullets: [
          "Classe I : environnement intérieur à conditions modérées.",
          "Classe II : environnement intérieur général.",
          "Classe III : extérieur sous abri.",
          "Classe IV : extérieur exposé."
        ]
      },

      {
        heading: "5. Les normes complémentaires",

        paragraphs: [
          "D'autres normes complètent les exigences des systèmes d'alarme. Elles permettent notamment de vérifier la résistance environnementale, les alimentations et la transmission des informations."
        ],

        bullets: [
          "EN 50130-5 : méthodes d'essais environnementaux.",
          "EN 50131-6 : alimentation des systèmes d'alarme.",
          "EN 50136-1 : systèmes et équipements de transmission d'alarme."
        ]
      },

      {
        heading: "6. Méthodologie professionnelle",

        paragraphs: [
          "Le technicien commence par analyser les besoins du client et les caractéristiques du bâtiment. Il identifie les zones à protéger, les contraintes environnementales et les fonctions attendues.",

          "Il sélectionne ensuite des matériels dont les caractéristiques sont documentées et compatibles avec les exigences du projet.",

          "Après installation, les essais fonctionnels et la réception permettent de vérifier le fonctionnement de l'ensemble."
        ],

        bullets: [
          "Étudier le bâtiment.",
          "Identifier les besoins de protection.",
          "Effectuer l'analyse des risques.",
          "Définir les exigences techniques.",
          "Sélectionner les équipements.",
          "Vérifier leur documentation.",
          "Réaliser les essais.",
          "Préparer la maintenance."
        ]
      },

      {
        heading: "7. Étude de cas : établissement commercial à Douala",

        paragraphs: [
          "Un établissement commercial veut protéger sa surface de vente, son bureau administratif et son local technique.",

          "Le technicien doit étudier les différentes zones et leurs contraintes. Il examine également les conditions environnementales, les besoins du client et les caractéristiques des équipements disponibles.",

          "Il prépare ensuite une proposition technique cohérente. Après réalisation, il vérifie le fonctionnement de l'installation et documente les opérations de réception."
        ],

        callout:
          "Le choix définitif du grade nécessite une véritable analyse des risques. Il ne peut pas être fixé arbitrairement."
      }

    ],

    summary: [
      "Les normes définissent des exigences et des méthodes de vérification.",
      "EN 50131-1 concerne les exigences système des alarmes intrusion.",
      "Les grades vont de 1 à 4.",
      "Les classes environnementales décrivent les conditions d'utilisation.",
      "La conformité concerne l'installation dans son ensemble."
    ],

    glossary: [
      {
        term: "Norme",
        definition: "Document de référence définissant des exigences ou des méthodes d'essai."
      },
      {
        term: "Grade",
        definition: "Niveau de classification des exigences de sécurité."
      },
      {
        term: "Centrale",
        definition: "Équipement qui reçoit et traite les informations du système."
      },
      {
        term: "Détecteur",
        definition: "Dispositif qui identifie un événement physique."
      },
      {
        term: "Maintenance",
        definition: "Opérations destinées à préserver le fonctionnement d'une installation."
      }
    ],

    references: [
      {
        label: "AFNOR — EN 50131-1",
        url: "https://www.boutique.afnor.org/fr-fr/norme/nf-en-501311/systemes-dalarme-systemes-dalarme-intrusion-partie-1-regles-generales/fa040622/48911"
      },
      {
        label: "AFNOR — EN 50130-5",
        url: "https://www.boutique.afnor.org/fr-fr/norme/nf-en-501305/systemes-dalarme-partie-5-methodes-dessai-denvironnement/fa167800/37913"
      },
      {
        label: "AFNOR — EN 50131-6",
        url: "https://www.boutique.afnor.org/fr-fr/norme/nf-en-501316/systemes-dalarme-systemes-dalarme-contre-lintrusion-et-les-holdup-partie-6-/fa186067/80244"
      },
      {
        label: "AFNOR — EN 50136-1",
        url: "https://www.boutique.afnor.org/fr-fr/norme/nf-en-501361/systemes-dalarme-systemes-et-equipements-de-transmission-dalarme-partie-1-e/fa159348/39991"
      }
    ]

  }

};
