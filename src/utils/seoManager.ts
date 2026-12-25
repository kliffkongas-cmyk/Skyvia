import { FAQ_ITEMS, LangCode } from '../data/travelData';
import { LEGAL_PAGES, LegalPageId } from '../data/legalPagesData';

const SEO_TITLES: Record<LangCode, (country: string) => string> = {
  en: (country) => `Skyvia ${country} – Compare Flights, Hotels, Cars & eSIM`,
  ar: (country) => `Skyvia ${country} – قارن تذاكر الطيران، الفنادق، السيارات و eSIM`,
  fr: (country) => `Skyvia ${country} – Comparez vols, hôtels, voitures & eSIM`,
  es: (country) => `Skyvia ${country} – Compara vuelos, hoteles, coches y eSIM`,
  de: (country) => `Skyvia ${country} – Flüge, Hotels, Mietwagen & eSIM`,
  fi: (country) => `Skyvia ${country} – Vertaile lennot, hotellit, autot ja eSIM`,
};

const SEO_DESCRIPTIONS: Record<LangCode, string> = {
  en: 'Compare cheap flights, hotels, car rentals, airport transfers, guided tours, and travel eSIM plans across global partners in one fast search.',
  ar: 'قارن أرخص تذاكر الطيران، الفنادق، كراء السيارات، نقل المطار، الجولات السياحية، وباقات eSIM للسفر عبر شركاء عالميين في مكان واحد.',
  fr: 'Comparez vols pas chers, hôtels, locations de voiture, transferts aéroport, visites guidées et eSIM de voyage sur un seul portail rapide.',
  es: 'Compara vuelos baratos, hoteles, alquiler de coches, traslados al aeropuerto, excursiones y planes eSIM de viaje en un solo buscador.',
  de: 'Vergleiche günstige Flüge, Hotels, Mietwagen, Flughafentransfers, Touren und Reise-eSIMs bei globalen Partnern an einem Ort.',
  fi: 'Vertaile halpoja lentoja, hotelleja, vuokra-autoja, lentokenttäkuljetuksia, retkiä ja matka-eSIM-liittymiä helposti yhdessä haussa.',
};

const HREFLANG_ROUTES: Array<{ hreflang: string; path: string }> = [
  { hreflang: 'en', path: '/gb' },
  { hreflang: 'ar', path: '/ma' },
  { hreflang: 'fr', path: '/fr' },
  { hreflang: 'es', path: '/es' },
  { hreflang: 'de', path: '/de' },
  { hreflang: 'fi', path: '/fi' },
  { hreflang: 'x-default', path: '/gb' },
];

const OG_LOCALE_MAP: Record<LangCode, string> = {
  en: 'en_GB',
  ar: 'ar_MA',
  fr: 'fr_FR',
  es: 'es_ES',
  de: 'de_DE',
  fi: 'fi_FI',
};

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

function upsertLink(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

export function updateSeoForRoute(params: {
  language: LangCode;
  languageId: string;
  countryCode: string;
  countryName: string;
}) {
  const { language, languageId, countryCode, countryName } = params;
  const origin = window.location.origin;
  const canonicalUrl = `${origin}/${countryCode}`;
  const ogImageUrl = `${origin}/og-cover.jpg`;
  const logoUrl = `${origin}/icon-512.png`;
  const title = SEO_TITLES[language](countryName);
  const description = SEO_DESCRIPTIONS[language];

  document.title = title;

  upsertMeta('meta[name="description"]', { name: 'description', content: description });
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title });
  upsertMeta('meta[property="og:description"]', {
    property: 'og:description',
    content: description,
  });
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
  upsertMeta('meta[property="og:image"]', { property: 'og:image', content: ogImageUrl });
  upsertMeta('meta[property="og:locale"]', {
    property: 'og:locale',
    content: OG_LOCALE_MAP[language],
  });
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
  upsertMeta('meta[name="twitter:description"]', {
    name: 'twitter:description',
    content: description,
  });
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: ogImageUrl });

  upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl });

  // Clean and refresh hreflang alternate tags for multi-country SEO
  document.head
    .querySelectorAll('link[rel="alternate"][data-seo-hreflang="true"]')
    .forEach((node) => node.remove());

  HREFLANG_ROUTES.forEach(({ hreflang, path }) => {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = hreflang;
    link.href = `${origin}${path}`;
    link.dataset.seoHreflang = 'true';
    document.head.appendChild(link);
  });

  // Dynamic FAQPage + Organization + BreadcrumbList + WebSite JSON-LD with real absolute URLs
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Skyvia',
        url: origin,
        logo: {
          '@type': 'ImageObject',
          url: logoUrl,
          width: 512,
          height: 512,
        },
      },
      {
        '@type': 'WebSite',
        name: 'Skyvia',
        url: canonicalUrl,
        inLanguage: languageId,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${origin}/${countryCode}?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Skyvia',
            item: origin,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: countryName,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.q[language],
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a[language],
          },
        })),
      },
    ],
  };

  let ldScript = document.head.querySelector(
    'script[data-seo-dynamic="true"]'
  ) as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.type = 'application/ld+json';
    ldScript.dataset.seoDynamic = 'true';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(schemaData);
}

export function updateSeoForLegalPage(params: {
  pageId: LegalPageId;
  language: LangCode;
  languageId: string;
}) {
  const { pageId, language, languageId } = params;
  const page = LEGAL_PAGES[pageId];
  const origin = window.location.origin;
  const canonicalUrl = `${origin}/${pageId}`;
  const ogImageUrl = `${origin}/og-cover.jpg`;
  const logoUrl = `${origin}/icon-512.png`;
  const title = page.seoTitle[language];
  const description = page.seoDescription[language];

  document.title = title;

  upsertMeta('meta[name="description"]', { name: 'description', content: description });
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title });
  upsertMeta('meta[property="og:description"]', {
    property: 'og:description',
    content: description,
  });
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
  upsertMeta('meta[property="og:image"]', { property: 'og:image', content: ogImageUrl });
  upsertMeta('meta[property="og:locale"]', {
    property: 'og:locale',
    content: OG_LOCALE_MAP[language],
  });
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
  upsertMeta('meta[name="twitter:description"]', {
    name: 'twitter:description',
    content: description,
  });
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: ogImageUrl });

  upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl });

  // Global trust/legal pages don't use country-specific hreflang sets
  document.head
    .querySelectorAll('link[rel="alternate"][data-seo-hreflang="true"]')
    .forEach((node) => node.remove());

  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Skyvia',
        url: origin,
        logo: {
          '@type': 'ImageObject',
          url: logoUrl,
          width: 512,
          height: 512,
        },
      },
      {
        '@type': page.schemaType,
        name: page.title[language],
        description,
        url: canonicalUrl,
        inLanguage: languageId,
        isPartOf: {
          '@type': 'WebSite',
          name: 'Skyvia',
          url: origin,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Skyvia',
            item: origin,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: page.navLabel[language],
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  let ldScript = document.head.querySelector(
    'script[data-seo-dynamic="true"]'
  ) as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.type = 'application/ld+json';
    ldScript.dataset.seoDynamic = 'true';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(schemaData);
}
