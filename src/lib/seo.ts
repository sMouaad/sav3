import { site } from '../config/site';
import { htmlLang, routes, type Lang } from '../i18n/routes';

/** Données structurées schema.org (JSON-LD). Aucune donnée non confirmée n'est ajoutée. */

/** Types schema.org de l'entreprise : entretien ménager et peinture (lot 9). */
const organizationTypes = ['CleaningService', 'HousePainter'];
const organizationId = (origin: string) => `${origin}/#organization`;

const areaServedLd = () =>
  site.areaServed.map((area) => ({
    '@type': area.type,
    name: area.name,
    ...('province' in area ? { containedInPlace: { '@type': 'State', name: area.province } } : {}),
  }));

/** Un service du catalogue : nom affiché et page (ou ancre) qui le présente. */
export interface CatalogService {
  name: string;
  href: string;
}

export function organizationLd(lang: Lang, origin: string, description: string, catalog?: { name: string; services: CatalogService[] }) {
  const { phone, email, address } = site.contact;
  return {
    '@context': 'https://schema.org',
    '@type': organizationTypes,
    '@id': organizationId(origin),
    name: site.legalName,
    ...(site.shortName !== site.legalName ? { alternateName: site.shortName } : {}),
    url: new URL(routes.home[lang], origin).href,
    logo: `${origin}/icon-512.png`,
    image: `${origin}/og-image-${lang}.jpg`,
    description,
    slogan: site.motto.join(' • '),
    areaServed: areaServedLd(),
    availableLanguage: [htmlLang.fr, htmlLang.en],
    ...(phone ? { telephone: phone } : {}),
    ...(email ? { email } : {}),
    ...(address
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: address.street,
            addressLocality: address.city,
            addressRegion: address.region,
            postalCode: address.postalCode,
            addressCountry: address.country,
          },
        }
      : {}),
    // Catalogue des services, sans prix (aucun tarif n'est publié).
    ...(catalog?.services.length
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: catalog.name,
            itemListElement: catalog.services.map((service) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: service.name, url: new URL(service.href, origin).href },
            })),
          },
        }
      : {}),
  };
}

/** Page d'un service (ex. /peinture/) : le fournisseur renvoie à l'organisation décrite sur l'accueil (@id). */
export function serviceLd(origin: string, service: { name: string; serviceType: string; description: string; href: string; lang: Lang }) {
  const url = new URL(service.href, origin).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: service.name,
    serviceType: service.serviceType,
    description: service.description,
    url,
    inLanguage: htmlLang[service.lang],
    areaServed: areaServedLd(),
    provider: {
      '@type': organizationTypes,
      '@id': organizationId(origin),
      name: site.legalName,
      url: new URL(routes.home[service.lang], origin).href,
    },
  };
}

export function websiteLd(lang: Lang, origin: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    url: new URL(routes.home[lang], origin).href,
    name: site.legalName,
    inLanguage: htmlLang[lang],
    publisher: { '@id': organizationId(origin) },
  };
}

export function breadcrumbLd(items: { name: string; href: string }[], origin: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: new URL(item.href, origin).href,
    })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}
