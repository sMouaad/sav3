---
description: Lot 7 — bandeau défilant des logos collaborateurs
---

# Lot 7 — Bandeau défilant des logos collaborateurs

Avant tout : lis `CLAUDE.md`, la section « Lot 7 » de `TASKS.md` et `docs/decisions.md` (D4, D16, D17).
Utilise obligatoirement le skill `frontend-design`.

Logos fournis : `src/assets/photos/logo-collab/` (5 PNG transparents). Modèle visuel : une rangée de logos
centrés sous un titre (capture « Ils nous font confiance »), mais qui défile en continu.

D16 et D17 sont décidées : les 5 logos sont autorisés (passer `site.references.partnersApproved` à `true`),
et le titre est « Ils nous font confiance » (EN : « They trust us », à relire au lot 5), sans phrase d'introduction.
N'ajoute ni phrase, ni lien vers les sites des entreprises.

**Étape 1 — Plan.** Propose :
- l'emplacement de la section sur l'accueil et le sort du bloc « Collaborations mentionnées » de `Experience.astro` ;
- la préparation des sources (renommage, rognage des marges transparentes) ;
- la direction visuelle (logos en couleur ou non, hauteur, vitesse, fondu des bords), cohérente avec le site
  (Plus Jakarta Sans, CSS natif, pas de Tailwind).
ATTENDS mon accord.

**Étape 2 — Application.**
1. Renomme et rogne les 5 PNG (slugs sans espaces ni accents), garde le PNG (transparence).
2. `src/config/partner-logos.ts` : import + nom de chaque entreprise, dans l'ordre d'affichage.
3. `src/components/home/PartnerLogos.astro` : `<Picture>` AVIF/WebP + repli PNG, `loading="lazy"`,
   `decoding="async"`, `width`/`height` fixés, alt = nom de l'entreprise. Taille optique équilibrée
   (les formats vont de 5,3:1 à 0,8:1).
4. Défilement CSS seul : liste dupliquée (copie `aria-hidden="true"`, `alt=""`), `translateX(-50%)`,
   fondu des bords par `mask-image`, aucun débordement horizontal de la page.
5. WCAG 2.2.2 : pause au survol et au focus, bouton Pause/Lecture accessible au clavier (script dans
   `src/scripts/`, pas de script ni de style en ligne : CSP). `prefers-reduced-motion: reduce` → grille statique.
6. Textes dans `fr.ts` et `en.ts` (même structure).

**Étape 3 — Vérification.** `npm run check` et `npm run build` OK, captures 1440/390 px avec `webapp-testing`
(animation et `reduced-motion`), pause testée au clavier, 0 débordement de 360 à 1440 px, 0 erreur console,
poids servi de chaque logo.

**Étape 4 — Clôture.** Mets à jour `TASKS.md` et `docs/decisions.md`, montre le diff et un résumé.
NE COMMITE PAS.
