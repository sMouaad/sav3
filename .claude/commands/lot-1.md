---
description: Lot 1 — hero et images (netteté, poids, LCP, texte alternatif)
---

# Lot 1 — Hero et images

Avant tout : lis `CLAUDE.md`, la section « Lot 1 » de `TASKS.md` et `docs/decisions.md` (D2, D3, D9).
Utilise Node 22 via nvm. Utilise le skill `frontend-design` si tu touches à la mise en page,
et `webapp-testing` pour les captures.

**Étape 1 — Plan.** Présente ton plan (fichiers touchés, approche) et ATTENDS mon accord.

**Étape 2 — Application.**
1. Convertis la source du hero `nettoyage-bureaux.png` en JPEG (qualité ~85, résolution d'origine)
   et mets à jour `Hero.astro`. Après le build, vérifie que TOUS les fichiers servis pour le hero
   (AVIF, WebP, repli JPEG) font moins de 200 Ko.
2. Calcule la largeur réelle du cadre du hero et de la section Méthode à chaque point de rupture,
   corrige `sizes`, et ajoute des largeurs à `widths` pour couvrir les écrans 2x.
3. Dis-moi si la résolution de la source (1536×1024 recadrée en 4:5) limite la netteté en Retina.
   Si oui, montre-moi deux options avec captures desktop et mobile :
   (a) garder le 4:5 avec une source plus grande (que je fournirai) ;
   (b) passer le cadre en format paysage.
   N'applique aucune des deux sans mon choix (décision D9).
4. Retire `decoding="async"` de l'image LCP du hero.
5. Propose un texte alternatif FR et EN qui décrit fidèlement la photo. Ne l'applique qu'après validation.
6. `nettoyage-fenetre.jpg` : supprime-le uniquement si D3 = oui dans `docs/decisions.md`.

**Étape 3 — Vérification.** Build de production sans erreur, LCP = image du hero,
captures avant/après (desktop et mobile), aucune erreur console.

**Étape 4 — Clôture.** Coche les tâches faites dans `TASKS.md` (statut du lot inclus),
note toute nouvelle question dans `docs/decisions.md`, montre-moi le diff et un résumé.
NE COMMITE PAS.
