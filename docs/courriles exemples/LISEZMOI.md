# Courriels transactionnels SAV3GROUP

9 courriels (HTML + texte brut), mêmes couleurs et même motif hexagonal que la section « Avis clients ».

| Code | Courriel | Destinataire | Langues |
|---|---|---|---|
| A | Demande de soumission | équipe | FR |
| B | Confirmation de soumission | client | FR, EN |
| C | Candidature | équipe | FR |
| D | Confirmation de candidature | candidat | FR, EN |
| E | Nouvel avis à vérifier | équipe | FR |
| F | Avis reçu | client | FR, EN |

## Contenu du dossier

- `gabarits/*.html` et `gabarits/*.txt` : les gabarits Handlebars (HTML et texte brut).
- `gabarits/objets.json` : l'objet de chaque courriel.
- `VARIABLES.md` : les variables de chaque courriel (obligatoires ou non).
- `images/hex-or.png` : l'hexagone or (puces, initiales, numéros d'étapes), à héberger à `{{assetsUrl}}/hex-or.png`.
- `exemples/*.json` : les données **fictives** utilisées pour les aperçus.
- `apercus/*.png` : 36 aperçus (9 courriels × ordinateur / téléphone × clair / sombre).
- `generer.py` : régénère tous les gabarits à partir des mêmes composants.

## Intégration dans le Worker Cloudflare (Resend)

1. **Ne pas compiler les gabarits dans le Worker.** `Handlebars.compile()` génère du code avec `new Function`, ce que Cloudflare Workers interdit. Il faut les **précompiler** au moment du build (`npx handlebars gabarits/ -e html -f courriels-html.js`, et la même commande pour `.txt`), puis utiliser `handlebars/runtime` dans le Worker.
2. **Échappement : une seule fois.** `{{x}}` dans Handlebars échappe déjà le HTML. Si le serveur échappe aussi les valeurs, elles seront échappées deux fois (« &amp;amp; »). Gardez un seul des deux mécanismes : soit l'échappement de Handlebars, soit des valeurs pré-échappées avec `{{{x}}}`, mais pas les deux. Pour la version texte, compilez avec `noEscape: true`.
3. **Adresse de réponse (`reply_to`)** :
   - A, C, E : `reply_to` = courriel du client ou du candidat (le bouton « Répondre » et la réponse depuis la boîte de réception vont au même endroit).
   - B, D, F : le texte dit « Répondez simplement à ce courriel ». Il faut donc que `reply_to` (ou `from`) soit une boîte lue par l'équipe, par exemple `info@sav3group.com`.
4. Toujours envoyer `html` **et** `text` dans l'appel Resend.

```js
await fetch('https://api.resend.com/emails', {
  method: 'POST',
  headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({
    from: 'SAV3GROUP <noreply@sav3group.com>',
    to: [client.courriel],
    reply_to: 'info@sav3group.com',
    subject: sujet,   // gabarit d'objet rendu avec les mêmes données
    html,             // gabarit .html rendu
    text,             // gabarit .txt rendu
  }),
});
```

## Variables à préparer côté serveur

- `etoilesPleines` / `etoilesVides` : `'★'.repeat(note)` et `'☆'.repeat(5 - note)`.
- `telephoneLien`, `telephoneEntrepriseLien` : numéro au format E.164 (`+18195550123`).
- `initiales`, `prenomInitiale` : calculés depuis le prénom et le nom.
- `lienPublier` / `lienRefuser` : liens à **jeton unique** vers une page de confirmation. Ouvrir le lien ne doit **rien publier** : la publication se fait seulement après le clic sur la page (les antivirus de messagerie ouvrent parfois les liens automatiquement).
- `logoUrl` et `assetsUrl` : URL absolues en `https://`.

## Compatibilité : choix techniques

- Mise en page en `<table role="presentation">`, 600 px maximum, centrée. Styles en ligne partout. Un seul `<style>` dans le `<head>`, réservé au téléphone (`max-width:600px`) et au mode sombre.
- Outlook de bureau : boutons en VML (`v:roundrect`). Hexagones en VML (`v:fill type="frame"`) ; les autres clients utilisent l'image d'arrière-plan. Pas de flexbox, grid, position ni SVG. Étoiles en caractères ★ ☆.
- Si les images sont bloquées : le texte des hexagones (initiales, numéros) reste lisible, et le logo affiche son texte de remplacement « SAV3GROUP » en blanc sur le bandeau marine.
- Mode sombre : pris en charge par Apple Mail, Outlook (macOS, iOS, Outlook.com) et les clients qui respectent `prefers-color-scheme`. L'application Gmail inverse elle-même les couleurs : le rendu y est automatique et non contrôlable.
- Retours à la ligne du message : conservés avec `white-space:pre-wrap` (Gmail, Apple Mail, Outlook web). **Outlook de bureau peut les ignorer.** Pour les garantir partout, le Worker peut fournir le message avec des `<br>` (après échappement) et l'afficher avec `{{{messageHtml}}}`.

## Ce qui a été vérifié, et ce qui reste à vérifier

Vérifié dans Chromium, avec les données d'exemple, à 600 px et 375 px, en clair et en sombre :

- aucun débordement horizontal ;
- aucun texte de moins de 14 px ;
- contraste AA (axe-core en clair, calcul équivalent en sombre) ;
- aucune variable non remplacée, versions texte comprises.

**Pas encore testé dans les vrais clients** (Outlook de bureau, Outlook web, Gmail, Apple Mail). Avant la mise en production, envoyez-vous un exemple de chaque courriel avec Resend, ou utilisez un outil comme Litmus ou Email on Acid.
