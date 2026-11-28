import type { ImageMetadata } from 'astro';

/**
 * Galerie « Réalisations » de la page Peinture (lot 9, D27). Aucune photo fournie pour l'instant :
 * une valeur `null` affiche un emplacement « Photo à venir ».
 *
 * Pour ajouter une photo :
 *  1. déposer le JPEG dans src/assets/photos/peinture/ (au moins 1200 px de large) ;
 *  2. l'importer ici et remplacer `null` par l'import, par exemple :
 *       import realisation1 from '../assets/photos/peinture/realisation-1.jpg';
 *       'realisation-1': realisation1,
 *  3. remplir `imageAlt` de l'élément correspondant dans `painting.gallery.items` (fr.ts et en.ts),
 *     en décrivant la photo réellement affichée.
 * Pour ajouter un emplacement : une nouvelle clé ici et un nouvel élément dans `painting.gallery.items`.
 */
export const paintingGallery = {
  'realisation-1': null,
  'realisation-2': null,
  'realisation-3': null,
  'realisation-4': null,
  'realisation-5': null,
  'realisation-6': null,
} satisfies Record<string, ImageMetadata | null> as Record<string, ImageMetadata | null>;
