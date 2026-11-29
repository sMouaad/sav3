/**
 * Avis clients publiés (D40) : src/data/avis.json, lu au build. Aucune base de données.
 *
 * Publier un avis : ajouter une entrée à avis.json (même format que avis-dev.json), puis remettre le site
 * en ligne. Seuls des avis RÉELS, recueillis avec l'accord du client, y sont ajoutés (CLAUDE.md, D40).
 * Il n'y a pas de formulaire d'avis sur le site (retiré le 29/11/2026).
 *
 * avis-dev.json : 20 avis FICTIFS pour tester l'affichage. Utilisés seulement par `npm run dev`
 * (import.meta.env.DEV) : jamais dans un build, donc jamais en ligne.
 */
import published from './avis.json';

export const REVIEW_SERVICES = ['commercial', 'residentiel', 'industriel', 'peinture'] as const;
export type ReviewService = (typeof REVIEW_SERVICES)[number];

export interface PublishedReview {
  prenom: string;
  /** Initiale du nom de famille, sans point (« T »). */
  initialeNom: string;
  ville: string;
  service: ReviewService;
  note: number;
  commentaire: string;
  /** Mois de l'avis, AAAA-MM. */
  date: string;
  langue: 'fr' | 'en';
}

/** Vérifie chaque avis (fichier modifié à la main) : une erreur fait échouer le build avec un message clair. */
function check(list: unknown[], file: string): PublishedReview[] {
  return list.map((raw, i) => {
    const r = raw as PublishedReview;
    const where = `${file}, avis n° ${i + 1}`;
    if (!r.prenom?.trim() || !r.initialeNom?.trim()) throw new Error(`${where} : prénom ou initiale du nom manquant`);
    if (!REVIEW_SERVICES.includes(r.service)) throw new Error(`${where} : service « ${r.service} » inconnu (${REVIEW_SERVICES.join(', ')})`);
    if (!Number.isInteger(r.note) || r.note < 1 || r.note > 5) throw new Error(`${where} : note invalide (1 à 5)`);
    if (!r.commentaire?.trim()) throw new Error(`${where} : commentaire vide`);
    if (!/^\d{4}-\d{2}$/.test(r.date ?? '')) throw new Error(`${where} : date invalide (format AAAA-MM)`);
    if (r.langue !== 'fr' && r.langue !== 'en') throw new Error(`${where} : langue invalide (fr ou en)`);
    return { ...r, ville: r.ville ?? '', initialeNom: r.initialeNom.replace(/\.$/, '').toLocaleUpperCase('fr-CA') };
  });
}

/** Avis à afficher, du plus récent au plus ancien. */
export async function loadReviews(): Promise<PublishedReview[]> {
  const list = check(published, 'src/data/avis.json');
  if (import.meta.env.DEV) {
    const dev = (await import('./avis-dev.json')).default;
    list.push(...check(dev, 'src/data/avis-dev.json'));
  }
  return list.sort((a, b) => b.date.localeCompare(a.date));
}
