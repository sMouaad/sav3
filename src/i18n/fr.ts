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
    about: 'a-propos',
    faq: 'faq',
    commercial: 'commercial',
    residential: 'residentiel',
    industrial: 'industriel',
  },

  nav: {
    services: 'Services',
    sectors: 'Secteurs',
    method: 'Notre méthode',
    about: 'À propos',
    careers: 'Carrières',
  },

  /**
   * Les trois catégories de services.
   * Textes fournis par le client : docs/contenu/services-fr.md (ne pas réécrire le fond).
   * `cardPoints` : intitulés repris mot pour mot du texte client, affichés sur les cartes de l'accueil.
   * `imageAlt` : À REMPLACER avec la photo de la catégorie (décision D6). Les photos se branchent dans
   * src/config/service-photos.ts ; tant qu'elles valent null, la carte affiche un emplacement neutre.
   * `groups[].title` vide : liste sans sous-titre.
   */
  categories: [
    {
      key: 'commercial',
      icon: 'building',
      name: 'Commercial et institutionnel',
      short: 'Commercial',
      imageAlt: '',
      cardPoints: ['Entretien et remise en état des planchers', 'Nettoyage commercial régulier', 'Nettoyage spécialisé'],
      heading: "Nos services d'entretien ménager commercial",
      intro:
        "SAV3GROUP offre des services de nettoyage et d'entretien des planchers pour les commerces, les bureaux, les cliniques et les autres établissements commerciaux à Ottawa et à Gatineau. Que vous ayez besoin d'un entretien régulier ou d'une remise en état ponctuelle, nous adaptons nos interventions à vos horaires et à l'achalandage de vos locaux.",
      groups: [
        {
          title: 'Entretien et remise en état des planchers',
          items: [
            { title: 'Décapage et cirage', text: "Retrait des anciennes couches de fini et application d'un nouveau fini protecteur sur les revêtements compatibles, comme les carreaux de vinyle de composition (VCT)." },
            { title: 'Polissage et lustrage', text: 'Restauration de la brillance des planchers et atténuation des marques de passage.' },
            { title: 'Lavage mécanique des planchers', text: "Nettoyage à l'autolaveuse des grandes surfaces, des allées commerciales et des zones à fort achalandage." },
            { title: 'Nettoyage en profondeur des sols', text: "Nettoyage des bordures, des coins et des zones difficiles d'accès où la saleté s'accumule." },
            { title: 'Nettoyage des tapis et carpettes', text: 'Aspiration, traitement des taches et nettoyage en profondeur par extraction, selon le type de tapis.' },
          ],
        },
        {
          title: 'Nettoyage commercial régulier',
          items: [
            { title: 'Commerces et bureaux', text: 'Dépoussiérage, aspiration, lavage des sols et vidage des poubelles.' },
            { title: 'Toilettes et salles de pause', text: "Nettoyage des lavabos, cuvettes, comptoirs, tables, micro-ondes et planchers, avec réapprovisionnement des produits d'hygiène." },
            { title: 'Entrées et espaces communs', text: "Nettoyage des portes vitrées, des tapis d'entrée, des couloirs et des aires d'accueil." },
            { title: 'Désinfection des points de contact', text: 'Entretien ciblé des poignées, interrupteurs, rampes et autres surfaces fréquemment touchées.' },
            { title: 'Service de préposé de jour (day porter)', text: "Vérifications pendant les heures d'ouverture, entretien des toilettes et des entrées, vidage des poubelles et intervention en cas de déversement." },
          ],
        },
        {
          title: 'Nettoyage spécialisé',
          items: [
            { title: 'Nettoyage après construction ou rénovation', text: "Dépoussiérage des surfaces, nettoyage des vitres accessibles et lavage des planchers avant l'ouverture ou la réoccupation des locaux." },
            { title: 'Nettoyage en profondeur ponctuel', text: 'Remise en état des espaces qui nécessitent un entretien plus poussé, notamment après des travaux, un déménagement ou une période de fort achalandage.' },
          ],
        },
      ],
    },
    {
      key: 'residential',
      icon: 'house',
      name: 'Résidentiel',
      short: 'Résidentiel',
      imageAlt: '',
      cardPoints: ['Ménage résidentiel régulier', 'Nettoyage Airbnb et locations de courte durée', 'Nettoyage avant ou après un déménagement'],
      heading: "Nos services d'entretien ménager résidentiel",
      intro:
        "SAV3GROUP offre des services de nettoyage pour les maisons, les condos, les appartements et les logements de courte durée à Ottawa, à Gatineau et dans d'autres secteurs de l'Ontario et du Québec.",
      groups: [
        {
          title: '',
          items: [
            { title: 'Nettoyage Airbnb et locations de courte durée', text: 'Ménage entre deux séjours, nettoyage de la cuisine et des salles de bain, changement de la literie fournie et préparation du logement pour les prochains voyageurs.' },
            { title: 'Nettoyage avant la mise en location', text: "Préparation des appartements et des condos avant les visites ou l'arrivée d'un nouveau locataire. Le service peut inclure le nettoyage des armoires, des électroménagers et des plinthes." },
            { title: 'Nettoyage avant ou après un déménagement', text: "Nettoyage des pièces, des placards, des salles de bain et des planchers avant l'emménagement ou après la remise des clés." },
            { title: 'Ménage résidentiel régulier', text: 'Dépoussiérage, aspiration, lavage des sols et entretien de la cuisine et des salles de bain, selon la fréquence souhaitée.' },
            { title: 'Grand ménage ponctuel', text: "Nettoyage approfondi des surfaces, des plinthes et des zones difficiles d'accès." },
            { title: 'Lavage de vitres résidentielles', text: 'Nettoyage des vitres intérieures et extérieures accessibles, des portes vitrées et des cadres.' },
          ],
        },
      ],
    },
    {
      key: 'industrial',
      icon: 'warehouse',
      name: 'Industriel',
      short: 'Industriel',
      imageAlt: '',
      cardPoints: ['Lavage mécanique des planchers', 'Dégraissage des sols', 'Nettoyage des quais de chargement'],
      heading: "Nos services d'entretien ménager industriel",
      intro:
        "SAV3GROUP offre des services de nettoyage pour les entrepôts, les centres de distribution, les ateliers et les installations industrielles à Ottawa, à Gatineau et dans d'autres secteurs de l'Ontario et du Québec. Nous adaptons nos interventions à vos horaires de production et aux zones de circulation de votre établissement.",
      groups: [
        {
          title: '',
          items: [
            { title: 'Lavage mécanique des planchers', text: "Nettoyage à l'autolaveuse des sols en béton, des allées d'entrepôt et des zones de circulation." },
            { title: 'Dégraissage des sols', text: "Nettoyage ciblé des traces d'huile et de graisse sur les surfaces compatibles." },
            { title: 'Nettoyage des quais de chargement', text: "Balayage et lavage des quais, des accès et des zones de réception et d'expédition." },
            { title: 'Dépoussiérage des surfaces accessibles', text: 'Entretien des rayonnages, des rebords et des surfaces de travail.' },
            { title: 'Entretien des espaces du personnel', text: 'Nettoyage des bureaux, des vestiaires, des toilettes et des salles de pause.' },
            { title: 'Nettoyage après travaux', text: 'Élimination de la poussière et des résidus de travaux sur les surfaces et les planchers avant la remise en service des locaux.' },
          ],
        },
      ],
    },
  ],

  home: {
    title: 'SAV3GROUP | Entretien ménager commercial et résidentiel à Ottawa–Gatineau',
    description: "Entretien ménager commercial et résidentiel à Ottawa et Gatineau : bureaux, commerces, cliniques, immeubles, nettoyage après construction et entretien des planchers. Demandez une soumission gratuite.",
    hero: {
      eyebrow: 'Entretien ménager · Ottawa et Gatineau',
      title: ['Des espaces', 'impeccables.', 'Une confiance', 'durable.'],
      lead: 'Nettoyage commercial et résidentiel adapté à chaque espace. Des équipes coordonnées, des méthodes rigoureuses et un service qui reflète vos exigences.',
      secondary: 'Découvrir nos services',
      points: ['Plans sur mesure', 'Suivi de la qualité', 'Commercial et résidentiel'],
      imageAlt: "Préposée à l'entretien en polo noir aux couleurs de l'entreprise, qui essuie un bureau avec un chiffon en microfibre bleu",
      cardLabel: 'Notre engagement',
      cardText: 'La qualité ne se promet pas seulement.',
      cardStrong: 'Elle se vérifie.',
      chip: 'Ottawa · Gatineau',
    },
    strip: [
      { icon: 'building', title: 'Commercial et institutionnel', text: 'Petites et grandes superficies' },
      { icon: 'house', title: 'Résidentiel', text: 'Maisons, condos et immeubles' },
      { icon: 'calendar', title: 'Entretien flexible', text: 'Régulier ou ponctuel' },
      { icon: 'shield', title: 'Qualité suivie', text: 'Vérifications et ajustements' },
    ],
    services: {
      title: ['Un seul partenaire.', 'Des solutions complètes.'],
      intro: "De l'entretien quotidien au nettoyage spécialisé, nous adaptons le travail à vos lieux, à vos horaires et à vos priorités.",
      cardLink: 'Voir le détail',
      /** Marqueur visible tant que la photo de la catégorie n'est pas fournie (D6). */
      photoPlaceholder: 'Photo à remplacer',
      footnote: "Une prestation particulière ? Les méthodes, l'équipement, la fréquence et la disponibilité sont confirmés lors de l'évaluation du projet.",
      footnoteLink: 'Parlons-en',
    },
    sectors: {
      eyebrow: "Secteurs d'activité",
      title: ['Chaque environnement\u00A0a', 'ses propres exigences.'],
      intro: 'Nous organisons les interventions selon les réalités de votre bâtiment et le rythme de vos activités.',
      imageAlt: 'Corridor vitré et lumineux dans un immeuble de bureaux',
      items: [
        { icon: 'briefcase', label: 'Professionnel', title: 'Bureaux et administration', text: 'Des espaces de travail accueillants et un entretien discret, en dehors ou pendant vos heures d’activité.' },
        { icon: 'store', label: 'Commerce', title: 'Magasins et grandes surfaces', text: 'Planchers, entrées, caisses, sanitaires et arrière-boutiques.' },
        { icon: 'stethoscope', label: 'Santé', title: 'Cliniques et services', text: "Propreté des zones d'accueil et des surfaces non critiques." },
        { icon: 'house', label: 'Habitation', title: 'Résidences et copropriétés', text: "Maisons, appartements et espaces communs d'immeubles." },
        { icon: 'hardHat', label: 'Chantier', title: 'Construction et rénovation', text: 'Nettoyage de fin de travaux et remise en état.' },
        { icon: 'warehouse', label: 'Opérations', title: 'Entrepôts et sites multiservices', text: 'Nettoyage planifié, adapté aux opérations et à la sécurité.' },
      ],
    },
    method: {
      eyebrow: 'Notre méthode',
      title: ['Bien nettoyer,', "c'est bien organiser."],
      lead: 'Notre approche repose sur des consignes claires, une bonne coordination du personnel et des contrôles adaptés aux lieux.',
      steps: [
        { title: 'Visite et compréhension des besoins', text: "Nous évaluons les surfaces, les zones prioritaires, la fréquence et les contraintes d'accès." },
        { title: 'Plan de nettoyage personnalisé', text: 'Nous définissons les tâches, les horaires, les produits et les équipements convenus.' },
        { title: 'Exécution et supervision', text: 'Nous coordonnons les équipes et assurons le suivi des exigences de chaque site.' },
        { title: 'Inspection et amélioration continue', text: 'Les observations et demandes de correction sont prises en compte pour maintenir la qualité.' },
      ],
      cta: "Organiser une visite d'évaluation",
      imageAlt: 'Salle de réunion lumineuse et ordonnée',
      seal: 'La qualité au quotidien',
    },
    experience: {
      eyebrow: 'Expérience terrain',
      title: ['Une expérience adaptée', 'aux environnements exigeants.'],
      intro: 'Le suivi de plusieurs sites commerciaux demande de la rigueur, de la constance et une communication efficace.',
      venues: {
        label: "Environnements d'intervention",
        title: 'Des opérations variées.',
        text: "Expérience opérationnelle déclarée dans des magasins et d'autres bâtiments recevant du public.",
        brands: ['Walmart', 'Metro'],
        genericBrands: ['Grandes surfaces', 'Épiceries'],
        others: ['Cliniques', 'Administrations', 'Autres commerces'],
        disclaimer: "Les enseignes sont citées comme lieux d'intervention ; cela n'implique pas de contrat direct, d'affiliation ou d'approbation de leur part.",
      },
    },
    /** Bandeau des logos (lot 7, D16/D17). Les noms des entreprises sont dans src/config/partner-logos.ts. */
    partners: {
      title: 'Ils nous font confiance',
      /** Nom de la zone de défilement, lu par les lecteurs d'écran. */
      scrollLabel: 'Logos de nos collaborateurs',
      /** Bouton Pause/Lecture (WCAG 2.2.2, D18) : texte lu par les lecteurs d'écran et affiché au survol. */
      pause: 'Mettre en pause le défilement des logos',
      play: 'Reprendre le défilement des logos',
      pending: 'Les références et leur autorisation de publication sont à confirmer avant la mise en ligne définitive.',
    },
    about: {
      eyebrow: 'À propos',
      title: ['SAV3GROUP'],
      lead: "Une entreprise de services d'entretien ménager qui privilégie la fiabilité, la coordination et la qualité de chaque intervention.",
      text: 'Que vous gériez un magasin, des bureaux, un immeuble, un chantier ou une résidence, notre objectif est simple : construire un programme de nettoyage clair, adapté et durable.',
      cta: 'Discuter de votre projet',
      valuesLabel: 'Notre devise',
      values: [
        { name: 'Power', text: "La force d'agir" },
        { name: 'Passion', text: 'Le souci du détail' },
        { name: 'Integrity', text: 'Le respect des engagements' },
      ],
    },
    faq: {
      eyebrow: 'Questions fréquentes',
      title: ['Vous avez des', 'questions ?'],
      intro: 'Voici les réponses aux questions les plus courantes avant de demander une soumission.',
      items: [
        { q: 'Offrez-vous des services commerciaux et résidentiels ?', a: "Oui. Nous étudions les besoins des entreprises, des gestionnaires d'immeubles et des particuliers dans la région d'Ottawa–Gatineau." },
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
    title: 'Nos services | Entretien commercial, résidentiel et industriel | SAV3GROUP',
    description: "Entretien ménager commercial, résidentiel et industriel à Ottawa et Gatineau : planchers, bureaux et commerces, nettoyage après construction, locations de courte durée, déménagements, entrepôts et quais de chargement.",
    eyebrow: 'Nos services',
    heading: "Des solutions d'entretien complètes",
    lead: "Commercial, résidentiel ou industriel : chaque prestation est adaptée à vos lieux, à vos horaires et à vos priorités. L'étendue exacte des tâches est confirmée lors de l'évaluation.",
    jumpLabel: 'Catégories de services',
    quoteFor: 'Demander une soumission',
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
      local: "Aperçu local : le formulaire est valide, mais aucun message n'est envoyé hors de Netlify. Consultez le README pour la mise en ligne.",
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
      { value: 'Autre service', label: 'Autre service' },
    ],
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

  careers: {
    title: 'Carrières en entretien ménager à Ottawa–Gatineau | SAV3GROUP',
    description: "Envoyez votre candidature spontanée à SAV3GROUP pour l'entretien ménager commercial et résidentiel à Ottawa et Gatineau.",
    eyebrow: 'Carrières',
    heading: 'Travaillez avec SAV3GROUP',
    lead: "Vous avez le souci du travail bien fait ? Faites-nous parvenir votre candidature spontanée pour nos opérations d'entretien ménager commercial et résidentiel dans la région d'Ottawa–Gatineau.",
    rolesTitle: 'Les fonctions possibles',
    rolesIntro: 'Selon les besoins des contrats, les fonctions peuvent inclure :',
    roles: [
      { icon: 'calendar', text: "L'entretien régulier de bureaux, commerces et résidences" },
      { icon: 'sparkles', text: 'Le nettoyage spécialisé' },
      { icon: 'layers', text: "L'entretien des planchers" },
      { icon: 'clipboard', text: 'La préparation des locaux' },
      { icon: 'shield', text: 'Le suivi de la qualité' },
    ],
    rolesNote: 'Les possibilités et les conditions de travail sont communiquées individuellement lorsqu’un poste correspondant est disponible.',
    valuesTitle: 'Ce que nous valorisons',
    values: [
      { name: 'Power', text: "La force d'agir : fiabilité, ponctualité et constance." },
      { name: 'Passion', text: 'Le souci du détail dans chaque tâche.' },
      { name: 'Integrity', text: 'Le respect des consignes, des lieux et des engagements.' },
    ],
    notice: 'Cette page permet de transmettre une candidature spontanée. Elle ne constitue pas une annonce de poste vacant ni une promesse d’embauche.',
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
      { title: 'Hébergement et formulaires', body: ['Le site et ses formulaires sont hébergés par Netlify, qui traite et conserve les soumissions pour notre compte. Ces données peuvent être hébergées ou traitées à l’extérieur du Québec et du Canada.'] },
      { title: 'Témoins et outils tiers', body: ['Dans sa version actuelle, ce site n’utilise aucun témoin (cookie) de mesure d’audience ou de publicité et ne charge aucune ressource externe : les polices, les images et les scripts sont servis depuis le site lui-même.'] },
      { title: 'Accès et protection', body: ['Les renseignements sont accessibles uniquement aux personnes autorisées qui en ont besoin pour répondre à votre demande. Des mesures de protection adaptées sont appliquées par l’entreprise et ses fournisseurs.'] },
      { title: 'Conservation et droits', body: ['Les renseignements sont conservés selon les durées définies par l’entreprise et les obligations applicables. Vous pouvez demander l’accès à vos renseignements, leur rectification ou leur suppression en communiquant avec la personne responsable indiquée ci-dessous.'] },
      { title: 'Modifications', body: ['Cette politique peut être mise à jour en fonction des pratiques de l’entreprise et de la réglementation applicable. La date de dernière mise à jour figure en haut de cette page.'] },
    ],
    officerTitle: 'Personne responsable',
    officerPending: 'Les coordonnées de la personne responsable de la protection des renseignements personnels seront publiées avant le lancement du site.',
  },

  thanks: {
    title: 'Merci — demande transmise | SAV3GROUP',
    description: 'Votre demande a bien été transmise à SAV3GROUP.',
    eyebrow: 'Message transmis',
    heading: 'Merci, votre demande a bien été envoyée.',
    text: 'Notre équipe prendra connaissance de votre message et communiquera avec vous à partir des coordonnées indiquées.',
    secondary: 'Découvrir nos services',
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
