# Décisions en attente — SAV3 Group

Claude Code : avant chaque lot, vérifie ici les décisions qui le bloquent.
Si une décision est « en attente », n'invente rien : signale-la et travaille sur le reste.

| ID | Question | Lot | Réponse | Statut |
|----|----------|-----|---------|--------|
| D1 | Nom officiel : « SAV3 Group » ou « SAV3GROUP » ? | 3 | Nom légal : **SAV3GROUP**, sans « Corporation Ottawa Ltd ». Appliqué partout (textes FR/EN, `site.ts`, données structurées, manifeste, README). « SAV3 Group » du texte client des services corrigé en « SAV3GROUP ». Images Open Graph refaites | décidé (23/11/2026) |
| D2 | Photo du hero : vraie photo de l'équipe ou image générée ? Si générée, approbation écrite du client. | 1 | | en attente |
| D3 | Supprimer `nettoyage-fenetre.jpg` (plus utilisée) ? | 1 | | en attente |
| D4 | Références S&I Cleaning et United approuvées par le client ? | 4 | Oui : autorisation confirmée par le client (voir D16). `site.references.partnersApproved` passé à `true` au lot 7 | décidé (23/11/2026), appliqué (lot 7) |
| D5 | Coordonnées : téléphone, courriel, adresse(s) | 3 | | en attente |
| D6 | 3 photos pour les services (commercial/institutionnel, résidentiel, industriel) : fournies par le client ou banque libre (Unsplash/Pexels, licence vérifiée) ? | 2 | Les cartes sont prêtes : brancher les photos dans `src/config/service-photos.ts` et remplir `imageAlt` (fr.ts/en.ts). En attendant, emplacement neutre marqué « Photo à remplacer ». Sources JPEG d'au moins 1400 px de large | en attente |
| D7 | Services : une page par service, ou une seule page /services avec ancres ? | 2 | Une seule page `/services/` avec ancres (#commercial, #residentiel, #industriel) : seul le contenu change | décidé (lot 2) |
| D8 | Ajouter des statistiques (Google Analytics, Plausible…) ? Si oui → bandeau cookies Loi 25 | 4 | | en attente |
| D9 | Source plus grande pour le hero ou cadre paysage ? En 4:5, la source 1536×1024 plafonnait à 1,62x en Retina en version bureau | 1 | Cadre carré (1:1) en version bureau : net à 2x avec la source actuelle. Une source plus grande reste la bienvenue | décidé (lot 1) |
| D10 | Texte alternatif du hero (l'ancien texte, qui parlait d'une fenêtre, était faux) | 1 | FR : « Préposée à l'entretien en polo noir aux couleurs de l'entreprise, qui essuie un bureau avec un chiffon en microfibre bleu ». EN : "Cleaner in a black company polo shirt wiping down a desk with a blue microfibre cloth" | décidé (lot 1), EN à relire au lot 5 |
| D11 | Hero mobile : image avant ou après le texte ? Et carte « Notre engagement » qui masquait le geste | 1 | Texte d'abord (le message prime, LCP texte rapide ≈ 0,1 s). La carte déborde désormais sous le cadre | décidé (lot 1) |
| D12 | « Commercial et institutionnel » : le texte client ne cite que commerces, bureaux et cliniques (et le sous-titre dit « Nos services d'entretien ménager commercial »). Le client veut-il une phrase sur l'institutionnel (écoles, édifices publics, établissements de santé) ? Rien n'a été ajouté | 2 | | en attente |
| D13 | Encadrés « Bon à savoir » retirés de /services/ au lot 2 (absents du texte client). Le client veut-il en remettre ? Anciens textes : commercial « En milieu de soins, nos interventions portent sur les zones non critiques — accueil, bureaux, salles d'attente et surfaces courantes — selon les protocoles applicables. » ; résidentiel « La liste des tâches, la fréquence et la durée de chaque visite sont convenues avec vous avant la première intervention. » ; spécialisé « Les vitres sont nettoyées lorsqu'elles sont accessibles, sans intervention en hauteur non prévue. Les méthodes pour les planchers et les tapis dépendent du revêtement et sont confirmées après évaluation. » | 2 | | en attente |
| D15 | Zone desservie | 3 | « Ottawa, Gatineau et leurs régions environnantes · Québec et Ontario » : pied de page (sur deux lignes), FAQ, accroche du pied de page, manifeste, données structurées (villes rattachées à leur province + provinces). Titres et descriptions SEO gardés courts (« Ottawa–Gatineau »), pastille et sur-titre du hero inchangés | décidé (23/11/2026) |
| D14 | Textes des cartes de l'accueil : 3 intitulés repris mot pour mot du texte client par catégorie (commercial : les 3 sous-titres ; résidentiel : ménage régulier, Airbnb, déménagement ; industriel : lavage mécanique, dégraissage, quais). Meta description de /services/ recomposée avec les termes du client. À faire valider | 2 | | en attente |
| D16 | Bandeau des logos (lot 7) : le client a-t-il l'autorisation écrite d'afficher les logos de GDI Services aux immeubles, MODERN, S&I Cleaning, United Services Group et La Trappe à Fromage ? (Élargit D4, qui ne couvrait que les noms S&I Cleaning et United.) | 7 | Oui : autorisation confirmée par le client pour les 5 logos. Bandeau « Ils nous font confiance » en place après « Expérience terrain » | décidé (23/11/2026), appliqué (lot 7) |
| D17 | Bandeau des logos : titre et éventuelle phrase d'introduction. La capture de référence dit « Ils nous font confiance », ce qui sous-entend des clients ; le client parle de « collaborateurs ». Quel texte exact, en FR et en EN ? | 7 | Titre FR : « Ils nous font confiance », sans phrase d'introduction. EN proposé : « They trust us », à relire au lot 5 | décidé (23/11/2026), EN à relire au lot 5 |
| D18 | Bandeau des logos : bouton Pause/Lecture ? | 7 | Oui, petit bouton rond icône seule (⏸/▶, 36 px) sous le bord droit du bandeau (23/11/2026). Il arrête durablement l'avance automatique (WCAG 2.2.2) ; le défilement à la main (doigt, pavé tactile, souris, clavier) reste possible. L'avance s'arrête aussi au survol, au focus clavier et pendant un geste, puis reprend 2 s après. Bouton masqué sans JavaScript et avec `prefers-reduced-motion: reduce` (grille statique) | décidé (23/11/2026) |

## Checklist avant publication
- [ ] D1 à D18 tranchées
- [ ] Politique de confidentialité finalisée
- [ ] Aucune image ou référence non approuvée par le client
- [ ] Coordonnées réelles partout (site.ts, footer, données structurées)
- [ ] Version EN validée
