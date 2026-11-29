# Envoi des formulaires par courriel — mise en service (D39, D41)

Les formulaires **Demande de soumission** et **Carrières** sont envoyés à un petit Worker Cloudflare
(`worker/index.ts`), qui expédie les courriels par le **service de courriel intégré à Cloudflare**
(*Email Service → Email Sending*, liaison `EMAIL` déclarée dans `wrangler.jsonc`). Aucun compte externe, aucune clé API, aucun secret.

| Formulaire | Courriel à l'équipe | Confirmation (désactivée, voir l'étape 2) |
|---|---|---|
| Soumission | `smohamed@sav3group.com` (répondre = écrire au client) | au client, en FR ou EN selon la langue du formulaire |
| Candidature | `smohamed@sav3group.com` (répondre = écrire au candidat) | au candidat, en FR ou EN |

> **Temporaire (29/11/2026)** : tout va à `smohamed@`, seule adresse vérifiée dans Cloudflare. `info@` doit d'abord
> exister (Microsoft 365, compte GoDaddy) puis être vérifiée ; ensuite, la remettre dans `site.forms` (`quoteTo` : les
> deux adresses ; `careersTo` : `info@`). Une seule adresse non vérifiée suffit à faire refuser tout l'envoi.

Expéditeur : `SAV3GROUP <soumissions@sav3group.com>`. « Répondre » à un courriel de l'équipe écrit directement au client
ou au candidat. Ces adresses se changent dans `src/config/site.ts` (`forms`).

## État au 29/11/2026

| | |
|---|---|
| Site | **En ligne en production** (branche `main`, page de maintenance désactivée : `site.maintenanceNotice: false`) |
| Code | Fait : liaison `EMAIL` dans `wrangler.jsonc`, envoi dans `worker/mail.ts` (D41) |
| Plan Cloudflare | **Workers gratuit** → envoi aux adresses de l'équipe seulement, confirmation au client désactivée |
| Cloudflare (étapes 1 et 2) | **À faire** par la personne qui gère le compte Cloudflare |

**Tant que les étapes 1 et 2 ne sont pas faites, les formulaires affichent une erreur** (avec le téléphone et le
courriel de l'entreprise) : aucune demande n'est perdue en silence.

### Message prêt à envoyer à la personne qui gère Cloudflare

> Bonjour, pour que les formulaires du site (soumission et carrières) envoient leurs courriels, il reste deux réglages
> à faire une seule fois dans Cloudflare (aucune clé, aucun secret, rien à redéployer) :
> 1. **Compute → Email Service → Email Sending → Onboard Domain** → choisir `sav3group.com` → **Done**.
>    Cloudflare ajoute lui-même les enregistrements DNS (sous-domaine `cf-bounce`) ; les courriels Microsoft 365 ne sont pas touchés.
> 2. **Compute → Email Service → Email Routing → Destination Addresses** → ajouter `smohamed@sav3group.com` et
>    `info@sav3group.com`, puis cliquer sur le lien de vérification reçu dans chaque boîte.
>
> Ensuite, envoyer une demande d'essai sur la page Soumission du site en production et vérifier la réception (et les indésirables).
> En cas d'erreur : Workers → sav3 → Logs (le code d'erreur indique l'étape manquante).

---

## Étapes (à faire une seule fois, par la personne qui a accès au compte Cloudflare)

### 1. Activer l'envoi de courriels pour `sav3group.com`
1. Cloudflare → **Compute → Email Service → Email Sending → Onboard Domain**.
2. Choisir `sav3group.com`, puis **Done**. Cloudflare ajoute lui-même les enregistrements DNS
   (MX, SPF et DKIM sur le sous-domaine `cf-bounce`, DMARC sur `_dmarc` s'il n'existe pas).
   - Ils **ne touchent pas** aux courriels Microsoft 365 de `@sav3group.com` (MX principal inchangé).
   - Si un enregistrement `_dmarc` existe déjà, le garder tel quel.
3. Attendre que le domaine soit prêt (5 à 15 minutes en général).

### 2. Vérifier les adresses de l'équipe (plan Workers gratuit, choisi le 29/11/2026)
Sur le plan gratuit, Cloudflare n'envoie qu'aux **adresses vérifiées** du compte.
1. Cloudflare → **Compute → Email Service → Email Routing → Destination Addresses**.
2. Ajouter `smohamed@sav3group.com` et `info@sav3group.com`, puis cliquer sur le lien de vérification reçu par chacune.
   (Si un destinataire est ajouté dans `site.forms`, il faut aussi le vérifier ici.)

La **confirmation au client est donc désactivée** (`site.forms.sendConfirmation: false`), car ses destinataires ne
peuvent pas être vérifiés à l'avance. Pour la réactiver : passer au plan **Workers Paid** (5 $ US/mois), mettre
`sendConfirmation: true` et remettre la mention de la confirmation dans la politique de confidentialité.

Rien à redéployer : la liaison `EMAIL` est déjà dans `wrangler.jsonc`.

### 3. Test
1. Sur la page Soumission du site en production ou de l'aperçu (https://dev-sav3.mouaadsdi-usthb.workers.dev/soumission/),
   envoyer une demande avec sa propre adresse.
2. Vérifier : courriel reçu par `smohamed@` et `info@` (regarder aussi les indésirables) ; « Répondre » écrit bien à l'adresse saisie.
3. En cas d'échec : Cloudflare → Workers → sav3 → **Logs** (messages « Envoi à l'équipe impossible… » avec un code) :
   - `E_SENDER_DOMAIN_NOT_CONFIGURED` / `E_EMAIL_SENDING_NOT_READY` : étape 1 pas faite ou pas terminée ;
   - `E_RECIPIENT_NOT_ALLOWED` / `E_RECIPIENT_PLAN_RESTRICTED` : adresse de l'équipe pas encore vérifiée (étape 2).

---

## Tester en local (développeurs)

```bash
npm run dev:worker               # build + wrangler dev sur http://localhost:8787
```

`wrangler dev` **simule** la liaison `EMAIL` : les courriels s'affichent dans la console (contenu enregistré dans des
fichiers temporaires), rien n'est envoyé. Pour un vrai envoi en local, ajouter `"remote": true` à la liaison dans
`wrangler.jsonc` (sans le commiter). `npm run dev` (Astro seul) n'envoie rien : le formulaire affiche un message d'aperçu local.

## Limites connues
- Le service d'envoi de Cloudflare est en **bêta** ; quota quotidien prudent pour un nouveau compte, relevé avec le temps
  (les envois aux adresses vérifiées ne sont pas décomptés). Si le quota est atteint : code `E_DAILY_LIMIT_EXCEEDED` dans les journaux.
- Anti-pourriel : champ piège invisible et vérification des valeurs. Si des pourriels arrivent, ajouter Cloudflare Turnstile.
- Politique de confidentialité : mentionne Cloudflare (hébergement et envoi des courriels, données possiblement traitées
  aux États-Unis), **à valider** avec le reste de la politique.
