---
description: Lot 6 — vérification finale avant mise en ligne
---

# Lot 6 — Vérification finale et mise en ligne

Avant tout : lis `CLAUDE.md`, `TASKS.md` et la checklist de `docs/decisions.md`.
Ce lot est en LECTURE SEULE : tu ne corriges rien, tu rapportes.

1. Build de production (Node 22), aucune erreur ni avertissement bloquant.
2. Lighthouse mobile et desktop sur accueil, une page service, soumission : objectif ≥ 90
   en performance, accessibilité, bonnes pratiques et SEO. Donne les scores et les causes des écarts.
3. Parcours complet avec `webapp-testing` : accueil → service → soumission → merci, en FR et en EN.
4. Contrôle images : poids servi, `sizes`, texte alternatif, LCP (skill `seo-images`, vérifications manuelles).
5. Liens cassés, 404, `tel:`, sélecteur de langue.
6. Checklist avant publication de `docs/decisions.md` : coche ce qui est vrai, liste ce qui bloque.

Rends un rapport : prêt / pas prêt, avec la liste priorisée de ce qui reste.
Mets à jour `TASKS.md`. NE COMMITE PAS.
