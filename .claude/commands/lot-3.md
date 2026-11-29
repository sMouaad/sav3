---
description: Lot 3 — coordonnées, nom de l'entreprise, référencement local
---

# Lot 3 — Contenu et référencement local

Avant tout : lis `CLAUDE.md`, la section « Lot 3 » de `TASKS.md` et `docs/decisions.md` (D1, D5).
Utilise le skill `seo-local` (ses scripts externes ne sont pas installés : fais les vérifications à la main).

Si D1 ou D5 sont en attente : n'invente AUCUNE coordonnée ni aucun nom. Prépare le code
(champs, composants, données structurées) avec les valeurs à `null` et liste ce qui manque.

**Étape 1 — Plan.** Présente ton plan et ATTENDS mon accord.

**Étape 2 — Application.**
1. Remplis téléphone, courriel, adresse(s) dans `site.ts` (D5).
2. Harmonise le nom de l'entreprise dans tout le code, les textes et les métadonnées (D1).
3. Données structurées JSON-LD `LocalBusiness` (ou sous-type adapté) : nom, adresse, téléphone,
   zones desservies (Ottawa, Gatineau), URL, logo — sans valeur inventée.
4. Liens `tel:` cliquables : header mobile, footer, page soumission.
5. Title et meta description uniques par page, Open Graph à jour (FR et EN).

**Étape 3 — Vérification.** Build OK, JSON-LD valide (syntaxe), audit `seo-local` résumé.

**Étape 4 — Clôture.** Mets à jour `TASKS.md` et `docs/decisions.md`, montre le diff et un résumé.
NE COMMITE PAS.
