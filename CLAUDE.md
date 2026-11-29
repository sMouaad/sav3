# CLAUDE.md — Site Web SAV3GROUP (entretien ménager, Ottawa–Gatineau)

Site vitrine statique, français par défaut, anglais sous `/en/`. Le README détaille la mise en ligne et les « interrupteurs de lancement ».

## Stack

- **Framework** : Astro 7 (sortie `static`, `trailingSlash: 'always'`, `build.format: 'directory'`), TypeScript.
- **Styles** : CSS natif. Les variables de design sont en tête de `src/styles/global.css`, les styles des formulaires dans `src/styles/forms.css`, et chaque composant `.astro` a ses styles scopés. Pas de Tailwind ni de framework CSS.
- **Police** : Plus Jakarta Sans (variable), auto-hébergée via `@fontsource-variable`.
- **Images** : `astro:assets` (`<Picture>`) + `sharp`. Les photos de `src/assets/photos/` sont converties en AVIF/WebP au build.
- **Icônes** : `src/components/Icon.astro` (tracés Lucide).
- **Hébergement** : **Cloudflare Workers** (ressources statiques, `wrangler.jsonc` : `wrangler deploy` pour `main`, `wrangler preview` pour les autres branches). `public/_headers` fixe la CSP stricte et le cache, `public/_redirects` les redirections (format pris en charge par Cloudflare). Adresse du site : `SITE_URL` si défini, sinon `https://sav3group.com` pour un build Cloudflare de `main` (`PRODUCTION_URL` dans `astro.config.mjs`), sinon localhost.
- **Formulaires** : `soumission` et `candidature` sont envoyés en POST sur `/api/<nom>` au **Worker** `worker/index.ts` (seul code serveur ; `run_worker_first: ["/api/*"]`), qui les valide d'après les dictionnaires `src/i18n` et envoie les courriels par le **service de courriel intégré à Cloudflare** (liaison `send_email` « EMAIL » dans `wrangler.jsonc`, sans clé ni secret ; courriel à l'équipe ; confirmation à la personne désactivée, plan gratuit, `site.forms.sendConfirmation`, D39, D41). Destinataires : `site.forms`. Mise en service (activer le domaine dans Email Sending, une fois) : `docs/envoi-courriels.md`. Test local : `npm run dev:worker` (envoi simulé, affiché dans la console).
- **Node** : ≥ 22.23.4 (`.nvmrc`). Sur ce poste, le Node par défaut est 20, qui est refusé par Astro : faire `nvm use` avant toute commande.

## Commandes

```bash
nvm use            # Node 22.23.4
npm install
npm run dev        # http://localhost:4321
npm run build      # → dist/ (définir SITE_URL=https://… pour un build de production local)
npm run preview    # sert dist/
npm run check      # vérification TypeScript / Astro
npm run dev:worker # build + Worker local (wrangler dev, :8787) pour tester l'envoi des formulaires
```

## Structure

```
src/
  config/site.ts        coordonnées, interrupteurs de lancement (une valeur null n'est jamais affichée)
  i18n/fr.ts, en.ts     TOUS les textes (en.ts doit garder exactement la structure de fr.ts)
  i18n/routes.ts        URL FR/EN de chaque page
  layouts/BaseLayout    <head> : SEO, hreflang, Open Graph, JSON-LD
  components/           Header (navbar + menu mobile popover), Footer, Logo, Icon, PageHero, CtaBand…
    home/               sections de l'accueil : Hero, Reviews (avis clients, D40), Sectors,
                        WhyUs, PartnerLogos, Faq ; Method (utilisé seulement par la page « Notre méthode »)
    forms/              champs et formulaires (envoyés au Worker, voir D39)
  config/painting-photos.ts   photos des tuiles « Ce que nous peignons » de /peinture/
  views/                une vue par type de page, partagée FR/EN
  pages/                routes : FR à la racine, EN dans pages/en/
  scripts/              nav.ts (menu), forms.ts (validation/envoi)
  lib/seo.ts            JSON-LD (CleaningService + HousePainter avec catalogue, Service, WebSite, FAQPage, BreadcrumbList)
  assets/photos/        photos sources (passent par <Picture>)
public/                 copié tel quel : logo SVG, favicons, images OG, logo des courriels (email/), _headers, _redirects
worker/                 Worker Cloudflare : formulaires (/api/*) et courriels (gabarits Claude Design dans courriels/, données dans emails.ts)
  data/avis.json        avis clients publiés (avis-dev.json : avis fictifs pour npm run dev)
legacy/                 ancienne version HTML, non publiée, pour référence seulement
.claude/skills/         skills du projet (frontend-design, seo-images, seo-local, webapp-testing,
                        web-performance-optimization, skill-creator)
```

Pages (FR / EN) : accueil, entretien-menager/cleaning (ancienne adresse /services/, redirigée en 301), peinture/painting, notre-methode/our-approach, soumission/quote, à propos/about, carrières/careers, confidentialité/privacy, merci/thank-you, 404.

## Règles du projet

### Méthode de travail
- Travailler **un lot à la fois**. Avant toute modification, **proposer un plan** (fichiers touchés, approche) et attendre la validation.
- Pour toute interface (nouvelle section, refonte, composant), **toujours utiliser le skill `frontend-design`**.
- Vérifier visuellement avec le skill `webapp-testing` (desktop 1440 px et mobile 390 px) après une modification d'interface.

### Contenu
- Le site est en **français**. La version **anglaise** n'est mise à jour ou publiée qu'une fois validée par le client.
- Les textes sont **fournis par le client**. **Ne rien inventer** : aucun service, chiffre, certification, note, année d'expérience, délai, garantie, client ou témoignage non fourni. S'il manque un texte, laisser un emplacement clairement marqué et le signaler.
- Les textes vont dans `src/i18n/fr.ts` (et `en.ts`), jamais en dur dans les composants. Exception : les textes des courriels sont dans leurs gabarits (`worker/courriels/*.hbs` et `.txt`, version HTML et texte à modifier ensemble). Les coordonnées vont dans `src/config/site.ts`.
- Chaque texte alternatif (`imageAlt`) doit décrire la photo réellement affichée.

### Services
- Le libellé de la page est **« Entretien ménager »** (EN « Cleaning »), plus « Services » (28/11/2026). La clé de route reste `services`. Seule la colonne du pied de page garde le titre « Services » (elle contient aussi la peinture).
- **Entretien ménager** et **Peinture** sont regroupés dans le menu déroulant **« Services »** de l'en-tête (D36, 29/11/2026 ; liste en retrait dans le menu mobile). On y accède aussi par les cartes métiers du hero de l'accueil et par le pied de page.
- Il y a trois catégories d'entretien : **Commercial et institutionnel**, **Résidentiel** et **Industriel**.
- Chaque tuile de prestation (page Entretien ménager) affiche **une photo en fond**, avec **un dégradé par-dessus** pour que le texte reste lisible (contraste WCAG AA). La mosaïque des trois catégories de l'accueil a été remplacée le 29/11/2026 par la section « Avis clients » (D40).
- La **peinture** (lot 9) n'est pas une 4ᵉ catégorie d'entretien : elle a sa propre page `/peinture/` (`painting` dans fr.ts/en.ts), une carte métier dans le hero de l'accueil, une entrée dans le menu « Services » et un lien dans le pied de page (la carte en bandeau sous la mosaïque a été retirée le 28/11/2026, D34). Ne pas l'ajouter à `categories`.

### Avis clients (D40)
- Uniquement des avis réels, recueillis avec l'accord des clients. Ne jamais ajouter d'avis, de note ou de compteur inventés à `src/data/avis.json`, ni de balisage AggregateRating/Review.
- Pas de formulaire d'avis sur le site (retiré le 29/11/2026) et pas de base de données : l'équipe ajoute les avis dans `src/data/avis.json` (lu au build par `src/data/avis.ts`, qui vérifie chaque entrée). La section est masquée tant que le fichier est vide.
- `src/data/avis-dev.json` : 20 avis FICTIFS, affichés seulement par `npm run dev` (jamais dans un build).
- Styles : `src/styles/reviews.css` (design d'origine dans `docs/sav3-avis-clients/`, classes préfixées par `.sav3-reviews`).

### Images
- **Hero** : AVIF + WebP avec `srcset`/`sizes`, `fetchpriority="high"`, **jamais de lazy-loading** (`loading="eager"`), `width`/`height` fixés, **moins de 200 Ko** pour chaque fichier servi (y compris le format de repli). Les `sizes` doivent refléter la taille réellement affichée, recadrage `object-fit: cover` compris.
- **Toutes les autres images** : `loading="lazy"`, `decoding="async"`, `width`/`height` fixés.
- Les photos passent par `src/assets/photos/` et `<Picture>`, pas par `public/`. Utiliser des sources JPEG, ou PNG uniquement si de la transparence est nécessaire.
- Pour un audit d'images, utiliser le skill `seo-images`.

### Vie privée et sécurité
- Le site ne dépose actuellement **aucun témoin** et ne charge **aucune ressource externe** (CSP stricte dans `public/_headers`).
- Si on ajoute un outil de **statistiques**, il faut un **bandeau de consentement aux témoins conforme à la Loi 25** : aucun traceur avant consentement, refus aussi simple que l'acceptation, choix modifiable. Il faut aussi mettre à jour la politique de confidentialité (`privacy` dans fr.ts/en.ts) et la CSP.
- Pas de script ni de style en ligne (CSP `script-src 'self'; style-src 'self'`).

### Qualité
- Conserver le niveau actuel : accessibilité WCAG 2.2 AA, `prefers-reduced-motion` respecté, aucun débordement horizontal de 360 à 1440 px.
- Lancer `npm run check` et `npm run build` sans erreur avant de présenter un lot comme terminé.

## Backlog

Backlog : `TASKS.md`. Décisions : `docs/decisions.md`. Chaque lot se lance avec `/lot-N`.
