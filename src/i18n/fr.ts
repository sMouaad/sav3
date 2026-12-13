/**
 * Contenu français (langue principale).
 * Règle éditoriale : aucune certification, note, année d'expérience, délai ou garantie non vérifiés.
 * Les espaces insécables de la typographie française sont ajoutées automatiquement (voir i18n/index.ts).
 */
export const fr = {
  meta: {
    siteName: 'SAV3GROUP',
    ogImageAlt: 'Logo SAV3GROUP et slogan « Des espaces impeccables. Une confiance durable. » : entretien ménager commercial, résidentiel et industriel à Ottawa, Gatineau et leurs régions environnantes, au Québec et en Ontario',
  },

  common: {
    skip: 'Aller au contenu',
    menu: 'Menu',
    closeMenu: 'Fermer le menu',
    mainNav: 'Navigation principale',
    footerNav: 'Navigation de pied de page',
    lang: { label: 'English', short: 'EN', aria: 'Read this page in English' },
    quoteCta: 'Soumission gratuite',
    requestQuote: 'Demander une soumission',
    backHome: "Retour à l'accueil",
    home: 'Accueil',
    breadcrumb: "Fil d'Ariane",
    homeAria: 'SAV3GROUP, accueil',
    optional: 'facultatif',
  },

  anchors: {
    sectors: 'secteurs',
    method: 'methode',
    faq: 'faq',
    commercial: 'commercial',
    residential: 'residentiel',
    industrial: 'industriel',
  },

  nav: {
    /** « Entretien ménager » : page /entretien-menager/ (anciennement « Services », 28/11/2026). */
    services: 'Entretien ménager',
    sectors: 'Secteurs',
    method: 'Notre méthode',
    painting: 'Peinture',
    /** Menu déroulant de l'en-tête qui regroupe Entretien ménager et Peinture (D36). */
    servicesMenu: 'Services',
    about: 'À propos',
    careers: 'Carrières',
  },

  /**
   * Les trois catégories de services.
   * Textes fournis par le client : docs/contenu/services-fr.md (ne pas réécrire le fond).
   * `groups[].title` vide : liste sans sous-titre.
   * `items[].photo` : photo de fond de la prestation (clé de `serviceItemPhotos`, src/config/service-photos.ts) ;
   *   `items[].imageAlt` la décrit. Sans `photo`, seul le titre s'affiche. `text` n'est plus affiché sur /services/ (D21).
   */
  categories: [
    {
      key: 'commercial',
      icon: 'building',
      name: 'Commercial et institutionnel',
      short: 'Commercial',
      heading: "Nos services d'entretien ménager commercial",
      intro:
        "SAV3GROUP offre des services de nettoyage et d'entretien des planchers pour les commerces, les bureaux, les cliniques et les autres établissements commerciaux à Ottawa et à Gatineau. Que vous ayez besoin d'un entretien régulier ou d'une remise en état ponctuelle, nous adaptons nos interventions à vos horaires et à l'achalandage de vos locaux.",
      groups: [
        {
          title: 'Entretien et remise en état des planchers',
          items: [
            { photo: 'decapage-cirage', imageAlt: "Deux agents d'entretien dans une galerie commerciale : l'un passe une monobrosse sur le sol, l'autre étend le fini avec une vadrouille plate à côté d'un seau", title: 'Décapage et cirage', text: "Retrait des anciennes couches de fini et application d'un nouveau fini protecteur sur les revêtements compatibles, comme les carreaux de vinyle de composition (VCT)." },
            { photo: 'polissage-lustrage', imageAlt: "Agent d'entretien poussant une polisseuse sur le sol brillant d'un hall vitré", title: 'Polissage et lustrage', text: 'Restauration de la brillance des planchers et atténuation des marques de passage.' },
            { photo: 'lavage-mecanique', imageAlt: "Agent d'entretien ganté de bleu conduisant une autolaveuse dans l'allée d'un centre commercial", title: 'Lavage mécanique des planchers', text: "Nettoyage à l'autolaveuse des grandes surfaces, des allées commerciales et des zones à fort achalandage." },
            { photo: 'nettoyage-profondeur-sols', imageAlt: "Agent d'entretien à genoux frottant la jonction entre le carrelage et la plinthe avec une brosse électrique compacte", title: 'Nettoyage en profondeur des sols', text: "Nettoyage des bordures, des coins et des zones difficiles d'accès où la saleté s'accumule." },
            { photo: 'tapis-carpettes', imageAlt: "Agent d'entretien nettoyant la moquette d'un bureau avec la buse d'une extracteuse", title: 'Nettoyage des tapis et carpettes', text: 'Aspiration, traitement des taches et nettoyage en profondeur par extraction, selon le type de tapis.' },
          ],
        },
        {
          title: 'Nettoyage commercial régulier',
          items: [
            { photo: 'commerces-bureaux', imageAlt: "Agente d'entretien essuyant un bureau avec un chiffon en microfibre bleu, un aspirateur posé derrière elle", title: 'Commerces et bureaux', text: 'Dépoussiérage, aspiration, lavage des sols et vidage des poubelles.' },
            { photo: 'toilettes-salles-pause', imageAlt: "Agent d'entretien essuyant le comptoir des lavabos d'une salle de toilettes avec un chiffon en microfibre", title: 'Toilettes et salles de pause', text: "Nettoyage des lavabos, cuvettes, comptoirs, tables, micro-ondes et planchers, avec réapprovisionnement des produits d'hygiène." },
            { photo: 'entrees-espaces-communs', imageAlt: "Agente d'entretien passant une raclette sur la porte vitrée d'une entrée, au-dessus du tapis d'entrée", title: 'Entrées et espaces communs', text: "Nettoyage des portes vitrées, des tapis d'entrée, des couloirs et des aires d'accueil." },
            { photo: 'desinfection-points-contact', imageAlt: "Agente d'entretien désinfectant la poignée d'une porte vitrée avec un vaporisateur et un chiffon bleu", title: 'Désinfection des points de contact', text: 'Entretien ciblé des poignées, interrupteurs, rampes et autres surfaces fréquemment touchées.' },
            { photo: 'prepose-de-jour', imageAlt: "Agent d'entretien passant la vadrouille dans un hall d'accueil, à côté d'un panneau « sol glissant » et d'un chariot d'entretien", title: 'Service de préposé de jour (day porter)', text: "Vérifications pendant les heures d'ouverture, entretien des toilettes et des entrées, vidage des poubelles et intervention en cas de déversement." },
          ],
        },
        {
          title: 'Nettoyage spécialisé',
          items: [
            { photo: 'apres-construction', imageAlt: "Agent d'entretien masqué aspirant la poussière le long d'un mur, dans un local vide où restent des matériaux de rénovation", title: 'Nettoyage après construction ou rénovation', text: "Dépoussiérage des surfaces, nettoyage des vitres accessibles et lavage des planchers avant l'ouverture ou la réoccupation des locaux." },
            { photo: 'profondeur-ponctuel', imageAlt: "Agent d'entretien accroupi frottant le pied d'un comptoir d'accueil avec une brosse électrique, à côté de son chariot", title: 'Nettoyage en profondeur ponctuel', text: 'Remise en état des espaces qui nécessitent un entretien plus poussé, notamment après des travaux, un déménagement ou une période de fort achalandage.' },
            /** BROUILLON (lot 16, D43) : d'après le message du client du 13/12/2026. Unité des « 120 degrés » à confirmer. */
            { photo: 'lavage-haute-pression', imageAlt: "Laveuse à pression rouge aux couleurs de SAV3GROUP, sur quatre roues, avec un cylindre en inox et un moteur noir, posée sur une dalle de béton dans une cour extérieure", title: 'Lavage à haute pression et enlèvement des gommes à mâcher', text: 'Lavage à haute pression des garages et des patios, et enlèvement des gommes à mâcher incrustées au sol avec une machine de 5 000 PSI pouvant atteindre 120 degrés.' },
          ],
        },
      ],
    },
    {
      key: 'residential',
      icon: 'house',
      name: 'Résidentiel',
      short: 'Résidentiel',
      heading: "Nos services d'entretien ménager résidentiel",
      intro:
        "SAV3GROUP offre des services de nettoyage pour les maisons, les condos, les appartements et les logements de courte durée à Ottawa, à Gatineau et dans d'autres secteurs de l'Ontario et du Québec.",
      groups: [
        {
          title: '',
          items: [
            { photo: 'airbnb-courte-duree', imageAlt: "Agente d'entretien tendant un drap blanc sur un lit où sont posées des serviettes pliées", title: 'Nettoyage Airbnb et locations de courte durée', text: 'Ménage entre deux séjours, nettoyage de la cuisine et des salles de bain, changement de la literie fournie et préparation du logement pour les prochains voyageurs.' },
            { photo: 'avant-location', imageAlt: "Agente d'entretien essuyant les tablettes d'une armoire dans un appartement vide", title: 'Nettoyage avant la mise en location', text: "Préparation des appartements et des condos avant les visites ou l'arrivée d'un nouveau locataire. Le service peut inclure le nettoyage des armoires, des électroménagers et des plinthes." },
            { photo: 'demenagement', imageAlt: "Agente d'entretien passant une vadrouille plate sur le plancher d'une pièce vide, devant des boîtes de déménagement", title: 'Nettoyage avant ou après un déménagement', text: "Nettoyage des pièces, des placards, des salles de bain et des planchers avant l'emménagement ou après la remise des clés." },
            { photo: 'menage-regulier', imageAlt: "Agente d'entretien passant l'aspirateur sur le tapis d'un salon", title: 'Ménage résidentiel régulier', text: 'Dépoussiérage, aspiration, lavage des sols et entretien de la cuisine et des salles de bain, selon la fréquence souhaitée.' },
            { photo: 'grand-menage', imageAlt: "Agente d'entretien accroupie nettoyant une plinthe avec une brosse et un chiffon en microfibre", title: 'Grand ménage ponctuel', text: "Nettoyage approfondi des surfaces, des plinthes et des zones difficiles d'accès." },
            { photo: 'lavage-vitres', imageAlt: "Agente d'entretien lavant une grande fenêtre avec une raclette, un seau bleu à ses pieds et un jardin à l'extérieur", title: 'Lavage de vitres résidentielles', text: 'Nettoyage des vitres intérieures et extérieures accessibles, des portes vitrées et des cadres.' },
            /** BROUILLON (lot 16, D43) : d'après le message du client du 13/12/2026. Unité des « 120 degrés » à confirmer. */
            { photo: 'lavage-haute-pression', imageAlt: "Laveuse à pression rouge aux couleurs de SAV3GROUP, sur quatre roues, avec un cylindre en inox et un moteur noir, posée sur une dalle de béton dans une cour extérieure", title: 'Lavage à haute pression des garages et des patios', text: 'Lavage à haute pression des garages et des patios avec une machine de 5 000 PSI pouvant atteindre 120 degrés.' },
          ],
        },
      ],
    },
    {
      key: 'industrial',
      icon: 'warehouse',
      name: 'Industriel',
      short: 'Industriel',
      heading: "Nos services d'entretien ménager industriel",
      intro:
        "SAV3GROUP offre des services de nettoyage pour les entrepôts, les centres de distribution, les ateliers et les installations industrielles à Ottawa, à Gatineau et dans d'autres secteurs de l'Ontario et du Québec. Nous adaptons nos interventions à vos horaires de production et aux zones de circulation de votre établissement.",
      groups: [
        {
          title: '',
          items: [
            { photo: 'lavage-mecanique-industriel', imageAlt: "Agent d'entretien SAV3GROUP poussant une autolaveuse dans l'allée d'un entrepôt, entre des rayonnages chargés de palettes", title: 'Lavage mécanique des planchers', text: "Nettoyage à l'autolaveuse des sols en béton, des allées d'entrepôt et des zones de circulation." },
            { photo: 'degraissage-sols', imageAlt: "Agent d'entretien SAV3GROUP frottant une tache d'huile sur le béton d'un atelier mécanique avec une brosse, près d'un panneau « sol glissant » et d'un chariot d'entretien", title: 'Dégraissage des sols', text: "Nettoyage ciblé des traces d'huile et de graisse sur les surfaces compatibles." },
            { photo: 'quais-chargement', imageAlt: "Agent d'entretien SAV3GROUP balayant le sol en béton devant trois portes de quai de chargement", title: 'Nettoyage des quais de chargement', text: "Balayage et lavage des quais, des accès et des zones de réception et d'expédition." },
            { photo: 'depoussierage-surfaces', imageAlt: "Agente d'entretien SAV3GROUP essuyant une tablette de rayonnage métallique avec un chiffon bleu dans un entrepôt", title: 'Dépoussiérage des surfaces accessibles', text: 'Entretien des rayonnages, des rebords et des surfaces de travail.' },
            { photo: 'espaces-personnel', imageAlt: "Agente d'entretien SAV3GROUP essuyant une table dans la salle de pause d'une usine, à côté de la cuisinette et des casiers du personnel", title: 'Entretien des espaces du personnel', text: 'Nettoyage des bureaux, des vestiaires, des toilettes et des salles de pause.' },
            { photo: 'apres-travaux-industriel', imageAlt: "Agent d'entretien SAV3GROUP aspirant la poussière le long d'un mur avec un aspirateur de chantier, dans un local vide au plancher de béton", title: 'Nettoyage après travaux', text: 'Élimination de la poussière et des résidus de travaux sur les surfaces et les planchers avant la remise en service des locaux.' },
          ],
        },
      ],
    },
  ],

  home: {
    title: 'SAV3GROUP | Entretien ménager commercial et résidentiel à Ottawa–Gatineau',
    description: "Entretien ménager commercial et résidentiel à Ottawa et Gatineau : bureaux, commerces, cliniques, immeubles, nettoyage après construction et entretien des planchers. Demandez une soumission gratuite.",
    hero: {
      /** Surtitre, titre, phrase d'accroche, bouton d'appel et sous-titres des métiers : maquette validée par le client (28/11/2026, D33). */
      eyebrow: 'Ottawa · Gatineau · Québec et Ontario',
      title: 'Des espaces impeccables, du plancher aux murs.',
      lead: 'Entretien ménager et peinture : une seule équipe, un seul interlocuteur, une soumission claire.',
      call: "Appeler l'équipe",
      /** Sous-titre des deux cartes métiers (le nom vient de `nav`). */
      trades: {
        painting: 'Maisons · Copropriétés · Bureaux et commerces',
        cleaning: 'Commercial · Résidentiel · Industriel',
      },
      /** Bouton vers l'entretien ménager (utilisé sur la page À propos). */
      secondary: "Découvrir l'entretien ménager",
      /** Deux photos côte à côte, séparées en diagonale : peinture/hero-accueil-peinture.jpg à gauche (fournie le 28/11/2026, D35), nettoyage-bureaux.jpg à droite. */
      paintingAlt: 'Peintre en salopette et casquette blanches SAV3GROUP qui peint un mur blanc en bleu au rouleau, à côté d’un escabeau, d’un bac et d’un pot de peinture posés sur une bâche',
      cleaningAlt: 'Préposée à l’entretien en polo noir SAV3GROUP qui essuie un bureau avec un chiffon en microfibre bleu, un chariot d’entretien derrière elle',
    },
    sectors: {
      eyebrow: "Secteurs d'activité",
      title: ['Chaque environnement\u00A0a', 'ses propres exigences.'],
      intro: 'Nous organisons les interventions selon les réalités de votre bâtiment et le rythme de vos activités.',
      items: [
        { icon: 'store', label: 'Commerce', title: 'Magasins et grandes surfaces', text: 'Planchers, entrées, caisses, sanitaires et arrière-boutiques.', imageAlt: 'Supermarché aux planchers de béton poli, avec caisses, allées de produits et étals de fruits et légumes' },
        { icon: 'briefcase', label: 'Professionnel', title: 'Bureaux et administration', text: 'Des espaces de travail accueillants et un entretien discret, en dehors ou pendant vos heures d’activité.', imageAlt: 'Corridor vitré et lumineux dans un immeuble de bureaux' },
        { icon: 'stethoscope', label: 'Santé', title: 'Cliniques et services', text: "Propreté des zones d'accueil et des surfaces non critiques.", imageAlt: 'Hall d’accueil d’une clinique avec comptoir en bois clair, coin salon et grandes fenêtres' },
        { icon: 'house', label: 'Habitation', title: 'Résidences et copropriétés', text: "Maisons, appartements et espaces communs d'immeubles.", imageAlt: 'Hall d’entrée d’un immeuble résidentiel avec banquette, ascenseurs et baie vitrée donnant sur la verdure' },
        { icon: 'hardHat', label: 'Chantier', title: 'Construction et rénovation', text: 'Nettoyage de fin de travaux et remise en état.', imageAlt: 'Local vide aux planchers de béton poli après des travaux, avec des rouleaux de revêtement le long du mur' },
        { icon: 'warehouse', label: 'Opérations', title: 'Entrepôts et sites multiservices', text: 'Nettoyage planifié, adapté aux opérations et à la sécurité.', imageAlt: 'Entrepôt avec portes de quai de chargement et rayonnages chargés de palettes' },
      ],
    },
    method: {
      eyebrow: 'Notre méthode',
      title: ['Bien nettoyer,', "c'est bien organiser."],
      lead: 'Notre approche repose sur des consignes claires, une bonne coordination du personnel et des contrôles adaptés aux lieux.',
      steps: [
        'Visite et compréhension des besoins',
        'Plan de nettoyage personnalisé',
        'Exécution et supervision',
        'Inspection et amélioration continue',
      ],
      cta: "Organiser une visite d'évaluation",
      imageAlt: 'Salle de réunion lumineuse et ordonnée',
      seal: 'La qualité au quotidien',
    },
    /**
     * « Pourquoi choisir SAV3GROUP ? » (D20) : remplace « Expérience terrain ».
     * Raisons fournies par le client (24/11/2026), titres seuls. Retirées faute de confirmation :
     * « Normes ISO » (aucune certification fournie) et « Proximité de notre bureau » (adresse non fournie, D5).
     */
    whyUs: {
      title: ['Pourquoi choisir', 'SAV3GROUP ?'],
      /** Chiffre fourni par le client (D23), précisé le 28/11/2026 : l'expérience de certains membres de l'équipe. `label` est la phrase complète lue par les lecteurs d'écran. */
      experience: {
        value: '+20',
        unit: "ans d'expérience",
        detail: 'pour certains membres de notre équipe',
        label: "Plus de 20 ans d'expérience pour certains membres de notre équipe",
      },
      items: [
        { icon: 'sliders', title: 'Service personnalisé' },
        { icon: 'userCheck', title: 'Accès direct aux dirigeants' },
        { icon: 'heart', title: 'Gentillesse et bienveillance' },
        { icon: 'briefcase', title: 'Expertise et professionnalisme' },
        { icon: 'clock', title: 'Réactivité et support continu' },
        { icon: 'sprayCan', title: 'Équipement moderne' },
        { icon: 'calendar', title: 'Flexibilité et adaptabilité' },
        { icon: 'award', title: 'Réputation établie' },
        /** Ajouté à la demande du client le 28/11/2026 (D34). */
        { icon: 'clipboard', title: "Des préposés formés aux méthodes d'entretien professionnel" },
      ],
    },
    /** Bandeau des logos (lot 7, D16/D17). Les noms des entreprises sont dans src/config/partner-logos.ts. */
    partners: {
      title: 'Ils nous font confiance',
      /** Nom de la zone de défilement, lu par les lecteurs d'écran. */
      scrollLabel: 'Logos de nos collaborateurs',
      pending: 'Les références et leur autorisation de publication sont à confirmer avant la mise en ligne définitive.',
    },
    faq: {
      eyebrow: 'Questions fréquentes',
      title: ['Vous avez des', 'questions ?'],
      intro: 'Voici les réponses aux questions les plus courantes avant de demander une soumission.',
      items: [
        { q: 'Offrez-vous des services commerciaux et résidentiels ?', a: "Oui. Nous étudions les besoins des entreprises, des gestionnaires d'immeubles et des particuliers dans la région d'Ottawa–Gatineau." },
        /** BROUILLON (lot 9, D26) : à valider par le client. */
        {
          q: 'Faites-vous aussi la peinture ?',
          a: "Oui. Nous peignons maisons, logements, espaces communs de copropriétés, bureaux et commerces, et le nettoyage final est inclus.",
          link: { label: 'Découvrir notre service de peinture', route: 'painting' },
        },
        { q: 'Quelles régions desservez-vous ?', a: 'Ottawa, Gatineau et leurs régions environnantes, au Québec et en Ontario. Indiquez votre ville dans la demande de soumission.' },
        { q: 'Peut-on réserver des nettoyages réguliers ou ponctuels ?', a: 'Oui. La fréquence peut être quotidienne, hebdomadaire, mensuelle ou ponctuelle selon vos besoins et les disponibilités confirmées.' },
        { q: 'Faites-vous le nettoyage après construction ?', a: "Nous évaluons les projets de nettoyage après travaux, y compris la poussière, les surfaces, les vitrages accessibles et les planchers. La soumission précise l'étendue des tâches." },
        { q: "Intervenez-vous en dehors des heures d'ouverture ?", a: "Les horaires d'intervention sont organisés selon les besoins du site, l'accès aux lieux et les disponibilités de l'équipe. Contactez-nous pour étudier votre demande." },
        { q: 'Comment obtenir une soumission ?', a: "Remplissez le formulaire de demande de soumission en précisant le type de bâtiment, la superficie approximative, la ville et la fréquence souhaitée afin de faciliter l'évaluation." },
      ],
    },
    careers: {
      eyebrow: 'Rejoignez-nous',
      title: 'Vous aimez le travail bien fait ?',
      text: 'Découvrez la section carrières et faites-nous parvenir votre candidature.',
      cta: 'Voir la section carrières',
    },
  },

  cta: {
    title: ['Votre espace mérite', 'un service à la hauteur.'],
    text: 'Décrivez-nous votre bâtiment ou votre résidence. Nous prendrons connaissance de votre demande pour organiser la suite.',
    perks: ['Demande sans engagement', 'Étude adaptée au type de site', "Possibilité de visite d'évaluation"],
  },

  services: {
    title: 'Entretien ménager commercial, résidentiel et industriel | SAV3GROUP',
    description: "Entretien ménager commercial, résidentiel et industriel à Ottawa et Gatineau : planchers, bureaux et commerces, nettoyage après construction, locations de courte durée, déménagements, entrepôts et quais de chargement.",
    eyebrow: 'Entretien ménager',
    heading: "Des solutions d'entretien complètes",
    /** Photo de fond du hero (services/hero-entretien-menager.jpg). */
    imageAlt: "Camionnette SAV3GROUP « Commercial & Residential Cleaning » garée dans le stationnement d'un magasin à grande surface, à côté d'une autolaveuse et d'un panneau « Attention plancher mouillé »",
    lead: "Commercial, résidentiel ou industriel : chaque prestation est adaptée à vos lieux, à vos horaires et à vos priorités. L'étendue exacte des tâches est confirmée lors de l'évaluation.",
    jumpLabel: "Catégories d'entretien ménager",
    quoteFor: 'Demander une soumission',
  },

  /** Page « Notre méthode » (/notre-methode/, 28/11/2026) : la section méthode de l'accueil (home.method), seule sur sa page. */
  methodPage: {
    title: 'Notre méthode | Entretien ménager à Ottawa–Gatineau | SAV3GROUP',
    description: "Notre méthode : visite et compréhension des besoins, plan de nettoyage personnalisé, exécution et supervision, inspection et amélioration continue. Ottawa, Gatineau et leurs régions environnantes.",
  },

  /**
   * Page Peinture (/peinture/, lot 9).
   * BROUILLON rédigé à partir du brief, à valider par le client (D26) : aucun prix, délai, licence,
   * année d'expérience ni produit n'est mentionné. L'extérieur n'est pas annoncé (seul le formulaire le propose).
   * `places.items[].photo` : clé de src/config/painting-photos.ts ; `imageAlt` décrit la photo affichée (D36).
   */
  painting: {
    title: 'Peinture résidentielle et commerciale à Ottawa–Gatineau | SAV3GROUP',
    description: 'Peinture de maisons, logements, espaces communs de copropriétés, bureaux et commerces à Ottawa et Gatineau, avec le nettoyage final inclus. Demandez une soumission gratuite.',
    /** Données structurées (Service) : nom et type du service, avec les mots-clés (le H1 est un slogan). */
    serviceName: 'Peinture résidentielle et commerciale à Ottawa–Gatineau',
    serviceType: 'Peinture résidentielle et commerciale',
    /** H1 : slogan choisi le 28/11/2026, une phrase par ligne. */
    slogan: ['On peint.', 'On nettoie.', 'Vous profitez.'],
    /** Photo de fond du hero (src/assets/photos/peinture/hero-peinture.jpg, fournie par le client le 28/11/2026). */
    imageAlt: "Peintre en salopette blanche SAV3GROUP qui peint un mur en bleu au rouleau, à côté d'un escabeau, d'un bac et d'un pot de peinture",
    lead: "Nous peignons vos pièces, vos logements et vos locaux, puis nous nettoyons les lieux. Vous traitez avec une seule entreprise, du début à la fin des travaux.",
    /** Sceau hexagonal posé sur la photo du hero : l'argument principal. */
    seal: {
      lines: ['Peinture', '+ nettoyage final inclus'],
      result: 'Un seul intervenant',
    },
    places: {
      title: ['Ce que nous peignons'],
      intro: "Pour les particuliers, les propriétaires, les gestionnaires d'immeubles et les entreprises.",
      items: [
        {
          title: 'Maisons',
          photo: 'maisons',
          imageAlt: "Peintre qui applique du vert au rouleau sur le mur d'un salon, à côté d'un foyer en pierre, le sofa couvert d'une bâche",
        },
        {
          title: 'Logements et appartements',
          photo: 'logements',
          imageAlt: "Peintre qui passe le rouleau sur un mur blanc d'un appartement en hauteur, grande fenêtre avec vue sur la ville",
        },
        {
          title: 'Espaces communs de copropriétés',
          photo: 'espaces-communs',
          imageAlt: "Peintre qui repeint le mur à côté de l'ascenseur dans le hall d'entrée d'un immeuble, le plancher protégé par une bâche",
        },
        {
          title: 'Bureaux et commerces',
          photo: 'bureaux-commerces',
          imageAlt: "Peintre qui applique du bleu au rouleau sur un mur de bureau, à côté de la réception et d'une salle de réunion vitrée",
        },
        {
          title: 'Remise en état entre locataires',
          photo: 'entre-locataires',
          imageAlt: "Peintre qui repeint en blanc le mur d'un logement vide, le plancher couvert d'une bâche",
        },
        {
          title: 'Après une rénovation ou un déménagement',
          photo: 'renovation-demenagement',
          imageAlt: 'Peintre au rouleau dans une pièce vide, les contours des murs masqués au ruban bleu, un escabeau et un seau de peinture au sol',
        },
      ],
    },
    prep: {
      title: ['Des lieux protégés,', 'puis remis au propre.'],
      text: "Avant de peindre, nous protégeons ce qui doit l'être. Une fois la peinture terminée, la même équipe fait le nettoyage final : vous n'avez pas à faire appel à une autre entreprise.",
      points: [
        'Protection des planchers et du mobilier',
        'Masquage des surfaces qui ne sont pas à peindre',
        "Préparation des surfaces selon leur état, confirmée lors de l'évaluation",
        'Nettoyage final des lieux, inclus',
      ],
    },
    faq: {
      eyebrow: 'Questions fréquentes',
      title: ['Vos questions', 'sur la peinture'],
      intro: 'Les réponses aux questions les plus courantes avant de demander une soumission de peinture.',
      items: [
        { q: 'Le nettoyage est-il inclus après les travaux de peinture ?', a: "Oui. Le nettoyage final fait partie de nos travaux de peinture : la même équipe peint, puis nettoie les lieux." },
        { q: 'Quels types de lieux peignez-vous ?', a: "Des maisons, des logements et appartements, des espaces communs de copropriétés, des bureaux et des commerces." },
        { q: 'Intervenez-vous entre deux locataires ou après un déménagement ?', a: "Oui. Nous faisons la remise en état des logements entre deux locataires, ainsi que la peinture après une rénovation ou un déménagement. Précisez vos contraintes dans la demande de soumission." },
        { q: 'Comment protégez-vous les lieux pendant les travaux ?', a: "Les planchers et le mobilier sont protégés et les surfaces qui ne sont pas à peindre sont masquées avant les travaux. La préparation nécessaire est confirmée lors de l'évaluation." },
        { q: 'Comment obtenir une soumission de peinture ?', a: "Choisissez « Peinture » dans le formulaire de soumission et indiquez le type de lieu, s'il s'agit de l'intérieur ou de l'extérieur, et la surface ou le nombre de pièces. Vous pourrez ensuite nous envoyer des photos par courriel." },
      ],
    },
  },

  forms: {
    required: 'Les champs marqués d’un astérisque (*) sont obligatoires.',
    next: 'Continuer',
    back: 'Retour',
    sending: 'Envoi en cours…',
    stepOf: 'Étape {n} sur {total}',
    errors: {
      required: 'Ce champ est obligatoire.',
      choice: 'Veuillez choisir une option.',
      email: 'Entrez une adresse courriel valide, par exemple nom@exemple.ca.',
      phone: 'Entrez un numéro de téléphone valide, avec l’indicatif régional.',
      consent: 'Votre consentement est nécessaire pour traiter votre demande.',
      summary: 'Certains champs sont à corriger.',
      submit: "L'envoi n'a pas abouti. Vérifiez votre connexion et réessayez dans un instant.",
      local: "Aperçu local (astro dev) : le formulaire est valide, mais rien n'est envoyé. Pour tester l'envoi, utilisez « npm run dev:worker » (voir le README).",
      /** Envoi refusé ou en échec côté serveur : on donne un autre moyen de joindre l'entreprise. {phone} et {email} : site.contact. */
      failed: "Votre demande n'a pas pu être envoyée. Réessayez dans un instant, ou joignez-nous directement au {phone} ou à {email}.",
    },
    fields: {
      name: 'Nom complet',
      company: 'Entreprise',
      email: 'Adresse courriel',
      phone: 'Téléphone',
      city: 'Ville',
      message: 'Message',
    },
    placeholders: {
      name: 'Prénom et nom',
      company: "Nom de l'entreprise",
      email: 'nom@exemple.ca',
      phone: '613 555-0123',
    },
    consent: "J'accepte que SAV3GROUP utilise ces renseignements pour répondre à ma demande, conformément à la",
    consentLink: 'politique de confidentialité',
    newTab: '(s’ouvre dans un nouvel onglet)',
    privacyNote: 'Vos renseignements servent uniquement au traitement de votre demande.',
    /** Page d'erreur de l'envoi sans JavaScript (worker/index.ts). */
    backToForm: 'Retour au formulaire',
  },

  quote: {
    title: 'Demande de soumission gratuite | SAV3GROUP',
    description: "Demandez une soumission sans engagement pour l'entretien ménager de vos bureaux, commerce, immeuble ou résidence à Ottawa et Gatineau.",
    eyebrow: 'Demande de soumission',
    heading: 'Parlez-nous de votre projet',
    lead: 'Quelques informations suffisent pour préparer la suite : votre espace, vos besoins et vos coordonnées. La demande est sans engagement.',
    processTitle: 'Comment ça se passe ?',
    process: [
      { title: 'Vous décrivez votre besoin', text: 'Le formulaire ne prend que quelques minutes.' },
      { title: 'Nous étudions votre demande', text: 'Selon le type de site, nous pouvons vous joindre pour préciser certains points.' },
      { title: "Visite d'évaluation au besoin", text: 'Pour un site commercial ou un projet particulier, une visite permet d’évaluer les surfaces et les accès.' },
      { title: 'Vous recevez une proposition', text: "La soumission précise l'étendue des tâches, la fréquence et les conditions." },
    ],
    callUs: 'Vous préférez nous parler ?',
    formTitle: 'Demander une soumission',
    steps: ['Votre espace', 'Les détails', 'Vos coordonnées'],
    fields: {
      type: "Type d'espace",
      service: 'Service recherché',
      city: 'Ville',
      area: 'Superficie approximative',
      areaHint: 'En pieds carrés ou en mètres carrés, si vous la connaissez.',
      frequency: 'Fréquence souhaitée',
      visit: "Visite d'évaluation",
      details: 'Précisions sur votre projet',
      detailsHint: 'Adresse approximative, surfaces à nettoyer, horaires, exigences particulières…',
      contactPref: 'Comment préférez-vous être joint ?',
    },
    choose: 'Choisissez une option',
    areaPlaceholder: 'Ex. 8 000 pi² ou 120 m²',
    /** value = valeur transmise (toujours en français) ; label = texte affiché. */
    types: [
      { value: 'Commercial', label: 'Commercial', icon: 'building' },
      { value: 'Résidentiel', label: 'Résidentiel', icon: 'house' },
      { value: 'Industriel', label: 'Industriel', icon: 'warehouse' },
      { value: 'Immeuble / copropriété', label: 'Immeuble ou copropriété', icon: 'buildings' },
      { value: 'Construction / rénovation', label: 'Construction ou rénovation', icon: 'hardHat' },
      { value: 'Autre', label: 'Autre', icon: 'more' },
    ],
    services: [
      { value: 'Entretien commercial régulier', label: 'Entretien commercial régulier' },
      { value: 'Entretien résidentiel', label: 'Entretien résidentiel' },
      { value: 'Nettoyage après construction', label: 'Nettoyage après construction' },
      { value: 'Entretien des planchers', label: 'Entretien des planchers' },
      { value: 'Nettoyage des tapis', label: 'Nettoyage des tapis' },
      { value: 'Vitres accessibles', label: 'Vitres accessibles' },
      { value: 'Grand ménage', label: 'Grand ménage' },
      { value: 'Préposé de jour', label: "Préposé à l'entretien de jour" },
      { value: 'Lavage à haute pression', label: 'Lavage à haute pression' },
      { value: 'Peinture', label: 'Peinture' },
      { value: 'Autre service', label: 'Autre service' },
    ],
    /**
     * Champs affichés seulement quand « Peinture » est choisi (lot 9). Tous facultatifs.
     * Photos : pas d'envoi de fichier (D28) ; `photosNote` invite à les envoyer par courriel ({email} = site.contact.email).
     */
    painting: {
      /** Valeur du champ `service` qui affiche ces champs. */
      trigger: 'Peinture',
      legend: 'Votre projet de peinture',
      noJsHint: 'À remplir seulement si vous avez choisi « Peinture ».',
      zone: 'Intérieur ou extérieur ?',
      zones: [
        { value: 'Intérieur', label: 'Intérieur' },
        { value: 'Extérieur', label: 'Extérieur' },
      ],
      place: 'Type de lieu',
      places: [
        { value: 'Maison', label: 'Maison' },
        { value: 'Logement', label: 'Logement ou appartement' },
        { value: 'Commercial', label: 'Commercial' },
      ],
      size: 'Surface ou nombre de pièces approximatif',
      sizePlaceholder: 'Ex. 3 pièces ou 1 200 pi²',
      photosNote: "Des photos des lieux nous aident à préparer la soumission : vous pourrez nous les envoyer à {email} après l'envoi de votre demande.",
    },
    cities: [
      { value: 'Ottawa', label: 'Ottawa' },
      { value: 'Gatineau', label: 'Gatineau' },
      { value: 'Autre municipalité proche', label: 'Autre municipalité proche' },
    ],
    frequencies: [
      { value: 'À déterminer', label: 'À déterminer' },
      { value: 'Quotidienne', label: 'Quotidienne' },
      { value: 'Plusieurs fois par semaine', label: 'Plusieurs fois par semaine' },
      { value: 'Hebdomadaire', label: 'Hebdomadaire' },
      { value: 'Mensuelle', label: 'Mensuelle' },
      { value: 'Une seule intervention', label: 'Une seule intervention' },
    ],
    visits: [
      { value: 'À discuter', label: 'À discuter' },
      { value: 'Oui, je souhaite une visite', label: 'Oui, je souhaite une visite' },
      { value: 'Pas nécessaire pour le moment', label: 'Pas nécessaire pour le moment' },
    ],
    contactPrefs: [
      { value: 'Indifférent', label: 'Indifférent' },
      { value: 'Courriel', label: 'Par courriel' },
      { value: 'Téléphone', label: 'Par téléphone' },
    ],
    submit: 'Envoyer ma demande',
  },

  /**
   * Page À propos (/a-propos/, décision D24).
   * `lead` et `goal.text` : textes de l'ancienne section « À propos » de l'accueil (retirée en D22), repris ici sans la devise.
   * Le chiffre d'expérience vient de home.whyUs.experience (D23) et la tuile Carrières de home.careers : pas de doublon.
   * `team.members` : ordre d'affichage de la grille. `photo` = clé de src/config/team.ts ; `imageAlt` décrit la photo affichée.
   *   Les 2 premiers forment la rangée de direction (D42). Noms fournis par le client le 24/11/2026 (D25). `role` vide = poste non fourni (À COMPLÉTER) : seul le nom s'affiche.
   */
  about: {
    title: 'À propos de SAV3GROUP | Entretien ménager à Ottawa–Gatineau',
    description: "SAV3GROUP, entreprise d'entretien ménager commercial, résidentiel et industriel à Ottawa, Gatineau et leurs régions environnantes : notre objectif et notre équipe.",
    eyebrow: 'À propos',
    heading: 'Qui sommes-nous ?',
    lead: "Une entreprise de services d'entretien ménager qui privilégie la fiabilité, la coordination et la qualité de chaque intervention.",
    goal: {
      title: 'Notre objectif',
      text: 'Que vous gériez un magasin, des bureaux, un immeuble, un chantier ou une résidence, notre objectif est simple : construire un programme de nettoyage clair, adapté et durable.',
    },
    team: {
      title: 'Notre équipe',
      members: [
        { photo: 'director', name: 'Sadi Mohamed Akram', role: 'Directeur des opérations', imageAlt: 'Portrait de Sadi Mohamed Akram, souriant, en complet sombre, chemise blanche et cravate noire, une épinglette SAV3 au revers' },
        { photo: 'edilbertoJimenez', name: 'Edilberto Jimenez', role: "Directeur de l'administration", imageAlt: "Portrait d'Edilberto Jimenez, aux cheveux gris et à lunettes noires, en complet sombre, chemise blanche et cravate marine, une épinglette SAV3 au revers" },
        { photo: 'mameAlassaneLayeDiop', name: 'Mame Alassane Laye Diop', role: "Chef d'équipe", imageAlt: 'Portrait de Mame Alassane Laye Diop en chemise noire boutonnée, le logo SAV3 GROUP brodé sur la poitrine' },
        { photo: 'louineMarckRolens', name: 'Louiné Marck Rolens', role: '', imageAlt: "Louiné Marck Rolens, souriant, en polo noir SAV3GROUP et gants jetables, derrière un chariot d'entretien avec vadrouille, vaporisateurs et essuie-tout" },
        { photo: 'saidZouak', name: 'Said Zouak', role: '', imageAlt: 'Said Zouak, barbu et à lunettes, en polo noir SAV3GROUP, les mains jointes devant lui' },
        { photo: 'abigailBercy', name: 'Abigail Bercy', role: '', imageAlt: "Abigail Bercy, souriante, à lunettes, en polo noir SAV3GROUP, la main posée sur un chariot d'entretien garni de chiffons bleus et jaunes et de vaporisateurs" },
        { photo: 'birameNdiaye', name: "Birame N'diaye", role: '', imageAlt: "Birame N'diaye, en polo noir et casquette bleue SAV3, gants jetables aux mains, derrière une machine de nettoyage turquoise" },
        { photo: 'akramAmezile', name: 'Akram Amezile', role: '', imageAlt: "Akram Amezile, en polo noir SAV3GROUP, pantalon gris et gants jetables, debout face à l'objectif" },
        { photo: 'brel', name: 'Brel', role: '', imageAlt: 'Brel, en polo noir et tuque noire SAV3, les mains posées sur une autolaveuse turquoise' },
        { photo: 'oliva', name: 'Oliva', role: '', imageAlt: 'Oliva, souriant, en polo noir SAV3, les mains posées sur une autolaveuse turquoise' },
      ],
    },
  },

  careers: {
    title: 'Carrières en entretien ménager à Ottawa–Gatineau | SAV3GROUP',
    description: "Envoyez votre candidature spontanée à SAV3GROUP pour l'entretien ménager commercial et résidentiel à Ottawa et Gatineau.",
    eyebrow: 'Carrières',
    heading: 'Travaillez avec SAV3GROUP',
    lead: "Vous avez le souci du travail bien fait ? Faites-nous parvenir votre candidature spontanée pour nos opérations d'entretien ménager commercial et résidentiel dans la région d'Ottawa–Gatineau.",
    formTitle: 'Envoyer une candidature',
    fields: {
      experience: 'Expérience en entretien ménager',
      availability: 'Disponibilités',
      availabilityHint: 'Cochez tout ce qui s’applique.',
      message: 'Présentation et expérience',
      messageHint: 'Parlez-nous brièvement de votre parcours et de vos disponibilités.',
    },
    cities: [
      { value: 'Ottawa', label: 'Ottawa' },
      { value: 'Gatineau', label: 'Gatineau' },
      { value: 'Autre', label: 'Autre' },
    ],
    experiences: [
      { value: 'Débutant', label: 'Débutant' },
      { value: "Moins d'un an", label: "Moins d'un an" },
      { value: '1 à 3 ans', label: '1 à 3 ans' },
      { value: 'Plus de 3 ans', label: 'Plus de 3 ans' },
    ],
    availabilities: [
      { value: 'Jours', label: 'Jours' },
      { value: 'Soirs', label: 'Soirs' },
      { value: 'Nuits', label: 'Nuits' },
      { value: 'Fins de semaine', label: 'Fins de semaine' },
    ],
    consent: "J'accepte que mes renseignements servent à examiner ma candidature, conformément à la",
    cvNote: 'Pour transmettre un CV, l’équipe vous communiquera la procédure appropriée après réception de votre candidature.',
    submit: 'Envoyer ma candidature',
  },

  privacy: {
    title: 'Politique de confidentialité | SAV3GROUP',
    description: 'Comment SAV3GROUP recueille, utilise et protège les renseignements transmis par les formulaires de ce site.',
    eyebrow: 'Vos renseignements',
    heading: 'Politique de confidentialité',
    lead: 'Informations sur les renseignements personnels transmis par les formulaires de ce site.',
    updated: 'Dernière mise à jour :',
    draftNotice: "Document provisoire : SAV3GROUP doit confirmer la personne responsable de la protection des renseignements personnels, ses coordonnées, les fournisseurs de services utilisés, les durées de conservation et la politique applicable. Ce texte est un point de départ et non un avis juridique finalisé.",
    sections: [
      { title: 'Renseignements recueillis', body: ['Lorsque vous remplissez un formulaire de soumission ou de candidature, nous recueillons les renseignements que vous choisissez de transmettre : nom, téléphone, courriel, ville, informations sur le bâtiment, services recherchés, disponibilités ou expérience professionnelle.'] },
      { title: 'Utilisation', body: ['Nous utilisons ces renseignements pour traiter votre demande, préparer une éventuelle soumission, vous recontacter ou évaluer une candidature. Nous ne vous inscrivons pas à une liste publicitaire.'] },
      { title: 'Hébergement et formulaires', body: ['Le site est hébergé par Cloudflare. Les renseignements saisis dans les formulaires sont transmis par courriel à notre équipe au moyen du service d’envoi de courriels de Cloudflare. Ces données peuvent être hébergées ou traitées à l’extérieur du Québec et du Canada, notamment aux États-Unis.'] },
      { title: 'Avis clients', body: ['Les avis affichés sur la page d’accueil nous ont été transmis par des clients, qui ont accepté leur publication. Seuls leur prénom, l’initiale de leur nom, leur ville (facultative), le service concerné, la note, le commentaire et le mois de l’avis sont publiés. Un client peut demander le retrait de son avis en écrivant à la personne responsable indiquée ci-dessous.'] },
      { title: 'Témoins et outils tiers', body: ['Dans sa version actuelle, ce site n’utilise aucun témoin (cookie) de mesure d’audience ou de publicité et ne charge aucune ressource externe : les polices, les images et les scripts sont servis depuis le site lui-même.'] },
      { title: 'Accès et protection', body: ['Les renseignements sont accessibles uniquement aux personnes autorisées qui en ont besoin pour répondre à votre demande. Des mesures de protection adaptées sont appliquées par l’entreprise et ses fournisseurs.'] },
      { title: 'Conservation et droits', body: ['Les renseignements sont conservés selon les durées définies par l’entreprise et les obligations applicables. Vous pouvez demander l’accès à vos renseignements, leur rectification ou leur suppression en communiquant avec la personne responsable indiquée ci-dessous.'] },
      { title: 'Modifications', body: ['Cette politique peut être mise à jour en fonction des pratiques de l’entreprise et de la réglementation applicable. La date de dernière mise à jour figure en haut de cette page.'] },
    ],
    officerTitle: 'Personne responsable',
    officerIntro: 'Pour toute question sur vos renseignements personnels, ou pour demander l’accès à vos renseignements, leur rectification ou leur suppression, écrivez à :',
    officerRole: 'Responsable de la protection des renseignements personnels',
    officerPending: 'Les coordonnées de la personne responsable de la protection des renseignements personnels seront publiées avant le lancement du site.',
  },


  /**
   * Section « Avis clients » de l'accueil (D40), textes du design Claude Design (docs/sav3-avis-clients/textes-avis.json).
   * Avis réels seulement, ajoutés par l'équipe dans src/data/avis.json (pas de formulaire sur le site). La note moyenne n'apparaît qu'à partir de 5 avis.
   */
  reviews: {
    eyebrow: "Avis clients",
    title1: "Ce que nos clients",
    title2: "disent de nous",
    lead: "Des avis de clients qui ont fait appel à nous pour l'entretien ménager ou la peinture, publiés avec leur accord.",
    wallLabel: "Témoignages de nos clients",
    summary: "Note moyenne {note} sur 5 · {total} avis",
    viewportLabel: "Avis de nos clients, défilement horizontal",
    navLabel: "Parcourir les avis",
    prev: "Avis précédent",
    next: "Avis suivant",
    countSrPrefix: "Avis",
    countSrOf: "sur",
    ratingSr: "Note : {n} sur 5",
    score: "{n}/5",
    /** Avis longs : début affiché, suite dans un bouton dépliant (Reviews.astro). */
    readMore: 'Lire la suite',
    readLess: 'Réduire',
    services: { commercial: "Entretien commercial", residentiel: "Entretien résidentiel", industriel: "Entretien industriel", peinture: "Peinture" },
    months: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
  },

  thanks: {
    title: 'Merci — demande transmise | SAV3GROUP',
    description: 'Votre demande a bien été transmise à SAV3GROUP.',
    eyebrow: 'Message transmis',
    heading: 'Merci, votre demande a bien été envoyée.',
    text: 'Notre équipe prendra connaissance de votre message et communiquera avec vous à partir des coordonnées indiquées.',
    secondary: "Découvrir l'entretien ménager",
  },

  notFound: {
    title: 'Page introuvable | SAV3GROUP',
    description: "La page demandée n'existe pas ou a été déplacée.",
    eyebrow: 'Erreur 404',
    heading: 'Page introuvable.',
    text: "La page demandée n'existe pas ou a été déplacée. Vous pouvez revenir à l'accueil ou nous envoyer une demande de soumission.",
  },

  footer: {
    tagline: 'Entretien ménager commercial et résidentiel à Ottawa, Gatineau et leurs régions environnantes.',
    servicesTitle: 'Services',
    companyTitle: 'Entreprise',
    regionTitle: 'Région desservie',
    region: 'Ottawa, Gatineau et leurs régions environnantes',
    regionNote: 'Québec et Ontario',
    contact: 'Nous écrire',
    rights: 'Tous droits réservés.',
    privacy: 'Confidentialité',
    backToTop: 'Retour en haut',
  },
};

export type Dictionary = typeof fr;
