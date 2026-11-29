---
description: Lot 4 — conformité (politique de confidentialité Loi 25, formulaire, références)
---

# Lot 4 — Conformité

Avant tout : lis `CLAUDE.md`, la section « Lot 4 » de `TASKS.md` et `docs/decisions.md` (D4, D8).
Tu n'es pas juriste : prépare une base claire et signale ce que le client doit faire valider.

**Étape 1 — Plan.** Présente ton plan et ATTENDS mon accord.

**Étape 2 — Application.**
1. Politique de confidentialité (FR, puis EN au lot 5) : responsable de la protection des
   renseignements personnels (nom/titre/contact à fournir par le client), renseignements
   recueillis via le formulaire, finalités, durée de conservation, hébergeur (Netlify),
   droits d'accès/rectification/retrait, contact. Marque clairement les champs à compléter.
2. Formulaire de soumission : courte mention de consentement + lien vers la politique.
3. Bandeau cookies : UNIQUEMENT si D8 = oui. Sinon, vérifie qu'aucun script tiers ne dépose
   de témoins et note-le dans le résumé.
4. Retire les références (S&I Cleaning, United) si D4 n'est pas « approuvées ».
5. Vérifie que la CSP stricte reste cohérente avec tout ajout.

**Étape 3 — Vérification.** Build OK, formulaire testé en local, aucun témoin déposé (si D8 = non).

**Étape 4 — Clôture.** Mets à jour `TASKS.md` et `docs/decisions.md`, montre le diff et un résumé.
NE COMMITE PAS.
