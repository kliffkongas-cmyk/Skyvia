import { LangCode } from '../data/travelData';

export interface CountryProfile {
  code: string;
  name: string;
  lang: LangCode;
  defaultOrigin: string;
  currency: string;
  symbol: string;
  rateFromEur: number;
  symbolAfter?: boolean;
}

export const DEFAULT_COUNTRY_FOR_LANG: Record<LangCode, string> = {
  en: 'gb',
  ar: 'ma',
  fr: 'fr',
  es: 'es',
  de: 'de',
  fi: 'fi',
};

const COUNTRY_PROFILES: Record<string, CountryProfile> = {
  fi: {
    code: 'fi',
    name: 'Finland',
    lang: 'fi',
    defaultOrigin: 'Helsinki (HEL)',
    currency: 'EUR',
    symbol: '€',
    rateFromEur: 1,
  },
  ma: {
    code: 'ma',
    name: 'Morocco',
    lang: 'ar',
    defaultOrigin: 'Casablanca (CMN)',
    currency: 'MAD',
    symbol: 'د.م.',
    rateFromEur: 10.5,
    symbolAfter: true,
  },
  dz: {
    code: 'dz',
    name: 'Algeria',
    lang: 'ar',
    defaultOrigin: 'Algiers (ALG)',
    currency: 'EUR',
    symbol: '€',
    rateFromEur: 1,
  },
  tn: {
    code: 'tn',
    name: 'Tunisia',
    lang: 'ar',
    defaultOrigin: 'Tunis (TUN)',
    currency: 'EUR',
    symbol: '€',
    rateFromEur: 1,
  },
  eg: {
    code: 'eg',
    name: 'Egypt',
    lang: 'ar',
    defaultOrigin: 'Cairo (CAI)',
    currency: 'USD',
    symbol: '$',
    rateFromEur: 1.09,
  },
  sa: {
    code: 'sa',
    name: 'Saudi Arabia',
    lang: 'ar',
    defaultOrigin: 'Riyadh (RUH)',
    currency: 'SAR',
    symbol: 'ر.س',
    rateFromEur: 4.1,
    symbolAfter: true,
  },
  ae: {
    code: 'ae',
    name: 'United Arab Emirates',
    lang: 'ar',
    defaultOrigin: 'Dubai (DXB)',
    currency: 'AED',
    symbol: 'د.إ',
    rateFromEur: 4.0,
    symbolAfter: true,
  },
  qa: {
    code: 'qa',
    name: 'Qatar',
    lang: 'ar',
    defaultOrigin: 'Doha (DOH)',
    currency: 'QAR',
    symbol: 'ر.ق',
    rateFromEur: 3.97,
    symbolAfter: true,
  },
  kw: {
    code: 'kw',
    name: 'Kuwait',
    lang: 'ar',
    defaultOrigin: 'Kuwait City (KWI)',
    currency: 'USD',
    symbol: '$',
    rateFromEur: 1.09,
  },
  fr: {
    code: 'fr',
    name: 'France',
    lang: 'fr',
    defaultOrigin: 'Paris (CDG)',
    currency: 'EUR',
    symbol: '€',
    rateFromEur: 1,
  },
  be: {
    code: 'be',
    name: 'Belgium',
    lang: 'fr',
    defaultOrigin: 'Brussels (BRU)',
    currency: 'EUR',
    symbol: '€',
    rateFromEur: 1,
  },
  es: {
    code: 'es',
    name: 'Spain',
    lang: 'es',
    defaultOrigin: 'Madrid (MAD)',
    currency: 'EUR',
    symbol: '€',
    rateFromEur: 1,
  },
  mx: {
    code: 'mx',
    name: 'Mexico',
    lang: 'es',
    defaultOrigin: 'Mexico City (MEX)',
    currency: 'USD',
    symbol: '$',
    rateFromEur: 1.09,
  },
  de: {
    code: 'de',
    name: 'Germany',
    lang: 'de',
    defaultOrigin: 'Frankfurt (FRA)',
    currency: 'EUR',
    symbol: '€',
    rateFromEur: 1,
  },
  at: {
    code: 'at',
    name: 'Austria',
    lang: 'de',
    defaultOrigin: 'Vienna (VIE)',
    currency: 'EUR',
    symbol: '€',
    rateFromEur: 1,
  },
  ch: {
    code: 'ch',
    name: 'Switzerland',
    lang: 'de',
    defaultOrigin: 'Zurich (ZRH)',
    currency: 'CHF',
    symbol: 'CHF ',
    rateFromEur: 0.96,
  },
  gb: {
    code: 'gb',
    name: 'United Kingdom',
    lang: 'en',
    defaultOrigin: 'London (LON)',
    currency: 'GBP',
    symbol: '£',
    rateFromEur: 0.85,
  },
  ie: {
    code: 'ie',
    name: 'Ireland',
    lang: 'en',
    defaultOrigin: 'Dublin (DUB)',
    currency: 'EUR',
    symbol: '€',
    rateFromEur: 1,
  },
  us: {
    code: 'us',
    name: 'United States',
    lang: 'en',
    defaultOrigin: 'New York (JFK)',
    currency: 'USD',
    symbol: '$',
    rateFromEur: 1.09,
  },
  ca: {
    code: 'ca',
    name: 'Canada',
    lang: 'en',
    defaultOrigin: 'Toronto (YYZ)',
    currency: 'CAD',
    symbol: 'CA$',
    rateFromEur: 1.48,
  },
  au: {
    code: 'au',
    name: 'Australia',
    lang: 'en',
    defaultOrigin: 'Sydney (SYD)',
    currency: 'AUD',
    symbol: 'A$',
    rateFromEur: 1.65,
  },
  se: {
    code: 'se',
    name: 'Sweden',
    lang: 'en',
    defaultOrigin: 'Stockholm (ARN)',
    currency: 'SEK',
    symbol: ' kr',
    rateFromEur: 11.4,
    symbolAfter: true,
  },
  no: {
    code: 'no',
    name: 'Norway',
    lang: 'en',
    defaultOrigin: 'Oslo (OSL)',
    currency: 'NOK',
    symbol: ' kr',
    rateFromEur: 11.6,
    symbolAfter: true,
  },
  dk: {
    code: 'dk',
    name: 'Denmark',
    lang: 'en',
    defaultOrigin: 'Copenhagen (CPH)',
    currency: 'EUR',
    symbol: '€',
    rateFromEur: 1,
  },
  nl: {
    code: 'nl',
    name: 'Netherlands',
    lang: 'en',
    defaultOrigin: 'Amsterdam (AMS)',
    currency: 'EUR',
    symbol: '€',
    rateFromEur: 1,
  },
  it: {
    code: 'it',
    name: 'Italy',
    lang: 'en',
    defaultOrigin: 'Rome (FCO)',
    currency: 'EUR',
    symbol: '€',
    rateFromEur: 1,
  },
  pt: {
    code: 'pt',
    name: 'Portugal',
    lang: 'en',
    defaultOrigin: 'Lisbon (LIS)',
    currency: 'EUR',
    symbol: '€',
    rateFromEur: 1,
  },
  tr: {
    code: 'tr',
    name: 'Turkey',
    lang: 'en',
    defaultOrigin: 'Istanbul (IST)',
    currency: 'EUR',
    symbol: '€',
    rateFromEur: 1,
  },
  jp: {
    code: 'jp',
    name: 'Japan',
    lang: 'en',
    defaultOrigin: 'Tokyo (TYO)',
    currency: 'USD',
    symbol: '$',
    rateFromEur: 1.09,
  },
};

export const INTERNATIONAL_SITES: CountryProfile[] = [
  'fi',
  'ma',
  'fr',
  'es',
  'de',
  'gb',
  'us',
  'se',
  'no',
  'nl',
  'it',
  'pt',
  'be',
  'ch',
  'ae',
  'sa',
  'eg',
  'tr',
  'ca',
  'jp',
].map((code) => COUNTRY_PROFILES[code]);

const TIMEZONE_TO_COUNTRY: Record<string, string> = {
  'Europe/Helsinki': 'fi',
  'Europe/Mariehamn': 'fi',
  'Africa/Casablanca': 'ma',
  'Africa/El_Aaiun': 'ma',
  'Africa/Algiers': 'dz',
  'Africa/Tunis': 'tn',
  'Africa/Cairo': 'eg',
  'Asia/Riyadh': 'sa',
  'Asia/Dubai': 'ae',
  'Asia/Qatar': 'qa',
  'Asia/Kuwait': 'kw',
  'Europe/Paris': 'fr',
  'Europe/Brussels': 'be',
  'Europe/Madrid': 'es',
  'Atlantic/Canary': 'es',
  'America/Mexico_City': 'mx',
  'Europe/Berlin': 'de',
  'Europe/Vienna': 'at',
  'Europe/Zurich': 'ch',
  'Europe/London': 'gb',
  'Europe/Dublin': 'ie',
  'Europe/Stockholm': 'se',
  'Europe/Oslo': 'no',
  'Europe/Copenhagen': 'dk',
  'Europe/Amsterdam': 'nl',
  'Europe/Rome': 'it',
  'Europe/Lisbon': 'pt',
  'Europe/Istanbul': 'tr',
  'Asia/Tokyo': 'jp',
  'America/New_York': 'us',
  'America/Chicago': 'us',
  'America/Denver': 'us',
  'America/Los_Angeles': 'us',
  'America/Toronto': 'ca',
  'America/Vancouver': 'ca',
  'Australia/Sydney': 'au',
  'Australia/Melbourne': 'au',
};

const VALID_CODE_RE = /^[a-z]{2}$/;
const LANGUAGE_ALIASES: Record<string, string> = {
  en: 'gb',
  ar: 'ma',
};

export function normalizeCountryCode(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const cleaned = raw.trim().toLowerCase();
  if (!VALID_CODE_RE.test(cleaned)) return null;
  return LANGUAGE_ALIASES[cleaned] ?? cleaned;
}

export function getCountryFromPath(pathname: string): string | null {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length !== 1) return null;
  return normalizeCountryCode(segments[0]);
}

export function getCountryFromBrowser(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TIMEZONE_TO_COUNTRY[tz]) {
      return TIMEZONE_TO_COUNTRY[tz];
    }
  } catch {
    // Ignore Intl errors in restricted runtimes
  }

  try {
    const candidates =
      navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language];

    for (const locale of candidates) {
      if (!locale) continue;
      const parts = locale.split(/[-_]/);
      if (parts.length >= 2) {
        const region = normalizeCountryCode(parts[1]);
        if (region) return region;
      }
      const langOnly = parts[0].toLowerCase();
      if (langOnly in DEFAULT_COUNTRY_FOR_LANG) {
        return DEFAULT_COUNTRY_FOR_LANG[langOnly as LangCode];
      }
    }
  } catch {
    // Ignore navigator access errors
  }

  return 'gb';
}

export async function detectCountryViaIp(signal: AbortSignal): Promise<string | null> {
  try {
    const res = await fetch('https://get.geojs.io/v1/ip/country.json', {
      signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { country?: string };
    return normalizeCountryCode(data.country);
  } catch {
    return null;
  }
}

export function getCountryProfile(code: string): CountryProfile {
  const normalized = normalizeCountryCode(code) ?? 'gb';
  if (COUNTRY_PROFILES[normalized]) {
    return COUNTRY_PROFILES[normalized];
  }
  return {
    code: normalized,
    name: normalized.toUpperCase(),
    lang: 'en',
    defaultOrigin: 'London (LON)',
    currency: 'EUR',
    symbol: '€',
    rateFromEur: 1,
  };
}

export function syncUrlCountryPath(
  countryCode: string,
  mode: 'replace' | 'push' = 'replace'
): void {
  const code = normalizeCountryCode(countryCode) ?? 'gb';
  const targetPath = `/${code}`;
  if (window.location.pathname === targetPath) return;

  const nextUrl = `${targetPath}${window.location.search}${window.location.hash}`;
  try {
    if (mode === 'push') {
      window.history.pushState({ countryCode: code }, '', nextUrl);
    } else {
      window.history.replaceState({ countryCode: code }, '', nextUrl);
    }
  } catch {
    // Ignore History API restrictions in sandboxed iframes
  }
}

export function formatCountryPrice(eur: number, profile: CountryProfile): string {
  const amount = Math.round(eur * profile.rateFromEur);
  if (profile.symbolAfter) {
    return `${amount} ${profile.symbol.trim()}`;
  }
  return `${profile.symbol}${amount}`;
}
