import { SearchPayload } from '../components/SearchDesk';

export type PartnerKey =
  | 'aviasales'
  | 'trip_flights'
  | 'kiwi'
  | 'omio'
  | 'booking'
  | 'trip_hotels'
  | 'agoda'
  | 'expedia'
  | 'hotelscom'
  | 'hostelworld'
  | 'discovercars'
  | 'localrent'
  | 'getrentacar'
  | 'qeeq'
  | 'autoeurope'
  | 'bikesbooking'
  | 'economybookings'
  | 'kiwitaxi'
  | 'welcomepickups'
  | 'gettransfer'
  | 'intuitravel'
  | 'getyourguide'
  | 'viator'
  | 'tiqets'
  | 'klook'
  | 'kkday'
  | 'gocity'
  | 'wegotrip'
  | 'yesim'
  | 'saily'
  | 'airalo'
  | 'gigsky'
  | 'drimsim'
  | 'airhelp'
  | 'compensair'
  | 'visitorscoverage'
  | 'insubuy'
  | 'radicalstorage'
  | 'twelwego';

function envValue(key: string): string {
  const raw = (import.meta.env as Record<string, string | undefined>)[key];
  return typeof raw === 'string' ? raw.trim() : '';
}

const DEFAULT_PARTNER_MARKER = '581851';

export function getTravelpayoutsMarker(): string {
  return envValue('VITE_TRAVELPAYOUTS_MARKER') || DEFAULT_PARTNER_MARKER;
}

export function isTravelpayoutsConfigured(): boolean {
  return Boolean(
    getTravelpayoutsMarker() || envValue('VITE_TRAVELPAYOUTS_WHITE_LABEL_URL')
  );
}

export function getDriveScriptUrl(): string {
  return envValue('VITE_TRAVELPAYOUTS_DRIVE_SCRIPT_URL');
}

function appendParam(url: string, key: string, value: string): string {
  if (!value) return url;
  try {
    const parsed = new URL(url);
    parsed.searchParams.set(key, value);
    return parsed.toString();
  } catch {
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
  }
}

export function withTravelpayoutsMarker(url: string): string {
  const marker = getTravelpayoutsMarker();
  if (!marker) return url;
  return appendParam(url, 'marker', marker);
}

function extractIataCode(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback;
  const parenMatch = raw.match(/\(([A-Za-z]{3})\)/);
  if (parenMatch) return parenMatch[1].toUpperCase();
  const trimmed = raw.trim().toUpperCase();
  if (/^[A-Z]{3}$/.test(trimmed)) return trimmed;
  const city = trimmed.toLowerCase();
  if (city.includes('helsinki')) return 'HEL';
  if (city.includes('casablanca')) return 'CMN';
  if (city.includes('marrakech') || city.includes('marrakesh')) return 'RAK';
  if (city.includes('paris')) return 'PAR';
  if (city.includes('istanbul')) return 'IST';
  if (city.includes('dubai')) return 'DXB';
  if (city.includes('tokyo')) return 'TYO';
  if (city.includes('london')) return 'LON';
  if (city.includes('madrid')) return 'MAD';
  if (city.includes('frankfurt')) return 'FRA';
  return fallback;
}

function cleanCityQuery(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback;
  const cleaned = raw.replace(/\([A-Za-z]{3}\)/g, '').trim();
  return cleaned || fallback;
}

function toAviasalesDdmm(iso: string | undefined): string {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return '';
  const [, mm, dd] = iso.split('-');
  return `${dd}${mm}`;
}

export function buildPartnerSearchUrl(
  partnerKey: PartnerKey,
  payload: SearchPayload,
  currencyCode: string,
  languageId: string
): string {
  const lang = languageId.split('-')[0].toLowerCase() || 'en';
  const currency = (currencyCode || 'EUR').toUpperCase();
  const originCode = extractIataCode(payload.origin, 'HEL');
  const destCode = extractIataCode(payload.destination, 'PAR');
  const city = cleanCityQuery(payload.destination, 'Paris');
  const departIso = payload.departDate || '2026-04-14';
  const returnIso = payload.tripType === 'oneway' ? '' : payload.returnDate || '2026-04-21';
  const departDdmm = toAviasalesDdmm(departIso);
  const returnDdmm = toAviasalesDdmm(returnIso);
  const adults = payload.travelers?.startsWith('2')
    ? '2'
    : payload.travelers?.startsWith('4')
      ? '4'
      : '1';

  const whiteLabel = envValue('VITE_TRAVELPAYOUTS_WHITE_LABEL_URL').replace(/\/+$/, '');

  switch (partnerKey) {
    case 'aviasales': {
      const route = `${originCode}${departDdmm}${destCode}${returnDdmm}${adults}`;
      const base = whiteLabel
        ? `${whiteLabel}/flights/${route}`
        : `https://www.aviasales.com/search/${route}`;
      let url = appendParam(base, 'currency', currency);
      url = appendParam(url, 'locale', lang);
      return withTravelpayoutsMarker(url);
    }
    case 'trip_flights': {
      const override = envValue('VITE_TP_TRIP_URL');
      if (override) return withTravelpayoutsMarker(override);
      let url = 'https://www.trip.com/flights/showfarefirst';
      url = appendParam(url, 'dcity', originCode);
      url = appendParam(url, 'acity', destCode);
      url = appendParam(url, 'ddate', departIso);
      if (returnIso) url = appendParam(url, 'rdate', returnIso);
      url = appendParam(url, 'curr', currency);
      url = appendParam(url, 'locale', lang);
      return withTravelpayoutsMarker(url);
    }
    case 'kiwi': {
      let url = `https://www.kiwi.com/en/search/results/${encodeURIComponent(originCode)}/${encodeURIComponent(destCode)}/${departIso}/${returnIso || 'no-return'}`;
      url = appendParam(url, 'currency', currency);
      return withTravelpayoutsMarker(url);
    }
    case 'omio': {
      let url = 'https://www.omio.com/';
      url = appendParam(url, 'currency', currency);
      return withTravelpayoutsMarker(url);
    }
    case 'booking': {
      const override = envValue('VITE_TP_BOOKING_URL');
      if (override) return withTravelpayoutsMarker(override);
      let url = 'https://www.booking.com/searchresults.html';
      url = appendParam(url, 'ss', city);
      url = appendParam(url, 'checkin', departIso);
      if (returnIso) url = appendParam(url, 'checkout', returnIso);
      url = appendParam(url, 'group_adults', adults);
      url = appendParam(url, 'selected_currency', currency);
      url = appendParam(url, 'lang', lang);
      return withTravelpayoutsMarker(url);
    }
    case 'trip_hotels': {
      const override = envValue('VITE_TP_TRIP_URL');
      if (override) return withTravelpayoutsMarker(override);
      let url = 'https://www.trip.com/hotels/list';
      url = appendParam(url, 'city', city);
      url = appendParam(url, 'checkin', departIso);
      if (returnIso) url = appendParam(url, 'checkout', returnIso);
      url = appendParam(url, 'curr', currency);
      return withTravelpayoutsMarker(url);
    }
    case 'agoda': {
      const override = envValue('VITE_TP_AGODA_URL');
      if (override) return withTravelpayoutsMarker(override);
      let url = 'https://www.agoda.com/search';
      url = appendParam(url, 'city', city);
      url = appendParam(url, 'checkIn', departIso);
      if (returnIso) url = appendParam(url, 'checkOut', returnIso);
      url = appendParam(url, 'currency', currency);
      return withTravelpayoutsMarker(url);
    }
    case 'expedia': {
      let url = 'https://www.expedia.com/Hotel-Search';
      url = appendParam(url, 'destination', city);
      url = appendParam(url, 'startDate', departIso);
      if (returnIso) url = appendParam(url, 'endDate', returnIso);
      url = appendParam(url, 'adults', adults);
      return withTravelpayoutsMarker(url);
    }
    case 'hotelscom': {
      let url = 'https://www.hotels.com/Hotel-Search';
      url = appendParam(url, 'destination', city);
      url = appendParam(url, 'startDate', departIso);
      if (returnIso) url = appendParam(url, 'endDate', returnIso);
      return withTravelpayoutsMarker(url);
    }
    case 'hostelworld': {
      let url = 'https://www.hostelworld.com/search';
      url = appendParam(url, 'search_keywords', city);
      url = appendParam(url, 'date_from', departIso);
      if (returnIso) url = appendParam(url, 'date_to', returnIso);
      return withTravelpayoutsMarker(url);
    }
    case 'discovercars': {
      const override = envValue('VITE_TP_DISCOVERCARS_URL');
      if (override) return withTravelpayoutsMarker(override);
      let url = 'https://www.discovercars.com/search';
      url = appendParam(url, 'location', city);
      url = appendParam(url, 'pickUp', departIso);
      if (returnIso) url = appendParam(url, 'dropOff', returnIso);
      url = appendParam(url, 'currency', currency);
      return withTravelpayoutsMarker(url);
    }
    case 'localrent': {
      let url = 'https://localrent.com/';
      url = appendParam(url, 'city', city);
      return withTravelpayoutsMarker(url);
    }
    case 'getrentacar': {
      let url = 'https://getrentacar.com/';
      url = appendParam(url, 'city', city);
      return withTravelpayoutsMarker(url);
    }
    case 'qeeq': {
      let url = 'https://www.qeeq.com/';
      return withTravelpayoutsMarker(url);
    }
    case 'autoeurope': {
      let url = 'https://www.autoeurope.eu/';
      return withTravelpayoutsMarker(url);
    }
    case 'bikesbooking': {
      let url = 'https://bikesbooking.com/';
      return withTravelpayoutsMarker(url);
    }
    case 'economybookings': {
      const override = envValue('VITE_TP_ECONOMYBOOKINGS_URL');
      if (override) return withTravelpayoutsMarker(override);
      let url = 'https://www.economybookings.com/';
      url = appendParam(url, 'pickUpLocation', city);
      url = appendParam(url, 'pickUpDate', departIso);
      if (returnIso) url = appendParam(url, 'dropOffDate', returnIso);
      url = appendParam(url, 'currency', currency);
      return withTravelpayoutsMarker(url);
    }
    case 'kiwitaxi':
      return withTravelpayoutsMarker('https://kiwitaxi.com/');
    case 'welcomepickups':
      return withTravelpayoutsMarker('https://www.welcomepickups.com/');
    case 'gettransfer':
      return withTravelpayoutsMarker('https://gettransfer.com/');
    case 'intuitravel':
      return withTravelpayoutsMarker('https://intui.travel/');
    case 'getyourguide': {
      const override = envValue('VITE_TP_GETYOURGUIDE_URL');
      if (override) return withTravelpayoutsMarker(override);
      let url = 'https://www.getyourguide.com/s/';
      url = appendParam(url, 'q', city);
      url = appendParam(url, 'date_from', departIso);
      url = appendParam(url, 'currency', currency);
      return withTravelpayoutsMarker(url);
    }
    case 'viator': {
      const override = envValue('VITE_TP_VIATOR_URL');
      if (override) return withTravelpayoutsMarker(override);
      let url = 'https://www.viator.com/searchResults/all';
      url = appendParam(url, 'text', city);
      return withTravelpayoutsMarker(url);
    }
    case 'tiqets': {
      let url = 'https://www.tiqets.com/en/search/';
      url = appendParam(url, 'q', city);
      return withTravelpayoutsMarker(url);
    }
    case 'klook': {
      let url = 'https://www.klook.com/search/';
      url = appendParam(url, 'query', city);
      return withTravelpayoutsMarker(url);
    }
    case 'kkday': {
      let url = 'https://www.kkday.com/en/product/productlist/';
      url = appendParam(url, 'keyword', city);
      return withTravelpayoutsMarker(url);
    }
    case 'gocity':
      return withTravelpayoutsMarker('https://gocity.com/');
    case 'wegotrip':
      return withTravelpayoutsMarker('https://wegotrip.com/');
    case 'yesim':
      return withTravelpayoutsMarker('https://yesim.app/');
    case 'saily':
      return withTravelpayoutsMarker('https://saily.com/');
    case 'airalo': {
      const override = envValue('VITE_TP_AIRALO_URL');
      if (override) return withTravelpayoutsMarker(override);
      return withTravelpayoutsMarker('https://www.airalo.com/');
    }
    case 'gigsky':
      return withTravelpayoutsMarker('https://www.gigsky.com/');
    case 'drimsim':
      return withTravelpayoutsMarker('https://drimsim.com/');
    case 'airhelp':
      return withTravelpayoutsMarker('https://www.airhelp.com/');
    case 'compensair':
      return withTravelpayoutsMarker('https://www.compensair.com/');
    case 'visitorscoverage':
      return withTravelpayoutsMarker('https://www.visitorscoverage.com/');
    case 'insubuy':
      return withTravelpayoutsMarker('https://www.insubuy.com/');
    case 'radicalstorage':
      return withTravelpayoutsMarker('https://radicalstorage.com/');
    case 'twelwego':
      return withTravelpayoutsMarker('https://12go.asia/');
    default:
      return withTravelpayoutsMarker('https://www.aviasales.com/');
  }
}
