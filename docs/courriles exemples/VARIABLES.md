# Variables par courriel

Syntaxe Handlebars. Les valeurs sont échappées par le serveur (`{{ }}` double). Les blocs `{{#if x}}` disparaissent si `x` est vide.

## A-soumission-equipe.fr

**Objet :** `Nouvelle demande de soumission – {{service}} – {{nom}}`

Fichiers : `gabarits/A-soumission-equipe.fr.html`, `gabarits/A-soumission-equipe.fr.txt`

| Variable | Obligatoire | Contenu |
|---|---|---|
| `service` | oui | Service demandé ou concerné (texte lisible, ex. « Entretien commercial ») |
| `nom` | oui | Nom complet saisi dans le formulaire |
| `logoUrl` | oui | URL absolue du logo PNG blanc (264 × 44, idéalement 528 × 88 pour les écrans haute densité) |
| `assetsUrl` | oui | URL absolue du dossier contenant `hex-or.png` (sans « / » final) |
| `entreprise` | non | Entreprise (facultatif) |
| `courriel` | oui | Courriel du client / candidat / auteur de l'avis |
| `telephone` | non | Téléphone tel que saisi (facultatif) |
| `telephoneLien` | si `telephone` | Téléphone au format E.164 pour le lien `tel:` (ex. +18195550123) |
| `lignes` | oui | Tableau `[{libelle, valeur}]` des champs du formulaire, dans la langue du formulaire |
| `message` | non | Message libre (facultatif ; retours à la ligne conservés) |
| `site` | oui | Nom de domaine affiché (ex. sav3group.com) |
| `date` | oui | Date et heure d'envoi, déjà formatées |
| `langue` | oui | Langue du formulaire (« Français » / « Anglais ») |

## B-soumission-client.fr

**Objet :** `Nous avons bien reçu votre demande de soumission – SAV3GROUP`

Fichiers : `gabarits/B-soumission-client.fr.html`, `gabarits/B-soumission-client.fr.txt`

| Variable | Obligatoire | Contenu |
|---|---|---|
| `logoUrl` | oui | URL absolue du logo PNG blanc (264 × 44, idéalement 528 × 88 pour les écrans haute densité) |
| `prenom` | oui | Prénom du client / candidat |
| `assetsUrl` | oui | URL absolue du dossier contenant `hex-or.png` (sans « / » final) |
| `lignes` | oui | Tableau `[{libelle, valeur}]` des champs du formulaire, dans la langue du formulaire |
| `message` | non | Message libre (facultatif ; retours à la ligne conservés) |
| `telephoneEntrepriseLien` | oui | Même numéro au format E.164 pour `tel:` |
| `telephoneEntreprise` | oui | Téléphone de SAV3GROUP affiché |
| `siteUrl` | oui | URL du site dans la langue du courriel |
| `site` | oui | Nom de domaine affiché (ex. sav3group.com) |

## B-soumission-client.en

**Objet :** `We received your quote request – SAV3GROUP`

Fichiers : `gabarits/B-soumission-client.en.html`, `gabarits/B-soumission-client.en.txt`

| Variable | Obligatoire | Contenu |
|---|---|---|
| `logoUrl` | oui | URL absolue du logo PNG blanc (264 × 44, idéalement 528 × 88 pour les écrans haute densité) |
| `prenom` | oui | Prénom du client / candidat |
| `assetsUrl` | oui | URL absolue du dossier contenant `hex-or.png` (sans « / » final) |
| `lignes` | oui | Tableau `[{libelle, valeur}]` des champs du formulaire, dans la langue du formulaire |
| `message` | non | Message libre (facultatif ; retours à la ligne conservés) |
| `telephoneEntrepriseLien` | oui | Même numéro au format E.164 pour `tel:` |
| `telephoneEntreprise` | oui | Téléphone de SAV3GROUP affiché |
| `siteUrl` | oui | URL du site dans la langue du courriel |
| `site` | oui | Nom de domaine affiché (ex. sav3group.com) |

## C-candidature-equipe.fr

**Objet :** `Nouvelle candidature – {{nom}}`

Fichiers : `gabarits/C-candidature-equipe.fr.html`, `gabarits/C-candidature-equipe.fr.txt`

| Variable | Obligatoire | Contenu |
|---|---|---|
| `nom` | oui | Nom complet saisi dans le formulaire |
| `logoUrl` | oui | URL absolue du logo PNG blanc (264 × 44, idéalement 528 × 88 pour les écrans haute densité) |
| `assetsUrl` | oui | URL absolue du dossier contenant `hex-or.png` (sans « / » final) |
| `courriel` | oui | Courriel du client / candidat / auteur de l'avis |
| `telephone` | non | Téléphone tel que saisi (facultatif) |
| `telephoneLien` | si `telephone` | Téléphone au format E.164 pour le lien `tel:` (ex. +18195550123) |
| `lignes` | oui | Tableau `[{libelle, valeur}]` des champs du formulaire, dans la langue du formulaire |
| `message` | non | Message libre (facultatif ; retours à la ligne conservés) |
| `site` | oui | Nom de domaine affiché (ex. sav3group.com) |
| `date` | oui | Date et heure d'envoi, déjà formatées |
| `langue` | oui | Langue du formulaire (« Français » / « Anglais ») |

## D-candidature-client.fr

**Objet :** `Nous avons bien reçu votre candidature – SAV3GROUP`

Fichiers : `gabarits/D-candidature-client.fr.html`, `gabarits/D-candidature-client.fr.txt`

| Variable | Obligatoire | Contenu |
|---|---|---|
| `logoUrl` | oui | URL absolue du logo PNG blanc (264 × 44, idéalement 528 × 88 pour les écrans haute densité) |
| `prenom` | oui | Prénom du client / candidat |
| `assetsUrl` | oui | URL absolue du dossier contenant `hex-or.png` (sans « / » final) |
| `lignes` | oui | Tableau `[{libelle, valeur}]` des champs du formulaire, dans la langue du formulaire |
| `message` | non | Message libre (facultatif ; retours à la ligne conservés) |
| `telephoneEntrepriseLien` | oui | Même numéro au format E.164 pour `tel:` |
| `telephoneEntreprise` | oui | Téléphone de SAV3GROUP affiché |
| `siteUrl` | oui | URL du site dans la langue du courriel |
| `site` | oui | Nom de domaine affiché (ex. sav3group.com) |

## D-candidature-client.en

**Objet :** `We received your application – SAV3GROUP`

Fichiers : `gabarits/D-candidature-client.en.html`, `gabarits/D-candidature-client.en.txt`

| Variable | Obligatoire | Contenu |
|---|---|---|
| `logoUrl` | oui | URL absolue du logo PNG blanc (264 × 44, idéalement 528 × 88 pour les écrans haute densité) |
| `prenom` | oui | Prénom du client / candidat |
| `assetsUrl` | oui | URL absolue du dossier contenant `hex-or.png` (sans « / » final) |
| `lignes` | oui | Tableau `[{libelle, valeur}]` des champs du formulaire, dans la langue du formulaire |
| `message` | non | Message libre (facultatif ; retours à la ligne conservés) |
| `telephoneEntrepriseLien` | oui | Même numéro au format E.164 pour `tel:` |
| `telephoneEntreprise` | oui | Téléphone de SAV3GROUP affiché |
| `siteUrl` | oui | URL du site dans la langue du courriel |
| `site` | oui | Nom de domaine affiché (ex. sav3group.com) |

## E-avis-equipe.fr

**Objet :** `Nouvel avis à vérifier – {{note}}/5 – {{prenomInitiale}}`

Fichiers : `gabarits/E-avis-equipe.fr.html`, `gabarits/E-avis-equipe.fr.txt`

| Variable | Obligatoire | Contenu |
|---|---|---|
| `note` | oui | Note de 1 à 5 |
| `prenomInitiale` | oui | Prénom + initiale du nom, tel que publié (ex. « Julie L. ») |
| `logoUrl` | oui | URL absolue du logo PNG blanc (264 × 44, idéalement 528 × 88 pour les écrans haute densité) |
| `assetsUrl` | oui | URL absolue du dossier contenant `hex-or.png` (sans « / » final) |
| `initiales` | oui | Initiales dans l'hexagone (ex. « JL ») |
| `ville` | non | Ville (facultatif) |
| `etoilesPleines` | oui | « ★ » répété `note` fois |
| `etoilesVides` | oui | « ☆ » répété `5 − note` fois (chaîne vide si 5) |
| `commentaire` | oui | Texte de l'avis |
| `service` | oui | Service demandé ou concerné (texte lisible, ex. « Entretien commercial ») |
| `nomComplet` | oui | Prénom et nom complets (non publiés) |
| `courriel` | oui | Courriel du client / candidat / auteur de l'avis |
| `lienPublier` | oui | Lien vers la page de confirmation « Publier » (jeton à usage unique) |
| `lienRefuser` | oui | Lien vers la page de confirmation « Refuser » (jeton à usage unique) |
| `site` | oui | Nom de domaine affiché (ex. sav3group.com) |
| `date` | oui | Date et heure d'envoi, déjà formatées |
| `langue` | oui | Langue du formulaire (« Français » / « Anglais ») |

## F-avis-client.fr

**Objet :** `Merci pour votre avis – SAV3GROUP`

Fichiers : `gabarits/F-avis-client.fr.html`, `gabarits/F-avis-client.fr.txt`

| Variable | Obligatoire | Contenu |
|---|---|---|
| `logoUrl` | oui | URL absolue du logo PNG blanc (264 × 44, idéalement 528 × 88 pour les écrans haute densité) |
| `prenom` | oui | Prénom du client / candidat |
| `assetsUrl` | oui | URL absolue du dossier contenant `hex-or.png` (sans « / » final) |
| `note` | oui | Note de 1 à 5 |
| `etoilesPleines` | oui | « ★ » répété `note` fois |
| `etoilesVides` | oui | « ☆ » répété `5 − note` fois (chaîne vide si 5) |
| `commentaire` | oui | Texte de l'avis |
| `telephoneEntrepriseLien` | oui | Même numéro au format E.164 pour `tel:` |
| `telephoneEntreprise` | oui | Téléphone de SAV3GROUP affiché |
| `siteUrl` | oui | URL du site dans la langue du courriel |
| `site` | oui | Nom de domaine affiché (ex. sav3group.com) |

## F-avis-client.en

**Objet :** `Thank you for your review – SAV3GROUP`

Fichiers : `gabarits/F-avis-client.en.html`, `gabarits/F-avis-client.en.txt`

| Variable | Obligatoire | Contenu |
|---|---|---|
| `logoUrl` | oui | URL absolue du logo PNG blanc (264 × 44, idéalement 528 × 88 pour les écrans haute densité) |
| `prenom` | oui | Prénom du client / candidat |
| `assetsUrl` | oui | URL absolue du dossier contenant `hex-or.png` (sans « / » final) |
| `note` | oui | Note de 1 à 5 |
| `etoilesPleines` | oui | « ★ » répété `note` fois |
| `etoilesVides` | oui | « ☆ » répété `5 − note` fois (chaîne vide si 5) |
| `commentaire` | oui | Texte de l'avis |
| `telephoneEntrepriseLien` | oui | Même numéro au format E.164 pour `tel:` |
| `telephoneEntreprise` | oui | Téléphone de SAV3GROUP affiché |
| `siteUrl` | oui | URL du site dans la langue du courriel |
| `site` | oui | Nom de domaine affiché (ex. sav3group.com) |
