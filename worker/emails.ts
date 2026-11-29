/**
 * Courriels envoyés par le Worker. Mise en page et textes : gabarits Claude Design (worker/courriels/,
 * source dans docs/courriles exemples/). Ce module prépare seulement les données de chaque gabarit
 * (voir docs/courriles exemples/VARIABLES.md).
 *
 * A soumission → équipe (FR)   B soumission → client (FR/EN)
 * C candidature → équipe (FR)  D candidature → candidat (FR/EN)
 * (E et F, courriels des avis, retirés avec le formulaire d'avis le 29/11/2026.)
 */
import { useT } from '../src/i18n';
import type { Lang } from '../src/i18n/routes';
import { site, telHref } from '../src/config/site';
import type { Submission } from './forms';
import { renderEmail, type TemplateData, type TemplateName } from './templates';

export interface Email {
  subject: string;
  html: string;
  text: string;
}

const LANGUAGE_NAMES: Record<Lang, string> = { fr: 'Français', en: 'Anglais' };

/** Numéro au format E.164 pour les liens tel: (ex. +18195550123). */
const e164 = (phone: string) => telHref(phone).replace(/^tel:/, '');

/** Variables communes à tous les gabarits. */
function common(origin: string, lang: Lang): TemplateData {
  const phone = site.contact.phone ?? '';
  return {
    logoUrl: `${origin}/email/logo-sav3group.png`,
    assetsUrl: `${origin}/email`,
    site: new URL(origin).host,
    siteUrl: `${origin}${lang === 'en' ? '/en/' : '/'}`,
    telephoneEntreprise: phone,
    telephoneEntrepriseLien: phone ? e164(phone) : '',
  };
}

const sentAt = (date: Date) =>
  new Intl.DateTimeFormat('fr-CA', { dateStyle: 'long', timeStyle: 'short', timeZone: 'America/Toronto' }).format(date);

const toLines = (rows: { label: string; value: string }[]) => rows.map((r) => ({ libelle: r.label, valeur: r.value }));

const variant = (base: string, lang: Lang) => `${base}.${lang}` as TemplateName;

/* ---------- Soumission et candidature ---------- */

/** Courriel interne (A ou C), toujours en français. */
export function teamEmail(s: Submission, origin: string, now: Date): Email {
  const isQuote = s.form === 'soumission';
  const serviceLabel = s.rows('fr').find((r) => r.label === useT('fr').quote.fields.service)?.value ?? s.service;
  return renderEmail(isQuote ? 'A-soumission-equipe.fr' : 'C-candidature-equipe.fr', {
    ...common(origin, 'fr'),
    service: serviceLabel,
    nom: s.name,
    entreprise: s.company,
    courriel: s.email,
    telephone: s.phone,
    telephoneLien: e164(s.phone),
    lignes: toLines(s.rows('fr')),
    message: s.message,
    date: sentAt(now),
    langue: LANGUAGE_NAMES[s.lang],
  });
}

/** Confirmation (B ou D) dans la langue du formulaire. */
export function clientEmail(s: Submission, origin: string): Email {
  const base = s.form === 'soumission' ? 'B-soumission-client' : 'D-candidature-client';
  return renderEmail(variant(base, s.lang), {
    ...common(origin, s.lang),
    prenom: s.firstName,
    lignes: toLines([...s.contactRows(s.lang), ...s.rows(s.lang)]),
    message: s.message,
  });
}
