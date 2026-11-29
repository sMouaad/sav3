# Installation du kit de tâches SAV3

1. Décompresse l'archive à la racine du repo (là où se trouve `CLAUDE.md`).
   Elle ajoute :
   - `TASKS.md` — le backlog des lots
   - `docs/decisions.md` — les décisions en attente (à remplir avec le client)
   - `docs/contenu/services-fr.md` — les textes des services, nettoyés
   - `.claude/commands/lot-1.md` … `lot-6.md` — une commande par lot
   Ton dossier `.claude/skills/` existant n'est pas touché.

2. Ajoute cette ligne à la fin de `CLAUDE.md` :
   > Backlog : `TASKS.md`. Décisions : `docs/decisions.md`. Chaque lot se lance avec `/lot-N`.

3. Redémarre Claude Code, puis tape `/` : les commandes `/lot-1` à `/lot-6` apparaissent.

4. Remplis `docs/decisions.md` au fur et à mesure des réponses du client.

5. Commite le tout : `git add TASKS.md docs .claude CLAUDE.md && git commit -m "Kit de tâches"`

Ensuite : `/lot-1`.
