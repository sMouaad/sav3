import type { ImageMetadata } from 'astro';
import gdi from '../assets/photos/logo-collab/gdi.png';
import modern from '../assets/photos/logo-collab/modern.png';
import siCleaning from '../assets/photos/logo-collab/si-cleaning.png';
import unitedServicesGroup from '../assets/photos/logo-collab/united-services-group.png';
import laTrappeAFromage from '../assets/photos/logo-collab/la-trappe-a-fromage.png';

/**
 * Logos du bandeau « Ils nous font confiance » (accueil), dans l'ordre d'affichage.
 * Affichage autorisé par le client pour les 5 entreprises (décisions D4 et D16).
 * `name` sert de texte alternatif : le nom de l'entreprise seul, sans « logo de ».
 *
 * Sources : PNG transparents rognés à la limite du dessin, 800 × 400 px au plus.
 * Pour ajouter un logo : déposer le PNG dans src/assets/photos/logo-collab/ (nom en slug),
 * l'importer ici et l'ajouter à la liste. La taille affichée est calculée par PartnerLogos.astro.
 */
export interface PartnerLogo {
  name: string;
  image: ImageMetadata;
}

export const partnerLogos: PartnerLogo[] = [
  { name: 'GDI Services aux immeubles', image: gdi },
  { name: 'MODERN', image: modern },
  { name: 'S&I Cleaning', image: siCleaning },
  { name: 'United Services Group', image: unitedServicesGroup },
  { name: 'La Trappe à Fromage', image: laTrappeAFromage },
];
