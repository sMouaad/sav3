---
description: Lot 2 — section services (3 catégories avec photo en fond)
---

# Lot 2 — Section services

Avant tout : lis `CLAUDE.md`, la section « Lot 2 » de `TASKS.md`, `docs/decisions.md` (D6, D7)
et `docs/contenu/services-fr.md`. Utilise obligatoirement le skill `frontend-design`.

Si D6 (photos) est encore en attente : signale-le, et travaille avec des emplacements d'image
neutres et clairement marqués « À REMPLACER » — jamais de photo inventée ou générée.

**Étape 1 — Plan.** Propose la structure (composants, page(s), selon D7) et une direction visuelle
cohérente avec le site actuel (Plus Jakarta Sans, CSS natif, pas de Tailwind). ATTENDS mon accord.

**Étape 2 — Application.**
1. `ServicesOverview.astro` : 3 cartes — Commercial et institutionnel / Résidentiel / Industriel
   (remplace « Nettoyage spécialisé » par « Industriel »).
2. Chaque carte : photo en fond via `astro:assets`, dégradé par-dessus, contraste texte ≥ 4.5:1,
   lazy-loading (ce n'est pas le LCP), lien vers le détail du service.
3. Retire la numérotation 01/02/03.
4. Intègre les textes de `docs/contenu/services-fr.md` sans réécrire le fond.
   Signale la remarque sur « institutionnel » au lieu de l'inventer.
5. Réduis les étiquettes en majuscules au-dessus des titres sur cette section.

**Étape 3 — Vérification.** Build OK, captures desktop/mobile avec `webapp-testing`,
contraste vérifié, pas de débordement horizontal, aucune erreur console.

**Étape 4 — Clôture.** Mets à jour `TASKS.md` et `docs/decisions.md`, montre le diff et un résumé.
NE COMMITE PAS.
