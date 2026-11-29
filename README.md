# SAV3GROUP — Site Web

Site vitrine bilingue (français par défaut, anglais sous `/en/`) construit avec **[Astro](https://astro.build) 7**.
Il est généré en pages HTML statiques, presque sans JavaScript, et hébergé sur **Cloudflare Workers** (ressources statiques, `wrangler.jsonc`).

> ⚠ **Formulaires** : envoyés par courriel par le Worker `worker/index.ts` et le service de courriel de Cloudflare (D39, D41), sans clé ni compte externe. **Mise en service requise** (activer `sav3group.com` dans Cloudflare → Email Sending, une fois) : voir `docs/envoi-courriels.md`. D'ici là, le formulaire affiche une erreur avec le téléphone et le courriel de l'entreprise.

| | |
|---|---|
| Pages | Accueil, Entretien ménager, Peinture, Demande de soumission (formulaire en 3 étapes), À propos, Carrières, Confidentialité, Merci, 404 — en FR et en EN |
| Performance (Lighthouse mobile) | 99 · Accessibilité 100 · Bonnes pratiques 100 · SEO 100 |
| Accessibilité | WCAG 2.2 AA : 0 violation axe-core sur toutes les pages, 6 largeurs d'écran testées (360 → 1440 px) |
| Vie privée | Aucun service tiers : polices, images et scripts servis par le site lui-même ; aucun témoin (cookie) |
| Sécurité | Content-Security-Policy stricte, aucun script ni style en ligne |

---

## Démarrage rapide

Prérequis : **Node.js 22.23.4 ou plus récent** (voir `.nvmrc` ; avec nvm : `nvm use`).

```bash
npm install        # installe les dépendances
npm run dev        # aperçu avec rechargement automatique → http://localhost:4321
npm run build      # génère le site final dans dist/
npm run preview    # sert dist/ localement pour vérifier le build
npm run check      # vérification TypeScript / Astro
```

En local, les formulaires valident les champs mais **n'envoient rien** (un message l'indique). Sur Cloudflare, l'envoi ne fonctionne pas encore (D29).

---

## Où modifier quoi

| Je veux modifier… | Fichier |
|---|---|
| Téléphone, courriel, adresse, approbations, responsable de la confidentialité | **`src/config/site.ts`** |
| Textes en français | `src/i18n/fr.ts` |
| Textes en anglais | `src/i18n/en.ts` (doit avoir exactement la même structure que `fr.ts` — vérifié par TypeScript) |
| Adresses des pages (FR/EN) | `src/i18n/routes.ts` |
| Photos | `src/assets/photos/` (optimisées automatiquement en AVIF/WebP au build) |
| Photos « Ce que nous peignons » de la page Peinture | `src/config/painting-photos.ts` (mode d'emploi en tête du fichier) |
| Logo vectoriel, favicon, image de partage | `public/brand/`, `public/favicon.svg`, `public/og-image-fr.jpg`, `public/og-image-en.jpg` |
| Couleurs, typographie, espacements | `src/styles/global.css` (variables CSS en tête de fichier) |
| En-têtes de sécurité, redirections | `public/_headers`, `public/_redirects` |

Les espaces insécables de la typographie française (« : ; ? ! ») et les apostrophes typographiques sont ajoutées automatiquement : écrivez les textes normalement.

### `src/config/site.ts` — les interrupteurs de lancement

Rien n'est inventé sur le site : une valeur `null` n'est jamais affichée.

- `contact.phone`, `contact.email`, `contact.address` — dès qu'ils sont renseignés, ils apparaissent dans l'en-tête, le pied de page, la page de soumission et les données structurées Google.
- `references.partnersApproved` — passer à `true` après l'autorisation écrite de S&I Cleaning et United (retire la mention « à confirmer »). `showPartners: false` masque complètement le bloc.
- `maintenanceNotice` — `true` remplace tout le site par la page de maintenance (`src/components/MaintenanceNotice.astro`). `false` depuis la mise en ligne du 29/11/2026.
- `forms.sendConfirmation` — `false` : pas de courriel de confirmation au client (plan Workers gratuit, D41). Passer à `true` seulement avec le plan Workers Paid, et remettre la mention de la confirmation dans la politique de confidentialité.
- `privacy.finalized` — passer à `true` quand la politique est validée (retire l'avertissement, autorise l'indexation, ajoute la page au sitemap). Renseigner aussi `privacy.officer` et `privacy.lastUpdated`.

---

## Structure

```
src/
  config/site.ts          ← informations de l'entreprise et interrupteurs de lancement
  data/avis.json          ← avis clients publiés, ajoutés par l'équipe (format : src/data/avis.ts)
  i18n/                   ← textes FR/EN, routes, typographie
  layouts/BaseLayout.astro← <head> : SEO, hreflang, Open Graph, JSON-LD
  components/             ← en-tête, pied de page, logo, icônes, sections
    home/                 ← sections de la page d'accueil
    forms/                ← champs et formulaires (envoyés au Worker, voir D39)
  views/                  ← une vue par type de page (partagée FR/EN)
  pages/                  ← routes : FR à la racine, EN dans pages/en/
  scripts/                ← JS : menu mobile, validation et envoi des formulaires
  styles/                 ← système de design et styles des formulaires
public/                   ← fichiers copiés tels quels (logo, icônes, logo des courriels, _headers, _redirects)
worker/                   ← Worker Cloudflare : formulaires (/api/*) et courriels (gabarits courriels/, envoi par Cloudflare)
legacy/                   ← ancienne version HTML statique, conservée pour référence (non publiée)
```

---

## Formulaires

> Envoyés en POST sur `/api/soumission` et `/api/candidature`, reçus par le Worker (`worker/index.ts`), qui valide les champs puis envoie, par le service de courriel de Cloudflare, un courriel à l'équipe (D39, D41 ; la confirmation à la personne est désactivée sur le plan gratuit : `site.forms.sendConfirmation`). Destinataires : `site.forms` dans `src/config/site.ts`. Mise en service et tests : `docs/envoi-courriels.md`.

Deux formulaires, **partagés par les versions française et anglaise** :

| Nom (adresse /api/…) | Page FR | Page EN | Champs |
|---|---|---|---|
| `soumission` | `/soumission/` | `/en/quote/` | type_batiment, service, peinture_zone[], peinture_lieu, peinture_surface, ville, superficie, frequence, visite, details, nom, entreprise, courriel, telephone, contact_prefere, consentement, langue |
| `candidature` | `/carrieres/` | `/en/careers/` | nom, telephone, courriel, ville, experience, disponibilite[], message, consentement, langue |

- Les **valeurs transmises sont toujours en français**, quelle que soit la langue du visiteur ; le champ `langue` (`fr`/`en`) indique dans quelle langue répondre.
- Protection anti-pourriel : champ piège (honeypot) `bot-field`.
- Champs `peinture_*` : affichés seulement si le service « Peinture » est choisi (sinon désactivés, donc non envoyés). Sans JavaScript, ils restent visibles avec une consigne. Pas d'envoi de fichier : le formulaire invite à envoyer les photos par courriel (D28).
- Avec JavaScript : validation avec messages dans la langue de la page, formulaire en étapes, envoi en arrière-plan, puis redirection vers `/merci/` ou `/en/thank-you/`. En cas d'échec, un message donne le téléphone et le courriel de l'entreprise.
- Sans JavaScript : le formulaire reste complet (validation native du navigateur) ; le Worker redirige vers la page Merci.
- Le Worker revalide tout : champs obligatoires, format du courriel, valeurs limitées aux choix proposés, longueurs maximales.

---

## Mise en ligne sur Cloudflare Workers

Le site est un Worker Cloudflare qui ne sert que des ressources statiques (`wrangler.jsonc` : dossier `dist/`, page 404 personnalisée).

1. **Build** (Workers Builds, depuis le dépôt Git) : commande `npm run build`, Node 22.23.4.
   - Production (branche `main`) : `npx wrangler deploy`.
   - Aperçus (autres branches, ex. `dev`) : `npx wrangler preview`.
2. **Adresse du site** : un build de la branche `main` sur Cloudflare utilise automatiquement `https://sav3group.com` (`PRODUCTION_URL` dans `astro.config.mjs`, d'après la variable `WORKERS_CI_BRANCH` fournie par Cloudflare). La variable de build `SITE_URL`, si elle est définie, a la priorité. Les autres branches (aperçus) pointent vers `http://localhost:4321` ; elles ne sont pas indexées. L'adresse principale est **sav3group.com** sans www : rediriger `www.sav3group.com` vers `sav3group.com` en 301 (règle de redirection Cloudflare).
3. `public/_headers` (CSP, cache) et `public/_redirects` sont copiés dans `dist/` et appliqués par Cloudflare.
4. **Formulaires** : à rebrancher sur un service compatible avec Cloudflare avant la mise en ligne (D29).
5. **Après déploiement**, vérifier :
   - un envoi de test de chaque formulaire, en français **et** en anglais (une fois D29 réglée) ;
   - une adresse inexistante → page 404 (et `/en/xyz` → 404 en anglais) ;
   - `/sitemap.xml` et `/robots.txt` contiennent bien le domaine définitif ;
   - aucune erreur « Content-Security-Policy » dans la console du navigateur ;
   - l'aperçu de partage (par exemple avec l'inspecteur de publication de LinkedIn ou de Facebook).
6. Ensuite : soumettre `/sitemap.xml` dans Google Search Console et créer le profil d'entreprise Google.

> Ajout d'un outil externe (Google Analytics, carte, vidéo, police Web…) : ajoutez son domaine dans `public/_headers`, sinon il sera bloqué, **et** mettez à jour la politique de confidentialité, qui affirme actuellement l'absence de témoins et de ressources tierces.

---

## À finaliser AVANT la publication publique

Ces points relèvent de la direction ; le code est prêt à les recevoir.

1. **Coordonnées** : confirmer le nom commercial exact, le téléphone, le courriel et l'adresse, puis les saisir dans `src/config/site.ts`.
2. **Références** : obtenir l'autorisation écrite de mentionner **S&I Cleaning** et **United**, puis `partnersApproved: true` (ou `showPartners: false`).
3. **« Pourquoi choisir SAV3GROUP ? »** : la section « Expérience terrain » (Walmart, Metro) a été retirée (D20). Les 8 raisons affichées sont celles du client (D20). « Normes ISO » et « Proximité de notre bureau » pourront être ajoutées avec la certification réelle et l'adresse du bureau.
4. **Services** : vérifier que tous les services listés sont réellement offerts (notamment résidentiel et après construction) et que les encadrés « Bon à savoir » décrivent correctement les limites de chaque catégorie.
5. **Confidentialité (Loi 25)** : faire valider la politique (`src/i18n/fr.ts` et `en.ts`, section `privacy`), désigner la personne responsable (`privacy.officer`), les durées de conservation, puis `privacy.finalized: true`.
6. **Photos** : les trois photos actuelles proviennent d'Unsplash (licence Unsplash, usage commercial permis) ; idéalement, les remplacer par des photos réelles des équipes SAV3GROUP dans `src/assets/photos/` en gardant les mêmes noms de fichiers.
7. **Version anglaise** : faire relire les textes anglais avec le même soin que les textes français (même règle : aucune affirmation non vérifiée).
8. **Logo** : le logo a été vectorisé (SVG) à partir de l'image d'origine ; si l'entreprise possède le fichier vectoriel original de son graphiste, le substituer dans `public/brand/`.

## Note commerciale

La formulation évite de laisser croire à une approbation officielle des enseignes citées. Le site n'affirme aucune certification, note, année d'expérience, délai de réponse ou garantie non vérifiés. Conservez cette règle lors de toute modification des textes, dans les deux langues.
