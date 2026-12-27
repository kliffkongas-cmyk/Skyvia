import { FAQ_ITEMS, LangCode } from '../data/travelData';
import { LEGAL_PAGES, LegalPageId } from '../data/legalPagesData';
import { SEO_SERVICE_PAGES, SeoServicePageId } from '../data/seoPagesData';

const CANONICAL_SITE_ORIGIN = 'https://flytrova.com';

const SEO_TITLES: Record<LangCode, (country: string) => string> = {
  en: (country) => `Cheap Flights & Cheap Tickets ${country} – Compare Stays, Cars & eSIM | Flytrova`,
  ar: (country) => `تذاكر طيران رخيصة وحجز رحلات ${country} – إقامة، سيارات و eSIM | Flytrova`,
  fr: (country) => `Vols Pas Chers & Billets ${country} – Séjours, Voitures & eSIM | Flytrova`,
  es: (country) => `Vuelos Baratos y Billetes ${country} – Estancias, Coches y eSIM | Flytrova`,
  de: (country) => `Günstige Flüge & Tickets ${country} – Unterkünfte, Mietwagen & eSIM | Flytrova`,
  fi: (country) => `Halvat lennot & lentoliput ${country} – Majoitus, autot ja eSIM | Flytrova`,
};

const SEO_DESCRIPTIONS: Record<LangCode, string> = {
  en: 'Compare cheap flights, cheap airline tickets, hotels, car rentals, airport transfers, guided tours, and travel eSIM plans across global partners with zero extra fees.',
  ar: 'قارن أرخص تذاكر الطيران، رحلات جوية رخيصة، الفنادق، كراء السيارات، نقل المطار، الجولات السياحية، وباقات eSIM للسفر عبر شركاء عالميين بدون رسوم إضافية.',
  fr: 'Comparez vols pas chers, billets d’avion, hôtels, locations de voiture, transferts aéroport, visites guidées et eSIM de voyage sur un seul comparateur gratuit.',
  es: 'Compara vuelos baratos, billetes de avión económicos, hoteles, alquiler de coches, traslados, tours y planes eSIM de viaje sin comisiones extra.',
  de: 'Vergleiche günstige Flüge, billige Flugtickets, Hotels, Mietwagen, Flughafentransfers, Touren und Reise-eSIMs bei globalen Partnern kostenlos.',
  fi: 'Vertaile halvat lennot, halvat lentoliput, hotellit, vuokra-autot, lentokenttäkuljetukset, retket ja matka-eSIM-liittymät yhdessä haussa.',
};

const SEO_KEYWORDS: Record<LangCode, string> = {
  en: 'cheap flights, cheap tickets, cheap airline tickets, compare flights, cheap hotels, car rental, airport transfers, guided tours, travel esim, flytrova',
  ar: 'تذاكر طيران رخيصة, طيران رخيص, مقارنة أسعار الطيران, فنادق رخيصة, كراء السيارات, نقل المطار, جولات سياحية, شريحة eSIM للسفر',
  fr: 'vols pas chers, billets avion pas chers, hotels pas chers, location voiture, transfert aeroport, visites guidees, esim voyage',
  es: 'vuelos baratos, billetes baratos, hoteles baratos, alquiler de coches, traslados aeropuerto, tours guiados, esim viaje',
  de: 'günstige flüge, billige flugtickets, günstige hotels, mietwagen, flughafentransfer, touren, reise esim',
  fi: 'halvat lennot, halvat lentoliput, edulliset hotellit, autonvuokraus, lentokenttäkuljetus, retket, matka esim',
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
  const origin = CANONICAL_SITE_ORIGIN;
  const canonicalUrl = `${origin}/${countryCode}`;
  const ogImageUrl = `${origin}/og-cover.jpg`;
  const logoUrl = `${origin}/icon-512.png`;
  const title = SEO_TITLES[language](countryName);
  const description = SEO_DESCRIPTIONS[language];

  document.title = title;

  upsertMeta('meta[name="description"]', { name: 'description', content: description });
  upsertMeta('meta[name="keywords"]', { name: 'keywords', content: SEO_KEYWORDS[language] });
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
        name: 'Flytrova',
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
        name: 'Flytrova',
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
            name: 'Flytrova',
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
  const origin = CANONICAL_SITE_ORIGIN;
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
        name: 'Flytrova',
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
          name: 'Flytrova',
          url: origin,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Flytrova',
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

export function updateSeoForServicePage(params: {
  pageId: SeoServicePageId;
  language: LangCode;
  languageId: string;
}) {
  const { pageId, language, languageId } = params;
  const page = SEO_SERVICE_PAGES[pageId];
  const origin = CANONICAL_SITE_ORIGIN;
  const canonicalUrl = `${origin}/${pageId}`;
  const ogImageUrl = `${origin}/og-cover.jpg`;
  const logoUrl = `${origin}/icon-512.png`;
  const title = page.seoTitle[language];
  const description = page.seoDescription[language];

  document.title = title;

  upsertMeta('meta[name="description"]', { name: 'description', content: description });
  upsertMeta('meta[name="keywords"]', { name: 'keywords', content: page.keywords[language] });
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

  document.head
    .querySelectorAll('link[rel="alternate"][data-seo-hreflang="true"]')
    .forEach((node) => node.remove());

  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Flytrova',
        url: origin,
        logo: {
          '@type': 'ImageObject',
          url: logoUrl,
          width: 512,
          height: 512,
        },
      },
      {
        '@type': 'Service',
        name: page.h1[language],
        serviceType: page.schemaServiceType,
        description,
        url: canonicalUrl,
        inLanguage: languageId,
        areaServed: 'Worldwide',
        provider: {
          '@type': 'Organization',
          name: 'Flytrova',
          url: origin,
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'EUR',
          description: 'Free travel comparison with no added booking fees',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Flytrova',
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
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((item) => ({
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
