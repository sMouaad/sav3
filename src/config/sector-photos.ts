import type { ImageMetadata } from 'astro';
import officePhoto from '../assets/photos/corridor-bureaux.jpg';
import retailPhoto from '../assets/photos/sectors/magasin.jpg';
import clinicPhoto from '../assets/photos/sectors/clinique.jpg';
import residentialPhoto from '../assets/photos/sectors/residence.jpg';
import constructionPhoto from '../assets/photos/sectors/construction.jpg';
import warehousePhoto from '../assets/photos/sectors/entrepot.jpg';

/** Un secteur est identifié par l'icône déclarée dans `home.sectors.items` (fr.ts / en.ts). */
export type SectorKey = 'briefcase' | 'store' | 'stethoscope' | 'house' | 'hardHat' | 'warehouse';

/**
 * Photos de fond des tuiles « Secteurs d'activité » (accueil). Fournies par le client (24/11/2026).
 *
 * Pour changer une photo :
 *  1. déposer le JPEG dans src/assets/photos/sectors/ (au moins 1400 px de large) ;
 *  2. remplacer l'import ci-dessus ;
 *  3. mettre à jour `imageAlt` du secteur dans src/i18n/fr.ts et en.ts (décrire la photo réellement affichée).
 */
export const sectorPhotos: Record<SectorKey, ImageMetadata> = {
  briefcase: officePhoto,
  store: retailPhoto,
  stethoscope: clinicPhoto,
  house: residentialPhoto,
  hardHat: constructionPhoto,
  warehouse: warehousePhoto,
};

/** Photo d'un secteur ; un secteur sans photo fait échouer le build plutôt que d'afficher une tuile vide. */
export function sectorPhoto(key: string): ImageMetadata {
  const photo = sectorPhotos[key as SectorKey];
  if (!photo) throw new Error(`Aucune photo pour le secteur « ${key} » (src/config/sector-photos.ts).`);
  return photo;
}
