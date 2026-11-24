import type { ImageMetadata } from 'astro';
import commercialPhoto from '../assets/photos/service-commercial.jpg';
import residentialPhoto from '../assets/photos/service-residentiel.jpg';
import industrialPhoto from '../assets/photos/service-industriel.jpg';

export type ServiceKey = 'commercial' | 'residential' | 'industrial';

/**
 * Photos de fond des cartes de services (accueil). Fournies par le client (décision D6, 23/11/2026).
 * Une valeur `null` affiche un emplacement neutre marqué « Photo à remplacer ».
 *
 * Pour changer une photo :
 *  1. déposer le JPEG dans src/assets/photos/ (au moins 1400 px de large) ;
 *  2. remplacer l'import ci-dessous ;
 *  3. mettre à jour `imageAlt` de la catégorie dans src/i18n/fr.ts et en.ts (décrire la photo réellement affichée) ;
 *  4. au besoin, ajuster le point de cadrage (`.svc__img--<clé>`) dans ServicesOverview.astro.
 */
export const servicePhotos: Record<ServiceKey, ImageMetadata | null> = {
  commercial: commercialPhoto,
  residential: residentialPhoto,
  industrial: industrialPhoto,
};


/* -------------------------------------------------------------------------- */
/* Photos de fond des prestations (page Services)                              */
/* -------------------------------------------------------------------------- */
import decapageCirage from '../assets/photos/services/commercial/decapage-cirage.jpg';
import polissageLustrage from '../assets/photos/services/commercial/polissage-lustrage.jpg';
import lavageMecanique from '../assets/photos/services/commercial/lavage-mecanique.jpg';
import nettoyageProfondeurSols from '../assets/photos/services/commercial/nettoyage-profondeur-sols.jpg';
import tapisCarpettes from '../assets/photos/services/commercial/tapis-carpettes.jpg';
import commercesBureaux from '../assets/photos/services/commercial/commerces-bureaux.jpg';
import toilettesSallesPause from '../assets/photos/services/commercial/toilettes-salles-pause.jpg';
import entreesEspacesCommuns from '../assets/photos/services/commercial/entrees-espaces-communs.jpg';
import desinfectionPointsContact from '../assets/photos/services/commercial/desinfection-points-contact.jpg';
import preposeDeJour from '../assets/photos/services/commercial/prepose-de-jour.jpg';
import apresConstruction from '../assets/photos/services/commercial/apres-construction.jpg';
import profondeurPonctuel from '../assets/photos/services/commercial/profondeur-ponctuel.jpg';
import airbnbCourteDuree from '../assets/photos/services/residentiel/airbnb-courte-duree.jpg';
import avantLocation from '../assets/photos/services/residentiel/avant-location.jpg';
import demenagement from '../assets/photos/services/residentiel/demenagement.jpg';
import menageRegulier from '../assets/photos/services/residentiel/menage-regulier.jpg';
import grandMenage from '../assets/photos/services/residentiel/grand-menage.jpg';
import lavageVitres from '../assets/photos/services/residentiel/lavage-vitres.jpg';

/**
 * Une photo par prestation, fournie par le client (24/11/2026), associée par son nom de fichier d'origine.
 * Chaque prestation de src/i18n/fr.ts qui a un champ `photo` pointe vers une clé de cette table,
 * et son `imageAlt` décrit la photo. Une prestation sans `photo` n'affiche que son titre.
 *
 * Photos manquantes : les 6 prestations « Industriel ».
 */
export const serviceItemPhotos = {
  'decapage-cirage': decapageCirage,
  'polissage-lustrage': polissageLustrage,
  'lavage-mecanique': lavageMecanique,
  'nettoyage-profondeur-sols': nettoyageProfondeurSols,
  'tapis-carpettes': tapisCarpettes,
  'commerces-bureaux': commercesBureaux,
  'toilettes-salles-pause': toilettesSallesPause,
  'entrees-espaces-communs': entreesEspacesCommuns,
  'desinfection-points-contact': desinfectionPointsContact,
  'prepose-de-jour': preposeDeJour,
  'apres-construction': apresConstruction,
  'profondeur-ponctuel': profondeurPonctuel,
  'airbnb-courte-duree': airbnbCourteDuree,
  'avant-location': avantLocation,
  demenagement,
  'menage-regulier': menageRegulier,
  'grand-menage': grandMenage,
  'lavage-vitres': lavageVitres,
} satisfies Record<string, ImageMetadata>;

export type ServiceItemPhoto = keyof typeof serviceItemPhotos;
