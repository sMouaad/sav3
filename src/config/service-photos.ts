import type { ImageMetadata } from 'astro';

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
import lavageMecaniqueIndustriel from '../assets/photos/services/industriel/lavage-mecanique-industriel.jpg';
import degraissageSols from '../assets/photos/services/industriel/degraissage-sols.jpg';
import quaisChargement from '../assets/photos/services/industriel/quais-chargement.jpg';
import depoussierageSurfaces from '../assets/photos/services/industriel/depoussierage-surfaces.jpg';
import espacesPersonnel from '../assets/photos/services/industriel/espaces-personnel.jpg';
import apresTravauxIndustriel from '../assets/photos/services/industriel/apres-travaux-industriel.jpg';
/* Lavage à haute pression (lot 16, 13/12/2026) : utilisée en Commercial et en Résidentiel. */
import lavageHautePression from '../assets/photos/services/lavage-haute-pression.jpg';

/**
 * Une photo par prestation, fournie par le client (commercial et résidentiel le 24/11/2026,
 * industriel le 29/11/2026), associée par son nom de fichier d'origine (industriel : d'après le contenu de la photo).
 * Chaque prestation de src/i18n/fr.ts qui a un champ `photo` pointe vers une clé de cette table,
 * et son `imageAlt` décrit la photo. Une prestation sans `photo` n'affiche que son titre.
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
  'lavage-mecanique-industriel': lavageMecaniqueIndustriel,
  'degraissage-sols': degraissageSols,
  'quais-chargement': quaisChargement,
  'depoussierage-surfaces': depoussierageSurfaces,
  'espaces-personnel': espacesPersonnel,
  'apres-travaux-industriel': apresTravauxIndustriel,
  'lavage-haute-pression': lavageHautePression,
} satisfies Record<string, ImageMetadata>;

export type ServiceItemPhoto = keyof typeof serviceItemPhotos;
