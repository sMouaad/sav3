# Envoi des formulaires par courriel — mise en service (D39, D41)

Les formulaires **Demande de soumission** et **Carrières** sont envoyés à un petit Worker Cloudflare
(`worker/index.ts`), qui expédie les courriels par le **service de courriel intégré à Cloudflare**
(*Email Service → Email Sending*, liaison `EMAIL` déclarée dans `wrangler.jsonc`). Aucun compte externe, aucune clé API, aucun secret.

| Formulaire | Courriel à l'équipe | Confirmation |
|---|---|---|
| Soumission | `smohamed@sav3group.com` et `info@sav3group.com` (répondre = écrire au client) | au client, en FR ou EN selon la langue du formulaire |
| Candidature | `info@sav3group.com` (répondre = écrire au candidat) | au candidat, en FR ou EN |

Expéditeur : `SAV3GROUP <soumissions@sav3group.com>`. Les réponses aux confirmations arrivent à `info@sav3group.com`.
Ces adresses se changent dans `src/config/site.ts` (`forms`).

**Tant que l'étape 1 n'est pas faite, le formulaire affiche une erreur** (avec le téléphone et le courriel
de l'entreprise) : aucune demande n'est perdue en silence.

---

## Étapes (à faire une seule fois, par la personne qui a accès au compte Cloudflare)

### 1. Activer l'envoi de courriels pour `sav3group.com`
1. Cloudflare → **Compute → Email Service → Email Sending → Onboard Domain**.
2. Choisir `sav3group.com`, puis **Done**. Cloudflare ajoute lui-même les enregistrements DNS
   (MX, SPF et DKIM sur le sous-domaine `cf-bounce`, DMARC sur `_dmarc` s'il n'existe pas).
   - Ils **ne touchent pas** aux courriels Microsoft 365 de `@sav3group.com` (MX principal inchangé).
   - Si un enregistrement `_dmarc` existe déjà, le garder tel quel.
3. Attendre que le domaine soit prêt (5 à 15 minutes en général).

### 2. Plan Workers : qui peut recevoir les courriels ?
- **Plan Workers Paid** (5 $ US/mois) : envoi à n'importe quelle adresse → courriel à l'équipe **et** confirmation au client.
- **Plan gratuit** : envoi **seulement aux adresses vérifiées** du compte. Dans ce cas :
  Cloudflare → **Email Service → Email Routing → Destination Addresses** : ajouter `smohamed@sav3group.com` et
  `info@sav3group.com`, puis cliquer sur le lien de vérification reçu par chacune.
  L'équipe reçoit alors les demandes, mais **la confirmation au client n'est pas envoyée** (l'échec est seulement
  noté dans les journaux ; la demande, elle, est bien transmise).

Rien à redéployer : la liaison `EMAIL` est déjà dans `wrangler.jsonc`.

### 3. Test
1. Sur l'aperçu https://dev-sav3.mouaadsdi-usthb.workers.dev/soumission/, envoyer une demande avec sa propre adresse.
2. Vérifier : courriel reçu par `smohamed@` et `info@`, confirmation reçue par l'adresse saisie (regarder aussi les indésirables).
3. En cas d'échec : Cloudflare → Workers → sav3 → **Logs** (messages « Envoi à l'équipe impossible… » avec un code) :
   - `E_SENDER_DOMAIN_NOT_CONFIGURED` / `E_EMAIL_SENDING_NOT_READY` : étape 1 pas faite ou pas terminée ;
   - `E_RECIPIENT_NOT_ALLOWED` / `E_RECIPIENT_PLAN_RESTRICTED` : adresse non vérifiée sur le plan gratuit (étape 2).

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
  (chaque demande envoie 2 courriels). Si le quota est atteint : code `E_DAILY_LIMIT_EXCEEDED` dans les journaux.
- Anti-pourriel : champ piège invisible et vérification des valeurs. Si des pourriels arrivent, ajouter Cloudflare Turnstile.
- Politique de confidentialité : mentionne Cloudflare (hébergement et envoi des courriels, données possiblement traitées
  aux États-Unis), **à valider** avec le reste de la politique.
