# TASKS — Refonte site SAV3 Group

Backlog du projet. Chaque lot se lance dans Claude Code avec sa commande (`/lot-1`, `/lot-2`, …).
Règles communes : lire `CLAUDE.md` + ce fichier + `docs/decisions.md` avant de commencer,
proposer un plan et attendre l'accord, ne jamais commiter, mettre à jour ce fichier à la fin.

Statuts : `[ ]` à faire · `[~]` en cours · `[x]` fait · `[!]` bloqué (voir décisions)

---

## Lot 0 — Audit et préparation  `[x]`
- [x] Audit de la stack (Astro 7 statique, Netlify, astro:assets + sharp)
- [x] Inventaire des images et mesure du poids servi
- [x] Captures desktop/mobile du build de production
- [x] Création de `CLAUDE.md`
- [x] Installation des skills dans `.claude/skills/`

## Lot 1 — Hero et images  `[x]`  → `/lot-1` (reste en attente du client : D2, D3)
Dépend de : rien · Décisions liées : D2, D3, D9, D10, D11
- [x] Remplacer la source PNG du hero par un JPEG (qualité 85, 1536×1024, 146 Ko). Plus gros fichier servi : 148 Ko (avant : PNG jusqu'à 2,09 Mo)
- [x] Corriger `sizes`/`widths` du hero et de la section Méthode. `sizes` = largeur réelle de la photo recadrée (calcul en commentaire dans chaque composant). Densité à 1440 px 2x : hero 1,35 → 1,62 (limite de la source), Méthode 0,9 → 2,03
- [x] Évaluer la limite de résolution de la source : oui, elle limite le Retina en version bureau (1,62x). Options présentées avec captures, choix en attente (D9)
- [x] Appliquer l'option D9 : cadre carré (1:1) en version bureau, avec la source actuelle nette à 2,02x en Retina. `sizes` recalculé
- [x] Retirer `decoding="async"` de l'image LCP (`decoding="auto"`, car Astro ajoute `async` par défaut)
- [x] Texte alternatif FR/EN appliqué (D10)
- [x] La carte « Notre engagement » ne masque plus la main ni le chiffon : elle déborde sous le cadre (D11)
- [!] Supprimer `nettoyage-fenetre.jpg` : bloqué tant que D3 n'est pas tranchée (le fichier n'est plus référencé)
- [x] Vérifier : `check` et `build` OK, LCP = image du hero (version bureau FR/EN, mobile EN), 0 erreur console, 0 débordement, captures avant/après. En mobile FR, le LCP est le paragraphe d'introduction : l'image n'apparaît qu'en bas du 1er écran (D11)

## Lot 2 — Section services  `[x]`  → `/lot-2` (reste en attente du client : D12, D13, D14)
Dépend de : Lot 1 · Décisions liées : D6, D7, D12, D13, D14
- [x] Renommer les 3 catégories : Commercial et institutionnel / Résidentiel / Industriel (clé `specialized` → `industrial`, ancre `#specialise` → `#industriel`, icône entrepôt)
- [x] Cartes en mosaïque (commercial en grand à gauche, résidentiel et industriel empilés à droite), photo en fond via `<Picture>` + dégradé marine porté par le bloc de texte (opaque à ≥ 82 % sous le texte, quelle que soit la photo). Toute la carte est cliquable, focus or à l'extérieur
- [x] Photos des cartes (D6, fournies par le client le 23/11/2026) : `service-commercial.jpg` (hall de bureaux), `service-residentiel.jpg` (cuisine),
      `service-industriel.jpg` (entrepôt), converties de PNG en JPEG qualité 88, branchées dans `src/config/service-photos.ts`.
      Les fichiers « commercial » et « industriel » reçus étaient inversés : chaque photo est remise à sa place. Point de cadrage par carte
      (`.svc__img--<clé>`, personne à droite). `sizes` calculé avec le recadrage `object-fit: cover` (largeur = max(largeur de la carte, hauteur × ratio))
- [x] Retirer la numérotation 01/02/03 (cartes de l'accueil et sur-titre « 0N / … » de /services/)
- [x] Intégrer les textes de `docs/contenu/services-fr.md` dans `fr.ts` (fond inchangé). Retirés car non fournis par le client : résumés, points et étiquettes des anciennes cartes, 18 anciennes prestations, encadrés « Bon à savoir » (D13)
- [x] D7 décidée : une seule page /services/ avec ancres
- [x] Sur-titre en majuscules retiré de la section services de l'accueil (`eyebrow` devenu facultatif dans `SectionHeading`)
- [x] Vérifier : `check` et `build` OK, 0 erreur console, captures 1440/390 px, contraste mesuré au pixel ≥ 8,5:1 (photos de test) et ≥ 8,8:1 (emplacements neutres), `loading="lazy"` + `decoding="async"` + `width`/`height` sur les photos (testé avec des photos temporaires, retirées ensuite). Seul débordement : l'en-tête, antérieur (voir lot 6)
- [x] `imageAlt` FR/EN décrivant chaque photo ; captures 1440/390 px ; contraste mesuré sur les vraies photos : 8,8:1 au minimum ;
      AVIF servi : 10 à 41 Ko (bureau), 24 à 72 Ko (mobile 2x) ; repli JPEG ≤ 308 Ko (navigateurs sans AVIF ni WebP seulement)

- [ ] Photos des 6 prestations Industriel (lavage mécanique, dégraissage, quais de chargement, dépoussiérage, espaces du personnel, après travaux) : à fournir par le client (D21)
- [ ] Supprimer les dossiers PNG d'origine dans `src/assets/photos/` (Commercial et institutionnel, industriel, nettoyage spécialisé, Résidentiel), remplacés par `src/assets/photos/services/` (D21)

## Lot 3 — Contenu et référencement local  `[!]`  → `/lot-3`
Dépend de : Lot 2 · Bloqué par : D1 (nom), D5 (coordonnées)
- [x] Téléphone (+1 (647) 914-0426) et courriel (info@sav3group.com) dans `site.ts` (D5, 24/11/2026) : en-tête dès 1440 px, menu mobile, bandeau d'appel à l'action, page Soumission, pied de page, JSON-LD. Aucun débordement de 360 à 1440 px
- [ ] Adresse dans `site.ts` : à fournir par le client (D5)
- [x] Harmoniser le nom de l'entreprise partout (D1 : SAV3GROUP, fait le 23/11/2026)
- [x] Zone desservie « Ottawa, Gatineau et leurs régions environnantes · Québec et Ontario » (D15) : pied de page, FAQ, manifeste, `areaServed` du JSON-LD
- [x] Images Open Graph FR/EN refaites (1200×630, 74 et 61 Ko) : logo SAV3GROUP, « commercial, résidentiel et industriel », nouvelle zone desservie. Texte alternatif `ogImageAlt` mis à jour
- [x] `public/en/404.html` supprimé (vestige de l'ancien site HTML, ancien nom). La page 404 EN est `/en/404/`
- [ ] Données structurées `LocalBusiness` / `CleaningService` (NAP, zones desservies : Ottawa, Gatineau)
- [ ] Liens `tel:` cliquables (header mobile, footer, page soumission)
- [ ] Meta title/description par page, Open Graph
- [ ] Audit avec le skill `seo-local`

## Lot 4 — Conformité  `[!]`  → `/lot-4`
Dépend de : Lot 3 · Bloqué par : D8 (statistiques)
- [ ] Finaliser la politique de confidentialité (Loi 25 : responsable des renseignements personnels, finalités, droits, contact)
- [ ] Formulaire de soumission : mention de consentement + lien vers la politique
- [ ] Bandeau cookies **uniquement si D8 = oui** (statistiques ajoutées)
- [x] Retirer les références non approuvées (D4) : rien à retirer, S&I Cleaning et United sont approuvées (23/11/2026)
- [ ] Formulaire de soumission : il n'y a pas d'option « Industriel » dans le type de bâtiment ni dans les services (signalé au lot 2, rien n'a été modifié)

## Lot 5 — Version anglaise  `[!]`  → `/lot-5`
Dépend de : Lots 1 à 4 · Bloqué par : textes EN validés
- [ ] Traduire/synchroniser toutes les pages EN avec la version FR finale
- [ ] Faire relire la traduction EN des services (`categories` dans `en.ts`, ajoutée au lot 2 pour garder la même structure que fr.ts)
- [ ] Vérifier `hreflang`, sélecteur de langue, URLs

## Lot 7 — Bandeau défilant des logos collaborateurs  `[x]`  → `/lot-7`
Dépend de : Lot 2 · Décisions liées : D4, D16, D17 (toutes décidées le 23/11/2026)
Titre : « Ils nous font confiance » (EN : « They trust us », à relire au lot 5), sans phrase d'introduction. Les 5 logos sont autorisés.
- [x] Sources renommées en slugs (`gdi.png`, `modern.png`, `si-cleaning.png`, `united-services-group.png`, `la-trappe-a-fromage.png`),
      rognées à la limite du dessin (alpha > 8, marge 2 px) et limitées à 800 × 400 px. PNG conservé (transparence). Sources : 46 à 169 Ko (avant : 130 Ko à 1,6 Mo)
- [x] `src/config/partner-logos.ts` : import + nom de chaque entreprise, ordre d'affichage. Texte alternatif = nom de l'entreprise
- [x] `src/components/home/PartnerLogos.astro` : `<Picture>` AVIF/WebP + repli PNG, densités 1x/2x, `loading="lazy"`, `decoding="async"`, `width`/`height` fixés
- [x] Taille optique équilibrée par la surface (6 800 px², hauteur max 72 px, largeur max 184 px) : GDI 184×35, MODERN 183×37, S&I 170×40, United 111×61, La Trappe 59×72
- [x] Défilement horizontal natif (`overflow-x: auto`, barre masquée), avance automatique à 35 px/s par `src/scripts/partners.ts`, boucle sans saut
      (liste rendue 4 fois : 1 réelle + 3 copies `aria-hidden="true"`, `alt=""`), fondu des bords par `mask-image`
- [x] Défilement à la main (demande du client, 23/11/2026) : doigt, pavé tactile, souris (cliquer-glisser), clavier (Tab sur la zone `role="group"`
      « Logos de nos collaborateurs », puis ← →). La molette verticale et le glisser vertical au doigt font toujours défiler la page
- [x] Arrêt de l'avance automatique au survol, au focus clavier et pendant un geste ; reprise 2 s après.
      Petit bouton rond Pause/Lecture (36 px, icône seule, sous le bord droit du bandeau) pour un arrêt durable : WCAG 2.2.2 respecté (D18).
      Le défilement à la main reste possible à l'arrêt. Libellé lu et infobulle : « Mettre en pause / Reprendre le défilement des logos ».
      Amélioration progressive : grille statique centrée par défaut (sans JavaScript ou avec `prefers-reduced-motion: reduce`). Aucun script ni style en ligne (CSP)
- [x] Chargement : aucun logo demandé en haut de page ; à l'approche du bandeau (400 px), les images passent en chargement immédiat pour ne jamais défiler vides. L'avance s'arrête quand le bandeau est hors écran
- [x] Emplacement : section propre, après « Expérience terrain », avant « À propos ». Le panneau « Collaborations mentionnées » d'`Experience.astro` est retiré (ses textes aussi) ; `partnersApproved` passé à `true`, `showPartners` respecté
- [x] Textes FR/EN dans `home.partners` (structure identique)
- [x] Vérifier : `check` et `build` OK, captures 1440/390 px (défilement et `reduced-motion`), défilement testé à la souris, au pavé tactile, au clavier et au doigt
      (événements tactiles réels), boucle dans les deux sens, survol, 0 erreur console,
      bandeau sans débordement de 360 à 1440 px (le seul débordement restant est celui de l'en-tête, antérieur, voir lot 6).
      Poids servi (AVIF) : 2,2 à 6,6 Ko par logo ; WebP ≤ 13,3 Ko ; repli PNG 2x jusqu'à 33 Ko (navigateurs sans AVIF ni WebP seulement)

## Lot 8 — Page À propos  `[x]`  (reste en attente du client : D25)
Dépend de : rien · Décisions liées : D22, D23, D24, D25
- [x] Route `about` : `/a-propos/` et `/en/about/` (`routes.ts`, `pages/a-propos.astro`, `pages/en/about.astro`, vue `views/AboutPage.astro`). Sitemap, hreflang et fil d'Ariane JSON-LD automatiques
- [x] Lien « À propos » dans le menu (entre « Notre méthode » et « Carrières ») et dans le pied de page (colonne Entreprise). Menu en ligne toujours sans débordement à 1200 px
- [x] Sections : en-tête (« Qui sommes-nous ? »), « Notre objectif » + chiffre « +20 ans d'expérience » (D23, repris de `home.whyUs.experience`), grille « Notre équipe », bandeau d'appel à l'action
- [x] Grille de l'équipe en mosaïque sur fond marine : directeur en 2 × 2 avec nom et poste, 5 portraits avec leur nom, tuile or « Vous aimez le travail bien fait ? » vers /carrieres/ (3 colonnes en version bureau). 4 colonnes dès 48em, 2 en mobile, grille pleine dans les deux cas. Photo de terrain (préposée qui essuie un bureau) retirée à la demande du client (24/11/2026)
- [x] Photos : 6 PNG de `src/assets/photos/Employes/` convertis en JPEG qualité 88 (68 à 123 Ko) dans `src/assets/photos/equipe/`, reliés dans `src/config/team.ts`. `<Picture>` AVIF/WebP, `loading="lazy"`, `decoding="async"`, `width`/`height`, `sizes` calculés. `imageAlt` FR/EN pour chaque photo
- [x] Textes dans `about` (fr.ts/en.ts, même structure). EN à relire au lot 5
- [x] Coordonnées du directeur des opérations (téléphone, courriel) sous son portrait, dans `site.teamContacts` (24/11/2026)
- [x] Vérifier : `check` et `build` OK, captures 1440/390 px FR et EN, 0 débordement de 360 à 1440 px, 0 erreur console, focus clavier visible sur la tuile Carrières
- [x] Noms des 5 autres membres (fournis par le client dans les noms des PNG, 24/11/2026) : Louiné Marck Rolens, Said Zouak, Abigail Bercy, Birame N'diaye, Akram Amezile. JPEG renommés d'après chaque personne, nom affiché sous chaque portrait, `imageAlt` FR/EN mis à jour
- [ ] Postes des 5 autres membres (`role` vide dans `about.team.members`) et orthographe exacte des noms à confirmer (D25)
- [ ] Supprimer `src/assets/photos/Employes/` (PNG d'origine non publiés, remplacés par `src/assets/photos/equipe/`)

## Lot 6 — Vérification finale et mise en ligne  `[ ]`  → `/lot-6`
Dépend de : tous les lots
- [ ] Corriger le débordement horizontal de l'en-tête (`.site-header__actions`) : +13 px à 360 px, +20 px à 1024 px. Constaté au lot 1, antérieur au lot 1 (en-tête non modifié)
- [ ] Build de production, aucune erreur console
- [ ] Lighthouse mobile (objectif ≥ 90 en performance, accessibilité, SEO)
- [ ] Parcours complet : accueil → service → soumission → merci (Netlify Forms)
- [ ] Captures finales FR/EN, desktop/mobile
- [ ] Checklist avant publication (voir `docs/decisions.md`)
