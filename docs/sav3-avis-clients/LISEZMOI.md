# Section « Avis clients » — SAV3GROUP

Remplace l'ancienne section de services, entre le hero et « Secteurs d'activité ».

## Fichiers

| Fichier | Rôle |
|---|---|
| `avis-clients.css` | Tout le style, en classes, sans style en ligne (`style-src 'self'`). |
| `avis-clients.js` | Facultatif : validation, compteur, boutons ← → et index. À charger avec `defer`. |
| `avis-clients.fr.html` / `.en.html` | Section avec 4 avis **d'exemple** (marqués `data-exemple="true"` et en commentaire). |
| `avis-clients-vide.fr.html` / `.en.html` | État vide (aucun avis publié) : sans note ni compteur. |
| `textes-avis.json` | Tous les textes FR / EN, plus les 4 avis d'exemple. |
| `demo/` | Pages d'aperçu autonomes (CSP stricte incluse), y compris la confirmation après envoi. |
| `build.py` | Régénère les HTML à partir de `textes-avis.json`. |

## Règles à respecter dans Astro

1. **Avis réels uniquement.** Supprimer les `<li data-exemple="true">` et générer la liste à partir des avis **approuvés** en base.
2. **0 avis publié** → rendre l'état vide (`.sav3-wall__empty` + étapes), sans liste, sans note.
3. **Moins de 5 avis** → ne pas rendre `.sav3-wall__summary` (la note moyenne). Elle est fournie en commentaire dans le HTML, à rendre seulement à partir de 5 avis.
4. **1 seul avis** → ne pas rendre l'index des hexagones (`.sav3-wall__index`).
5. **Affichage d'un avis** : prénom + initiale du nom (« Marie T. »), initiales dans l'hexagone, ville facultative, service, note (étoiles + texte « Note : 4 sur 5 » pour les lecteurs d'écran), date au format mois + année (`<time datetime="2026-10">`).
6. **Avis long** (plus de ~280 caractères) : ajouter la classe `review--long` au `<li>`, ce qui réduit la taille du texte.
7. Chaque avis a un `id="avis-N"` et chaque hexagone un lien `href="#avis-N"` + `data-reviews-goto="N-1"` (index à partir de 0). Le premier a `aria-current="true"`.
8. Échapper tout le texte saisi par les clients (Astro le fait par défaut avec `{texte}` ; ne jamais utiliser `set:html`).

## Formulaire (fonctionne sans JavaScript)

`POST /api/avis` (à adapter), champs :

| Nom | Contenu | Règle serveur |
|---|---|---|
| `prenom`, `nom` | texte | obligatoires, 60 caractères max |
| `courriel` | courriel | obligatoire, valide, **jamais publié** |
| `ville` | texte | facultatif, 60 max |
| `service` | `commercial`, `residentiel`, `industriel`, `peinture` | obligatoire, valeur de la liste |
| `note` | 1 à 5 | obligatoire, entier |
| `commentaire` | texte | 20 à 1000 caractères |
| `consentement` | `oui` | obligatoire |
| `langue` | `fr` / `en` | caché |
| `site_web` | anti-robots | doit être **vide**, sinon ignorer l'envoi |

- Revalider **tout** côté serveur (le JS n'est qu'un confort).
- Enregistrer l'avis avec le statut « en attente » ; publier seulement après approbation.
- Après un envoi réussi : rediriger (POST → GET) vers `/?avis=merci#avis-formulaire`, puis rendre la page avec `hidden` **retiré** de `.review-form__success` et **ajouté** au `<form>`.
- En cas d'erreur serveur : renvoyer le formulaire pré-rempli, avec `aria-invalid="true"` sur le champ, le message dans le `<p class="field__error">` correspondant (sans `hidden`) et l'alerte `.review-form__alert` visible.
- Prévoir une limite d'envois (par IP / courriel) contre le spam.

## Accessibilité (testée)

- Aucun débordement horizontal de 360 à 1920 px ; aucune violation axe-core (WCAG 2.0 A/AA, 2.1 AA, 2.2 AA) sur les états avec avis et vide.
- Note en étoiles = vrais boutons radio (`fieldset` + `legend`), flèches du clavier, libellés « 1 sur 5 »… « 5 sur 5 ».
- Messages d'erreur reliés aux champs (`aria-describedby`), focus sur le premier champ en erreur.
- Défilement des avis : zone focalisable au clavier, boutons ← →, index en liens. **Jamais automatique.** Défilement instantané si `prefers-reduced-motion: reduce`.
- Bordure des champs en `#6E829B` (3,9:1) au lieu des filets `#C6D3E0` (1,5:1), pour respecter le contraste minimal de 3:1 des contrôles.
