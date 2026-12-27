import { LangCode, ServiceTab } from './travelData';
import { PartnerKey, withTravelpayoutsMarker } from '../utils/travelpayouts';

export type SeoServicePageId =
  | 'cheap-flights'
  | 'cheap-hotels'
  | 'car-rental'
  | 'airport-transfers'
  | 'tours-activities'
  | 'travel-esim';

export const SEO_SERVICE_PAGE_IDS: SeoServicePageId[] = [
  'cheap-flights',
  'cheap-hotels',
  'car-rental',
  'airport-transfers',
  'tours-activities',
  'travel-esim',
];

export function getSeoServicePageFromPath(pathname: string): SeoServicePageId | null {
  const cleaned = pathname.replace(/\/+$/, '').replace(/^\/+/, '').toLowerCase();
  if (SEO_SERVICE_PAGE_IDS.includes(cleaned as SeoServicePageId)) {
    return cleaned as SeoServicePageId;
  }
  return null;
}

export interface SeoFaqItem {
  q: Record<LangCode, string>;
  a: Record<LangCode, string>;
}

export interface SeoServicePartner {
  key: PartnerKey;
  name: string;
  baseUrl: string;
  tag: Record<LangCode, string>;
}

export interface SeoServiceTip {
  title: Record<LangCode, string>;
  body: Record<LangCode, string>;
}

export interface SeoServicePageContent {
  id: SeoServicePageId;
  searchTab: ServiceTab;
  schemaServiceType: string;
  navLabel: Record<LangCode, string>;
  h1: Record<LangCode, string>;
  seoTitle: Record<LangCode, string>;
  seoDescription: Record<LangCode, string>;
  keywords: Record<LangCode, string>;
  lead: Record<LangCode, string>;
  tipsHeading: Record<LangCode, string>;
  tips: SeoServiceTip[];
  partnersHeading: Record<LangCode, string>;
  partners: SeoServicePartner[];
  faqs: SeoFaqItem[];
}

export const SEO_SERVICE_UI_COPY: Record<
  LangCode,
  {
    breadcrumbHome: string;
    browseServices: string;
    browseServicesSub: string;
    faqHeading: string;
    openPartner: string;
    disclosureNote: string;
  }
> = {
  en: {
    breadcrumbHome: 'Home',
    browseServices: 'Explore all travel services',
    browseServicesSub: 'Compare live deals across flights, stays, ground transport, activities, and mobile data.',
    faqHeading: 'Frequently asked questions',
    openPartner: 'Check prices',
    disclosureNote: 'We compare trusted global partners at no extra cost to you.',
  },
  ar: {
    breadcrumbHome: 'الرئيسية',
    browseServices: 'تصفح كاع خدمات السفر',
    browseServicesSub: 'قارن أفضل العروض فـ الطيران، الفنادق، السيارات، الجولات، وباقات eSIM.',
    faqHeading: 'الأسئلة الشائعة',
    openPartner: 'شوف الأسعار',
    disclosureNote: 'كنقارنو بين شركاء عالميين موثوقين بلا أي زيادة فالسعر عليك.',
  },
  fr: {
    breadcrumbHome: 'Accueil',
    browseServices: 'Explorer tous les services voyage',
    browseServicesSub: 'Comparez vols, hôtels, voitures, transferts, activités et eSIM au meilleur prix.',
    faqHeading: 'Questions fréquentes',
    openPartner: 'Voir les prix',
    disclosureNote: 'Comparaison auprès de partenaires mondiaux sans frais supplémentaires.',
  },
  es: {
    breadcrumbHome: 'Inicio',
    browseServices: 'Explorar todos los servicios',
    browseServicesSub: 'Compara vuelos, hoteles, coches, traslados, tours y planes eSIM.',
    faqHeading: 'Preguntas frecuentes',
    openPartner: 'Ver precios',
    disclosureNote: 'Comparamos socios globales de confianza sin coste adicional.',
  },
  de: {
    breadcrumbHome: 'Startseite',
    browseServices: 'Alle Reiseservices entdecken',
    browseServicesSub: 'Vergleiche Flüge, Hotels, Mietwagen, Transfers, Touren und Reise-eSIMs.',
    faqHeading: 'Häufige Fragen',
    openPartner: 'Preise prüfen',
    disclosureNote: 'Wir vergleichen seriöse Partner weltweit ohne Aufpreis.',
  },
  fi: {
    breadcrumbHome: 'Etusivu',
    browseServices: 'Tutustu kaikkiin matkapalveluihin',
    browseServicesSub: 'Vertaile lennot, hotellit, vuokra-autot, kuljetukset, retket ja matka-eSIMit.',
    faqHeading: 'Usein kysytyt kysymykset',
    openPartner: 'Katso hinnat',
    disclosureNote: 'Vertailemme luotettavia kumppaneita ilman lisäkuluja.',
  },
};

export const SEO_SERVICE_PAGES: Record<SeoServicePageId, SeoServicePageContent> = {
  'cheap-flights': {
    id: 'cheap-flights',
    searchTab: 'flights',
    schemaServiceType: 'Flight Ticket Comparison',
    navLabel: {
      en: 'Cheap flights',
      ar: 'طيران رخيص',
      fr: 'Vols pas chers',
      es: 'Vuelos baratos',
      de: 'Günstige Flüge',
      fi: 'Halvat lennot',
    },
    h1: {
      en: 'Compare cheap flights & airline tickets worldwide',
      ar: 'قارن أرخص تذاكر الطيران والرحلات الجوية فالعالم',
      fr: 'Comparez les vols pas chers et billets d’avion',
      es: 'Compara vuelos baratos y billetes de avión',
      de: 'Günstige Flüge und Flugtickets weltweit vergleichen',
      fi: 'Vertaile halpoja lentoja ja lentolippuja maailmalla',
    },
    seoTitle: {
      en: 'Cheap Flights & Cheap Airline Tickets – Compare Prices | Skyvia',
      ar: 'تذاكر طيران رخيصة وحجز رحلات بأقل سعر | Skyvia',
      fr: 'Vols Pas Chers & Billets d’Avion – Comparez les Prix | Skyvia',
      es: 'Vuelos Baratos y Billetes de Avión – Compara Precios | Skyvia',
      de: 'Günstige Flüge & Flugtickets vergleichen | Skyvia',
      fi: 'Halvat lennot ja lentoliput – Vertaile hinnat | Skyvia',
    },
    seoDescription: {
      en: 'Search and compare cheap flights, budget airline tickets, direct routes, and flexible dates across Aviasales, Kiwi.com, Trip.com, and Omio with zero extra fees.',
      ar: 'ابحث وقارن أرخص تذاكر الطيران والرحلات المباشرة والتواريخ المرنة عبر Aviasales و Kiwi.com و Trip.com و Omio بدون رسوم إضافية.',
      fr: 'Trouvez et comparez des vols pas chers, billets d’avion directs et dates flexibles sur Aviasales, Kiwi.com, Trip.com et Omio sans frais cachés.',
      es: 'Busca y compara vuelos baratos, billetes de avión económicos y vuelos directos en Aviasales, Kiwi.com, Trip.com y Omio sin comisiones extra.',
      de: 'Finde und vergleiche günstige Flüge, Direktflüge und Flugtickets bei Aviasales, Kiwi.com, Trip.com und Omio ohne Zusatzgebühren.',
      fi: 'Etsi ja vertaile halvat lennot, suorat reitit ja edulliset lentoliput Aviasalesin, Kiwi.comin, Trip.comin ja Omion kautta.',
    },
    keywords: {
      en: 'cheap flights, cheap tickets, cheap airline tickets, flight comparison, budget flights, direct flights, best flight deals',
      ar: 'تذاكر طيران رخيصة, طيران رخيص, مقارنة أسعار الطيران, رحلات جوية رخيصة, حجز تذاكر السفر',
      fr: 'vols pas chers, billets d avion pas chers, comparateur de vols, vol direct, billets avion',
      es: 'vuelos baratos, billetes de avion baratos, comparador de vuelos, vuelos directos, ofertas de vuelos',
      de: 'günstige flüge, billige flugtickets, flugvergleich, direktflüge, flugangebote',
      fi: 'halvat lennot, halvat lentoliput, lentovertailu, suorat lennot, lentotarjoukset',
    },
    lead: {
      en: 'Find lower airfares in seconds by checking nearby airports, direct connections, and multi-airline combinations side by side.',
      ar: 'لقى أرخص أثمنة الطيران فثواني بمقارنة المطارات القريبة، الرحلات المباشرة، وشركات الطيران العالمية فبلاصة وحدة.',
      fr: 'Trouvez les meilleurs tarifs aériens en comparant les aéroports voisins, les vols directs et les compagnies low-cost.',
      es: 'Encuentra tarifas aéreas más bajas comparando aeropuertos cercanos, vuelos directos y aerolíneas económicas.',
      de: 'Finde niedrigere Flugpreise, indem du nahegelegene Flughäfen, Direktflüge und Airlines nebeneinander vergleichst.',
      fi: 'Löydä edullisemmat lentoliput vertailemalla lähikenttiä, suoria lentoja ja eri lentoyhtiöitä yhdessä haussa.',
    },
    tipsHeading: {
      en: 'Smart ways to book cheaper flight tickets',
      ar: 'طرق ذكية باش تحجز تذاكر طيران أرخص',
      fr: 'Astuces simples pour payer vos billets moins cher',
      es: 'Consejos prácticos para reservar vuelos más baratos',
      de: 'So buchst du günstigere Flugtickets',
      fi: 'Vinkit edullisempien lentojen varaamiseen',
    },
    tips: [
      {
        title: {
          en: 'Check nearby airports',
          ar: 'جرّب المطارات القريبة',
          fr: 'Comparez les aéroports voisins',
          es: 'Compara aeropuertos cercanos',
          de: 'Nahegelegene Flughäfen prüfen',
          fi: 'Tarkista lähikentät',
        },
        body: {
          en: 'Flying into secondary hubs (like Beauvais for Paris or Sabiha Gökçen for Istanbul) frequently cuts ticket costs significantly compared to main city airports.',
          ar: 'السفر عبر مطارات بديلة قريبة بحال Beauvais لباريس أو Sabiha Gökçen لإسطنبول كينقّص الثمن بشكل واضح.',
          fr: 'Atterrir dans un aéroport secondaire réduit souvent le prix du billet par rapport au hub principal.',
          es: 'Volar a aeropuertos alternativos suele reducir notablemente el precio del billete.',
          de: 'Sekundäre Flughäfen bieten oft deutlich niedrigere Ticketpreise als zentrale Drehkreuze.',
          fi: 'Toissijaiset kentät ovat usein selvästi pääkenttiä edullisempia.',
        },
      },
      {
        title: {
          en: 'Watch baggage add-on fees',
          ar: 'انتبه لرسوم الأمتعة',
          fr: 'Vérifiez les frais de bagages',
          es: 'Revisa el coste del equipaje',
          de: 'Gepäckgebühren vergleichen',
          fi: 'Huomioi matkatavaramaksut',
        },
        body: {
          en: 'A low-cost base fare can cost more than a standard airline once you add cabin bags, checked luggage, and seat selection. Always compare the final total.',
          ar: 'بعض التذاكر الرخيصة كتولي أغلى من شركات الطيران العادية ملي كتزيد الحقيبة واختيار المقعد. قارن الثمن النهائي ديما.',
          fr: 'Un tarif low-cost devient parfois plus cher qu’un vol classique une fois les bagages ajoutés.',
          es: 'Una tarifa básica puede salir más cara al añadir maleta de cabina o facturada.',
          de: 'Mit Handgepäck und Aufgabegepäck kann ein Billigticket teurer sein als ein Standardtarif.',
          fi: 'Halpalentoyhtiön perushinta voi nousta korkeammaksi matkatavaroiden kanssa.',
        },
      },
      {
        title: {
          en: 'Book mid-week when flexible',
          ar: 'ختار وسط الأسبوع إيلا كنتي مرن',
          fr: 'Partez en milieu de semaine',
          es: 'Vuela entre semana',
          de: 'Unter der Woche fliegen',
          fi: 'Lennä keskellä viikkoa',
        },
        body: {
          en: 'Departing on Tuesday, Wednesday, or Saturday morning typically avoids peak weekend demand and unlocks lower fare buckets.',
          ar: 'الانطلاق نهار التلاتاء أو الأربعاء أو السبت صباحاً كيكون غالباً أرخص من الويكاند.',
          fr: 'Les départs du mardi ou mercredi matin sont souvent moins demandés et moins chers.',
          es: 'Salir martes, miércoles o sábado temprano suele ofrecer precios más bajos.',
          de: 'Abflüge am Dienstag oder Mittwoch sind meist günstiger als am Wochenende.',
          fi: 'Tiistai- ja keskiviikkolennot ovat usein viikonloppua halvempia.',
        },
      },
      {
        title: {
          en: 'Compare one-way vs round-trip',
          ar: 'قارن الذهاب فقط مع الذهاب والإياب',
          fr: 'Comparez aller simple et aller-retour',
          es: 'Compara ida suelta e ida y vuelta',
          de: 'Einfache Strecke vs. Hin & Zurück',
          fi: 'Vertaile yhdensuuntaisia lentoja',
        },
        body: {
          en: 'Mixing two different airlines on separate one-way tickets can unlock direct return schedules and save money on international hops.',
          ar: 'ملي كتجمع جوج شركات مختلفين (واحدة للذهاب وأخرى للإياب) ممكن تلقى توقيت أحسن وثمن أقل.',
          fr: 'Combiner deux compagnies différentes sur l’aller et le retour peut faire baisser la facture.',
          es: 'Combinar aerolíneas distintas en ida y vuelta puede ahorrar dinero en rutas internacionales.',
          de: 'Zwei getrennte Oneway-Tickets können günstiger sein und bessere Zeiten bieten.',
          fi: 'Kahden eri lentoyhtiön yhdistäminen voi säästää rahaa kansainvälisillä reiteillä.',
        },
      },
    ],
    partnersHeading: {
      en: 'Trusted flight & ticket comparison partners',
      ar: 'شركاء مقارنة تذاكر الطيران الموثوقين',
      fr: 'Partenaires fiables pour vos billets d’avion',
      es: 'Socios de confianza para vuelos baratos',
      de: 'Bewährte Flugvergleichs-Partner',
      fi: 'Luotettavat lentovertailukumppanit',
    },
    partners: [
      {
        key: 'aviasales',
        name: 'Aviasales',
        baseUrl: 'https://www.aviasales.com/',
        tag: {
          en: 'Global flight meta-search',
          ar: 'مقارنة شاملة للرحلات',
          fr: 'Comparateur mondial de vols',
          es: 'Metabuscador global de vuelos',
          de: 'Globale Flugsuche',
          fi: 'Kansainvälinen lentohaku',
        },
      },
      {
        key: 'kiwi',
        name: 'Kiwi.com',
        baseUrl: 'https://www.kiwi.com/en/',
        tag: {
          en: 'Multi-airline & virtual interlining',
          ar: 'دمج الرحلات الذكي',
          fr: 'Combinaisons multi-compagnies',
          es: 'Combinaciones multiaerolínea',
          de: 'Smarte Flugkombinationen',
          fi: 'Älykkäät lentoyhdistelmät',
        },
      },
      {
        key: 'trip_flights',
        name: 'Trip.com',
        baseUrl: 'https://www.trip.com/flights/',
        tag: {
          en: 'Airlines & bundle discounts',
          ar: 'عروض الطيران والفنادق',
          fr: 'Vols et tarifs combinés',
          es: 'Vuelos y descuentos combinados',
          de: 'Flüge & Kombi-Tarife',
          fi: 'Lennot ja pakettiedut',
        },
      },
      {
        key: 'omio',
        name: 'Omio',
        baseUrl: 'https://www.omio.com/',
        tag: {
          en: 'Flights, trains & buses in Europe',
          ar: 'الطيران والقطارات والحافلات',
          fr: 'Vols, trains et bus',
          es: 'Vuelos, trenes y autobuses',
          de: 'Flüge, Züge & Busse',
          fi: 'Lennot, junat ja bussit',
        },
      },
    ],
    faqs: [
      {
        q: {
          en: 'How can I find the cheapest flight tickets on Skyvia?',
          ar: 'كيفاش نلقى أرخص تذاكر الطيران فـ Skyvia؟',
          fr: 'Comment trouver les billets d’avion les moins chers sur Skyvia ?',
          es: '¿Cómo encontrar los vuelos más baratos en Skyvia?',
          de: 'Wie finde ich die günstigsten Flugtickets bei Skyvia?',
          fi: 'Miten löydän halvimmat lentoliput Skyviasta?',
        },
        a: {
          en: 'Enter your departure city, destination, and travel dates in the search box above, toggle nearby airports, and compare live fares side by side across Aviasales, Kiwi.com, Trip.com, and Omio with zero Skyvia booking fees.',
          ar: 'دخّل مدينة الانطلاق، الوجهة، والتواريخ فصندوق البحث لفوق، فعّل خيار المطارات القريبة، وقارن الأسعار الحية عند Aviasales و Kiwi.com و Trip.com و Omio بلا أي رسوم إضافية.',
          fr: 'Saisissez votre ville de départ, votre destination et vos dates ci-dessus, activez les aéroports voisins et comparez les tarifs en direct sans frais ajoutés.',
          es: 'Introduce tu origen, destino y fechas en el buscador, activa aeropuertos cercanos y compara precios reales sin comisiones de Skyvia.',
          de: 'Gib Start, Ziel und Reisedaten oben ein, aktiviere nahegelegene Flughäfen und vergleiche Live-Preise ohne Zusatzkosten.',
          fi: 'Syötä lähtökaupunki, kohde ja päivämäärät yllä olevaan hakuun ja vertaile ajantasaisia hintoja ilman lisämaksuja.',
        },
      },
      {
        q: {
          en: 'Does Skyvia charge extra fees on cheap flights?',
          ar: 'واش Skyvia كتزيد شي عمولة على تذاكر الطيران؟',
          fr: 'Skyvia applique-t-il des frais supplémentaires sur les vols ?',
          es: '¿Skyvia cobra comisiones extra por los vuelos?',
          de: 'Berechnet Skyvia zusätzliche Gebühren auf Flugtickets?',
          fi: 'Periikö Skyvia lisämaksuja lentolipuista?',
        },
        a: {
          en: 'No. Skyvia is completely free to use. When you pick a cheap ticket deal, you complete your booking directly with the airline or travel agency at their listed price.',
          ar: 'لا أبداً. Skyvia مجانية 100%. ملي كتختار التذكرة المناسبة، كتكمّل الحجز مباشرة عند شركة الطيران أو وكالة السفر بنفس الثمن.',
          fr: 'Non. Skyvia est entièrement gratuit et vous réservez directement auprès de la compagnie ou de l’agence.',
          es: 'No. Skyvia es 100% gratis y reservas directamente en la aerolínea o agencia elegida.',
          de: 'Nein. Skyvia ist kostenlos und die Buchung erfolgt direkt beim Anbieter.',
          fi: 'Ei. Skyvia on täysin maksuton ja varaus tehdään suoraan kumppanin sivustolla.',
        },
      },
      {
        q: {
          en: 'When is the best time to book international cheap tickets?',
          ar: 'شنو هو أحسن وقت باش نحجز تذاكر دولية رخيصة؟',
          fr: 'Quel est le meilleur moment pour réserver un vol international ?',
          es: '¿Cuál es el mejor momento para reservar vuelos internacionales?',
          de: 'Wann bucht man internationale Flüge am günstigsten?',
          fi: 'Milloin kansainväliset lennot kannattaa varata?',
        },
        a: {
          en: 'For short-haul European flights, booking 4 to 8 weeks ahead usually hits the best balance. For long-haul routes and peak summer or holiday travel, aim for 2 to 5 months in advance.',
          ar: 'للرحلات القصيرة فأوروبا غالباً من 4 حتى لـ 8 أسابيع قبل السفر، وللرحلات الطويلة أو أوقات الصيف والأعياد أحسن تحجز شهرين حتى لـ 5 شهور قبل.',
          fr: 'Pour l’Europe, réservez 4 à 8 semaines avant le départ ; pour les longs courriers, visez 2 à 5 mois à l’avance.',
          es: 'Para rutas cortas, reserva con 4 a 8 semanas de antelación; para larga distancia, entre 2 y 5 meses antes.',
          de: 'Für Kurzstrecken sind 4–8 Wochen vorab ideal, für Langstrecken 2–5 Monate.',
          fi: 'Euroopan lennot kannattaa varata 4–8 viikkoa etukäteen ja kaukolennot 2–5 kuukautta ennen.',
        },
      },
    ],
  },

  'cheap-hotels': {
    id: 'cheap-hotels',
    searchTab: 'hotels',
    schemaServiceType: 'Hotel Price Comparison',
    navLabel: {
      en: 'Cheap hotels',
      ar: 'فنادق رخيصة',
      fr: 'Hôtels pas chers',
      es: 'Hoteles baratos',
      de: 'Günstige Hotels',
      fi: 'Edulliset hotellit',
    },
    h1: {
      en: 'Compare cheap hotels, apartments & city stays',
      ar: 'قارن أرخص الفنادق والشقق السياحية فالعالم',
      fr: 'Comparez les hôtels pas chers et hébergements',
      es: 'Compara hoteles baratos, apartamentos y estancias',
      de: 'Günstige Hotels & Apartments weltweit vergleichen',
      fi: 'Vertaile edullisia hotelleja ja majoituksia',
    },
    seoTitle: {
      en: 'Cheap Hotels & Best Hotel Deals – Compare Prices | Skyvia',
      ar: 'حجز فنادق رخيصة ومقارنة أسعار الإقامة | Skyvia',
      fr: 'Hôtels Pas Chers & Meilleures Offres – Comparez | Skyvia',
      es: 'Hoteles Baratos y Ofertas de Alojamiento | Skyvia',
      de: 'Günstige Hotels & Top-Hotelangebote vergleichen | Skyvia',
      fi: 'Edulliset hotellit ja majoitustarjoukset | Skyvia',
    },
    seoDescription: {
      en: 'Compare hotel rooms, boutique stays, apartments, and hostels across Booking.com, Trip.com, Agoda, Expedia, Hotels.com, and Hostelworld.',
      ar: 'قارن أسعار الفنادق، الشقق المفروشة، وبيوت الشباب عبر Booking.com و Trip.com و Agoda و Expedia و Hotels.com و Hostelworld.',
      fr: 'Comparez hôtels, appartements et auberges sur Booking.com, Trip.com, Agoda, Expedia, Hotels.com et Hostelworld.',
      es: 'Compara hoteles, apartamentos y hostales en Booking.com, Trip.com, Agoda, Expedia, Hotels.com y Hostelworld.',
      de: 'Vergleiche Hotels, Apartments und Hostels bei Booking.com, Trip.com, Agoda, Expedia, Hotels.com und Hostelworld.',
      fi: 'Vertaile hotellit, huoneistot ja hostellit Booking.comissa, Trip.comissa, Agodassa, Expediassa ja Hostelworldissa.',
    },
    keywords: {
      en: 'cheap hotels, hotel comparison, budget hotels, book hotels cheap, apartments, hostels, best hotel deals',
      ar: 'فنادق رخيصة, حجز فنادق, مقارنة أسعار الفنادق, شقق سياحية, أرخص إقامة',
      fr: 'hotels pas chers, reservation hotel, comparateur hotels, hebergement pas cher',
      es: 'hoteles baratos, comparar hoteles, ofertas de hoteles, alojamiento economico',
      de: 'günstige hotels, hotelvergleich, hotel buchen, billige unterkünfte',
      fi: 'edulliset hotellit, hotellivertailu, halpa majoitus, hotellivaraukset',
    },
    lead: {
      en: 'Check nightly rates, free cancellation options, and breakfast-included deals across six major accommodation platforms at once.',
      ar: 'قارن أثمنة الليالي، خيار الإلغاء المجاني، والفطور المشمول عند 6 من أكبر منصات حجز الفنادق فبلاصة وحدة.',
      fr: 'Vérifiez les tarifs par nuit, l’annulation gratuite et les petits-déjeuners inclus sur 6 grandes plateformes.',
      es: 'Consulta tarifas por noche, cancelación gratuita y desayuno incluido en 6 plataformas globales.',
      de: 'Vergleiche Übernachtungspreise, kostenlose Stornierung und Frühstücksoptionen auf 6 Top-Plattformen.',
      fi: 'Tarkista yöhinnat, ilmainen peruutus ja aamiaistarjoukset kuudesta suuresta varauspalvelusta.',
    },
    tipsHeading: {
      en: 'How to save more on hotel bookings',
      ar: 'كيفاش توفّر كثر فحجز الفنادق؟',
      fr: 'Conseils pour économiser sur vos nuits d’hôtel',
      es: 'Cómo ahorrar más al reservar hoteles',
      de: 'So sparst du bei Hotelbuchungen',
      fi: 'Näin säästät hotellivarauksissa',
    },
    tips: [
      {
        title: {
          en: 'Filter for total price including taxes',
          ar: 'راجع الثمن النهائي مع الضرائب',
          fr: 'Vérifiez les taxes de séjour',
          es: 'Comprueba tasas e impuestos',
          de: 'Gesamtpreis inkl. Steuern prüfen',
          fi: 'Tarkista kokonaishinta veroineen',
        },
        body: {
          en: 'Tourist taxes and resort fees vary heavily by city. Always verify the checkout breakdown before comparing two properties.',
          ar: 'ضرائب الإقامة السياحية كتختلف من مدينة لأخرى — ديما شوف المجموع النهائي قبل ما تحجز.',
          fr: 'La taxe de séjour varie selon les villes : comparez toujours le total final.',
          es: 'Las tasas turísticas cambian según el destino; revisa el importe total final.',
          de: 'City-Tax und Resortgebühren unterscheiden sich je Stadt stark.',
          fi: 'Kaupunkiverot vaihtelevat kohteittain, joten vertaa aina loppusummaa.',
        },
      },
      {
        title: {
          en: 'Book flexible rates early, re-check later',
          ar: 'احجز بإلغاء مجاني وراقب السعر',
          fr: 'Privilégiez l’annulation gratuite',
          es: 'Elige cancelación gratuita',
          de: 'Kostenlose Stornierung nutzen',
          fi: 'Suosi ilmaista peruutusta',
        },
        body: {
          en: 'Locking in a refundable room secures your neighborhood early while giving you freedom to switch if a better deal appears.',
          ar: 'الحجز القابل للإلغاء المجاني كيضمن ليك الموقع المزيان ويعطيك حرية تبدّل إيلا بان عرض أرخص.',
          fr: 'Réserver en tarif annulable protège votre budget tout en restant flexible.',
          es: 'Una reserva reembolsable te permite cambiar si aparece una oferta mejor.',
          de: 'Stornierbare Tarife sichern gute Lagen ohne Risiko.',
          fi: 'Peruutusoikeudellinen huone tuo joustavuutta, jos hinnat laskevat.',
        },
      },
    ],
    partnersHeading: {
      en: 'Compare hotel & stay providers',
      ar: 'قارن شركات حجز الفنادق والإقامة',
      fr: 'Comparer les plateformes d’hébergement',
      es: 'Compara proveedores de hoteles',
      de: 'Hotel- und Unterkunftspartner',
      fi: 'Vertaile majoituspalveluita',
    },
    partners: [
      {
        key: 'booking',
        name: 'Booking.com',
        baseUrl: 'https://www.booking.com/',
        tag: {
          en: 'Hotels, riads & apartments',
          ar: 'فنادق، رياضات وشقق',
          fr: 'Hôtels, riads et appartements',
          es: 'Hoteles, riads y apartamentos',
          de: 'Hotels, Riads & Apartments',
          fi: 'Hotellit ja huoneistot',
        },
      },
      {
        key: 'agoda',
        name: 'Agoda',
        baseUrl: 'https://www.agoda.com/',
        tag: {
          en: 'Strong deals worldwide & Asia',
          ar: 'عروض قوية فالعالم وآسيا',
          fr: 'Très bons tarifs en Asie et ailleurs',
          es: 'Grandes ofertas globales',
          de: 'Starke Angebote weltweit',
          fi: 'Hyvät tarjoukset maailmalla',
        },
      },
      {
        key: 'trip_hotels',
        name: 'Trip.com',
        baseUrl: 'https://www.trip.com/hotels/',
        tag: {
          en: '24/7 support & member prices',
          ar: 'دعم 24/7 وأسعار تنافسية',
          fr: 'Support 24h/24 et prix réduits',
          es: 'Atención 24/7 y buenos precios',
          de: '24/7-Support & Top-Raten',
          fi: '24/7-tuki ja jäsenhinnat',
        },
      },
      {
        key: 'hostelworld',
        name: 'Hostelworld',
        baseUrl: 'https://www.hostelworld.com/',
        tag: {
          en: 'Budget hostels & solo stays',
          ar: 'بيوت شباب اقتصادية',
          fr: 'Auberges économiques',
          es: 'Hostales económicos',
          de: 'Günstige Hostels',
          fi: 'Edulliset hostellit',
        },
      },
    ],
    faqs: [
      {
        q: {
          en: 'Which site usually has the cheapest hotel prices?',
          ar: 'شمن موقع غالباً كيكون فيه أرخص سعر للفنادق؟',
          fr: 'Quel site propose les hôtels les moins chers ?',
          es: '¿Qué web suele tener los hoteles más baratos?',
          de: 'Welche Seite hat meist die günstigsten Hotels?',
          fi: 'Mistähän löytyy halvimmat hotellihinnat?',
        },
        a: {
          en: 'Prices vary by destination and date—Agoda often leads in Asia, Booking.com has the widest inventory in Europe and Morocco, and Trip.com frequently runs mobile and bundle deals. Checking all three takes under a minute on Skyvia.',
          ar: 'السعر كيختلف حسب المدينة والتاريخ: Agoda قوية بزاف فآسيا، Booking.com عندها أكبر اختيار فأوروبا والمغرب، و Trip.com كتدير تخفيضات زوينة. مقارنة التلاتة كتسالي فأقل من دقيقة.',
          fr: 'Cela dépend de la ville : comparer Booking.com, Agoda et Trip.com ensemble garantit le meilleur tarif.',
          es: 'Depende del destino; comparar Booking.com, Agoda y Trip.com juntos te asegura el mejor precio.',
          de: 'Das variiert je Zielregion – ein schneller Vergleich mehrerer Partner lohnt sich immer.',
          fi: 'Hinnat vaihtelevat kohteittain, joten usean palvelun vertailu kannattaa aina.',
        },
      },
    ],
  },

  'car-rental': {
    id: 'car-rental',
    searchTab: 'cars',
    schemaServiceType: 'Car Rental Comparison',
    navLabel: {
      en: 'Car rental',
      ar: 'كراء السيارات',
      fr: 'Location de voiture',
      es: 'Alquiler de coches',
      de: 'Mietwagen',
      fi: 'Autonvuokraus',
    },
    h1: {
      en: 'Compare cheap car rentals worldwide',
      ar: 'قارن أرخص أسعار كراء السيارات فالمطارات والمدن',
      fr: 'Comparez les locations de voiture pas chères',
      es: 'Compara alquiler de coches baratos',
      de: 'Günstige Mietwagen weltweit vergleichen',
      fi: 'Vertaile edullisia vuokra-autoja maailmalla',
    },
    seoTitle: {
      en: 'Cheap Car Rental & Airport Car Hire – Compare Deals | Skyvia',
      ar: 'كراء السيارات بأرخص ثمن فالمطار والمدينة | Skyvia',
      fr: 'Location de Voiture Pas Chère – Comparez les Offres | Skyvia',
      es: 'Alquiler de Coches Baratos – Compara Ofertas | Skyvia',
      de: 'Günstige Mietwagen & Flughafentarife vergleichen | Skyvia',
      fi: 'Edullinen autonvuokraus – Vertaile hinnat | Skyvia',
    },
    seoDescription: {
      en: 'Compare airport and city car rental rates, unlimited mileage, and low-deposit local suppliers with DiscoverCars, Localrent.com, and EconomyBookings.',
      ar: 'قارن أسعار كراء السيارات فالمطارات والمدن، كيلومتراج غير محدود، والضمان المنخفض مع DiscoverCars و Localrent و EconomyBookings.',
      fr: 'Comparez locations de voiture à l’aéroport, kilométrage illimité et faibles cautions sur DiscoverCars, Localrent et EconomyBookings.',
      es: 'Compara coches de alquiler en aeropuerto, kilometraje ilimitado y ofertas locales en DiscoverCars, Localrent y EconomyBookings.',
      de: 'Vergleiche Mietwagenpreise am Flughafen, unbegrenzte Kilometer und lokale Anbieter über DiscoverCars, Localrent und EconomyBookings.',
      fi: 'Vertaile lentokenttävuokra-autoja ja paikallisia autovuokraamoja DiscoverCarsin, Localrentin ja EconomyBookingsin kautta.',
    },
    keywords: {
      en: 'cheap car rental, car hire, airport car rental, compare rental cars, low deposit car hire',
      ar: 'كراء السيارات رخيص, تأجير سيارات المطار, مقارنة كراء السيارات',
      fr: 'location voiture pas chere, comparateur location voiture, voiture aeroport',
      es: 'alquiler coches baratos, comparar coches alquiler, coche aeropuerto',
      de: 'mietwagen günstig, mietwagenvergleich, flughafen mietwagen',
      fi: 'halpa autonvuokraus, autonvuokraus vertailu, lentokenttä vuokra-auto',
    },
    lead: {
      en: 'Spot transparent fuel policies, debit-card options, and low-deposit local agencies before you land.',
      ar: 'قارن سياسة الوقود، خيارات الضمان المنخفض، وشركات الكراء المحلية قبل ما توصل للمطار.',
      fr: 'Repérez les politiques de carburant claires et les agences locales fiables avant votre arrivée.',
      es: 'Encuentra políticas de combustible claras y agencias locales de confianza antes de viajar.',
      de: 'Finde transparente Tankregeln und lokale Anbieter mit fairer Kaution schon vor dem Abflug.',
      fi: 'Löydä selkeät polttoainesäännöt ja luotettavat paikalliset vuokraamot ennen matkaa.',
    },
    tipsHeading: {
      en: 'Checklist before picking up a rental car',
      ar: 'نصائح مهمة قبل ما تشد السيارة',
      fr: 'Points à vérifier avant le retrait du véhicule',
      es: 'Consejos antes de recoger tu coche de alquiler',
      de: 'Tipps vor der Mietwagenübernahme',
      fi: 'Muistilista ennen auton noutoa',
    },
    tips: [
      {
        title: {
          en: 'Choose full-to-full fuel policy',
          ar: 'ختار سياسة الخزان ممتلئ لممتلئ',
          fr: 'Choisissez plein à plein',
          es: 'Elige lleno-lleno',
          de: 'Tankregelung voll/voll wählen',
          fi: 'Valitse täytenä–täytenä',
        },
        body: {
          en: 'Returning the car with a full tank almost always beats pre-paid fuel packages charged by rental counters.',
          ar: 'ترجيع السيارة بخزان عامر كيكون ديما أرخص من باقة الوقود المدفوعة مسبقاً.',
          fr: 'Rendre le véhicule plein évite les frais de carburant majorés au comptoir.',
          es: 'Devolver el depósito lleno evita sobrecargos del mostrador.',
          de: 'Voll getankt zurückzugeben ist fast immer günstiger als Vorauszahlung.',
          fi: 'Täydellä tankilla palauttaminen on lähes aina edullisin vaihtoehto.',
        },
      },
      {
        title: {
          en: 'Take quick walk-around photos',
          ar: 'صوّر السيارة مزيان قبل الانطلاق',
          fr: 'Prenez des photos au départ',
          es: 'Haz fotos al recogerlo',
          de: 'Fotos bei Übergabe machen',
          fi: 'Ota kuvat noutohetkellä',
        },
        body: {
          en: 'Capture existing scratches, wheels, windshield, and the fuel gauge before leaving the parking lot.',
          ar: 'صوّر أي خدوش قديمة، الزاج، العجلات، ومؤشر الوقود باش تحمي راسك.',
          fr: 'Photographiez la carrosserie, les jantes et la jauge de carburant avant de partir.',
          es: 'Fotografía arañazos previos, ruedas y el nivel de gasolina.',
          de: 'Dokumentiere Kratzer, Felgen und Tankanzeige direkt am Parkplatz.',
          fi: 'Kuvaa mahdolliset naarmut ja polttoainemittari ennen lähtöä.',
        },
      },
    ],
    partnersHeading: {
      en: 'Top car rental comparison partners',
      ar: 'أفضل شركاء كراء السيارات',
      fr: 'Partenaires de location de voiture',
      es: 'Socios de alquiler de coches',
      de: 'Mietwagen-Partner vergleichen',
      fi: 'Autonvuokrauskumppanit',
    },
    partners: [
      {
        key: 'discovercars',
        name: 'DiscoverCars',
        baseUrl: 'https://www.discovercars.com/',
        tag: {
          en: 'Global airport & city rentals',
          ar: 'مطارات ومدن فالعالم كامل',
          fr: 'Aéroports et centres-villes',
          es: 'Aeropuertos y ciudades',
          de: 'Flughäfen & Städte weltweit',
          fi: 'Lentokentät ja kaupungit',
        },
      },
      {
        key: 'localrent',
        name: 'Localrent.com',
        baseUrl: 'https://localrent.com/',
        tag: {
          en: 'Local fleets & low deposits',
          ar: 'شركات محلية بضمان منخفض',
          fr: 'Agences locales, faible caution',
          es: 'Flotas locales, baja fianza',
          de: 'Lokale Anbieter & faire Kaution',
          fi: 'Paikalliset vuokraamot',
        },
      },
      {
        key: 'economybookings',
        name: 'EconomyBookings',
        baseUrl: 'https://www.economybookings.com/',
        tag: {
          en: 'Value rates across 150+ countries',
          ar: 'أسعار اقتصادية فـ +150 دولة',
          fr: 'Tarifs avantageux dans 150+ pays',
          es: 'Buenas tarifas en 150+ países',
          de: 'Sparpreise in 150+ Ländern',
          fi: 'Edulliset hinnat 150+ maassa',
        },
      },
    ],
    faqs: [
      {
        q: {
          en: 'Can I compare low-deposit car rentals on Skyvia?',
          ar: 'واش نقدر نقارن كراء السيارات بضمان قليل؟',
          fr: 'Puis-je comparer des locations avec faible caution ?',
          es: '¿Puedo comparar coches con baja fianza?',
          de: 'Kann ich Mietwagen mit geringer Kaution vergleichen?',
          fi: 'Voinko vertailla matalan takuun vuokra-autoja?',
        },
        a: {
          en: 'Yes. Partners such as Localrent.com and DiscoverCars let you filter by deposit amount, full coverage, free cancellation, and debit card acceptance.',
          ar: 'إيه. شركاء بحال Localrent.com و DiscoverCars كيسمحو ليك تفلتري حسب قيمة الضمان، التأمين الشامل، والإلغاء المجاني.',
          fr: 'Oui, DiscoverCars et Localrent permettent de filtrer selon la caution et le mode de paiement.',
          es: 'Sí, puedes filtrar por fianza, seguro completo y cancelación gratuita.',
          de: 'Ja, bei Localrent und DiscoverCars kannst du gezielt nach Kaution und Versicherung filtern.',
          fi: 'Kyllä, voit suodattaa takuun, vakuutuksen ja peruutusehtojen mukaan.',
        },
      },
    ],
  },

  'airport-transfers': {
    id: 'airport-transfers',
    searchTab: 'cars',
    schemaServiceType: 'Airport Transfer Service',
    navLabel: {
      en: 'Airport transfers',
      ar: 'نقل المطار',
      fr: 'Transferts aéroport',
      es: 'Traslados aeropuerto',
      de: 'Flughafentransfer',
      fi: 'Lentokenttäkuljetukset',
    },
    h1: {
      en: 'Book reliable airport transfers & private taxis',
      ar: 'احجز نقل المطار الخاص بأثمنة ثابتة وواضحة',
      fr: 'Réservez vos transferts aéroport à prix fixe',
      es: 'Reserva traslados privados desde el aeropuerto',
      de: 'Zuverlässige Flughafentransfers zum Festpreis',
      fi: 'Varaa luotettavat lentokenttäkuljetukset',
    },
    seoTitle: {
      en: 'Airport Transfers & Private Airport Taxis – Fixed Prices | Skyvia',
      ar: 'نقل المطار وتاكسي خاص بأسعار ثابتة | Skyvia',
      fr: 'Transferts Aéroport & Chauffeur Privé – Prix Fixes | Skyvia',
      es: 'Traslados al Aeropuerto y Taxi Privado | Skyvia',
      de: 'Flughafentransfer & Privat-Taxi zum Festpreis | Skyvia',
      fi: 'Lentokenttäkuljetus ja yksityistaksi | Skyvia',
    },
    seoDescription: {
      en: 'Compare pre-booked airport transfers, meet-and-greet drivers, and fixed-rate taxis via Kiwitaxi, Welcome Pickups, and GetTransfer.com.',
      ar: 'قارن خدمات نقل المطار المحجوزة مسبقاً مع استقبال فالمطار وأسعار ثابتة عبر Kiwitaxi و Welcome Pickups و GetTransfer.',
      fr: 'Comparez les chauffeurs privés avec accueil à l’aéroport sur Kiwitaxi, Welcome Pickups et GetTransfer.',
      es: 'Compara traslados al aeropuerto con precio fijo en Kiwitaxi, Welcome Pickups y GetTransfer.',
      de: 'Vergleiche vorgebuchte Flughafentransfers mit Meet-and-Greet bei Kiwitaxi, Welcome Pickups und GetTransfer.',
      fi: 'Vertaile ennakkoon varattavia lentokenttäkuljetuksia Kiwitaxin, Welcome Pickupsin ja GetTransferin kautta.',
    },
    keywords: {
      en: 'airport transfer, private airport taxi, airport pickup, fixed price airport shuttle',
      ar: 'نقل المطار, توصيل من المطار, تاكسي المطار, حجز سائق خاص',
      fr: 'transfert aeroport, taxi aeroport, chauffeur prive aeroport',
      es: 'traslado aeropuerto, taxi privado aeropuerto, recogida aeropuerto',
      de: 'flughafentransfer, flughafen taxi, privattransfer',
      fi: 'lentokenttäkuljetus, lentokenttätaksi, yksityiskuljetus',
    },
    lead: {
      en: 'Skip taxi queues and surprise meters with fixed-price pickups that track your flight arrival time.',
      ar: 'تفادى الطوابير والأسعار غير الواضحة مع سائق خاص بانتظارك بسعر ثابت ومتابعة توقيت وصول الرحلة.',
      fr: 'Évitez les files de taxis avec un chauffeur au prix garanti qui suit votre horaire de vol.',
      es: 'Evita colas de taxis con precio fijo y seguimiento de la llegada de tu vuelo.',
      de: 'Ohne Warteschlangen und Überraschungen: Festpreis-Transfers mit Flugüberwachung.',
      fi: 'Ohita taksijonot kiinteähintaisella kuljetuksella, joka seuraa lentosi saapumisaikaa.',
    },
    tipsHeading: {
      en: 'Why pre-book your airport pickup?',
      ar: 'علاش زوين تحجز نقل المطار قبل السفر؟',
      fr: 'Pourquoi réserver son transfert à l’avance ?',
      es: 'Por qué reservar el traslado con antelación',
      de: 'Vorteile vorgebuchter Transfers',
      fi: 'Miksi varata kuljetus etukäteen?',
    },
    tips: [
      {
        title: {
          en: 'Fixed total price upfront',
          ar: 'سعر ثابت ومعروف من الأول',
          fr: 'Prix garanti avant le départ',
          es: 'Precio cerrado por adelantado',
          de: 'Fester Preis vorab',
          fi: 'Kiinteä hinta etukäteen',
        },
        body: {
          en: 'Traffic jams or late-night landings will not inflate the agreed fare when booked in advance.',
          ar: 'الزحام أو الوصول المتأخر فالليل ما كيزيدش عليك فالسعر المتفق عليه.',
          fr: 'Les embouteillages ou arrivées tardives n’augmentent pas le tarif confirmé.',
          es: 'Ni el tráfico ni los vuelos nocturnos alteran la tarifa acordada.',
          de: 'Stau oder Nachtlandungen erhöhen den vereinbarten Festpreis nicht.',
          fi: 'Ruuhka tai yöllinen saapuminen ei nosta ennalta sovittua hintaa.',
        },
      },
      {
        title: {
          en: 'Flight delay monitoring',
          ar: 'متابعة تأخر الرحلة أوتوماتيكياً',
          fr: 'Suivi des retards de vol',
          es: 'Seguimiento de retrasos',
          de: 'Automatische Flugüberwachung',
          fi: 'Lennon viivästymisen seuranta',
        },
        body: {
          en: 'Share your flight number when booking so the driver adjusts pickup timing automatically if your flight lands late.',
          ar: 'ملي كتعطي رقم الرحلة، السائق كيعرف أوتوماتيكياً إيلا تعطل الطيران وكيتسناك.',
          fr: 'Indiquez votre numéro de vol pour que le chauffeur s’adapte automatiquement.',
          es: 'Añade tu número de vuelo para ajustar la recogida si hay retrasos.',
          de: 'Mit deiner Flugnummer passt sich der Fahrer automatisch an Verspätungen an.',
          fi: 'Lisää lennon numero, niin kuljettaja seuraa saapumisaikaa automaattisesti.',
        },
      },
    ],
    partnersHeading: {
      en: 'Trusted airport transfer partners',
      ar: 'شركاء نقل المطار الموثوقين',
      fr: 'Partenaires de transfert aéroport',
      es: 'Socios de traslados al aeropuerto',
      de: 'Flughafentransfer-Partner',
      fi: 'Lentokenttäkuljetuskumppanit',
    },
    partners: [
      {
        key: 'kiwitaxi',
        name: 'Kiwitaxi',
        baseUrl: 'https://kiwitaxi.com/',
        tag: {
          en: 'Fixed-price airport transfers',
          ar: 'توصيل بسعر ثابت',
          fr: 'Transferts à prix fixe',
          es: 'Traslados a precio fijo',
          de: 'Festpreis-Transfers',
          fi: 'Kiinteähintaiset kuljetukset',
        },
      },
      {
        key: 'welcomepickups',
        name: 'Welcome Pickups',
        baseUrl: 'https://www.welcomepickups.com/',
        tag: {
          en: 'Meet-and-greet local drivers',
          ar: 'استقبال مباشر فالمطار',
          fr: 'Accueil personnalisé en anglais',
          es: 'Conductores locales verificados',
          de: 'Persönliche Begrüßung',
          fi: 'Paikalliset kuljettajat',
        },
      },
      {
        key: 'gettransfer',
        name: 'GetTransfer.com',
        baseUrl: 'https://gettransfer.com/',
        tag: {
          en: 'Compare driver quotes',
          ar: 'قارن عروض السائقين',
          fr: 'Comparez les offres chauffeurs',
          es: 'Compara ofertas de conductores',
          de: 'Fahrerangebote vergleichen',
          fi: 'Vertaile kuljettajatarjouksia',
        },
      },
    ],
    faqs: [
      {
        q: {
          en: 'What happens if my flight is delayed?',
          ar: 'شنو كيوقع إيلا تعطل الطيران ديالي؟',
          fr: 'Que se passe-t-il si mon vol est retardé ?',
          es: '¿Qué pasa si mi vuelo se retrasa?',
          de: 'Was passiert bei Flugverspätung?',
          fi: 'Mitä tapahtuu, jos lentoni myöhästyy?',
        },
        a: {
          en: 'Most transfer partners track your flight number and include complimentary waiting time after landing so you can clear passport control comfortably.',
          ar: 'أغلب شركات نقل المطار كتراقب رقم الرحلة وكتعطيك مدة انتظار مجانية بعد الهبوط باش تخرج على خاطرك.',
          fr: 'Les partenaires suivent votre vol et offrent un temps d’attente gratuit après l’atterrissage.',
          es: 'Los proveedores monitorean el vuelo e incluyen tiempo de espera gratuito.',
          de: 'Anbieter überwachen den Flug und gewähren kostenlose Wartezeit nach der Landung.',
          fi: 'Useimmat palvelut seuraavat lentoa ja tarjoavat ilmaisen odotusajan.',
        },
      },
    ],
  },

  'tours-activities': {
    id: 'tours-activities',
    searchTab: 'tours',
    schemaServiceType: 'Tours and Activities Booking',
    navLabel: {
      en: 'Tours & tickets',
      ar: 'الجولات والتذاكر',
      fr: 'Activités & visites',
      es: 'Tours y entradas',
      de: 'Touren & Tickets',
      fi: 'Retket ja liput',
    },
    h1: {
      en: 'Compare guided tours, day trips & museum tickets',
      ar: 'قارن الجولات السياحية، الرحلات اليومية وتذاكر المتاحف',
      fr: 'Comparez visites guidées, excursions et billets',
      es: 'Compara tours guiados, excursiones y entradas',
      de: 'Geführte Touren, Ausflüge & Tickets vergleichen',
      fi: 'Vertaile opastettuja retkiä ja pääsylippuja',
    },
    seoTitle: {
      en: 'Tours, Excursions & Attraction Tickets – Compare Deals | Skyvia',
      ar: 'حجز جولات سياحية وتذاكر المعالم بدون انتظار | Skyvia',
      fr: 'Visites Guidées, Excursions & Billets Coupe-File | Skyvia',
      es: 'Tours Guiados, Excursiones y Entradas | Skyvia',
      de: 'Touren, Ausflüge & Tickets ohne Anstehen | Skyvia',
      fi: 'Opastetut retket ja nähtävyysliput | Skyvia',
    },
    seoDescription: {
      en: 'Discover top-rated guided tours, desert excursions, skip-the-line attraction passes, and local experiences across GetYourGuide, Viator, Tiqets, Klook, and Go City.',
      ar: 'اكتشف أفضل الجولات السياحية والرحلات اليومية وتذاكر المعالم عبر GetYourGuide و Viator و Tiqets و Klook و Go City.',
      fr: 'Découvrez les meilleures visites, excursions et billets coupe-file sur GetYourGuide, Viator, Tiqets, Klook et Go City.',
      es: 'Encuentra los mejores tours, excursiones y entradas sin colas en GetYourGuide, Viator, Tiqets, Klook y Go City.',
      de: 'Entdecke geführte Touren, Tagesausflüge und Tickets ohne Anstehen bei GetYourGuide, Viator, Tiqets, Klook und Go City.',
      fi: 'Löydä suosituimmat retket, nähtävyydet ja liput GetYourGuiden, Viatorin, Tiqetsin, Klookin ja Go Cityn kautta.',
    },
    keywords: {
      en: 'guided tours, things to do, skip the line tickets, day trips, attraction passes, excursion deals',
      ar: 'جولات سياحية, أنشطة السفر, تذاكر المتاحف, رحلات يومية',
      fr: 'visites guidees, activites voyage, billets coupe file, excursions',
      es: 'tours guiados, excursiones, entradas sin colas, que hacer',
      de: 'stadtführungen, ausflüge, tickets ohne anstehen, aktivitäten',
      fi: 'opastetut retket, nähtävyysliput, tekemistä lomalla, päiväretket',
    },
    lead: {
      en: 'Save hours in line and lock in free-cancellation experiences across Europe, Morocco, Turkey, and beyond.',
      ar: 'وفر وقت الانتظار واحجز أنشطة وجولات بإلغاء مجاني فأوروبا، المغرب، تركيا، والعالم كامل.',
      fr: 'Gagnez du temps avec des billets coupe-file et l’annulation gratuite partout dans le monde.',
      es: 'Ahorra colas y reserva experiencias con cancelación gratuita en todo el mundo.',
      de: 'Spare Warteschlangen und buche Touren mit kostenloser Stornierung weltweit.',
      fi: 'Säästä aikaa jonottamatta ja varaa retkiä ilmaisella peruutuksella.',
    },
    tipsHeading: {
      en: 'Tips for booking activities abroad',
      ar: 'نصائح لحجز الجولات والتذاكر',
      fr: 'Conseils pour réserver vos activités',
      es: 'Consejos para reservar excursiones',
      de: 'Tipps für Tourenbuchungen',
      fi: 'Vinkit retkien varaamiseen',
    },
    tips: [
      {
        title: {
          en: 'Book headline sights in advance',
          ar: 'احجز المعالم المشهورة قبل السفر',
          fr: 'Réservez les incontournables tôt',
          es: 'Reserva los sitios clave pronto',
          de: 'Top-Sehenswürdigkeiten vorbuchen',
          fi: 'Varaa suosituimmat kohteet ajoissa',
        },
        body: {
          en: 'Landmarks like the Louvre, Eiffel Tower, Sagrada Família, and major palaces regularly sell out days ahead during peak months.',
          ar: 'معالم بحال اللوفر وبرج إيفل وساغرادا فاميليا كتسالي تذاكرها أيام قبل فوقت الذروة.',
          fr: 'Les monuments majeurs affichent souvent complet plusieurs jours à l’avance.',
          es: 'Monumentos muy populares se agotan días antes en temporada alta.',
          de: 'Bekannte Attraktionen sind in der Hauptsaison oft Tage vorher ausgebucht.',
          fi: 'Suositut nähtävyydet myydään usein loppuun päiviä etukäteen.',
        },
      },
      {
        title: {
          en: 'Check multi-attraction city passes',
          ar: 'جرّب بطاقات المدينة الشاملة',
          fr: 'Comparez les city pass',
          es: 'Compara pases de ciudad',
          de: 'City-Pässe prüfen',
          fi: 'Tarkista kaupunkipassit',
        },
        body: {
          en: 'If you plan to visit 3 or more museums in a single weekend, a Go City pass can beat buying individual tickets.',
          ar: 'إيلا كنتي ناوي تزور 3 معالم أو كثر فويكاند واحد، بطاقة بحال Go City كتقدر توفر ليك.',
          fr: 'Pour 3 musées ou plus sur un week-end, un pass multi-attractions est souvent rentable.',
          es: 'Si visitas 3 o más atracciones, un pase suele salir más barato.',
          de: 'Bei 3 oder mehr Attraktionen lohnt sich oft ein Kombi-Pass.',
          fi: 'Jos vierailet kolmessa tai useammassa kohteessa, passi voi säästää rahaa.',
        },
      },
    ],
    partnersHeading: {
      en: 'Trusted tours & ticket partners',
      ar: 'شركاء الجولات السياحية والتذاكر',
      fr: 'Partenaires activités et billets',
      es: 'Socios de tours y entradas',
      de: 'Touren- & Ticket-Partner',
      fi: 'Retki- ja lippukumppanit',
    },
    partners: [
      {
        key: 'getyourguide',
        name: 'GetYourGuide',
        baseUrl: 'https://www.getyourguide.com/',
        tag: {
          en: 'Guided tours & flexible cancel',
          ar: 'جولات مرشدة بإلغاء مرن',
          fr: 'Visites guidées flexibles',
          es: 'Tours con cancelación flexible',
          de: 'Geführte Touren & flexibel stornierbar',
          fi: 'Opastetut retket',
        },
      },
      {
        key: 'viator',
        name: 'Viator',
        baseUrl: 'https://www.viator.com/',
        tag: {
          en: 'Day trips & small-group tours',
          ar: 'رحلات يومية ومجموعات صغيرة',
          fr: 'Excursions en petit groupe',
          es: 'Excursiones y grupos reducidos',
          de: 'Tagesausflüge & Kleingruppen',
          fi: 'Päiväretket ja pienryhmät',
        },
      },
      {
        key: 'tiqets',
        name: 'Tiqets',
        baseUrl: 'https://www.tiqets.com/',
        tag: {
          en: 'Instant mobile museum tickets',
          ar: 'تذاكر فورية على الهاتف',
          fr: 'Billets mobiles instantanés',
          es: 'Entradas móviles al instante',
          de: 'Sofort-Tickets fürs Handy',
          fi: 'Mobiililiput heti käyttöön',
        },
      },
      {
        key: 'klook',
        name: 'Klook',
        baseUrl: 'https://www.klook.com/',
        tag: {
          en: 'Attractions, passes & transfers',
          ar: 'تذاكر، باقات وتنقلات',
          fr: 'Attractions, pass et transferts',
          es: 'Atracciones y pases',
          de: 'Attraktionen & Pässe',
          fi: 'Nähtävyydet ja passit',
        },
      },
    ],
    faqs: [
      {
        q: {
          en: 'Do tours offer free cancellation?',
          ar: 'واش الجولات كتقبل الإلغاء المجاني؟',
          fr: 'Les visites offrent-elles l’annulation gratuite ?',
          es: '¿Los tours ofrecen cancelación gratuita?',
          de: 'Sind Touren kostenlos stornierbar?',
          fi: 'Voiko retket peruuttaa ilmaiseksi?',
        },
        a: {
          en: 'Many activities on GetYourGuide and Viator include free cancellation up to 24 hours before start time. Always check the policy badge on each ticket before paying.',
          ar: 'بزاف ديال الأنشطة فـ GetYourGuide و Viator فيهم إلغاء مجاني حتى لـ 24 ساعة قبل البدء. ديما تأكد من شروط التذكرة قبل الدفع.',
          fr: 'Oui, la majorité des activités sur GetYourGuide et Viator sont annulables gratuitement 24h avant.',
          es: 'Sí, muchas actividades permiten cancelación gratuita hasta 24 horas antes.',
          de: 'Viele Aktivitäten sind bis 24 Stunden vor Beginn kostenlos stornierbar.',
          fi: 'Monet retket voi perua ilmaiseksi jopa 24 tuntia ennen alkua.',
        },
      },
    ],
  },

  'travel-esim': {
    id: 'travel-esim',
    searchTab: 'esim',
    schemaServiceType: 'Travel eSIM Data Comparison',
    navLabel: {
      en: 'Travel eSIM',
      ar: 'باقات eSIM',
      fr: 'eSIM de voyage',
      es: 'eSIM de viaje',
      de: 'Reise-eSIM',
      fi: 'Matka-eSIM',
    },
    h1: {
      en: 'Compare travel eSIM data plans for 190+ destinations',
      ar: 'قارن باقات eSIM للإنترنت فأكثر من 190 دولة',
      fr: 'Comparez les forfaits eSIM pour 190+ destinations',
      es: 'Compara planes eSIM para más de 190 países',
      de: 'Reise-eSIM-Tarife für 190+ Länder vergleichen',
      fi: 'Vertaile matka-eSIM-datapaketteja 190+ maahan',
    },
    seoTitle: {
      en: 'Best Travel eSIM Plans – Compare International Data | Skyvia',
      ar: 'أفضل باقات eSIM للسفر والإنترنت الدولي | Skyvia',
      fr: 'Meilleure eSIM de Voyage – Comparez les Forfaits Data | Skyvia',
      es: 'Mejores Planes eSIM de Viaje – Datos Internacionales | Skyvia',
      de: 'Beste Reise-eSIM Tarife vergleichen | Skyvia',
      fi: 'Parhaat matka-eSIM-liittymät – Vertaile hinnat | Skyvia',
    },
    seoDescription: {
      en: 'Avoid expensive roaming fees. Compare prepaid travel eSIM plans across Yesim, Saily, Airalo, and GigSky and land connected in minutes.',
      ar: 'تفادى مصاريف التجوال الغالية! قارن باقات eSIM مسبقة الدفع عند Yesim و Saily و Airalo و GigSky واتصل بالإنترنت مباشرة ملي توصل.',
      fr: 'Évitez les frais d’itinérance. Comparez les forfaits eSIM prépayés sur Yesim, Saily, Airalo et GigSky.',
      es: 'Evita el roaming caro. Compara planes eSIM prepago en Yesim, Saily, Airalo y GigSky.',
      de: 'Vermeide teures Roaming. Vergleiche Prepaid-Reise-eSIMs bei Yesim, Saily, Airalo und GigSky.',
      fi: 'Vältä kallis roaming. Vertaile prepaid-matka-eSIM-liittymiä Yesimiltä, Sailyilta, Airalolta ja GigSkyltä.',
    },
    keywords: {
      en: 'travel esim, best esim for travel, international esim, prepaid data esim, avoid roaming',
      ar: 'شريحة eSIM للسفر, انترنت السفر, أفضل eSIM, باقات بيانات دولية',
      fr: 'esim voyage, meilleure esim, forfait data international, eviter roaming',
      es: 'esim viaje, mejor esim internacional, datos prepago extranjero',
      de: 'reise esim, beste esim ausland, datentarif reise, roaming vermeiden',
      fi: 'matka esim, paras esim ulkomaille, ulkomaan data, vältä roaming',
    },
    lead: {
      en: 'Skip airport SIM kiosks and surprise roaming bills. Install an eSIM before takeoff and activate data automatically when you land.',
      ar: 'انسى طوابير شراء الشريحة فالمطار وفواتير التجوال الغالية. ركّب eSIM قبل الإقلاع وخدم الإنترنت أوتوماتيكياً ملي توصل.',
      fr: 'Oubliez les kiosques SIM à l’aéroport : installez votre eSIM avant de partir.',
      es: 'Olvida las colas en el aeropuerto: instala tu eSIM antes de despegar.',
      de: 'Installiere deine eSIM vor dem Abflug und surfe sofort nach der Landung.',
      fi: 'Asenna eSIM ennen lähtöä ja käytä nettiä heti laskeuduttuasi.',
    },
    tipsHeading: {
      en: 'Quick eSIM setup tips before takeoff',
      ar: 'نصائح سريعة قبل تفعيل eSIM',
      fr: 'Conseils avant d’installer une eSIM',
      es: 'Consejos rápidos antes de instalar tu eSIM',
      de: 'Schnelle Tipps zur Reise-eSIM',
      fi: 'Vinkit eSIMin käyttöönottoon',
    },
    tips: [
      {
        title: {
          en: 'Install on Wi-Fi before flying',
          ar: 'ركّب الباقة على الويفي قبل السفر',
          fr: 'Installez en Wi-Fi avant le vol',
          es: 'Instálala con Wi-Fi antes de volar',
          de: 'Vor dem Flug im WLAN einrichten',
          fi: 'Asenna Wi-Fi-verkossa ennen lentoa',
        },
        body: {
          en: 'Scan the QR code at home while connected to Wi-Fi so your mobile data switches on smoothly right after landing.',
          ar: 'فعّل كود QR فالدار على الويفي باش تخدم ليك مباشرة منين تحط الطيارة.',
          fr: 'Scannez le QR code chez vous pour activer vos données dès l’atterrissage.',
          es: 'Escanea el código QR en casa para tener datos nada más aterrizar.',
          de: 'Aktiviere das Profil zu Hause im WLAN, damit es nach der Landung sofort läuft.',
          fi: 'Skannaa QR-koodi kotona, niin yhteys käynnistyy heti saavuttuasi.',
        },
      },
      {
        title: {
          en: 'Keep your main number for SMS',
          ar: 'خلي رقمك الأصلي لاستقبال SMS',
          fr: 'Gardez votre numéro pour les SMS',
          es: 'Conserva tu número para SMS',
          de: 'Hauptnummer für SMS behalten',
          fi: 'Säilytä päänumero tekstiviestejä varten',
        },
        body: {
          en: 'Set the travel eSIM as your Mobile Data line while leaving your primary SIM active only for incoming bank codes or calls.',
          ar: 'دير eSIM فقط لبيانات الإنترنت وخلي شريحتك العادية غير باش توصلك رموز البنك والمكالمات.',
          fr: 'Utilisez l’eSIM pour la data et gardez votre SIM principale pour recevoir les codes bancaires.',
          es: 'Usa la eSIM para datos y mantén tu SIM principal para códigos SMS.',
          de: 'Nutze die eSIM für mobile Daten und deine Haupt-SIM für SMS-Codes.',
          fi: 'Aseta eSIM dataliittymäksi ja pidä pää-SIM tekstiviesteille.',
        },
      },
    ],
    partnersHeading: {
      en: 'Compare international eSIM providers',
      ar: 'قارن شركات باقات eSIM العالمية',
      fr: 'Comparer les fournisseurs eSIM',
      es: 'Compara proveedores de eSIM',
      de: 'Reise-eSIM-Anbieter vergleichen',
      fi: 'Vertaile eSIM-palveluntarjoajia',
    },
    partners: [
      {
        key: 'yesim',
        name: 'Yesim',
        baseUrl: 'https://yesim.app/',
        tag: {
          en: 'Global & regional data packs',
          ar: 'باقات عالمية وإقليمية',
          fr: 'Forfaits globaux et régionaux',
          es: 'Planes globales y regionales',
          de: 'Globale & regionale Pakete',
          fi: 'Maailmanlaajuiset paketit',
        },
      },
      {
        key: 'saily',
        name: 'Saily',
        baseUrl: 'https://saily.com/',
        tag: {
          en: 'Easy app setup & wide coverage',
          ar: 'تفعيل سهل وتغطية واسعة',
          fr: 'Configuration rapide et simple',
          es: 'Activación sencilla y rápida',
          de: 'Einfache Einrichtung per App',
          fi: 'Helppo käyttöönotto sovelluksella',
        },
      },
      {
        key: 'airalo',
        name: 'Airalo',
        baseUrl: 'https://www.airalo.com/',
        tag: {
          en: 'Local & multi-country eSIMs',
          ar: 'شرائح محلية ولعدة دول',
          fr: 'eSIM locales et multi-pays',
          es: 'eSIM locales y regionales',
          de: 'Lokale & Länder-übergreifende eSIMs',
          fi: 'Paikalliset ja alueelliset eSIMit',
        },
      },
      {
        key: 'gigsky',
        name: 'GigSky',
        baseUrl: 'https://www.gigsky.com/',
        tag: {
          en: 'Air, sea & global coverage',
          ar: 'تغطية عالمية وحتى بالطائرة والبحر',
          fr: 'Couverture terre, mer et air',
          es: 'Cobertura global, mar y aire',
          de: 'Land, See & Luft Abdeckung',
          fi: 'Kattavuus maalla, merellä ja ilmassa',
        },
      },
    ],
    faqs: [
      {
        q: {
          en: 'Does my phone support a travel eSIM?',
          ar: 'واش الهاتف ديالي كيدعم eSIM؟',
          fr: 'Mon téléphone est-il compatible eSIM ?',
          es: '¿Mi teléfono es compatible con eSIM?',
          de: 'Unterstützt mein Smartphone eSIM?',
          fi: 'Tukeeko puhelimeni eSIMiä?',
        },
        a: {
          en: 'Most unlocked smartphones from 2019 onward—including iPhone XS/11–16, Google Pixel 4+, and recent Samsung Galaxy S models—support eSIM. You can check in Settings → Mobile/Cellular → Add eSIM.',
          ar: 'أغلب الهواتف الحديثة المفتوحة (iPhone XS/11–16، Pixel 4+، وأحدث هواتف Samsung Galaxy S) كتدعم eSIM. تقدر تتأكد من الإعدادات → الشبكة الخلوية → Add eSIM.',
          fr: 'La plupart des smartphones récents débloqués (iPhone XS+, Pixel 4+, Galaxy S récents) sont compatibles.',
          es: 'La mayoría de móviles recientes liberados (iPhone XS+, Pixel 4+, Galaxy S) son compatibles.',
          de: 'Die meisten neueren Smartphones ohne SIM-Lock unterstützen eSIM.',
          fi: 'Useimmat vuoden 2019 jälkeen julkaistut lukitsemattomat älypuhelimet tukevat eSIMiä.',
        },
      },
    ],
  },
};

export function getServicePartnerUrl(partner: SeoServicePartner): string {
  return withTravelpayoutsMarker(partner.baseUrl);
}
