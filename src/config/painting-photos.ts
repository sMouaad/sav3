import type { ImageMetadata } from 'astro';
import maisons from '../assets/photos/peinture/lieux/maisons.jpg';
import logements from '../assets/photos/peinture/lieux/logements.jpg';
import espacesCommuns from '../assets/photos/peinture/lieux/espaces-communs.jpg';
import bureauxCommerces from '../assets/photos/peinture/lieux/bureaux-commerces.jpg';
import entreLocataires from '../assets/photos/peinture/lieux/entre-locataires.jpg';
import renovationDemenagement from '../assets/photos/peinture/lieux/renovation-demenagement.jpg';

/**
 * Photos de fond des tuiles « Ce que nous peignons » de la page Peinture (D36, fournies le 29/11/2026).
 * Chaque élément de `painting.places.items` (fr.ts et en.ts) pointe vers une clé de cette table
 * par son champ `photo`, et son `imageAlt` décrit la photo. Une clé inconnue fait échouer le build.
 *
 * Pour changer une photo : remplacer le JPEG (au moins 1400 px de large, 16:9) ou l'import ci-dessous,
 * puis mettre à jour `imageAlt` dans fr.ts et en.ts.
 */
export const paintingPlacePhotos = {
  maisons,
  logements,
  'espaces-communs': espacesCommuns,
  'bureaux-commerces': bureauxCommerces,
  'entre-locataires': entreLocataires,
  'renovation-demenagement': renovationDemenagement,
} satisfies Record<string, ImageMetadata>;

export type PaintingPlacePhoto = keyof typeof paintingPlacePhotos;
