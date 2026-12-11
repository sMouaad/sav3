import type { ImageMetadata } from 'astro';
import director from '../assets/photos/equipe/directeur-operations.jpg';
import edilbertoJimenez from '../assets/photos/equipe/edilberto-jimenez.jpg';
import louineMarckRolens from '../assets/photos/equipe/louine-marck-rolens.jpg';
import saidZouak from '../assets/photos/equipe/said-zouak.jpg';
import abigailBercy from '../assets/photos/equipe/abigail-bercy.jpg';
import birameNdiaye from '../assets/photos/equipe/birame-ndiaye.jpg';
import akramAmezile from '../assets/photos/equipe/akram-amezile.jpg';
import mameAlassaneLayeDiop from '../assets/photos/equipe/mame-alassane-laye-diop.jpg';
import brel from '../assets/photos/equipe/brel.jpg';
import oliva from '../assets/photos/equipe/oliva.jpg';

/**
 * Photos de l'équipe (page À propos, décision D24). Fournies par le client le 24/11/2026
 * (PNG d'origine fournis par le client, convertis en JPEG qualité 88 ; originaux supprimés le 28/11/2026).
 * Noms des personnes fournis par le client le 24/11/2026 (noms des fichiers PNG).
 * Mame Alassane Laye Diop, Brel et Oliva : photos et noms fournis le 29/11/2026 (D37).
 * Edilberto Jimenez (directeur de l'administration) : photo, poste et coordonnées fournis le 11/12/2026 (D42).
 *
 * Les noms, postes et textes alternatifs sont dans `about.team.members` (src/i18n/fr.ts et en.ts),
 * qui renvoient à ces photos par leur clé. Pour ajouter une personne :
 *  1. déposer son portrait JPEG vertical (3:4, au moins 1000 px de large) dans src/assets/photos/equipe/ ;
 *  2. l'importer ci-dessous et lui donner une clé ;
 *  3. ajouter une entrée dans `about.team.members` (FR et EN) avec cette clé et un `imageAlt` qui décrit la photo.
 */
export const teamPhotos = {
  director,
  edilbertoJimenez,
  louineMarckRolens,
  saidZouak,
  abigailBercy,
  birameNdiaye,
  akramAmezile,
  mameAlassaneLayeDiop,
  brel,
  oliva,
} satisfies Record<string, ImageMetadata>;

export function teamPhoto(key: string): ImageMetadata {
  const photo = (teamPhotos as Record<string, ImageMetadata>)[key];
  if (!photo) throw new Error(`Photo d'équipe inconnue : « ${key} » (voir src/config/team.ts)`);
  return photo;
}
