import type { ImageMetadata } from 'astro';

export type ServiceKey = 'commercial' | 'residential' | 'industrial';

/**
 * Photos de fond des cartes de services (accueil).
 *
 * À REMPLACER — décision D6 en attente (photos fournies par le client ou banque libre à licence vérifiée).
 * Tant qu'une valeur est `null`, la carte affiche un emplacement neutre marqué « Photo à remplacer ».
 *
 * Pour brancher une photo :
 *  1. déposer le JPEG dans src/assets/photos/ (au moins 1400 px de large) ;
 *  2. l'importer ici, ex. `import commercialPhoto from '../assets/photos/service-commercial.jpg';` ;
 *  3. remplacer `null` par l'import ;
 *  4. remplir `imageAlt` de la catégorie dans src/i18n/fr.ts et en.ts (décrire la photo réellement affichée).
 */
export const servicePhotos: Record<ServiceKey, ImageMetadata | null> = {
  commercial: null,
  residential: null,
  industrial: null,
};
