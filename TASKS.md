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

- [x] Photos des 6 prestations Industriel (lavage mécanique, dégraissage, quais de chargement, dépoussiérage, espaces du personnel, après travaux) : fournies le 29/11/2026, branchées dans `src/config/service-photos.ts` (D21)
- [x] Supprimer les dossiers PNG d'origine dans `src/assets/photos/` (Commercial et institutionnel, industriel, nettoyage spécialisé, Résidentiel), remplacés par `src/assets/photos/services/` (D21)

## Lot 3 — Contenu et référencement local  `[!]`  → `/lot-3`
Dépend de : Lot 2 · Bloqué par : D1 (nom), D5 (coordonnées)
- [x] Téléphone (+1 (647) 914-0426) et courriel (info@sav3group.com) dans `site.ts` (D5, 24/11/2026) : en-tête dès 1440 px, menu mobile, bandeau d'appel à l'action, page Soumission, pied de page, JSON-LD. Aucun débordement de 360 à 1440 px
- [ ] Adresse dans `site.ts` : à fournir par le client (D5)
- [x] Harmoniser le nom de l'entreprise partout (D1 : SAV3GROUP, fait le 23/11/2026)
- [x] Zone desservie « Ottawa, Gatineau et leurs régions environnantes · Québec et Ontario » (D15) : pied de page, FAQ, manifeste, `areaServed` du JSON-LD
- [x] Images Open Graph FR/EN refaites (1200×630, 74 et 61 Ko) : logo SAV3GROUP, « commercial, résidentiel et industriel », nouvelle zone desservie. Texte alternatif `ogImageAlt` mis à jour
- [x] `public/en/404.html` supprimé (vestige de l'ancien site HTML, ancien nom). La page 404 EN est `/en/404/`
- [x] Données structurées `CleaningService` + `HousePainter` (nom, téléphone, courriel, zones desservies, catalogue), `Service`, `FAQPage`, `BreadcrumbList`, `WebSite` : 24 blocs JSON-LD valides (vérifié le 29/11/2026). L'adresse s'ajoutera d'elle-même une fois fournie (D5)
- [x] Liens `tel:` cliquables (en-tête, menu mobile, hero, bandeau d'appel à l'action, soumission, À propos, pied de page) via `telHref`
- [x] Title, description, canonical, hreflang et Open Graph par page (aucun title en double). Descriptions de plus de 160 caractères (accueil 199, Entretien ménager 217, Notre méthode 196, Peinture 173, À propos 163) : à raccourcir avec l'accord du client
- [x] Google Search Console : balise de validation (`site.googleSiteVerification`, propriété `https://sav3group.com/`, 29/11/2026). Google affichait encore l'ancien titre « SAV3 Corporation Ottawa Ltd » (copie de l'ancien site) : soumettre le sitemap et demander l'indexation des pages principales
- [~] Audit SEO du site fait le 29/11/2026 (liens internes, H1, JSON-LD, images, Lighthouse SEO 100). Reste l'audit `seo-local` complet (profil d'entreprise Google, annuaires), une fois l'adresse (D5) et le profil Google disponibles

## Lot 4 — Conformité  `[~]`  → `/lot-4`
Dépend de : Lot 3 · Bloqué par : D8 (statistiques)
- [x] Finaliser la politique de confidentialité (01/12/2026) : encadré « Document provisoire » retiré, `privacy.finalized: true` (page indexable, ajoutée au sitemap), personne responsable publiée par son titre « Responsable de la protection des renseignements personnels » + info@sav3group.com, sans nom (`site.privacy.officer`, textes `officerIntro`/`officerRole`), date au 01/12/2026. Durées de conservation : texte général conservé
- [ ] Formulaire de soumission : mention de consentement + lien vers la politique
- [ ] Bandeau cookies **uniquement si D8 = oui** (statistiques ajoutées)
- [x] Retirer les références non approuvées (D4) : rien à retirer, S&I Cleaning et United sont approuvées (23/11/2026)
- [x] Formulaire de soumission : carte « Industriel » (icône entrepôt) ajoutée au type d'espace, après « Résidentiel » (01/12/2026) ; 6 cartes, grille pleine. Pas de service « industriel » dans la liste : les prestations sont détaillées sur /entretien-menager/ (choix du client). Envoi vérifié (courriel : « Type d'espace : Industriel »)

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
- [x] Postes et noms : le client juge l'affichage actuel suffisant (D25, 01/12/2026)
- [x] Supprimer `src/assets/photos/Employes/` (PNG d'origine non publiés, remplacés par `src/assets/photos/equipe/`)

## Lot 9 — Service de peinture  `[x]`  (reste en attente du client : D26, D27 ; bloquant avant mise en ligne : D29)
Décisions liées : D26, D27, D28, D29
- [x] Page unique `/peinture/` (EN `/en/painting/`) : vue `src/views/PaintingPage.astro` + 2 routes. Hero (H1 « Peinture résidentielle et commerciale à Ottawa–Gatineau »,
      bandeau « Peinture + Nettoyage final inclus · Un seul intervenant »), « Ce que nous peignons » (6 lieux), préparation et protection,
      méthode (composant `Method` rendu paramétrable), galerie « Réalisations » (6 emplacements « Photo à venir », `src/config/painting-gallery.ts`),
      FAQ peinture (5 questions, composant `Faq` rendu paramétrable), bandeau d'appel à l'action
- [x] SEO : title, description, canonical, hreflang, Open Graph (image du site), JSON-LD `Service` (fournisseur `#organization`), `FAQPage`, `BreadcrumbList` ; page ajoutée au sitemap
- [x] Menu (bureau et mobile) et pied de page : lien « Peinture » / « Painting ». Les 6 liens tiennent sur une ligne dès 1200 px
- [x] Accueil : carte « Peinture » en bandeau pleine largeur sous la mosaïque (sans photo pour l'instant, D27) ; question « Faites-vous aussi la peinture ? » avec lien vers /peinture/ (JSON-LD FAQPage à jour)
- [x] JSON-LD de l'organisation : `@type` [`CleaningService`, `HousePainter`] et `hasOfferCatalog` (Commercial et institutionnel, Résidentiel, Industriel, Peinture), sans prix
- [x] Formulaire de soumission : service « Peinture » ; si choisi, groupe « Votre projet de peinture » à l'étape 2 (intérieur/extérieur, type de lieu, surface ou nombre de pièces, invitation à envoyer les photos par courriel). Facultatif ; masqué et désactivé sinon ; visible avec consigne sans JavaScript
- [x] Vérifier : `check` et `build` OK, 0 erreur console, aucun débordement de 360 à 1440 px (9 pages, 8 largeurs, groupe peinture ouvert compris), captures 1440/390 px
- [x] Documentation : hébergement Cloudflare Workers (CLAUDE.md, README, astro.config.mjs)
- [ ] Textes peinture à valider par le client (D26) ; EN à relire au lot 5
- [ ] Photos : carte de l'accueil (`paintingPhoto`) et réalisations (D27)
- [ ] Rebrancher les formulaires sur un service compatible avec Cloudflare (D29), puis mettre à jour la CSP et la politique de confidentialité

## Lot 10 — Heros photo, slogan peinture, « Entretien ménager »  `[x]`  (reste en attente du client : D30)
Décisions liées : D30, D31
- [x] `PageHero` : option photo de fond (`<Picture>` AVIF/WebP, `fetchpriority="high"`, `loading="eager"`, voile marine, texte d'un côté en version bureau). Sans photo, rendu inchangé ; sur-titre devenu facultatif ; titre possible en plusieurs lignes
- [x] Page Peinture : photo `peinture/hero-peinture.jpg` (convertie du PNG fourni, 146 Ko ; fichiers servis 22 à 100 Ko), texte à droite sur le mur ; sur-titre et ancien H1 retirés ;
      H1 = slogan « On peint. On nettoie. Vous profitez. » (EN « We paint. We clean. You enjoy. ») ; sceau hexagonal or « Peinture + nettoyage final inclus · Un seul intervenant » posé comme un tampon (animation unique, coupée avec `prefers-reduced-motion`). Mots-clés gardés dans le title, la description et le JSON-LD (`serviceName`)
- [x] Page Entretien ménager : photo `services/commercial/commerces-bureaux.jpg` en fond du hero, texte à gauche
- [x] « Services » → « Entretien ménager » (EN « Cleaning ») : menu, fil d'Ariane, sur-titre et title de la page, boutons « Découvrir l'entretien ménager » (accueil, page Merci). Colonne du pied de page : « Services » gardé (D31)
- [x] Adresse `/services/` → `/entretien-menager/` (EN `/en/services/` → `/en/cleaning/`), redirections 301 dans `public/_redirects`
- [x] En-tête : 6 liens avec « Entretien ménager » → menu en ligne dès 1280 px (burger en dessous), liens resserrés, en-tête élargi à 90rem dès 1440 px pour garder le téléphone (D5)
- [x] Vérifier : `check` et `build` OK, 0 erreur console, aucun débordement de 360 à 1920 px (10 pages, 12 largeurs), slogan sans coupure de ligne de 360 à 1440 px, captures 1440/768/390/360 px
- [x] Photo de peinture : fournie et acceptée par le client, qui en est responsable (D30, 01/12/2026)
- [x] Supprimer `src/assets/photos/pienture.png` (source PNG, remplacée par `peinture/hero-peinture.jpg`)

## Lot 11 — Hero de l'accueil « peinture + entretien », page « Notre méthode », menu  `[x]`  (reste en attente du client : D32)
Décisions liées : D10, D19, D32
- [x] Hero de l'accueil : photo `piture+entrien.jpg` (montage peintre / préposée, 1376 × 768), **sans voile bleu** sur la photo. Texte dans un encadré marine (bureau : en bas à gauche, flou d'arrière-plan ; mobile et tablette : sous la photo, sur fond marine). Fichiers servis : 18 à 131 Ko
- [x] Deux boutons « Peinture » et « Entretien ménager », chacun posé sur sa moitié de la photo (pastille hexagonale or / bleue, flèche). Survol ou focus : le bouton passe en marine, et l'autre moitié de la photo s'assombrit. Animations coupées avec `prefers-reduced-motion`. Bouton « Découvrir l'entretien ménager » retiré du hero (doublon)
- [x] Titre du hero sur 2 lignes en version bureau (4 lignes en mobile)
- [x] Section « Notre méthode » retirée de l'accueil et de la page Peinture (brouillon `painting.method` supprimé). Nouvelle page `/notre-methode/` (EN `/en/our-approach/`) avec la méthode générale (`home.method`), liée depuis le menu et le pied de page
- [x] Menu : « Entretien ménager » et « Peinture » en boutons bleu foncé, texte blanc (bureau et menu mobile), liseré or sur la page en cours. Boutons « Soumission gratuite » / « Demander une soumission » de l'en-tête et du menu mobile passés en or
- [x] Vérifier : `check` et `build` OK, 0 erreur console, aucun débordement de 360 à 1920 px (10 pages, 10 largeurs), menu sur une ligne dès 1280 px, captures 1440/1024/768/390/360 px et survol
- [x] Accord du client sur l'image (D32, 01/12/2026). Une source ≥ 2560 px reste souhaitable pour la netteté en Retina

## Lot 12 — Hero de l'accueil d'après la maquette, menu allégé  `[x]`  (reste en attente du client : D35)
Décisions liées : D33, D34, D35 (remplacent en partie D32 et le lot 11)
- [x] Hero refait d'après la maquette « navigation + hero » (D33) : deux photos séparées par une diagonale blanche (peintre `peinture/hero-accueil-peinture.jpg` à gauche, préposée `nettoyage-bureaux.jpg` à droite), texte centré sur un dégradé marine, deux cartes métiers avec sous-titre. Le hero ne passe plus sous l'en-tête
- [x] Textes de la maquette validés par le client : sur-titre, titre « Des espaces impeccables, du plancher aux murs. », phrase d'accroche, bouton « Appeler l'équipe »
- [x] Voile marine allégé (75 % sous le texte, D34) ; contraste AA vérifié sur le pire cas (mur blanc)
- [x] « Entretien ménager » et « Peinture » retirés du menu (D34) ; carte « Peinture » sous la mosaïque retirée (D34)
- [x] « Pourquoi choisir SAV3GROUP ? » : 9ᵉ raison « Des préposés formés aux méthodes d'entretien professionnel » ; +20 ans « pour certains membres de notre équipe »
- [x] Nouvelle photo du peintre (D35) : source 2560 px, servie jusqu'à 1600 px ; fichiers servis ≤ 148 Ko
- [x] Vérifier : `check` et `build` OK, aucun débordement de 360 à 1920 px, captures 1440/1024/768/390/360 px et survol
- [x] Photo du peintre acceptée par le client, qui en est responsable (D35, 01/12/2026) ; EN du hero à relire au lot 5
- [x] Supprimer les sources non publiées : `piture+entrien.jpg` (montage du lot 11, plus utilisé) et `pienture.png`

## Lot 13 — Page Peinture en tuiles photo, menu « Services »  `[x]`  (reste en attente du client : D36)
Décisions liées : D36 (remplace en partie D27 et D34)
- [x] Retirer la galerie « Réalisations » de /peinture/ (textes, config `painting-gallery.ts`)
- [x] « Ce que nous peignons » : 6 tuiles photo (`painting-photos.ts`), textes alternatifs FR/EN
- [x] Menu déroulant « Services » (Entretien ménager, Peinture) : clic, clavier (Échap rend le focus), survol, repli sans JavaScript ; liste en retrait dans le menu mobile
- [x] Vérifier : `check` et `build` OK, aucun débordement de 360 à 1920 px, aucune erreur console, captures 1440/390 px
- [x] 6 photos acceptées par le client, qui en est responsable (D36, 01/12/2026) ; EN à relire au lot 5

## Lot 14 — Équipe agrandie, Carrières allégée  `[x]`  (reste en attente du client : D37)
Décisions liées : D37
- [x] À propos : Mame Alassane Laye Diop, Brel et Oliva ajoutés (photos, textes alternatifs FR/EN) ; tuile Carrières en bandeau pleine largeur
- [x] Carrières : bloc « Ce que nous valorisons » retiré (textes FR/EN)
- [x] Vérifier : `check` et `build` OK, aucun débordement de 360 à 1920 px, aucune erreur console, captures 1440/390 px
- [x] Photos de Mame Alassane Laye Diop et d'Oliva inversées : corrigé le 29/11/2026 (indication du client) ; Mame placé juste après le directeur
- [x] « Brel » et « Oliva » suffisent d'après le client (D37, 01/12/2026)

## Lot 15 — Formulaires par courriel, logos, accueil allégé  `[x]`  (reste : mise en service D39, avis D40)
Décisions liées : D37, D38, D39, D40
- [x] À propos : « Chef d'équipe » pour Mame Alassane Laye Diop
- [x] Logos : Service-Signature, Galeries de Hull, Alpine (8 logos)
- [x] Carrières : avis « candidature spontanée » retiré ; formulaire seul, centré
- [x] Accueil : section « Un seul partenaire… » retirée (D40)
- [x] Worker `worker/index.ts` + Resend : soumission (équipe + client) et candidature (équipe + candidat), FR/EN, sans JavaScript aussi
- [x] Politique de confidentialité : Cloudflare + Resend (à valider avec le reste)
- [x] Vérifier : `check` et `build` OK ; `wrangler dev` : envoi JSON et sans JS, valeurs refusées, champ piège, origine ; parcours navigateur des deux formulaires et message d'échec ; rendu des courriels 760/390 px
- [x] Resend remplacé par le service de courriel intégré à Cloudflare (liaison `EMAIL`, sans clé ni secret, D41)
- [x] Site mis en ligne en production (29/11/2026) : `dev` fusionnée dans `main`, page de maintenance désactivée
- [ ] Mise en service : activer `sav3group.com` dans Cloudflare → Email Sending, vérifier `smohamed@` et `info@` (plan gratuit : pas de confirmation au client) (docs/envoi-courriels.md), puis test réel sur l'aperçu
- [x] Courriels Claude Design intégrés (gabarits A à D, worker/courriels/, rendus par worker/templates.ts ; E et F retirés avec le formulaire d'avis) ; vérifiés : aucune variable oubliée, pas de double échappement, texte des clients jamais interprété
- [ ] Tester chaque courriel dans les vraies messageries (Outlook bureau et web, Gmail, Apple Mail) une fois l'envoi en service
- [x] Section « Avis clients » de l'accueil (D40) : design Claude Design intégré, sans formulaire ni base de données ; avis publiés dans src/data/avis.json (section masquée s'il est vide) ; 20 avis fictifs pour `npm run dev` (src/data/avis-dev.json), absents du build
- [ ] Recueillir les premiers avis réels (avec l'accord des clients) et les ajouter à src/data/avis.json
- [ ] 4ᵉ logo annoncé par le client

## Lot 16 — Lavage à haute pression  `[x]`  (reste en attente du client : D43)
Décisions liées : D43
- [x] Photo de la laveuse à pression fournie le 13/12/2026 (PNG 1280 × 960) convertie en JPEG (`src/assets/photos/services/lavage-haute-pression.jpg`, 195 Ko, servie en AVIF/WebP)
- [x] Tuile « Lavage à haute pression et enlèvement des gommes à mâcher » (Commercial › Nettoyage spécialisé) et tuile « Lavage à haute pression des garages et des patios » (Résidentiel), même photo ; textes d'après le message du client seulement, marqués BROUILLON
- [x] Option « Lavage à haute pression » dans le formulaire de soumission (acceptée par le Worker, qui lit `quote.services`)
- [x] `sizes` des tuiles adapté aux photos au format 4:3 (non recadrées)
- [x] EN : même structure, traduction provisoire (à relire au lot 5)
- [x] Vérifier : `check` et `build` OK ; captures 1440 et 390 px, aucun débordement
- [ ] Unité des « 120 degrés » (°C ou °F) et emplacement des tuiles à confirmer par le client (D43)

## Lot 6 — Vérification finale et mise en ligne  `[!]`  → `/lot-6`
Dépend de : tous les lots
Verdict du 01/12/2026 : **pas prêt**. Le site est déjà en ligne sur sav3group.com depuis le 29/11/2026 et il affiche des avis fictifs (voir le 1er point ci-dessous).
- [!] **Avis fictifs en production** (décision de l'équipe le 01/12/2026 : fichier conservé tel quel, ne pas le vider ; risque signalé : avis inventés présentés comme réels, et phrase « Avis clients » de la politique de confidentialité qui dit le contraire) : `src/data/avis.json` est identique à `avis-dev.json` (20 avis inventés, « Note moyenne 4,7 sur 5 · 20 avis »). Il a été rempli au commit ccc6fe1 pour l'aperçu dev (« à vider avant toute fusion dans main »), puis fusionné dans main. Vérifié en ligne sur https://sav3group.com/ le 01/12/2026. Contraire à D40 et à la règle « ne rien inventer ». Correctif : remettre `[]` dans avis.json, puis déployer main
- [x] Corrigé le 01/12/2026 (solution B) : `scroll-behavior: smooth` ne s'applique plus qu'avec la classe `.is-smooth`, ajoutée par reviews.js après le chargement (reviews.css, reviews.js). LCP = photo du hero 20 fois sur 20 (FR/EN, 1440/390 px) ; carrousel inchangé (boutons fluides, compteur). Lighthouse accueil FR et EN avec les avis : mobile 98, ordinateur 100, accessibilité / bonnes pratiques / SEO 100. Constat d'origine : aucun LCP mesuré tant que la section des avis est affichée (Lighthouse : `NO_LCP`, performance 0 en mobile et en ordinateur, FR et EN). Cause probable : défilement initial du carrousel (`scroll-snap-type: x mandatory`, reviews.css:263), qui arrête la mesure du LCP dans Chrome. Sans la section : LCP = photo du hero (4 essais sur 4). À corriger avant de publier de vrais avis
- [x] Build de production (`SITE_URL=https://sav3group.com`, Node 22.23.4) : `check` sans erreur, sans avertissement ni indice (79 fichiers), 20 pages, build sans avertissement (01/12/2026)
- [x] Lighthouse local (`wrangler dev`, vraie CSP, 01/12/2026). Accessibilité, bonnes pratiques et SEO à 100 partout. Performance, mobile / ordinateur : Entretien ménager 93 / 100 (LCP mobile 3,2 s), Soumission 100 / 100, Peinture 97 / 100 ; accueil FR et EN **sans les avis fictifs** 99 / 100 (avec les avis : 0, voir plus haut)
- [ ] Entretien ménager, mobile : `sizes` du hero = `1422px`, alors que la photo recadrée fait ≈ 1 084 px de large (610 px × 1,78) : l'AVIF le plus lourd (129 Ko) est chargé. Tuiles des prestations : fichiers 828 px pour un affichage de 505 px (≈ 260 Ko de trop d'après Lighthouse). Non bloquant (score ≥ 90)
- [x] Images : fichiers hero servis ≤ 177 Ko, repli JPEG compris (accueil 128/148, Entretien ménager 162/177, Peinture 97). `fetchpriority="high"`, `loading="eager"`, `decoding="auto"`, `width`/`height` ; toutes les autres photos en `lazy` + `async`. Aucune image sans `alt` (les `alt=""` vides sont les copies décoratives du bandeau de logos, en `aria-hidden`)
- [x] Liens : 0 lien interne cassé, 0 ancre manquante (20 pages) ; `tel:+16479140426`, `tel:+15144665997`, `mailto:` info@ et smohamed@ ; 0 ressource externe. Sélecteur de langue correct sur toutes les pages. Seul écart : sur la 404 anglaise, le lien « FR » pointe vers `/404/` (307 vers `/404`, puis la 404 française) : sans conséquence
- [x] En ligne (01/12/2026) : https et www → 301 vers https://sav3group.com/, `/services/` → 301, 404 FR et EN (statut 404, `lang="en-CA"` sur /en/xyz/), CSP stricte présente, canonical en sav3group.com, sitemap (14 URL) et robots.txt OK, aperçu dev en `noindex`. Pas d'en-tête HSTS (à activer dans Cloudflare si souhaité)
- [x] Parcours complet en local (`wrangler dev`, envoi simulé) : accueil → carte métier → Entretien ménager → Soumission → envoi → Merci, en FR et EN, 1440 et 390 px : 4 envois réussis (réponse 200), redirection vers /merci/ ou /en/thank-you/, 0 erreur console, 0 réponse en erreur, 0 débordement horizontal. Captures prises
- [ ] Parcours complet avec courriels **réellement reçus** : impossible tant que l'envoi n'est pas en service (D41 : Email Sending, adresses vérifiées). Ne pas tester sur la production avant (les demandes partiraient vraiment)
- [x] Débordement horizontal de l'en-tête : disparu avec la refonte de l'en-tête (lots 12 et 13). Remesuré le 29/11/2026 : 0 débordement sur 12 pages × 9 largeurs (360 à 1920 px), aucun élément de l'en-tête hors de l'écran
- [x] Build de production (`SITE_URL=https://sav3group.com`), `check` OK, aucune erreur de console sur 20 pages FR/EN en 1440 et 390 px avec la vraie CSP (`wrangler dev`, 29/11/2026). Redirections `/services/` OK
- [x] Page 404 anglaise : `/en/xyz/` affichait la 404 française (Cloudflare cherche `en/404.html`). Intégration `sav3-en-404` dans `astro.config.mjs` qui copie `en/404/index.html` en `en/404.html` (29/11/2026)
- [x] `netlify.toml` supprimé (vestige de Netlify)
- [x] Lighthouse mobile en local (29/11/2026) : performance 94 à 100, accessibilité, bonnes pratiques et SEO 100 (accueil, Entretien ménager, Peinture, Soumission, À propos, /en/). À refaire sur le domaine définitif
- [ ] Captures finales FR/EN, desktop/mobile (à refaire une fois les avis fictifs retirés)
- [~] Checklist avant publication (`docs/decisions.md`), mise à jour le 01/12/2026 :
      [x] politique de confidentialité finalisée ; [x] images et références : acceptées ou demandées par le client (D30, D32, D35, D36, D38) ;
      [ ] décisions encore en attente : D2, D3, D8, D12, D13, D14, D26, consentement des personnes photographiées (D25), 4ᵉ logo (D38), mise en service de l'envoi (D39/D41) ;
      [ ] coordonnées : téléphone et courriel OK, adresse non fournie (D5) ;
      [ ] version EN : pas encore validée par le client (lot 5)
- [x] Destinataires des formulaires : smohamed@ seul, choix confirmé le 01/12/2026 (D41)
- [x] Option « Industriel » ajoutée (voir lot 4)
