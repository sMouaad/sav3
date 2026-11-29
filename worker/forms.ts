/**
 * Description et validation des deux formulaires (soumission, candidature) côté serveur.
 * Les libellés viennent des dictionnaires du site (src/i18n) : un seul endroit pour les textes.
 * Les valeurs transmises sont toujours en français (`value` des options) ; on les réaffiche
 * avec le libellé de la langue du courriel.
 */
import { useT } from '../src/i18n';
import type { Lang } from '../src/i18n/routes';

export type FormName = 'soumission' | 'candidature';

type Option = { readonly value: string; readonly label: string };
interface FieldSpec {
  name: string;
  label: (lang: Lang) => string;
  options?: (lang: Lang) => readonly Option[];
  required?: boolean;
  multiple?: boolean;
  max: number;
  /** Affiché seulement si la condition est vraie (ex. champs peinture). */
  when?: (data: FormData) => boolean;
}

export interface Row {
  label: string;
  value: string;
}

/** Résultat d'une soumission valide. */
export interface Submission {
  form: FormName;
  lang: Lang;
  name: string;
  firstName: string;
  email: string;
  phone: string;
  company: string;
  /** Valeur du service demandé (soumission). */
  service: string;
  /** Lignes du récapitulatif, sans les coordonnées ni le message libre, dans une langue donnée. */
  rows: (lang: Lang) => Row[];
  /** Coordonnées (pour le courriel interne). */
  contactRows: (lang: Lang) => Row[];
  message: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PAINTING = 'Peinture';

const quoteFields: FieldSpec[] = [
  { name: 'type_batiment', label: (l) => useT(l).quote.fields.type, options: (l) => useT(l).quote.types, required: true, max: 80 },
  { name: 'service', label: (l) => useT(l).quote.fields.service, options: (l) => useT(l).quote.services, required: true, max: 80 },
  {
    name: 'peinture_zone[]',
    label: (l) => useT(l).quote.painting.zone,
    options: (l) => useT(l).quote.painting.zones,
    multiple: true,
    max: 80,
    when: (d) => d.get('service') === PAINTING,
  },
  {
    name: 'peinture_lieu',
    label: (l) => useT(l).quote.painting.place,
    options: (l) => useT(l).quote.painting.places,
    max: 80,
    when: (d) => d.get('service') === PAINTING,
  },
  { name: 'peinture_surface', label: (l) => useT(l).quote.painting.size, max: 120, when: (d) => d.get('service') === PAINTING },
  { name: 'ville', label: (l) => useT(l).quote.fields.city, options: (l) => useT(l).quote.cities, required: true, max: 80 },
  { name: 'superficie', label: (l) => useT(l).quote.fields.area, max: 80 },
  { name: 'frequence', label: (l) => useT(l).quote.fields.frequency, options: (l) => useT(l).quote.frequencies, max: 80 },
  { name: 'visite', label: (l) => useT(l).quote.fields.visit, options: (l) => useT(l).quote.visits, max: 80 },
  { name: 'contact_prefere', label: (l) => useT(l).quote.fields.contactPref, options: (l) => useT(l).quote.contactPrefs, max: 80 },
];

const careersFields: FieldSpec[] = [
  { name: 'ville', label: (l) => useT(l).forms.fields.city, options: (l) => useT(l).careers.cities, required: true, max: 80 },
  { name: 'experience', label: (l) => useT(l).careers.fields.experience, options: (l) => useT(l).careers.experiences, max: 80 },
  {
    name: 'disponibilite[]',
    label: (l) => useT(l).careers.fields.availability,
    options: (l) => useT(l).careers.availabilities,
    multiple: true,
    max: 80,
  },
];

const clean = (v: FormDataEntryValue | null, max: number) =>
  typeof v === 'string' ? v.replace(/\r\n?/g, '\n').trim().slice(0, max) : '';
/** Pour les champs sur une ligne (objet du courriel compris) : aucun retour à la ligne. */
const oneLine = (v: FormDataEntryValue | null, max: number) => clean(v, max).replace(/\s+/g, ' ');

export class ValidationError extends Error {}

/**
 * Valide la soumission. Lève ValidationError si un champ obligatoire manque ou si une valeur
 * ne fait pas partie des choix proposés (formulaire modifié à la main ou robot).
 */
export function parseSubmission(form: FormName, data: FormData): Submission {
  const lang: Lang = data.get('langue') === 'en' ? 'en' : 'fr';
  const specs = form === 'soumission' ? quoteFields : careersFields;

  const name = oneLine(data.get('nom'), 100);
  const email = oneLine(data.get('courriel'), 180);
  const phone = oneLine(data.get('telephone'), 30);
  const company = form === 'soumission' ? oneLine(data.get('entreprise'), 120) : '';
  const message = clean(data.get(form === 'soumission' ? 'details' : 'message'), 3000);

  if (!name) throw new ValidationError('nom');
  if (!EMAIL.test(email)) throw new ValidationError('courriel');
  if (phone.replace(/\D/g, '').length < 10) throw new ValidationError('telephone');
  if (data.get('consentement') !== 'oui') throw new ValidationError('consentement');

  // Valeurs retenues par champ (toujours les `value` françaises).
  const values = new Map<string, string[]>();
  for (const spec of specs) {
    if (spec.when && !spec.when(data)) continue;
    const raw = (spec.multiple ? data.getAll(spec.name) : [data.get(spec.name)])
      .map((v) => oneLine(v, spec.max))
      .filter(Boolean);
    if (spec.required && raw.length === 0) throw new ValidationError(spec.name);
    if (spec.options) {
      const allowed = new Set(spec.options('fr').map((o) => o.value));
      if (raw.some((v) => !allowed.has(v))) throw new ValidationError(spec.name);
    }
    if (raw.length) values.set(spec.name, raw);
  }

  const rows = (l: Lang): Row[] =>
    specs
      .filter((spec) => values.has(spec.name))
      .map((spec) => {
        const opts = spec.options?.(l);
        const shown = values.get(spec.name)!.map((v) => opts?.find((o) => o.value === v)?.label ?? v);
        return { label: spec.label(l), value: shown.join(', ') };
      });

  const contactRows = (l: Lang): Row[] => {
    const f = useT(l).forms.fields;
    return [
      { label: f.name, value: name },
      ...(company ? [{ label: f.company, value: company }] : []),
      { label: f.email, value: email },
      { label: f.phone, value: phone },
    ];
  };

  return {
    form,
    lang,
    name,
    firstName: name.split(' ')[0],
    email,
    phone,
    company,
    service: values.get('service')?.[0] ?? '',
    rows,
    contactRows,
    message,
  };
}
