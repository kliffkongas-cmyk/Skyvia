import { LangCode } from './travelData';

export interface WorldLanguage {
  id: string;
  label: string;
  uiLang: LangCode;
  dir: 'ltr' | 'rtl';
}

export interface WorldCurrency {
  code: string;
  symbol: string;
  name: string;
  rateFromEur: number;
  symbolAfter?: boolean;
}

export interface WorldCountry {
  code: string;
  name: string;
  defaultLangId: string;
  defaultCurrency: string;
  defaultAirport: string;
}

export const WORLD_LANGUAGES: WorldLanguage[] = [
  { id: 'en-US', label: 'English (United States)', uiLang: 'en', dir: 'ltr' },
  { id: 'en-GB', label: 'English (United Kingdom)', uiLang: 'en', dir: 'ltr' },
  { id: 'ar', label: 'العربية (Arabic)', uiLang: 'ar', dir: 'rtl' },
  { id: 'fr', label: 'Français (French)', uiLang: 'fr', dir: 'ltr' },
  { id: 'es', label: 'Español (Spanish)', uiLang: 'es', dir: 'ltr' },
  { id: 'de', label: 'Deutsch (German)', uiLang: 'de', dir: 'ltr' },
  { id: 'fi', label: 'Suomi (Finnish)', uiLang: 'fi', dir: 'ltr' },
  { id: 'pt-BR', label: 'Português (Brasil)', uiLang: 'en', dir: 'ltr' },
  { id: 'pt-PT', label: 'Português (Portugal)', uiLang: 'en', dir: 'ltr' },
  { id: 'it', label: 'Italiano (Italian)', uiLang: 'en', dir: 'ltr' },
  { id: 'nl', label: 'Nederlands (Dutch)', uiLang: 'en', dir: 'ltr' },
  { id: 'sv', label: 'Svenska (Swedish)', uiLang: 'en', dir: 'ltr' },
  { id: 'nb', label: 'Norsk (Norwegian)', uiLang: 'en', dir: 'ltr' },
  { id: 'da', label: 'Dansk (Danish)', uiLang: 'en', dir: 'ltr' },
  { id: 'pl', label: 'Polski (Polish)', uiLang: 'en', dir: 'ltr' },
  { id: 'tr', label: 'Türkçe (Turkish)', uiLang: 'en', dir: 'ltr' },
  { id: 'ru', label: 'Русский (Russian)', uiLang: 'en', dir: 'ltr' },
  { id: 'uk', label: 'Українська (Ukrainian)', uiLang: 'en', dir: 'ltr' },
  { id: 'ja', label: '日本語 (Japanese)', uiLang: 'en', dir: 'ltr' },
  { id: 'ko', label: '한국어 (Korean)', uiLang: 'en', dir: 'ltr' },
  { id: 'zh-CN', label: '简体中文 (Chinese Simplified)', uiLang: 'en', dir: 'ltr' },
  { id: 'zh-TW', label: '繁體中文 (Chinese Traditional)', uiLang: 'en', dir: 'ltr' },
  { id: 'hi', label: 'हिन्दी (Hindi)', uiLang: 'en', dir: 'ltr' },
  { id: 'bn', label: 'বাংলা (Bengali)', uiLang: 'en', dir: 'ltr' },
  { id: 'ur', label: 'اردو (Urdu)', uiLang: 'en', dir: 'rtl' },
  { id: 'fa', label: 'فارسی (Persian)', uiLang: 'en', dir: 'rtl' },
  { id: 'he', label: 'עברית (Hebrew)', uiLang: 'en', dir: 'rtl' },
  { id: 'id', label: 'Bahasa Indonesia', uiLang: 'en', dir: 'ltr' },
  { id: 'ms', label: 'Bahasa Melayu', uiLang: 'en', dir: 'ltr' },
  { id: 'fil', label: 'Filipino', uiLang: 'en', dir: 'ltr' },
  { id: 'th', label: 'ไทย (Thai)', uiLang: 'en', dir: 'ltr' },
  { id: 'vi', label: 'Tiếng Việt (Vietnamese)', uiLang: 'en', dir: 'ltr' },
  { id: 'el', label: 'Ελληνικά (Greek)', uiLang: 'en', dir: 'ltr' },
  { id: 'ro', label: 'Română (Romanian)', uiLang: 'en', dir: 'ltr' },
  { id: 'cs', label: 'Čeština (Czech)', uiLang: 'en', dir: 'ltr' },
  { id: 'hu', label: 'Magyar (Hungarian)', uiLang: 'en', dir: 'ltr' },
  { id: 'sk', label: 'Slovenčina (Slovak)', uiLang: 'en', dir: 'ltr' },
  { id: 'bg', label: 'Български (Bulgarian)', uiLang: 'en', dir: 'ltr' },
  { id: 'hr', label: 'Hrvatski (Croatian)', uiLang: 'en', dir: 'ltr' },
  { id: 'sr', label: 'Srpski (Serbian)', uiLang: 'en', dir: 'ltr' },
  { id: 'sl', label: 'Slovenščina (Slovenian)', uiLang: 'en', dir: 'ltr' },
  { id: 'lt', label: 'Lietuvių (Lithuanian)', uiLang: 'en', dir: 'ltr' },
  { id: 'lv', label: 'Latviešu (Latvian)', uiLang: 'en', dir: 'ltr' },
  { id: 'et', label: 'Eesti (Estonian)', uiLang: 'en', dir: 'ltr' },
  { id: 'is', label: 'Íslenska (Icelandic)', uiLang: 'en', dir: 'ltr' },
  { id: 'ca', label: 'Català (Catalan)', uiLang: 'es', dir: 'ltr' },
  { id: 'sw', label: 'Kiswahili (Swahili)', uiLang: 'en', dir: 'ltr' },
  { id: 'az', label: 'Azərbaycan (Azerbaijani)', uiLang: 'en', dir: 'ltr' },
  { id: 'ka', label: 'ქართული (Georgian)', uiLang: 'en', dir: 'ltr' },
  { id: 'sq', label: 'Shqip (Albanian)', uiLang: 'en', dir: 'ltr' },
];

export const WORLD_CURRENCIES: WorldCurrency[] = [
  { code: 'EUR', symbol: '€', name: 'Euro', rateFromEur: 1 },
  { code: 'USD', symbol: '$', name: 'US Dollar', rateFromEur: 1.09 },
  { code: 'GBP', symbol: '£', name: 'British Pound', rateFromEur: 0.85 },
  { code: 'MAD', symbol: 'د.م.', name: 'Moroccan Dirham', rateFromEur: 10.5, symbolAfter: true },
  { code: 'SAR', symbol: 'ر.س', name: 'Saudi Riyal', rateFromEur: 4.1, symbolAfter: true },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', rateFromEur: 4.0, symbolAfter: true },
  { code: 'QAR', symbol: 'ر.ق', name: 'Qatari Riyal', rateFromEur: 3.97, symbolAfter: true },
  { code: 'KWD', symbol: 'د.ك', name: 'Kuwaiti Dinar', rateFromEur: 0.33, symbolAfter: true },
  { code: 'EGP', symbol: 'E£', name: 'Egyptian Pound', rateFromEur: 53.5 },
  { code: 'TND', symbol: 'د.ت', name: 'Tunisian Dinar', rateFromEur: 3.38, symbolAfter: true },
  { code: 'DZD', symbol: 'د.ج', name: 'Algerian Dinar', rateFromEur: 145, symbolAfter: true },
  { code: 'CHF', symbol: 'CHF ', name: 'Swiss Franc', rateFromEur: 0.96 },
  { code: 'SEK', symbol: ' kr', name: 'Swedish Krona', rateFromEur: 11.4, symbolAfter: true },
  { code: 'NOK', symbol: ' kr', name: 'Norwegian Krone', rateFromEur: 11.6, symbolAfter: true },
  { code: 'DKK', symbol: ' kr', name: 'Danish Krone', rateFromEur: 7.46, symbolAfter: true },
  { code: 'PLN', symbol: ' zł', name: 'Polish Zloty', rateFromEur: 4.28, symbolAfter: true },
  { code: 'CZK', symbol: ' Kč', name: 'Czech Koruna', rateFromEur: 25.2, symbolAfter: true },
  { code: 'HUF', symbol: ' Ft', name: 'Hungarian Forint', rateFromEur: 398, symbolAfter: true },
  { code: 'RON', symbol: ' lei', name: 'Romanian Leu', rateFromEur: 4.98, symbolAfter: true },
  { code: 'TRY', symbol: '₺', name: 'Turkish Lira', rateFromEur: 38.5 },
  { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar', rateFromEur: 1.48 },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', rateFromEur: 1.65 },
  { code: 'NZD', symbol: 'NZ$', name: 'New Zealand Dollar', rateFromEur: 1.82 },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', rateFromEur: 164 },
  { code: 'KRW', symbol: '₩', name: 'South Korean Won', rateFromEur: 1495 },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', rateFromEur: 7.85 },
  { code: 'HKD', symbol: 'HK$', name: 'Hong Kong Dollar', rateFromEur: 8.48 },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', rateFromEur: 1.45 },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', rateFromEur: 92 },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real', rateFromEur: 6.2 },
  { code: 'MXN', symbol: 'MX$', name: 'Mexican Peso', rateFromEur: 21.8 },
  { code: 'ZAR', symbol: 'R', name: 'South African Rand', rateFromEur: 19.6 },
  { code: 'THB', symbol: '฿', name: 'Thai Baht', rateFromEur: 37.2 },
  { code: 'MYR', symbol: 'RM', name: 'Malaysian Ringgit', rateFromEur: 4.82 },
  { code: 'IDR', symbol: 'Rp ', name: 'Indonesian Rupiah', rateFromEur: 17100 },
  { code: 'VND', symbol: '₫', name: 'Vietnamese Dong', rateFromEur: 27400, symbolAfter: true },
  { code: 'ILS', symbol: '₪', name: 'Israeli Shekel', rateFromEur: 4.02 },
];

export const WORLD_COUNTRIES: WorldCountry[] = [
  { code: 'fi', name: 'Finland', defaultLangId: 'fi', defaultCurrency: 'EUR', defaultAirport: 'Helsinki (HEL)' },
  { code: 'ma', name: 'Morocco', defaultLangId: 'ar', defaultCurrency: 'MAD', defaultAirport: 'Casablanca (CMN)' },
  { code: 'fr', name: 'France', defaultLangId: 'fr', defaultCurrency: 'EUR', defaultAirport: 'Paris (CDG)' },
  { code: 'es', name: 'Spain', defaultLangId: 'es', defaultCurrency: 'EUR', defaultAirport: 'Madrid (MAD)' },
  { code: 'de', name: 'Germany', defaultLangId: 'de', defaultCurrency: 'EUR', defaultAirport: 'Frankfurt (FRA)' },
  { code: 'gb', name: 'United Kingdom', defaultLangId: 'en-GB', defaultCurrency: 'GBP', defaultAirport: 'London (LON)' },
  { code: 'us', name: 'United States', defaultLangId: 'en-US', defaultCurrency: 'USD', defaultAirport: 'New York (JFK)' },
  { code: 'dz', name: 'Algeria', defaultLangId: 'ar', defaultCurrency: 'DZD', defaultAirport: 'Algiers (ALG)' },
  { code: 'tn', name: 'Tunisia', defaultLangId: 'ar', defaultCurrency: 'TND', defaultAirport: 'Tunis (TUN)' },
  { code: 'eg', name: 'Egypt', defaultLangId: 'ar', defaultCurrency: 'EGP', defaultAirport: 'Cairo (CAI)' },
  { code: 'sa', name: 'Saudi Arabia', defaultLangId: 'ar', defaultCurrency: 'SAR', defaultAirport: 'Riyadh (RUH)' },
  { code: 'ae', name: 'United Arab Emirates', defaultLangId: 'ar', defaultCurrency: 'AED', defaultAirport: 'Dubai (DXB)' },
  { code: 'qa', name: 'Qatar', defaultLangId: 'ar', defaultCurrency: 'QAR', defaultAirport: 'Doha (DOH)' },
  { code: 'kw', name: 'Kuwait', defaultLangId: 'ar', defaultCurrency: 'KWD', defaultAirport: 'Kuwait City (KWI)' },
  { code: 'se', name: 'Sweden', defaultLangId: 'sv', defaultCurrency: 'SEK', defaultAirport: 'Stockholm (ARN)' },
  { code: 'no', name: 'Norway', defaultLangId: 'nb', defaultCurrency: 'NOK', defaultAirport: 'Oslo (OSL)' },
  { code: 'dk', name: 'Denmark', defaultLangId: 'da', defaultCurrency: 'DKK', defaultAirport: 'Copenhagen (CPH)' },
  { code: 'is', name: 'Iceland', defaultLangId: 'is', defaultCurrency: 'EUR', defaultAirport: 'Reykjavik (KEF)' },
  { code: 'ie', name: 'Ireland', defaultLangId: 'en-GB', defaultCurrency: 'EUR', defaultAirport: 'Dublin (DUB)' },
  { code: 'nl', name: 'Netherlands', defaultLangId: 'nl', defaultCurrency: 'EUR', defaultAirport: 'Amsterdam (AMS)' },
  { code: 'be', name: 'Belgium', defaultLangId: 'fr', defaultCurrency: 'EUR', defaultAirport: 'Brussels (BRU)' },
  { code: 'ch', name: 'Switzerland', defaultLangId: 'de', defaultCurrency: 'CHF', defaultAirport: 'Zurich (ZRH)' },
  { code: 'at', name: 'Austria', defaultLangId: 'de', defaultCurrency: 'EUR', defaultAirport: 'Vienna (VIE)' },
  { code: 'it', name: 'Italy', defaultLangId: 'it', defaultCurrency: 'EUR', defaultAirport: 'Rome (FCO)' },
  { code: 'pt', name: 'Portugal', defaultLangId: 'pt-PT', defaultCurrency: 'EUR', defaultAirport: 'Lisbon (LIS)' },
  { code: 'pl', name: 'Poland', defaultLangId: 'pl', defaultCurrency: 'PLN', defaultAirport: 'Warsaw (WAW)' },
  { code: 'cz', name: 'Czechia', defaultLangId: 'cs', defaultCurrency: 'CZK', defaultAirport: 'Prague (PRG)' },
  { code: 'hu', name: 'Hungary', defaultLangId: 'hu', defaultCurrency: 'HUF', defaultAirport: 'Budapest (BUD)' },
  { code: 'ro', name: 'Romania', defaultLangId: 'ro', defaultCurrency: 'RON', defaultAirport: 'Bucharest (OTP)' },
  { code: 'gr', name: 'Greece', defaultLangId: 'el', defaultCurrency: 'EUR', defaultAirport: 'Athens (ATH)' },
  { code: 'tr', name: 'Turkey', defaultLangId: 'tr', defaultCurrency: 'TRY', defaultAirport: 'Istanbul (IST)' },
  { code: 'ca', name: 'Canada', defaultLangId: 'en-US', defaultCurrency: 'CAD', defaultAirport: 'Toronto (YYZ)' },
  { code: 'mx', name: 'Mexico', defaultLangId: 'es', defaultCurrency: 'MXN', defaultAirport: 'Mexico City (MEX)' },
  { code: 'br', name: 'Brazil', defaultLangId: 'pt-BR', defaultCurrency: 'BRL', defaultAirport: 'São Paulo (GRU)' },
  { code: 'ar', name: 'Argentina', defaultLangId: 'es', defaultCurrency: 'USD', defaultAirport: 'Buenos Aires (EZE)' },
  { code: 'co', name: 'Colombia', defaultLangId: 'es', defaultCurrency: 'USD', defaultAirport: 'Bogotá (BOG)' },
  { code: 'au', name: 'Australia', defaultLangId: 'en-GB', defaultCurrency: 'AUD', defaultAirport: 'Sydney (SYD)' },
  { code: 'nz', name: 'New Zealand', defaultLangId: 'en-GB', defaultCurrency: 'NZD', defaultAirport: 'Auckland (AKL)' },
  { code: 'jp', name: 'Japan', defaultLangId: 'ja', defaultCurrency: 'JPY', defaultAirport: 'Tokyo (TYO)' },
  { code: 'kr', name: 'South Korea', defaultLangId: 'ko', defaultCurrency: 'KRW', defaultAirport: 'Seoul (ICN)' },
  { code: 'cn', name: 'China', defaultLangId: 'zh-CN', defaultCurrency: 'CNY', defaultAirport: 'Beijing (PEK)' },
  { code: 'hk', name: 'Hong Kong', defaultLangId: 'zh-TW', defaultCurrency: 'HKD', defaultAirport: 'Hong Kong (HKG)' },
  { code: 'sg', name: 'Singapore', defaultLangId: 'en-GB', defaultCurrency: 'SGD', defaultAirport: 'Singapore (SIN)' },
  { code: 'in', name: 'India', defaultLangId: 'hi', defaultCurrency: 'INR', defaultAirport: 'Delhi (DEL)' },
  { code: 'pk', name: 'Pakistan', defaultLangId: 'ur', defaultCurrency: 'USD', defaultAirport: 'Karachi (KHI)' },
  { code: 'id', name: 'Indonesia', defaultLangId: 'id', defaultCurrency: 'IDR', defaultAirport: 'Jakarta (CGK)' },
  { code: 'my', name: 'Malaysia', defaultLangId: 'ms', defaultCurrency: 'MYR', defaultAirport: 'Kuala Lumpur (KUL)' },
  { code: 'th', name: 'Thailand', defaultLangId: 'th', defaultCurrency: 'THB', defaultAirport: 'Bangkok (BKK)' },
  { code: 'vn', name: 'Vietnam', defaultLangId: 'vi', defaultCurrency: 'VND', defaultAirport: 'Ho Chi Minh (SGN)' },
  { code: 'za', name: 'South Africa', defaultLangId: 'en-GB', defaultCurrency: 'ZAR', defaultAirport: 'Johannesburg (JNB)' },
  { code: 'ke', name: 'Kenya', defaultLangId: 'sw', defaultCurrency: 'USD', defaultAirport: 'Nairobi (NBO)' },
  { code: 'ng', name: 'Nigeria', defaultLangId: 'en-GB', defaultCurrency: 'USD', defaultAirport: 'Lagos (LOS)' },
  { code: 'ua', name: 'Ukraine', defaultLangId: 'uk', defaultCurrency: 'EUR', defaultAirport: 'Kyiv (IEV)' },
  { code: 'bg', name: 'Bulgaria', defaultLangId: 'bg', defaultCurrency: 'EUR', defaultAirport: 'Sofia (SOF)' },
  { code: 'hr', name: 'Croatia', defaultLangId: 'hr', defaultCurrency: 'EUR', defaultAirport: 'Zagreb (ZAG)' },
  { code: 'sk', name: 'Slovakia', defaultLangId: 'sk', defaultCurrency: 'EUR', defaultAirport: 'Bratislava (BTS)' },
  { code: 'si', name: 'Slovenia', defaultLangId: 'sl', defaultCurrency: 'EUR', defaultAirport: 'Ljubljana (LJU)' },
  { code: 'lt', name: 'Lithuania', defaultLangId: 'lt', defaultCurrency: 'EUR', defaultAirport: 'Vilnius (VNO)' },
  { code: 'lv', name: 'Latvia', defaultLangId: 'lv', defaultCurrency: 'EUR', defaultAirport: 'Riga (RIX)' },
  { code: 'ee', name: 'Estonia', defaultLangId: 'et', defaultCurrency: 'EUR', defaultAirport: 'Tallinn (TLL)' },
  { code: 'il', name: 'Israel', defaultLangId: 'he', defaultCurrency: 'ILS', defaultAirport: 'Tel Aviv (TLV)' },
];

export function getWorldLanguage(id: string): WorldLanguage {
  return WORLD_LANGUAGES.find((l) => l.id === id) ?? WORLD_LANGUAGES[0];
}

export function getWorldCurrency(code: string): WorldCurrency {
  return WORLD_CURRENCIES.find((c) => c.code === code) ?? WORLD_CURRENCIES[0];
}

export function getWorldCountry(code: string): WorldCountry | undefined {
  return WORLD_COUNTRIES.find((c) => c.code === code.toLowerCase());
}

export function formatAmountInCurrency(eur: number, currencyCode: string): string {
  const curr = getWorldCurrency(currencyCode);
  const amount = Math.round(eur * curr.rateFromEur);
  const formatted = amount.toLocaleString('en-US');
  if (curr.symbolAfter) {
    return `${formatted} ${curr.symbol.trim()}`;
  }
  return `${curr.symbol}${formatted}`;
}
