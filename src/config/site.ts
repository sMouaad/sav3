/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CONFIGURATION DE L'ENTREPRISE — à valider par la direction avant le lancement
 * ─────────────────────────────────────────────────────────────────────────────
 *  Toutes les informations sensibles ou à confirmer sont regroupées ici.
 *  Une valeur `null` n'est jamais affichée : rien n'est inventé sur le site.
 *  Après modification : `npm run build` (ou un nouveau déploiement Cloudflare).
 */

export interface PostalAddress {
  street: string;
  city: string;
  region: string; // ex. 'ON' ou 'QC'
  postalCode: string;
  country: string; // ex. 'CA'
}

/**
 * Personne responsable de la protection des renseignements personnels (Loi 25). La loi exige de publier son titre
 * et ses coordonnées ; le titre affiché est `privacy.officerRole` (fr.ts/en.ts). `name` est facultatif (null = non affiché).
 */
export interface PrivacyOfficer {
  name: string | null;
  email: string;
}

export const site = {
  /** Nom légal confirmé par le client (D1) : SAV3GROUP, sans autre mention. */
  legalName: 'SAV3GROUP',
  shortName: 'SAV3GROUP',
  motto: ['Power', 'Passion', 'Integrity'] as const,

  /** TEMPORARY MAINTENANCE NOTICE - remove after update (src/components/MaintenanceNotice.astro). false = avis masqué (site en ligne, 29/11/2026). */
  maintenanceNotice: false,
  /**
   * Zone desservie (données structurées) : Ottawa, Gatineau et leurs régions environnantes, Québec et Ontario.
   * Les villes sont rattachées à leur province pour lever toute ambiguïté.
   */
  areaServed: [
    { type: 'City', name: 'Ottawa', province: 'Ontario' },
    { type: 'City', name: 'Gatineau', province: 'Québec' },
    { type: 'State', name: 'Ontario' },
    { type: 'State', name: 'Québec' },
  ] as const,

  /**
   * Validation de la propriété Google Search Console (balise meta, propriété « https://sav3group.com/ », 29/11/2026).
   * Ne pas supprimer : Google retire le statut de propriétaire si la balise disparaît. null = balise absente.
   */
  googleSiteVerification: 'cCgLNhEK4tGFzI-GYWt0drLyk9Qv7N4q4fiVtj-QlEc' as string | null,

  /** Coordonnées publiques. Téléphone et courriel fournis par le client (D5, 24/11/2026) ; adresse encore à fournir. */
  contact: {
    /** Format affiché tel quel, ex. '613 555-0123'. Le lien tel: est calculé par `telHref`. */
    phone: '+1 (647) 914-0426' as string | null,
    email: 'info@sav3group.com' as string | null,
    address: null as PostalAddress | null,
  },

  /**
   * Coordonnées directes de membres de l'équipe, affichées sous leur portrait (page À propos).
   * Clé = clé de la photo dans src/config/team.ts. Fournies par le client le 24/11/2026 (edilbertoJimenez : 11/12/2026,
   * courriel donné « Admin@sav3groupe.com », corrigé en admin@sav3group.com, D42).
   */
  teamContacts: {
    director: { phone: '+1 (514) 466-5997', email: 'smohamed@sav3group.com' },
    edilbertoJimenez: { phone: '+1 (343) 998-4888', email: 'admin@sav3group.com' },
  } as Record<string, { phone: string | null; email: string | null }>,

  /**
   * Envoi des formulaires par courriel (D29, D39, D41) : Worker Cloudflare (worker/index.ts) et service de
   * courriel de Cloudflare. `from` doit appartenir au domaine activé dans Cloudflare (Email Sending).
   * Les réponses des clients vont à `replyTo`.
   */
  forms: {
    from: { name: 'SAV3GROUP', email: 'soumissions@sav3group.com' },
    replyTo: 'info@sav3group.com',
    /**
     * Destinataires (doivent être vérifiés dans Cloudflare, Email Routing → Destination addresses, plan gratuit).
     * Temporairement smohamed@ seulement (29/11/2026) : info@ n'est pas encore vérifié, et une seule adresse non
     * vérifiée fait refuser tout l'envoi. Remettre info@ une fois vérifiée (soumissions : les deux ; candidatures : info@).
     */
    quoteTo: ['smohamed@sav3group.com'],
    careersTo: ['smohamed@sav3group.com'],
    /**
     * Courriel de confirmation à la personne qui remplit le formulaire. Désactivé : plan Workers gratuit choisi
     * (29/11/2026, D41), qui n'envoie qu'aux adresses vérifiées du compte. Passer à true avec le plan Workers Paid,
     * et remettre la mention de la confirmation dans la politique de confidentialité (privacy, fr.ts et en.ts).
     */
    sendConfirmation: false,
  },

  /** Références d'expérience (README, point 2). */
  references: {
    /** Afficher le bandeau des logos collaborateurs (lot 7, src/config/partner-logos.ts). */
    showPartners: true,
    /** Autorisation confirmée par le client pour les 5 logos (D4, D16). false = mention « à confirmer » sous le bandeau. */
    partnersApproved: true,
  },

  /** Politique de confidentialité (README, point 5). */
  privacy: {
    /** true = encadré « Document provisoire » retiré, page indexable et listée dans le sitemap (validée le 01/12/2026). */
    finalized: true,
    /**
     * Personne responsable de la protection des renseignements personnels (Loi 25) : titre et courriel publiés,
     * sans nom (choix du 01/12/2026). null = phrase d'attente `privacy.officerPending`.
     */
    officer: { name: null, email: 'info@sav3group.com' } as PrivacyOfficer | null,
    /** Date de dernière mise à jour affichée (AAAA-MM-JJ). */
    lastUpdated: '2026-12-01',
  },
};

export type Site = typeof site;

/** Lien tel: à partir du numéro affiché. */
export const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '')}`;
