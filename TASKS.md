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

## Lot 2 — Section services  `[x]`  → `/lot-2` (reste en attente du client : D6, D12, D13, D14)
Dépend de : Lot 1 · Décisions liées : D6, D7, D12, D13, D14
- [x] Renommer les 3 catégories : Commercial et institutionnel / Résidentiel / Industriel (clé `specialized` → `industrial`, ancre `#specialise` → `#industriel`, icône entrepôt)
- [x] Cartes en mosaïque (commercial en grand à gauche, résidentiel et industriel empilés à droite), photo en fond via `<Picture>` + dégradé marine porté par le bloc de texte (opaque à ≥ 82 % sous le texte, quelle que soit la photo). Toute la carte est cliquable, focus or à l'extérieur
- [!] Photos des cartes : bloqué par D6. Emplacements neutres marqués « Photo à remplacer » ; à brancher dans `src/config/service-photos.ts`. `sizes` calculé avec le recadrage `object-fit: cover` (largeur = max(largeur de la carte, hauteur × ratio))
- [x] Retirer la numérotation 01/02/03 (cartes de l'accueil et sur-titre « 0N / … » de /services/)
- [x] Intégrer les textes de `docs/contenu/services-fr.md` dans `fr.ts` (fond inchangé). Retirés car non fournis par le client : résumés, points et étiquettes des anciennes cartes, 18 anciennes prestations, encadrés « Bon à savoir » (D13)
- [x] D7 décidée : une seule page /services/ avec ancres
- [x] Sur-titre en majuscules retiré de la section services de l'accueil (`eyebrow` devenu facultatif dans `SectionHeading`)
- [x] Vérifier : `check` et `build` OK, 0 erreur console, captures 1440/390 px, contraste mesuré au pixel ≥ 8,5:1 (photos de test) et ≥ 8,8:1 (emplacements neutres), `loading="lazy"` + `decoding="async"` + `width`/`height` sur les photos (testé avec des photos temporaires, retirées ensuite). Seul débordement : l'en-tête, antérieur (voir lot 6)
- [ ] Quand D6 est tranchée : brancher les 3 photos, remplir `imageAlt` FR/EN, refaire les captures et la mesure du contraste

## Lot 3 — Contenu et référencement local  `[!]`  → `/lot-3`
Dépend de : Lot 2 · Bloqué par : D1 (nom), D5 (coordonnées)
- [ ] Remplir téléphone, courriel, adresse dans `site.ts`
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

## Lot 7 — Bandeau défilant des logos collaborateurs  `[ ]`  → `/lot-7`
Dépend de : Lot 2 · Décisions liées : D4, D16, D17 (toutes décidées le 23/11/2026) · À faire avant le lot 6
Titre : « Ils nous font confiance » (EN : « They trust us », à relire au lot 5), sans phrase d'introduction. Les 5 logos sont autorisés.
Logos fournis dans `src/assets/photos/logo-collab/` (5 PNG transparents) : GDI Services aux immeubles,
MODERN, S&I Cleaning, United Services Group, La Trappe à Fromage.
Modèle : une rangée de logos centrés sous un titre (capture « Ils nous font confiance »), mais en **défilement continu**.
- [ ] Préparer les sources : renommer en slugs (`gdi.png`, `modern.png`, `si-cleaning.png`, `united-services-group.png`,
      `la-trappe-a-fromage.png`, pas d'espaces, d'accents ni de « - Copie ») et rogner les marges transparentes (seuil alpha :
      MODERN et UNITED ont beaucoup de vide autour du dessin). Garder le PNG, nécessaire pour la transparence
- [ ] Liste des logos dans `src/config/partner-logos.ts` (même principe que `service-photos.ts` : import + nom de l'entreprise,
      ordre d'affichage). Le texte alternatif est le nom de l'entreprise, sans « logo de »
- [ ] Composant `src/components/home/PartnerLogos.astro` : titre « Ils nous font confiance » depuis `fr.ts`/`en.ts` (D17), logos via `<Picture>`
      (AVIF/WebP + repli PNG), `loading="lazy"`, `decoding="async"`, `width`/`height` fixés
- [ ] Taille optique homogène : les formats vont de 5,3:1 (GDI) à 0,8:1 (La Trappe à Fromage). Ne pas fixer une hauteur
      unique : équilibrer par la surface (hauteur max + largeur max par logo), pour qu'aucun logo n'écrase les autres
- [ ] Défilement en CSS seul (`@keyframes` + `translateX(-50%)`), liste dupliquée pour une boucle sans saut ; la copie est
      `aria-hidden="true"` avec `alt=""`. Fondu sur les bords (`mask-image`), vitesse lente et constante
- [ ] Accessibilité (WCAG 2.2.2 « Mettre en pause, arrêter, masquer ») : pause au survol et au focus, **bouton Pause/Lecture**
      visible (script dans `src/scripts/`, pas de script en ligne, CSP), `prefers-reduced-motion: reduce` → aucune animation,
      logos affichés en grille statique centrée comme sur la capture
- [ ] Emplacement sur l'accueil et sort du bloc « Collaborations mentionnées » de `Experience.astro` (liste de noms
      S&I Cleaning / United) : à proposer dans le plan. Respecter `site.references.showPartners` ; passer `partnersApproved` à `true` (D4/D16 : autorisation obtenue)
      (rien n'est affiché si `showPartners` est `false`, mention « à confirmer » tant que l'approbation manque)
- [ ] Version EN : même composant, textes dans `en.ts` (structure identique à `fr.ts`), relecture au lot 5
- [ ] Vérifier : `check` et `build` OK, captures 1440/390 px (animation active et `reduced-motion`), 0 débordement
      horizontal de 360 à 1440 px, 0 erreur console, poids servi de chaque logo (cible < 15 Ko), pause fonctionnelle
      au clavier

## Lot 6 — Vérification finale et mise en ligne  `[ ]`  → `/lot-6`
Dépend de : tous les lots
- [ ] Corriger le débordement horizontal de l'en-tête (`.site-header__actions`) : +13 px à 360 px, +20 px à 1024 px. Constaté au lot 1, antérieur au lot 1 (en-tête non modifié)
- [ ] Build de production, aucune erreur console
- [ ] Lighthouse mobile (objectif ≥ 90 en performance, accessibilité, SEO)
- [ ] Parcours complet : accueil → service → soumission → merci (Netlify Forms)
- [ ] Captures finales FR/EN, desktop/mobile
- [ ] Checklist avant publication (voir `docs/decisions.md`)
