# Envoi des formulaires par courriel — mise en service (D39)

Les formulaires **Demande de soumission** et **Carrières** sont envoyés à un petit Worker Cloudflare
(`worker/index.ts`), qui expédie les courriels par **Resend** :

| Formulaire | Courriel à l'équipe | Confirmation |
|---|---|---|
| Soumission | `smohamed@sav3group.com` et `info@sav3group.com` (répondre = écrire au client) | au client, en FR ou EN selon la langue du formulaire |
| Candidature | `info@sav3group.com` (répondre = écrire au candidat) | au candidat, en FR ou EN |

Expéditeur : `SAV3GROUP <soumissions@sav3group.com>`. Les réponses aux confirmations arrivent à `info@sav3group.com`.
Ces adresses se changent dans `src/config/site.ts` (`forms`).

**Tant que les étapes ci-dessous ne sont pas faites, le formulaire affiche une erreur** (avec le téléphone et le courriel
de l'entreprise) : aucune demande n'est perdue en silence.

---

## Étapes (à faire une seule fois, dans un navigateur)

### 1. Compte Resend — https://resend.com
1. Créer un compte (de préférence avec une adresse de l'entreprise, ex. `info@sav3group.com`).
2. **Domains → Add Domain** : `sav3group.com`, région au choix (ex. *North Virginia*).
3. Resend affiche 3 ou 4 enregistrements DNS (MX et TXT sur le sous-domaine `send`, TXT DKIM `resend._domainkey`).
   **Les laisser ouverts** pour l'étape 2.

### 2. DNS dans Cloudflare (personne qui a accès au compte Cloudflare)
1. Cloudflare → `sav3group.com` → **DNS → Records → Add record**.
2. Ajouter **exactement** les enregistrements donnés par Resend (type, nom, valeur, priorité pour le MX).
   - Ils portent sur le sous-domaine `send` et sur `resend._domainkey` : ils **ne touchent pas** aux courriels Microsoft 365
     de `@sav3group.com` (MX principal et SPF `secureserver.net` inchangés).
   - Mettre le **Proxy status** sur **DNS only** (nuage gris) s'il est proposé.
3. Retour dans Resend → **Verify DNS Records**. Le domaine passe à *Verified* (quelques minutes en général).

### 3. Clé API dans le Worker
1. Resend → **API Keys → Create API Key** : nom `site-sav3`, permission **Sending access**, domaine `sav3group.com`.
   Copier la clé (`re_…`), elle ne s'affiche qu'une fois.
2. Cloudflare → **Workers & Pages → sav3 → Settings → Variables and Secrets → Add** :
   - Type : **Secret** ; Nom : `RESEND_API_KEY` ; Valeur : la clé `re_…`.
   - Le secret sert à la production et aux aperçus (branche `dev`).
   - En ligne de commande, équivalent : `npx wrangler secret put RESEND_API_KEY`.
3. Relancer un déploiement (ou pousser un commit) pour que le Worker prenne le secret.

### 4. Test
1. Sur l'aperçu https://dev-sav3.mouaadsdi-usthb.workers.dev/soumission/, envoyer une demande avec sa propre adresse.
2. Vérifier : courriel reçu par `smohamed@` et `info@`, confirmation reçue par l'adresse saisie (regarder aussi les indésirables).
3. En cas d'échec : Cloudflare → Workers → sav3 → **Logs** (messages « Envoi à l'équipe impossible… ») et Resend → **Logs**.

---

## Tester en local (développeurs)

```bash
cp .dev.vars.example .dev.vars   # FORMS_DRY_RUN=true : les courriels s'affichent dans la console
npm run dev:worker               # build + wrangler dev sur http://localhost:8787
```

Pour un vrai envoi en local, ajouter `RESEND_API_KEY=re_…` dans `.dev.vars` (fichier ignoré par Git).
`npm run dev` (Astro seul) n'envoie rien : le formulaire affiche un message d'aperçu local.

## Limites connues
- Offre gratuite de Resend : 3 000 courriels par mois, 100 par jour (chaque demande en envoie 2).
- Anti-pourriel : champ piège invisible et vérification des valeurs. Si des pourriels arrivent, ajouter Cloudflare Turnstile.
- Politique de confidentialité : mentionne Cloudflare et Resend (données possiblement traitées aux États-Unis), **à valider** avec le reste de la politique.
