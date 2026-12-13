import type { Dictionary } from './fr';

/**
 * English content. Mirrors fr.ts exactly (enforced by the Dictionary type).
 * Form option `value`s stay in French so every submission reaches the team in one language.
 */
export const en: Dictionary = {
  meta: {
    siteName: 'SAV3GROUP',
    ogImageAlt: 'SAV3GROUP logo and tagline “Spotless spaces. Lasting trust.”: commercial, residential and industrial cleaning in Ottawa, Gatineau and their surrounding areas, in Quebec and Ontario',
  },

  common: {
    skip: 'Skip to content',
    menu: 'Menu',
    closeMenu: 'Close menu',
    mainNav: 'Main navigation',
    footerNav: 'Footer navigation',
    lang: { label: 'Français', short: 'FR', aria: 'Lire cette page en français' },
    quoteCta: 'Free quote',
    requestQuote: 'Request a quote',
    backHome: 'Back to home',
    home: 'Home',
    breadcrumb: 'Breadcrumb',
    homeAria: 'SAV3GROUP, home',
    optional: 'optional',
  },

  anchors: {
    sectors: 'sectors',
    method: 'approach',
    faq: 'faq',
    commercial: 'commercial',
    residential: 'residential',
    industrial: 'industrial',
  },

  nav: {
    services: 'Cleaning',
    sectors: 'Sectors',
    method: 'Our approach',
    painting: 'Painting',
    servicesMenu: 'Services',
    about: 'About',
    careers: 'Careers',
  },

  /**
   * The three service categories. Translation of the client's French text (docs/contenu/services-fr.md),
   * to be reviewed with the client in lot 5. `imageAlt`: describes the card photo (D6).
   */
  categories: [
    {
      key: 'commercial',
      icon: 'building',
      name: 'Commercial and institutional',
      short: 'Commercial',
      heading: 'Our commercial cleaning services',
      intro:
        'SAV3GROUP provides cleaning and floor care services for stores, offices, clinics and other commercial establishments in Ottawa and Gatineau. Whether you need regular maintenance or a one-time restoration, we schedule our work around your hours and the foot traffic in your premises.',
      groups: [
        {
          title: 'Floor care and restoration',
          items: [
            { photo: 'decapage-cirage', imageAlt: 'Two cleaners in a shopping mall concourse: one runs a floor machine, the other spreads finish with a flat mop next to a bucket', title: 'Stripping and waxing', text: 'Removal of old finish layers and application of a new protective finish on compatible flooring, such as vinyl composition tile (VCT).' },
            { photo: 'polissage-lustrage', imageAlt: 'Cleaner pushing a floor burnisher across the glossy floor of a glass-walled lobby', title: 'Polishing and buffing', text: 'Restoring the shine of floors and reducing scuff marks.' },
            { photo: 'lavage-mecanique', imageAlt: 'Cleaner in blue gloves operating a walk-behind floor scrubber in a shopping mall aisle', title: 'Machine floor scrubbing', text: 'Auto-scrubber cleaning of large areas, retail aisles and high-traffic zones.' },
            { photo: 'nettoyage-profondeur-sols', imageAlt: 'Cleaner kneeling to scrub the joint between the tile floor and the baseboard with a compact power brush', title: 'Deep floor cleaning', text: 'Cleaning of edges, corners and hard-to-reach areas where dirt builds up.' },
            { photo: 'tapis-carpettes', imageAlt: 'Cleaner cleaning office carpet with the wand of an extraction machine', title: 'Carpet and rug cleaning', text: 'Vacuuming, spot treatment and deep extraction cleaning, depending on the type of carpet.' },
          ],
        },
        {
          title: 'Regular commercial cleaning',
          items: [
            { photo: 'commerces-bureaux', imageAlt: 'Cleaner wiping a desk with a blue microfibre cloth, a vacuum cleaner behind her', title: 'Stores and offices', text: 'Dusting, vacuuming, floor washing and emptying garbage bins.' },
            { photo: 'toilettes-salles-pause', imageAlt: 'Cleaner wiping the sink counter of a washroom with a microfibre cloth', title: 'Washrooms and break rooms', text: 'Cleaning of sinks, toilets, counters, tables, microwaves and floors, with restocking of hygiene supplies.' },
            { photo: 'entrees-espaces-communs', imageAlt: 'Cleaner squeegeeing a glass entrance door above the entrance mat', title: 'Entrances and common areas', text: 'Cleaning of glass doors, entrance mats, hallways and reception areas.' },
            { photo: 'desinfection-points-contact', imageAlt: 'Cleaner disinfecting the handle of a glass door with a spray bottle and a blue cloth', title: 'Disinfection of touchpoints', text: 'Targeted cleaning of handles, switches, handrails and other frequently touched surfaces.' },
            { photo: 'prepose-de-jour', imageAlt: 'Cleaner mopping a reception lobby next to a wet floor sign and a janitorial cart', title: 'Day porter service', text: 'Checks during business hours, washroom and entrance upkeep, emptying garbage bins and spill response.' },
          ],
        },
        {
          title: 'Specialized cleaning',
          items: [
            { photo: 'apres-construction', imageAlt: 'Masked cleaner vacuuming dust along a wall in an empty space where renovation materials remain', title: 'Post-construction or renovation cleaning', text: 'Dusting of surfaces, cleaning of accessible windows and floor washing before the premises open or are reoccupied.' },
            { photo: 'profondeur-ponctuel', imageAlt: 'Cleaner crouching to scrub the base of a reception counter with a power brush, next to a cart', title: 'One-time deep cleaning', text: 'Restoring spaces that need more thorough care, especially after work, a move or a period of heavy traffic.' },
            /** DRAFT (lot 16, D43), from the client's message of 13/12/2026. Unit of the "120 degrees" to be confirmed. */
            { photo: 'lavage-haute-pression', imageAlt: 'Red SAV3GROUP pressure washer on four wheels, with a stainless steel cylinder and a black engine, standing on a concrete slab in an outdoor yard', title: 'Pressure washing and chewing gum removal', text: 'Pressure washing of garages and patios, and removal of chewing gum stuck to the ground with a 5,000 PSI machine that can reach 120 degrees.' },
          ],
        },
      ],
    },
    {
      key: 'residential',
      icon: 'house',
      name: 'Residential',
      short: 'Residential',
      heading: 'Our residential cleaning services',
      intro:
        'SAV3GROUP provides cleaning services for houses, condos, apartments and short-term rentals in Ottawa, Gatineau and other areas of Ontario and Quebec.',
      groups: [
        {
          title: '',
          items: [
            { photo: 'airbnb-courte-duree', imageAlt: 'Cleaner smoothing a white sheet over a bed with folded towels on it', title: 'Airbnb and short-term rental cleaning', text: 'Turnover cleaning between stays, kitchen and bathroom cleaning, changing the supplied bedding and preparing the unit for the next guests.' },
            { photo: 'avant-location', imageAlt: 'Cleaner wiping the shelves of a cabinet in an empty apartment', title: 'Pre-rental cleaning', text: "Preparing apartments and condos before showings or a new tenant's arrival. The service can include cleaning cabinets, appliances and baseboards." },
            { photo: 'demenagement', imageAlt: 'Cleaner running a flat mop over the floor of an empty room, in front of moving boxes', title: 'Move-in or move-out cleaning', text: 'Cleaning of rooms, closets, bathrooms and floors before moving in or after handing over the keys.' },
            { photo: 'menage-regulier', imageAlt: 'Cleaner vacuuming the rug in a living room', title: 'Regular home cleaning', text: 'Dusting, vacuuming, floor washing and kitchen and bathroom upkeep, at the frequency you choose.' },
            { photo: 'grand-menage', imageAlt: 'Cleaner crouching to clean a baseboard with a brush and a microfibre cloth', title: 'One-time deep cleaning', text: 'Thorough cleaning of surfaces, baseboards and hard-to-reach areas.' },
            { photo: 'lavage-vitres', imageAlt: 'Cleaner washing a large window with a squeegee, a blue bucket at her feet and a garden outside', title: 'Residential window cleaning', text: 'Cleaning of accessible interior and exterior windows, glass doors and frames.' },
            /** DRAFT (lot 16, D43), from the client's message of 13/12/2026. Unit of the "120 degrees" to be confirmed. */
            { photo: 'lavage-haute-pression', imageAlt: 'Red SAV3GROUP pressure washer on four wheels, with a stainless steel cylinder and a black engine, standing on a concrete slab in an outdoor yard', title: 'Pressure washing of garages and patios', text: 'Pressure washing of garages and patios with a 5,000 PSI machine that can reach 120 degrees.' },
          ],
        },
      ],
    },
    {
      key: 'industrial',
      icon: 'warehouse',
      name: 'Industrial',
      short: 'Industrial',
      heading: 'Our industrial cleaning services',
      intro:
        'SAV3GROUP provides cleaning services for warehouses, distribution centres, workshops and industrial facilities in Ottawa, Gatineau and other areas of Ontario and Quebec. We schedule our work around your production hours and the traffic areas of your facility.',
      groups: [
        {
          title: '',
          items: [
            { photo: 'lavage-mecanique-industriel', imageAlt: 'SAV3GROUP cleaner pushing an auto-scrubber down a warehouse aisle between racks loaded with pallets', title: 'Machine floor scrubbing', text: 'Auto-scrubber cleaning of concrete floors, warehouse aisles and traffic areas.' },
            { photo: 'degraissage-sols', imageAlt: 'SAV3GROUP cleaner scrubbing an oil stain on the concrete floor of a mechanical workshop, next to a wet floor sign and a cleaning cart', title: 'Floor degreasing', text: 'Targeted cleaning of oil and grease marks on compatible surfaces.' },
            { photo: 'quais-chargement', imageAlt: 'SAV3GROUP cleaner sweeping the concrete floor in front of three loading dock doors', title: 'Loading dock cleaning', text: 'Sweeping and washing of docks, access points and shipping and receiving areas.' },
            { photo: 'depoussierage-surfaces', imageAlt: 'SAV3GROUP cleaner wiping a metal shelving rack with a blue cloth in a warehouse', title: 'Dusting of accessible surfaces', text: 'Upkeep of shelving, ledges and work surfaces.' },
            { photo: 'espaces-personnel', imageAlt: 'SAV3GROUP cleaner wiping a table in a plant break room, next to the kitchenette and staff lockers', title: 'Staff area upkeep', text: 'Cleaning of offices, locker rooms, washrooms and break rooms.' },
            { photo: 'apres-travaux-industriel', imageAlt: 'SAV3GROUP cleaner vacuuming dust along a wall with a shop vacuum in an empty unit with a concrete floor', title: 'Post-work cleaning', text: 'Removal of dust and work residue from surfaces and floors before the premises are put back into service.' },
          ],
        },
      ],
    },
  ],

  home: {
    title: 'SAV3GROUP | Commercial and Residential Cleaning in Ottawa–Gatineau',
    description: 'Commercial and residential cleaning in Ottawa and Gatineau: offices, retail, clinics, buildings, post-construction cleaning and floor care. Request a free quote.',
    hero: {
      /** DRAFT translation of the FR hero (D33), to be validated by the client before the EN version is published. */
      eyebrow: 'Ottawa · Gatineau · Quebec and Ontario',
      title: 'Spotless spaces, from floors to walls.',
      lead: 'Cleaning and painting: one team, one point of contact, one clear quote.',
      call: 'Call the team',
      trades: {
        painting: 'Houses · Condominiums · Offices and retail',
        cleaning: 'Commercial · Residential · Industrial',
      },
      secondary: 'Explore our cleaning services',
      paintingAlt: 'Painter in white SAV3GROUP overalls and cap rolling blue paint onto a white wall, next to a stepladder, a paint tray and a paint can on a drop cloth',
      cleaningAlt: 'Cleaner in a black SAV3GROUP polo shirt wiping a desk with a blue microfibre cloth, a cleaning cart behind her',
    },
    sectors: {
      eyebrow: 'Sectors',
      title: ['Every environment has', 'its own requirements.'],
      intro: 'We plan our work around the realities of your building and the rhythm of your operations.',
      items: [
        { icon: 'store', label: 'Retail', title: 'Stores and big-box retail', text: 'Floors, entrances, checkouts, washrooms and back rooms.', imageAlt: 'Supermarket with polished concrete floors, checkouts, product aisles and fresh produce displays' },
        { icon: 'briefcase', label: 'Professional', title: 'Offices and administration', text: 'Welcoming workspaces and discreet cleaning, during or outside your business hours.', imageAlt: 'Bright glass-walled corridor in an office building' },
        { icon: 'stethoscope', label: 'Healthcare', title: 'Clinics and services', text: 'Clean reception areas and non-critical surfaces.', imageAlt: 'Clinic reception area with a light wood counter, seating area and large windows' },
        { icon: 'house', label: 'Housing', title: 'Homes and condominiums', text: 'Houses, apartments and building common areas.', imageAlt: 'Residential building lobby with a bench, elevators and a glass wall overlooking greenery' },
        { icon: 'hardHat', label: 'Construction', title: 'Construction and renovation', text: 'End-of-project cleaning and restoration.', imageAlt: 'Empty unit with polished concrete floors after renovation work, with rolls of flooring along the wall' },
        { icon: 'warehouse', label: 'Operations', title: 'Warehouses and multi-use sites', text: 'Scheduled cleaning adapted to operations and safety.', imageAlt: 'Warehouse with loading dock doors and racks stacked with pallets' },
      ],
    },
    method: {
      eyebrow: 'Our approach',
      title: ['Great cleaning', 'starts with great planning.'],
      lead: 'Our approach is built on clear instructions, well-coordinated staff and checks adapted to each site.',
      steps: [
        'Site visit and needs assessment',
        'Custom cleaning plan',
        'Execution and supervision',
        'Inspection and continuous improvement',
      ],
      cta: 'Book an assessment visit',
      imageAlt: 'Bright, tidy meeting room',
      seal: 'Quality, every day',
    },
    /** "Why choose SAV3GROUP?" (D20). To be reviewed in lot 5. */
    whyUs: {
      title: ['Why choose', 'SAV3GROUP?'],
      /** Figure provided by the client (D23): the team's experience. `label` is the full sentence read by screen readers. */
      experience: {
        value: '20+',
        unit: 'years of experience',
        detail: 'for some members of our team',
        label: 'Over 20 years of experience for some members of our team',
      },
      items: [
        { icon: 'sliders', title: 'Personalized service' },
        { icon: 'userCheck', title: 'Direct access to management' },
        { icon: 'heart', title: 'Kindness and care' },
        { icon: 'briefcase', title: 'Expertise and professionalism' },
        { icon: 'clock', title: 'Responsiveness and ongoing support' },
        { icon: 'sprayCan', title: 'Modern equipment' },
        { icon: 'calendar', title: 'Flexibility and adaptability' },
        { icon: 'award', title: 'Established reputation' },
        { icon: 'clipboard', title: 'Staff trained in professional cleaning methods' },
      ],
    },
    /** Logo band (lot 7). To be reviewed in lot 5. */
    partners: {
      title: 'They trust us',
      scrollLabel: 'Partner logos',
      pending: 'References and permission to publish them are to be confirmed before the final launch.',
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      title: ['Have', 'questions?'],
      intro: 'Here are answers to the questions we hear most often before a quote request.',
      items: [
        { q: 'Do you offer both commercial and residential services?', a: 'Yes. We look at the needs of businesses, property managers and homeowners across the Ottawa–Gatineau region.' },
        /** DRAFT (lot 9, D26), to be reviewed in lot 5. */
        {
          q: 'Do you also offer painting?',
          a: 'Yes. We paint houses, apartments, condo common areas, offices and stores, and final cleaning is included.',
          link: { label: 'Discover our painting service', route: 'painting' },
        },
        { q: 'Which areas do you serve?', a: 'Ottawa, Gatineau and their surrounding areas, in Quebec and Ontario. Let us know your city in the quote request.' },
        { q: 'Can I book regular or one-time cleaning?', a: 'Yes. Cleaning can be daily, weekly, monthly or one-time, depending on your needs and confirmed availability.' },
        { q: 'Do you do post-construction cleaning?', a: 'We assess post-construction cleaning projects, including dust, surfaces, accessible glass and floors. The quote sets out the scope of work.' },
        { q: 'Can you clean outside business hours?', a: 'Schedules are planned around the site’s needs, building access and team availability. Contact us so we can look at your request.' },
        { q: 'How do I get a quote?', a: 'Fill out the quote request form with the type of building, approximate size, city and preferred frequency so we can assess your needs.' },
      ],
    },
    careers: {
      eyebrow: 'Join us',
      title: 'Take pride in a job well done?',
      text: 'Visit our careers page and send us your application.',
      cta: 'View careers',
    },
  },

  cta: {
    title: ['Your space deserves', 'service to match.'],
    text: 'Tell us about your building or your home. We will review your request and plan the next steps.',
    perks: ['No-obligation request', 'Assessment tailored to your site', 'Assessment visit available'],
  },

  services: {
    title: 'Commercial, Residential and Industrial Cleaning | SAV3GROUP',
    description: 'Commercial, residential and industrial cleaning in Ottawa and Gatineau: floor care, offices and stores, post-construction cleaning, short-term rentals, moves, warehouses and loading docks.',
    eyebrow: 'Cleaning',
    heading: 'Complete cleaning solutions',
    imageAlt: 'SAV3GROUP “Commercial & Residential Cleaning” van parked in a big-box store parking lot, next to a floor scrubber and a “Wet floor” sign',
    lead: 'Commercial, residential or industrial: every service is adapted to your space, your schedule and your priorities. The exact scope of work is confirmed during the assessment.',
    jumpLabel: 'Cleaning categories',
    quoteFor: 'Request a quote',
  },

  /** "Our approach" page (/en/our-approach/): the home page approach section (home.method) on its own page. To be reviewed in lot 5. */
  methodPage: {
    title: 'Our Approach | Cleaning Services in Ottawa–Gatineau | SAV3GROUP',
    description: 'Our approach: site visit and needs assessment, custom cleaning plan, execution and supervision, inspection and continuous improvement. Ottawa, Gatineau and their surrounding areas.',
  },

  /** Painting page (/en/painting/, lot 9). DRAFT based on the brief, to be approved by the client (D26) and reviewed in lot 5. */
  painting: {
    title: 'Residential and Commercial Painting in Ottawa–Gatineau | SAV3GROUP',
    description: 'Painting for houses, apartments, condo common areas, offices and stores in Ottawa and Gatineau, with final cleaning included. Request a free quote.',
    serviceName: 'Residential and commercial painting in Ottawa–Gatineau',
    serviceType: 'Residential and commercial painting',
    slogan: ['We paint.', 'We clean.', 'You enjoy.'],
    imageAlt: 'Painter in white SAV3GROUP overalls rolling blue paint onto a wall, next to a stepladder, a paint tray and a paint can',
    lead: 'We paint your rooms, units and premises, then clean up the space. You deal with one company from start to finish.',
    seal: {
      lines: ['Painting', '+ final cleaning included'],
      result: 'One single contractor',
    },
    places: {
      title: ['What we paint'],
      intro: 'For homeowners, landlords, property managers and businesses.',
      items: [
        {
          title: 'Houses',
          photo: 'maisons',
          imageAlt: 'Painter rolling green paint onto a living room wall next to a stone fireplace, the sofa covered with a drop cloth',
        },
        {
          title: 'Apartments and units',
          photo: 'logements',
          imageAlt: 'Painter rolling a white wall in a high-rise apartment, with a large window overlooking the city',
        },
        {
          title: 'Condo common areas',
          photo: 'espaces-communs',
          imageAlt: 'Painter repainting the wall next to the elevator in a building lobby, the floor protected by a drop cloth',
        },
        {
          title: 'Offices and stores',
          photo: 'bureaux-commerces',
          imageAlt: 'Painter rolling blue paint onto an office wall, next to the reception desk and a glass-walled meeting room',
        },
        {
          title: 'Turnovers between tenants',
          photo: 'entre-locataires',
          imageAlt: 'Painter repainting a wall white in an empty unit, the floor covered with a drop cloth',
        },
        {
          title: 'After a renovation or a move',
          photo: 'renovation-demenagement',
          imageAlt: 'Painter with a roller in an empty room, wall edges masked with blue tape, a stepladder and a paint bucket on the floor',
        },
      ],
    },
    prep: {
      title: ['Protected while we work,', 'clean when we leave.'],
      text: 'Before painting, we protect what needs protecting. Once the painting is done, the same team handles the final cleaning, so you don’t need to hire anyone else.',
      points: [
        'Floors and furniture protected',
        'Surfaces not being painted masked off',
        'Surface preparation based on their condition, confirmed during the assessment',
        'Final cleaning of the space, included',
      ],
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      title: ['Questions', 'about painting'],
      intro: 'Answers to the most common questions before requesting a painting quote.',
      items: [
        { q: 'Is cleaning included after the painting work?', a: 'Yes. Final cleaning is part of our painting work: the same team paints, then cleans the space.' },
        { q: 'What types of spaces do you paint?', a: 'Houses, apartments and units, condo common areas, offices and stores.' },
        { q: 'Do you work between tenants or after a move?', a: 'Yes. We handle unit turnovers between tenants, as well as painting after a renovation or a move. Let us know about any constraints in your quote request.' },
        { q: 'How do you protect the space during the work?', a: 'Floors and furniture are protected and surfaces that are not being painted are masked off before the work begins. The preparation needed is confirmed during the assessment.' },
        { q: 'How do I get a painting quote?', a: 'Choose “Painting” in the quote form and tell us the type of space, whether it is interior or exterior, and the approximate area or number of rooms. You can then send us photos by email.' },
      ],
    },
  },

  forms: {
    required: 'Fields marked with an asterisk (*) are required.',
    next: 'Continue',
    back: 'Back',
    sending: 'Sending…',
    stepOf: 'Step {n} of {total}',
    errors: {
      required: 'This field is required.',
      choice: 'Please choose an option.',
      email: 'Enter a valid email address, for example name@example.com.',
      phone: 'Enter a valid phone number, including the area code.',
      consent: 'Your consent is needed to process your request.',
      summary: 'Some fields need your attention.',
      submit: 'Your message could not be sent. Check your connection and try again in a moment.',
      local: 'Local preview (astro dev): the form is valid, but nothing is sent. To test sending, use “npm run dev:worker” (see the README).',
      failed: 'Your request could not be sent. Please try again in a moment, or reach us directly at {phone} or {email}.',
    },
    fields: {
      name: 'Full name',
      company: 'Company',
      email: 'Email address',
      phone: 'Phone',
      city: 'City',
      message: 'Message',
    },
    placeholders: {
      name: 'First and last name',
      company: 'Company name',
      email: 'name@example.com',
      phone: '613 555-0123',
    },
    consent: 'I agree that SAV3GROUP may use this information to respond to my request, in accordance with the',
    consentLink: 'privacy policy',
    newTab: '(opens in a new tab)',
    privacyNote: 'Your information is used only to process your request.',
    backToForm: 'Back to the form',
  },

  quote: {
    title: 'Request a Free Quote | SAV3GROUP',
    description: 'Request a no-obligation quote for cleaning your office, store, building or home in Ottawa and Gatineau.',
    eyebrow: 'Quote request',
    heading: 'Tell us about your project',
    lead: 'A few details are all we need to plan the next steps: your space, your needs and how to reach you. No obligation.',
    processTitle: 'How it works',
    process: [
      { title: 'You describe your needs', text: 'The form only takes a few minutes.' },
      { title: 'We review your request', text: 'Depending on the site, we may contact you to clarify a few details.' },
      { title: 'Assessment visit if needed', text: 'For commercial sites or specific projects, a visit lets us assess surfaces and access.' },
      { title: 'You receive a proposal', text: 'The quote sets out the scope of work, frequency and terms.' },
    ],
    callUs: 'Prefer to talk?',
    formTitle: 'Request a quote',
    steps: ['Your space', 'The details', 'Your contact info'],
    fields: {
      type: 'Type of space',
      service: 'Service needed',
      city: 'City',
      area: 'Approximate size',
      areaHint: 'In square feet or square metres, if you know it.',
      frequency: 'Preferred frequency',
      visit: 'Assessment visit',
      details: 'Project details',
      detailsHint: 'Approximate address, areas to clean, schedules, special requirements…',
      contactPref: 'How would you like us to reach you?',
    },
    choose: 'Choose an option',
    areaPlaceholder: 'e.g. 8,000 sq ft or 120 m²',
    types: [
      { value: 'Commercial', label: 'Commercial', icon: 'building' },
      { value: 'Résidentiel', label: 'Residential', icon: 'house' },
      { value: 'Industriel', label: 'Industrial', icon: 'warehouse' },
      { value: 'Immeuble / copropriété', label: 'Building or condo', icon: 'buildings' },
      { value: 'Construction / rénovation', label: 'Construction or renovation', icon: 'hardHat' },
      { value: 'Autre', label: 'Other', icon: 'more' },
    ],
    services: [
      { value: 'Entretien commercial régulier', label: 'Regular commercial cleaning' },
      { value: 'Entretien résidentiel', label: 'Residential cleaning' },
      { value: 'Nettoyage après construction', label: 'Post-construction cleaning' },
      { value: 'Entretien des planchers', label: 'Floor care' },
      { value: 'Nettoyage des tapis', label: 'Carpet cleaning' },
      { value: 'Vitres accessibles', label: 'Accessible windows' },
      { value: 'Grand ménage', label: 'Deep cleaning' },
      { value: 'Préposé de jour', label: 'Day porter' },
      { value: 'Lavage à haute pression', label: 'Pressure washing' },
      { value: 'Peinture', label: 'Painting' },
      { value: 'Autre service', label: 'Other service' },
    ],
    painting: {
      trigger: 'Peinture',
      legend: 'Your painting project',
      noJsHint: 'Fill in only if you chose “Painting”.',
      zone: 'Interior or exterior?',
      zones: [
        { value: 'Intérieur', label: 'Interior' },
        { value: 'Extérieur', label: 'Exterior' },
      ],
      place: 'Type of space',
      places: [
        { value: 'Maison', label: 'House' },
        { value: 'Logement', label: 'Apartment or unit' },
        { value: 'Commercial', label: 'Commercial' },
      ],
      size: 'Approximate area or number of rooms',
      sizePlaceholder: 'e.g. 3 rooms or 1,200 sq ft',
      photosNote: 'Photos of the space help us prepare your quote: you can send them to {email} after submitting your request.',
    },
    cities: [
      { value: 'Ottawa', label: 'Ottawa' },
      { value: 'Gatineau', label: 'Gatineau' },
      { value: 'Autre municipalité proche', label: 'Another nearby municipality' },
    ],
    frequencies: [
      { value: 'À déterminer', label: 'To be determined' },
      { value: 'Quotidienne', label: 'Daily' },
      { value: 'Plusieurs fois par semaine', label: 'Several times a week' },
      { value: 'Hebdomadaire', label: 'Weekly' },
      { value: 'Mensuelle', label: 'Monthly' },
      { value: 'Une seule intervention', label: 'One-time' },
    ],
    visits: [
      { value: 'À discuter', label: 'To be discussed' },
      { value: 'Oui, je souhaite une visite', label: 'Yes, I would like a visit' },
      { value: 'Pas nécessaire pour le moment', label: 'Not needed for now' },
    ],
    contactPrefs: [
      { value: 'Indifférent', label: 'No preference' },
      { value: 'Courriel', label: 'By email' },
      { value: 'Téléphone', label: 'By phone' },
    ],
    submit: 'Send my request',
  },

  /** About page (/en/about/, D24). Draft translation, to be reviewed in lot 5. Empty `role`: not provided yet. */
  about: {
    title: 'About SAV3GROUP | Cleaning Services in Ottawa–Gatineau',
    description: 'SAV3GROUP, a commercial, residential and industrial cleaning company serving Ottawa, Gatineau and their surrounding areas: our goal and our team.',
    eyebrow: 'About',
    heading: 'Who we are',
    lead: 'A cleaning services company that puts reliability, coordination and quality first in every job.',
    goal: {
      title: 'Our goal',
      text: 'Whether you manage a store, offices, a building, a job site or a home, our goal is simple: to build a cleaning program that is clear, tailored and sustainable.',
    },
    team: {
      title: 'Our team',
      members: [
        { photo: 'director', name: 'Sadi Mohamed Akram', role: 'Director of Operations', imageAlt: 'Portrait of Sadi Mohamed Akram, smiling, in a dark suit, white shirt and black tie, with a SAV3 pin on the lapel' },
        { photo: 'edilbertoJimenez', name: 'Edilberto Jimenez', role: 'Director of Administration', imageAlt: 'Portrait of Edilberto Jimenez, with grey hair and black glasses, in a dark suit, white shirt and navy tie, with a SAV3 pin on the lapel' },
        { photo: 'mameAlassaneLayeDiop', name: 'Mame Alassane Laye Diop', role: 'Team Lead', imageAlt: 'Portrait of Mame Alassane Laye Diop in a black button-up shirt with the SAV3 GROUP logo embroidered on the chest' },
        { photo: 'louineMarckRolens', name: 'Louiné Marck Rolens', role: '', imageAlt: 'Louiné Marck Rolens, smiling, in a black SAV3GROUP polo and disposable gloves, behind a cleaning cart with a mop, spray bottles and paper towels' },
        { photo: 'saidZouak', name: 'Said Zouak', role: '', imageAlt: 'Said Zouak, bearded and wearing glasses, in a black SAV3GROUP polo, hands clasped in front' },
        { photo: 'abigailBercy', name: 'Abigail Bercy', role: '', imageAlt: 'Abigail Bercy, smiling, wearing glasses and a black SAV3GROUP polo, one hand on a cleaning cart stocked with blue and yellow cloths and spray bottles' },
        { photo: 'birameNdiaye', name: "Birame N'diaye", role: '', imageAlt: "Birame N'diaye in a black polo and blue SAV3 cap, wearing disposable gloves, behind a turquoise cleaning machine" },
        { photo: 'akramAmezile', name: 'Akram Amezile', role: '', imageAlt: 'Akram Amezile in a black SAV3GROUP polo, grey pants and disposable gloves, standing facing the camera' },
        { photo: 'brel', name: 'Brel', role: '', imageAlt: 'Brel in a black SAV3 polo and black SAV3 beanie, hands resting on a turquoise floor scrubber' },
        { photo: 'oliva', name: 'Oliva', role: '', imageAlt: 'Oliva, smiling, in a black SAV3 polo, hands resting on a turquoise floor scrubber' },
      ],
    },
  },

  careers: {
    title: 'Cleaning Jobs in Ottawa–Gatineau | Careers at SAV3GROUP',
    description: 'Send a general application to SAV3GROUP for commercial and residential cleaning work in Ottawa and Gatineau.',
    eyebrow: 'Careers',
    heading: 'Work with SAV3GROUP',
    lead: 'Take pride in a job well done? Send us a general application for our commercial and residential cleaning operations in the Ottawa–Gatineau region.',
    formTitle: 'Send an application',
    fields: {
      experience: 'Cleaning experience',
      availability: 'Availability',
      availabilityHint: 'Check all that apply.',
      message: 'About you and your experience',
      messageHint: 'Tell us briefly about your background and availability.',
    },
    cities: [
      { value: 'Ottawa', label: 'Ottawa' },
      { value: 'Gatineau', label: 'Gatineau' },
      { value: 'Autre', label: 'Other' },
    ],
    experiences: [
      { value: 'Débutant', label: 'No experience yet' },
      { value: "Moins d'un an", label: 'Less than a year' },
      { value: '1 à 3 ans', label: '1 to 3 years' },
      { value: 'Plus de 3 ans', label: 'More than 3 years' },
    ],
    availabilities: [
      { value: 'Jours', label: 'Days' },
      { value: 'Soirs', label: 'Evenings' },
      { value: 'Nuits', label: 'Nights' },
      { value: 'Fins de semaine', label: 'Weekends' },
    ],
    consent: 'I agree that my information may be used to review my application, in accordance with the',
    cvNote: 'To send a résumé, our team will let you know the appropriate procedure after receiving your application.',
    submit: 'Send my application',
  },

  privacy: {
    title: 'Privacy Policy | SAV3GROUP',
    description: 'How SAV3GROUP collects, uses and protects the information submitted through this website’s forms.',
    eyebrow: 'Your information',
    heading: 'Privacy policy',
    lead: 'Information about the personal information submitted through the forms on this website.',
    updated: 'Last updated:',
    draftNotice: 'Draft document: SAV3GROUP must confirm the person responsible for the protection of personal information, their contact details, the service providers used, retention periods and the applicable policy. This text is a starting point, not finalized legal advice.',
    sections: [
      { title: 'Information we collect', body: ['When you fill out a quote request or application form, we collect the information you choose to provide: name, phone number, email, city, building information, services needed, availability or work experience.'] },
      { title: 'How we use it', body: ['We use this information to process your request, prepare a quote, contact you or review an application. We do not add you to any marketing list.'] },
      { title: 'Hosting and forms', body: ['This website is hosted by Cloudflare. The information entered in our forms is sent by email to our team through Cloudflare’s email sending service. This data may be hosted or processed outside Québec and Canada, including in the United States.'] },
      { title: 'Customer reviews', body: ['The reviews shown on the home page were sent to us by clients who agreed to their publication. Only their first name, last initial, city (optional), the service concerned, the rating, the comment and the month of the review are published. A client can ask for their review to be removed by writing to the person in charge listed below.'] },
      { title: 'Cookies and third-party tools', body: ['In its current version, this website uses no analytics or advertising cookies and loads no external resources: fonts, images and scripts are all served from the website itself.'] },
      { title: 'Access and safeguards', body: ['Information is accessible only to authorized people who need it to respond to your request. Appropriate safeguards are applied by the company and its service providers.'] },
      { title: 'Retention and your rights', body: ['Information is kept for the periods set by the company and applicable requirements. You may request access to, correction of or deletion of your information by contacting the person responsible listed below.'] },
      { title: 'Changes', body: ['This policy may be updated to reflect the company’s practices and applicable regulations. The date of the last update appears at the top of this page.'] },
    ],
    officerTitle: 'Person responsible',
    officerIntro: 'For any question about your personal information, or to request access to, correction or deletion of your information, write to:',
    officerRole: 'Person in charge of the protection of personal information',
    officerPending: 'Contact details for the person responsible for the protection of personal information will be published before the website launches.',
  },


  /** Customer reviews section (D40). */
  reviews: {
    eyebrow: "Customer reviews",
    title1: "What our clients",
    title2: "say about us",
    lead: 'Reviews from clients who hired us for cleaning or painting, published with their permission.',
    wallLabel: "From our clients",
    summary: "Average rating {note} out of 5 · {total} reviews",
    viewportLabel: "Client reviews, horizontal scrolling",
    navLabel: "Browse reviews",
    prev: "Previous review",
    next: "Next review",
    countSrPrefix: "Review",
    countSrOf: "of",
    ratingSr: "Rating: {n} out of 5",
    score: "{n}/5",
    readMore: 'Read more',
    readLess: 'Show less',
    services: { commercial: "Commercial cleaning", residentiel: "Residential cleaning", industriel: "Industrial cleaning", peinture: "Painting" },
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  },

  thanks: {
    title: 'Thank You — Request Sent | SAV3GROUP',
    description: 'Your request has been sent to SAV3GROUP.',
    eyebrow: 'Message sent',
    heading: 'Thank you, your request has been sent.',
    text: 'Our team will review your message and get back to you using the contact information you provided.',
    secondary: 'Explore our cleaning services',
  },

  notFound: {
    title: 'Page Not Found | SAV3GROUP',
    description: 'The page you requested does not exist or has been moved.',
    eyebrow: 'Error 404',
    heading: 'Page not found.',
    text: 'The page you requested does not exist or has been moved. You can go back to the home page or send us a quote request.',
  },

  footer: {
    tagline: 'Commercial and residential cleaning in Ottawa, Gatineau and their surrounding areas.',
    servicesTitle: 'Services',
    companyTitle: 'Company',
    regionTitle: 'Service area',
    region: 'Ottawa, Gatineau and their surrounding areas',
    regionNote: 'Quebec and Ontario',
    contact: 'Contact us',
    rights: 'All rights reserved.',
    privacy: 'Privacy',
    backToTop: 'Back to top',
  },
};
