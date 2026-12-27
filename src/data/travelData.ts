export type LangCode = 'en' | 'ar' | 'fr' | 'es' | 'de' | 'fi';
export type ServiceTab = 'flights' | 'hotels' | 'cars' | 'tours' | 'esim';

export interface LanguageOption {
  code: LangCode;
  nativeName: string;
  shortCode: string;
  currency: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeName: 'English', shortCode: 'EN', currency: 'EUR €', dir: 'ltr' },
  { code: 'ar', nativeName: 'العربية', shortCode: 'AR', currency: 'MAD د.م.', dir: 'rtl' },
  { code: 'fr', nativeName: 'Français', shortCode: 'FR', currency: 'EUR €', dir: 'ltr' },
  { code: 'es', nativeName: 'Español', shortCode: 'ES', currency: 'EUR €', dir: 'ltr' },
  { code: 'de', nativeName: 'Deutsch', shortCode: 'DE', currency: 'EUR €', dir: 'ltr' },
  { code: 'fi', nativeName: 'Suomi', shortCode: 'FI', currency: 'EUR €', dir: 'ltr' },
];

export interface DestinationItem {
  id: string;
  code: string;
  image: string;
  fromPriceEur: number;
  country: Record<LangCode, string>;
  city: Record<LangCode, string>;
  subtitle: Record<LangCode, string>;
  featured?: boolean;
}

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'marrakech',
    code: 'RAK',
    image: '/src/assets/images/dest_marrakech_1798223443845.jpg',
    fromPriceEur: 49,
    featured: true,
    country: {
      en: 'Morocco',
      ar: 'المغرب',
      fr: 'Maroc',
      es: 'Marruecos',
      de: 'Marokko',
      fi: 'Marokko',
    },
    city: {
      en: 'Marrakech',
      ar: 'مراكش',
      fr: 'Marrakech',
      es: 'Marrakech',
      de: 'Marrakesch',
      fi: 'Marrakech',
    },
    subtitle: {
      en: 'Riads, desert routes & Atlas escapes',
      ar: 'رياضات تقليدية، الصحراء وجبال الأطلس',
      fr: 'Riads, désert et escapades dans l’Atlas',
      es: 'Riads, desierto y rutas del Atlas',
      de: 'Riads, Wüste und Atlas-Ausflüge',
      fi: 'Riadeja, aavikkoa ja Atlasvuoria',
    },
  },
  {
    id: 'paris',
    code: 'PAR',
    image: '/src/assets/images/dest_paris_1798223440600.jpg',
    fromPriceEur: 38,
    country: {
      en: 'France',
      ar: 'فرنسا',
      fr: 'France',
      es: 'Francia',
      de: 'Frankreich',
      fi: 'Ranska',
    },
    city: {
      en: 'Paris',
      ar: 'باريس',
      fr: 'Paris',
      es: 'París',
      de: 'Paris',
      fi: 'Pariisi',
    },
    subtitle: {
      en: 'Direct flights & central stays',
      ar: 'رحلات مباشرة وفنادق فوسط المدينة',
      fr: 'Vols directs et hôtels centraux',
      es: 'Vuelos directos y hoteles céntricos',
      de: 'Direktflüge & zentrale Hotels',
      fi: 'Suorat lennot ja hotellit',
    },
  },
  {
    id: 'istanbul',
    code: 'IST',
    image: '/src/assets/images/dest_istanbul_1798223443536.jpg',
    fromPriceEur: 74,
    country: {
      en: 'Turkey',
      ar: 'تركيا',
      fr: 'Turquie',
      es: 'Turquía',
      de: 'Türkei',
      fi: 'Turkki',
    },
    city: {
      en: 'Istanbul',
      ar: 'إسطنبول',
      fr: 'Istanbul',
      es: 'Estambul',
      de: 'Istanbul',
      fi: 'Istanbul',
    },
    subtitle: {
      en: 'Bosphorus cruises & historic quarters',
      ar: 'جولات البوسفور والأحياء التاريخية',
      fr: 'Croisières Bosphore & quartiers historiques',
      es: 'Cruceros por el Bósforo e historia',
      de: 'Bosporus-Touren & Altstadt',
      fi: 'Bosporinsalmi ja historia',
    },
  },
  {
    id: 'dubai',
    code: 'DXB',
    image: '/src/assets/images/dest_dubai_1798223441134.jpg',
    fromPriceEur: 145,
    country: {
      en: 'United Arab Emirates',
      ar: 'الإمارات',
      fr: 'Émirats arabes unis',
      es: 'Emiratos Árabes',
      de: 'Vereinigte Arabische Emirate',
      fi: 'Arabiemiirikunnat',
    },
    city: {
      en: 'Dubai',
      ar: 'دبي',
      fr: 'Dubaï',
      es: 'Dubái',
      de: 'Dubai',
      fi: 'Dubai',
    },
    subtitle: {
      en: 'Winter sun, marinas & city passes',
      ar: 'شمس الشتاء، المارينا والجولات الحديثة',
      fr: 'Soleil d’hiver, marina et activités',
      es: 'Sol de invierno, marina y tours',
      de: 'Wintersonne, Marina & Aktivitäten',
      fi: 'Talviaurinkoa ja modernia arkkitehtuuria',
    },
  },
  {
    id: 'tokyo',
    code: 'TYO',
    image: '/src/assets/images/dest_tokyo_1798223443134.jpg',
    fromPriceEur: 420,
    country: {
      en: 'Japan',
      ar: 'اليابان',
      fr: 'Japon',
      es: 'Japón',
      de: 'Japan',
      fi: 'Japani',
    },
    city: {
      en: 'Tokyo',
      ar: 'طوكيو',
      fr: 'Tokyo',
      es: 'Tokio',
      de: 'Tokio',
      fi: 'Tokio',
    },
    subtitle: {
      en: 'Long-haul fares & unlimited eSIM',
      ar: 'رحلات بعيدة وشرائح eSIM جاهزة',
      fr: 'Vols long-courriers & eSIM illimitée',
      es: 'Vuelos largos y eSIM ilimitada',
      de: 'Langstreckenflüge & eSIM-Daten',
      fi: 'Kaukolennot ja eSIM-datapaketit',
    },
  },
];

export const HERO_IMAGE = '/src/assets/images/hero_aerial_wing_1798223442585.jpg';

export interface GuideItem {
  id: string;
  date: Record<LangCode, string>;
  readMin: number;
  title: Record<LangCode, string>;
  summary: Record<LangCode, string>;
}

export const TRAVEL_GUIDES: GuideItem[] = [
  {
    id: 'cheap-flights',
    date: {
      en: 'March 2026',
      ar: 'مارس 2026',
      fr: 'Mars 2026',
      es: 'Marzo 2026',
      de: 'März 2026',
      fi: 'Maaliskuu 2026',
    },
    readMin: 4,
    title: {
      en: 'How to spot the lowest fares from Casablanca and Helsinki',
      ar: 'كيفاش تلقى أرخص تذاكر الطيران من الدار البيضاء وأوروبا',
      fr: 'Comment repérer les vols les moins chers vers l’Europe',
      es: 'Cómo encontrar los vuelos más baratos hacia Europa',
      de: 'So findest du die günstigsten Flüge nach Europa',
      fi: 'Näin löydät halvimmat lennot Helsingistä Eurooppaan',
    },
    summary: {
      en: 'Flexible departure dates, mid-week routing, and luggage fees explained simply.',
      ar: 'مقارنة الأيام المرنة، الرحلات وسط الأسبوع، وتفادي رسوم الأمتعة المخفية.',
      fr: 'Dates flexibles, vols en milieu de semaine et frais de bagages détaillés.',
      es: 'Fechas flexibles, vuelos entre semana y equipaje sin sorpresas.',
      de: 'Flexible Reisedaten, günstige Wochentage und Gepäckgebühren im Überblick.',
      fi: 'Joustavat päivämäärät, arkipäivälähdöt ja matkatavaramaksut selkeästi.',
    },
  },
  {
    id: 'esim-guide',
    date: {
      en: 'February 2026',
      ar: 'فبراير 2026',
      fr: 'Février 2026',
      es: 'Febrero 2026',
      de: 'Februar 2026',
      fi: 'Helmikuu 2026',
    },
    readMin: 3,
    title: {
      en: 'Roam without surprise bills using regional travel eSIMs',
      ar: 'كيفاش تبقى متصل بالإنترنت فالسفر بلا فواتير التجوال الغالية',
      fr: 'Rester connecté à l’étranger sans frais d’itinérance grâce à l’eSIM',
      es: 'Conéctate sin roaming en tus viajes usando una eSIM',
      de: 'Ohne Roaming-Kosten reisen mit regionalen eSIM-Tarifen',
      fi: 'Matkusta ilman roaming-laskuja alueellisen eSIM-liittymän avulla',
    },
    summary: {
      en: 'Compare 1 GB, 5 GB, and 20 GB plans before landing so maps work immediately.',
      ar: 'قارن باقات 1GB و5GB و20GB قبل الوصول باش تخدم لك الخرائط مباشرة.',
      fr: 'Comparez 1 Go, 5 Go et 20 Go avant d’atterrir.',
      es: 'Compara planes de 1 GB, 5 GB y 20 GB antes de aterrizar.',
      de: 'Vergleiche 1 GB, 5 GB und 20 GB Tarife vor der Landung.',
      fi: 'Vertaile 1 Gt, 5 Gt ja 20 Gt paketteja ennen laskeutumista.',
    },
  },
  {
    id: 'direct-vs-ota',
    date: {
      en: 'January 2026',
      ar: 'يناير 2026',
      fr: 'Janvier 2026',
      es: 'Enero 2026',
      de: 'Januar 2026',
      fi: 'Tammikuu 2026',
    },
    readMin: 5,
    title: {
      en: 'Airline direct vs booking agency: what to check before paying',
      ar: 'الشراء من شركة الطيران مباشرة ولا وكالة سفر؟ شنو خاصك تفحص',
      fr: 'Compagnie aérienne ou agence en ligne : que vérifier avant de payer',
      es: 'Aerolínea directa o agencia online: qué revisar antes de pagar',
      de: 'Airline direkt oder Reiseportal: Was vor der Zahlung zählt',
      fi: 'Lentoyhtiö vai matkatoimisto: mitä tarkistaa ennen maksua',
    },
    summary: {
      en: 'Cancellation flexibility, seat selection, and customer support response times.',
      ar: 'سياسة الإلغاء، اختيار المقعد، وسرعة استجابة خدمة العملاء عند التأخير.',
      fr: 'Flexibilité d’annulation, choix du siège et support client.',
      es: 'Cancelaciones, elección de asiento y soporte en retrasos.',
      de: 'Stornierungsregeln, Sitzplatzwahl und Hilfe bei Verspätungen.',
      fi: 'Peruutusehdot, istuinpaikat ja asiakastuki viivästystilanteissa.',
    },
  },
];

export const UI_COPY: Record<
  LangCode,
  {
    navFlights: string;
    navHotels: string;
    navCars: string;
    navGuides: string;
    heroHeadline: string;
    heroSub: string;
    tabFlights: string;
    tabHotels: string;
    tabCars: string;
    tabTours: string;
    tabEsim: string;
    roundTrip: string;
    oneWay: string;
    from: string;
    to: string;
    depart: string;
    ret: string;
    travelers: string;
    searchFlights: string;
    destination: string;
    checkIn: string;
    checkOut: string;
    guests: string;
    searchHotels: string;
    pickup: string;
    pickupDate: string;
    dropoffDate: string;
    searchCars: string;
    tourCity: string;
    tourDate: string;
    searchTours: string;
    esimRegion: string;
    esimPlan: string;
    searchEsim: string;
    destinationsTitle: string;
    destinationsSub: string;
    fromLabel: string;
    servicesTitle: string;
    servicesSub: string;
    guidesTitle: string;
    guidesSub: string;
    minRead: string;
    footerDisclosure: string;
    partnerTitle: string;
    partnerNote: string;
    continuePartner: string;
    close: string;
    langHint: string;
    navDestinations: string;
    navFaq: string;
    navPartners: string;
    travelersClass: string;
    searchAction: string;
    nearbyAirports: string;
    nearbyAirportsFrom: string;
    nearbyAirportsTo: string;
    directFlights: string;
    tileExplore: string;
    bannerTitle: string;
    bannerSub: string;
    bannerCta: string;
    faqTitle: string;
    internationalTitle: string;
    footerExplore: string;
    footerPartners: string;
    footerPrivacy: string;
    footerTerms: string;
  }
> = {
  en: {
    navFlights: 'Flights',
    navHotels: 'Hotels',
    navCars: 'Car rental',
    navGuides: 'Guides',
    heroHeadline: 'Compare flights, stays, and every mile in between.',
    heroSub:
      'One calm search desk connected to airlines, hotels, car hire, tours, and regional eSIM providers—without booking markups.',
    tabFlights: 'Flights',
    tabHotels: 'Hotels',
    tabCars: 'Cars',
    tabTours: 'Tours',
    tabEsim: 'eSIM',
    roundTrip: 'Round-trip',
    oneWay: 'One-way',
    from: 'From',
    to: 'To',
    depart: 'Depart',
    ret: 'Return',
    travelers: 'Travelers',
    searchFlights: 'Search flights',
    destination: 'Destination',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    guests: 'Guests',
    searchHotels: 'Find stays',
    pickup: 'Pick-up location',
    pickupDate: 'Pick-up',
    dropoffDate: 'Drop-off',
    searchCars: 'Compare cars',
    tourCity: 'City or landmark',
    tourDate: 'Date',
    searchTours: 'Explore tours',
    esimRegion: 'Country or region',
    esimPlan: 'Data allowance',
    searchEsim: 'Compare eSIM',
    destinationsTitle: 'Popular routes this season',
    destinationsSub: 'Click any destination to load it directly into the search bar above.',
    fromLabel: 'from',
    servicesTitle: 'Five essentials, one travel desk',
    servicesSub: 'Powered by trusted booking networks via affiliate partnerships and white-label links.',
    guidesTitle: 'Practical travel notes',
    guidesSub: 'Plain-language guides built to help you compare fares and book with confidence.',
    minRead: 'min read',
    footerDisclosure:
      'Flytrova is an independent travel comparison interface. Bookings are completed directly on partner airline or agency websites.',
    partnerTitle: 'Sample partner offers',
    partnerNote:
      'Preview results only — connect your Travelpayouts Marker ID or White Label subdomain to display live prices and earn commissions.',
    continuePartner: 'Continue to partner',
    close: 'Close',
    langHint: 'Language',
    navDestinations: 'Destinations',
    navFaq: 'FAQ',
    navPartners: 'Partners',
    travelersClass: 'Travelers & class',
    searchAction: 'Search',
    nearbyAirports: 'Nearby airports',
    nearbyAirportsFrom: 'Add nearby airports',
    nearbyAirportsTo: 'Add nearby arrival airports',
    directFlights: 'Direct flights',
    tileExplore: 'Explore everywhere',
    bannerTitle: 'Plan every leg in one place',
    bannerSub:
      'Compare cheap flights, central hotels, airport car hire, guided tours, and instant travel eSIM packs before you fly.',
    bannerCta: 'Explore eSIM plans',
    faqTitle: 'Booking travel with Flytrova',
    internationalTitle: 'Our international sites',
    footerExplore: 'Explore',
    footerPartners: 'Partners',
    footerPrivacy: 'Privacy policy',
    footerTerms: 'Terms of service',
  },
  ar: {
    navFlights: 'الطيران',
    navHotels: 'الفنادق',
    navCars: 'السيارات',
    navGuides: 'أدلة السفر',
    heroHeadline: 'قارن تذاكر الطيران، الفنادق، وكل ما تحتاجه لسفرك.',
    heroSub:
      'منصة وحدة أنيقة وسهلة كتجمع لك الطيران، الإقامة، كراء السيارات، الجولات، وشرائح eSIM من شركاء موثوقين وبلا زيادة فالثمن.',
    tabFlights: 'الطيران',
    tabHotels: 'الفنادق',
    tabCars: 'السيارات',
    tabTours: 'الجولات',
    tabEsim: 'eSIM',
    roundTrip: 'ذهاب وإياب',
    oneWay: 'ذهاب فقط',
    from: 'من',
    to: 'إلى',
    depart: 'تاريخ الذهاب',
    ret: 'تاريخ العودة',
    travelers: 'المسافرون',
    searchFlights: 'ابحث عن رحلة',
    destination: 'الوجهة',
    checkIn: 'الدخول',
    checkOut: 'المغادرة',
    guests: 'النزلاء',
    searchHotels: 'ابحث عن فندق',
    pickup: 'مكان الاستلام',
    pickupDate: 'الاستلام',
    dropoffDate: 'الإرجاع',
    searchCars: 'قارن السيارات',
    tourCity: 'المدينة أو المعلم',
    tourDate: 'التاريخ',
    searchTours: 'استكشف الجولات',
    esimRegion: 'الدولة أو المنطقة',
    esimPlan: 'حجم البيانات',
    searchEsim: 'قارن باقات eSIM',
    destinationsTitle: 'أكثر الوجهات طلباً هاد الموسم',
    destinationsSub: 'كليكي على أي مدينة باش تعمّرها مباشرة فشريط البحث الفوق.',
    fromLabel: 'ابتداءً من',
    servicesTitle: 'خمس خدمات أساسية فبلاصة وحدة',
    servicesSub: 'قابلة للربط مباشرة مع شبكة Travelpayouts عبر روابط Affiliate أو White Label.',
    guidesTitle: 'مقالات وأدلة سفر عملية',
    guidesSub: 'نصائح واضحة باش تختار أحسن العروض وتحجز وأنت مطمئن.',
    minRead: 'دقائق للقراءة',
    footerDisclosure:
      'Flytrova واجهة مستقلة لمقارنة عروض السفر. إتمام الحجز والدفع كيتم مباشرة عند شركة الطيران أو وكالة السفر الشريكة.',
    partnerTitle: 'نموذج نتائج الشركاء',
    partnerNote:
      'نتائج تجريبية للمعاينة فقط — ملي تربط حساب Travelpayouts أو White Label ديالك غتطلع الأسعار الحية وتحسب لك العمولات.',
    continuePartner: 'إكمال عند الشريك',
    close: 'إغلاق',
    langHint: 'اللغة',
    navDestinations: 'الوجهات',
    navFaq: 'أسئلة شائعة',
    navPartners: 'الشركاء',
    travelersClass: 'المسافرون والدرجة',
    searchAction: 'بحث',
    nearbyAirports: 'مطارات قريبة',
    nearbyAirportsFrom: 'إضافة مطارات الانطلاق القريبة',
    nearbyAirportsTo: 'إضافة مطارات الوصول القريبة',
    directFlights: 'رحلات مباشرة فقط',
    tileExplore: 'اكتشف كل الوجهات',
    bannerTitle: 'خطّط رحلتك كاملة من بلاصة وحدة',
    bannerSub:
      'قارن تذاكر الطيران، الفنادق، كراء السيارات، الجولات اليومية، وشرائح eSIM الدولية قبل ما تسافر.',
    bannerCta: 'استكشف باقات eSIM',
    faqTitle: 'الحجز والسفر عبر Flytrova',
    internationalTitle: 'مواقعنا الدولية حسب البلد',
    footerExplore: 'استكشف',
    footerPartners: 'الشركاء',
    footerPrivacy: 'سياسة الخصوصية',
    footerTerms: 'شروط الاستخدام',
  },
  fr: {
    navFlights: 'Vols',
    navHotels: 'Hôtels',
    navCars: 'Location',
    navGuides: 'Guides',
    heroHeadline: 'Comparez vols, hôtels et chaque étape du voyage.',
    heroSub:
      'Une interface claire reliée aux compagnies aériennes, hôtels, locations de voiture, visites et eSIM sans frais cachés.',
    tabFlights: 'Vols',
    tabHotels: 'Hôtels',
    tabCars: 'Voitures',
    tabTours: 'Activités',
    tabEsim: 'eSIM',
    roundTrip: 'Aller-retour',
    oneWay: 'Aller simple',
    from: 'Départ',
    to: 'Destination',
    depart: 'Aller',
    ret: 'Retour',
    travelers: 'Voyageurs',
    searchFlights: 'Rechercher',
    destination: 'Destination',
    checkIn: 'Arrivée',
    checkOut: 'Départ',
    guests: 'Voyageurs',
    searchHotels: 'Voir les hôtels',
    pickup: 'Lieu de prise en charge',
    pickupDate: 'Début',
    dropoffDate: 'Fin',
    searchCars: 'Comparer',
    tourCity: 'Ville ou lieu',
    tourDate: 'Date',
    searchTours: 'Explorer',
    esimRegion: 'Pays ou région',
    esimPlan: 'Forfait données',
    searchEsim: 'Voir les eSIM',
    destinationsTitle: 'Itinéraires populaires cette saison',
    destinationsSub: 'Cliquez sur une destination pour préremplir la barre de recherche.',
    fromLabel: 'dès',
    servicesTitle: 'Cinq services essentiels, un seul portail',
    servicesSub: 'Conçu pour se connecter à Travelpayouts via marque blanche et liens partenaires.',
    guidesTitle: 'Guides de voyage pratiques',
    guidesSub: 'Des conseils concrets pour comparer les tarifs et réserver sereinement.',
    minRead: 'min de lecture',
    footerDisclosure:
      'Flytrova est un comparateur indépendant. Les réservations s’effectuent directement sur les sites des partenaires.',
    partnerTitle: 'Exemples d’offres partenaires',
    partnerNote:
      'Aperçu visuel uniquement — connectez votre identifiant Travelpayouts pour afficher les tarifs en direct.',
    continuePartner: 'Voir chez le partenaire',
    close: 'Fermer',
    langHint: 'Langue',
    navDestinations: 'Destinations',
    navFaq: 'FAQ',
    navPartners: 'Partenaires',
    travelersClass: 'Voyageurs et classe',
    searchAction: 'Rechercher',
    nearbyAirports: 'Aéroports proches',
    nearbyAirportsFrom: 'Inclure les aéroports proches',
    nearbyAirportsTo: 'Inclure les arrivées proches',
    directFlights: 'Vols directs',
    tileExplore: 'Explorer partout',
    bannerTitle: 'Préparez chaque étape au même endroit',
    bannerSub:
      'Comparez vols, hôtels, locations de voiture, visites guidées et eSIM internationales avant votre départ.',
    bannerCta: 'Voir les eSIM',
    faqTitle: 'Réserver avec Flytrova',
    internationalTitle: 'Nos sites internationaux',
    footerExplore: 'Explorer',
    footerPartners: 'Partenaires',
    footerPrivacy: 'Confidentialité',
    footerTerms: 'Conditions',
  },
  es: {
    navFlights: 'Vuelos',
    navHotels: 'Hoteles',
    navCars: 'Coches',
    navGuides: 'Guías',
    heroHeadline: 'Compara vuelos, hoteles y cada detalle de tu viaje.',
    heroSub:
      'Un buscador limpio conectado con aerolíneas, alojamientos, alquiler de coches, tours y eSIM internacionales.',
    tabFlights: 'Vuelos',
    tabHotels: 'Hoteles',
    tabCars: 'Coches',
    tabTours: 'Tours',
    tabEsim: 'eSIM',
    roundTrip: 'Ida y vuelta',
    oneWay: 'Solo ida',
    from: 'Origen',
    to: 'Destino',
    depart: 'Salida',
    ret: 'Regreso',
    travelers: 'Viajeros',
    searchFlights: 'Buscar vuelos',
    destination: 'Destino',
    checkIn: 'Entrada',
    checkOut: 'Salida',
    guests: 'Huéspedes',
    searchHotels: 'Buscar hoteles',
    pickup: 'Lugar de recogida',
    pickupDate: 'Recogida',
    dropoffDate: 'Devolución',
    searchCars: 'Comparar coches',
    tourCity: 'Ciudad o lugar',
    tourDate: 'Fecha',
    searchTours: 'Explorar tours',
    esimRegion: 'País o región',
    esimPlan: 'Datos móviles',
    searchEsim: 'Comparar eSIM',
    destinationsTitle: 'Rutas populares esta temporada',
    destinationsSub: 'Haz clic en un destino para cargarlo en el buscador.',
    fromLabel: 'desde',
    servicesTitle: 'Cinco servicios esenciales en un solo lugar',
    servicesSub: 'Listo para conectar con Travelpayouts mediante marca blanca y enlaces de afiliado.',
    guidesTitle: 'Guías prácticas de viaje',
    guidesSub: 'Artículos claros para comparar tarifas y reservar con confianza.',
    minRead: 'min de lectura',
    footerDisclosure:
      'Flytrova es un comparador independiente. Las reservas se finalizan directamente en la web del proveedor.',
    partnerTitle: 'Ejemplos de ofertas',
    partnerNote:
      'Vista previa — conecta tu cuenta de Travelpayouts para mostrar precios en vivo y ganar comisiones.',
    continuePartner: 'Ir al proveedor',
    close: 'Cerrar',
    langHint: 'Idioma',
    navDestinations: 'Destinos',
    navFaq: 'Preguntas',
    navPartners: 'Socios',
    travelersClass: 'Viajeros y clase',
    searchAction: 'Buscar',
    nearbyAirports: 'Aeropuertos cercanos',
    nearbyAirportsFrom: 'Añadir aeropuertos cercanos',
    nearbyAirportsTo: 'Añadir destinos cercanos',
    directFlights: 'Vuelos directos',
    tileExplore: 'Explorar todo',
    bannerTitle: 'Organiza cada tramo en un solo lugar',
    bannerSub:
      'Compara vuelos, hoteles, alquiler de coches, tours guiados y eSIM internacionales antes de salir.',
    bannerCta: 'Ver planes eSIM',
    faqTitle: 'Reservar con Flytrova',
    internationalTitle: 'Nuestros sitios internacionales',
    footerExplore: 'Explorar',
    footerPartners: 'Socios',
    footerPrivacy: 'Privacidad',
    footerTerms: 'Términos',
  },
  de: {
    navFlights: 'Flüge',
    navHotels: 'Hotels',
    navCars: 'Mietwagen',
    navGuides: 'Ratgeber',
    heroHeadline: 'Vergleiche Flüge, Hotels und jede Etappe deiner Reise.',
    heroSub:
      'Eine ruhige Suchoberfläche verbunden mit Airlines, Unterkünften, Mietwagen, Touren und Reise-eSIMs.',
    tabFlights: 'Flüge',
    tabHotels: 'Hotels',
    tabCars: 'Mietwagen',
    tabTours: 'Touren',
    tabEsim: 'eSIM',
    roundTrip: 'Hin & zurück',
    oneWay: 'Nur Hinflug',
    from: 'Von',
    to: 'Nach',
    depart: 'Abflug',
    ret: 'Rückflug',
    travelers: 'Reisende',
    searchFlights: 'Flüge suchen',
    destination: 'Reiseziel',
    checkIn: 'Anreise',
    checkOut: 'Abreise',
    guests: 'Gäste',
    searchHotels: 'Hotels finden',
    pickup: 'Abholort',
    pickupDate: 'Abholung',
    dropoffDate: 'Rückgabe',
    searchCars: 'Vergleichen',
    tourCity: 'Stadt oder Ziel',
    tourDate: 'Datum',
    searchTours: 'Entdecken',
    esimRegion: 'Land oder Region',
    esimPlan: 'Datenvolumen',
    searchEsim: 'eSIM vergleichen',
    destinationsTitle: 'Beliebte Routen dieser Saison',
    destinationsSub: 'Klicke auf ein Ziel, um es direkt in die Suche zu übernehmen.',
    fromLabel: 'ab',
    servicesTitle: 'Fünf Reisebereiche auf einer Plattform',
    servicesSub: 'Vorbereitet für Travelpayouts White-Label- und Affiliate-Integrationen.',
    guidesTitle: 'Praktische Reisetipps',
    guidesSub: 'Klare Artikel, um Preise fair zu vergleichen und sicher zu buchen.',
    minRead: 'Min. Lesezeit',
    footerDisclosure:
      'Flytrova ist ein unabhängiges Vergleichsportal. Buchungen erfolgen direkt beim jeweiligen Partner.',
    partnerTitle: 'Beispielangebote',
    partnerNote:
      'Nur Vorschau — verbinde deine Travelpayouts Marker-ID für Live-Preise und Provisionen.',
    continuePartner: 'Zum Anbieter',
    close: 'Schließen',
    langHint: 'Sprache',
    navDestinations: 'Reiseziele',
    navFaq: 'FAQ',
    navPartners: 'Partner',
    travelersClass: 'Reisende & Klasse',
    searchAction: 'Suchen',
    nearbyAirports: 'Nahe Flughäfen',
    nearbyAirportsFrom: 'Nahe Abflughäfen einschließen',
    nearbyAirportsTo: 'Nahe Zielflughäfen einschließen',
    directFlights: 'Direktflüge',
    tileExplore: 'Überall entdecken',
    bannerTitle: 'Plane jede Etappe an einem Ort',
    bannerSub:
      'Vergleiche günstige Flüge, Hotels, Mietwagen, Touren und Reise-eSIMs noch vor dem Abflug.',
    bannerCta: 'eSIM entdecken',
    faqTitle: 'Reisen buchen mit Flytrova',
    internationalTitle: 'Unsere internationalen Seiten',
    footerExplore: 'Entdecken',
    footerPartners: 'Partner',
    footerPrivacy: 'Datenschutz',
    footerTerms: 'AGB',
  },
  fi: {
    navFlights: 'Lennot',
    navHotels: 'Hotellit',
    navCars: 'Autot',
    navGuides: 'Oppaat',
    heroHeadline: 'Vertaile lennot, hotellit ja matkan kaikki osat.',
    heroSub:
      'Selkeä hakupalvelu, joka yhdistää lentoyhtiöt, hotellit, vuokra-autot, retket ja eSIM-liittymät samaan paikkaan.',
    tabFlights: 'Lennot',
    tabHotels: 'Hotellit',
    tabCars: 'Autot',
    tabTours: 'Retket',
    tabEsim: 'eSIM',
    roundTrip: 'Meno-paluu',
    oneWay: 'Yhdensuuntainen',
    from: 'Mistä',
    to: 'Minne',
    depart: 'Lähtö',
    ret: 'Paluu',
    travelers: 'Matkustajat',
    searchFlights: 'Etsi lentoja',
    destination: 'Kohde',
    checkIn: 'Saapuminen',
    checkOut: 'Lähtö',
    guests: 'Vieraat',
    searchHotels: 'Etsi hotelleja',
    pickup: 'Noutopaikka',
    pickupDate: 'Nouto',
    dropoffDate: 'Palautus',
    searchCars: 'Vertaile autoja',
    tourCity: 'Kaupunki',
    tourDate: 'Päivä',
    searchTours: 'Katso retket',
    esimRegion: 'Maa tai alue',
    esimPlan: 'Datapaketti',
    searchEsim: 'Vertaile eSIM',
    destinationsTitle: 'Suosituimmat reitit tällä kaudella',
    destinationsSub: 'Klikkaa kohdetta lisätäksesi sen suoraan yllä olevaan hakuun.',
    fromLabel: 'alk.',
    servicesTitle: 'Viisi matkapalvelua yhdessä paikassa',
    servicesSub: 'Suunniteltu liitettäväksi Travelpayouts White Label -palveluun.',
    guidesTitle: 'Käytännön matkaoppaat',
    guidesSub: 'Selkeitä vinkkejä lentojen vertailuun ja turvalliseen varaamiseen.',
    minRead: 'min lukuaika',
    footerDisclosure:
      'Flytrova on riippumaton matkavertailupalvelu. Varaukset tehdään suoraan kumppanin sivustolla.',
    partnerTitle: 'Esimerkkitarjoukset',
    partnerNote:
      'Esikatselu — lisää Travelpayouts-tunnuksesi nähdäksesi reaaliaikaiset hinnat.',
    continuePartner: 'Siirry kumppanille',
    close: 'Sulje',
    langHint: 'Kieli',
    navDestinations: 'Kohteet',
    navFaq: 'UKK',
    navPartners: 'Kumppanit',
    travelersClass: 'Matkustajat ja luokka',
    searchAction: 'Hae',
    nearbyAirports: 'Lähikentät',
    nearbyAirportsFrom: 'Lisää lähimmät lähtökentät',
    nearbyAirportsTo: 'Lisää lähimmät kohdekentät',
    directFlights: 'Suorat lennot',
    tileExplore: 'Tutki kaikkia kohteita',
    bannerTitle: 'Suunnittele koko matka samassa paikassa',
    bannerSub:
      'Vertaile lennot, hotellit, vuokra-autot, opastetut retket ja eSIM-datapaketit ennen lähtöä.',
    bannerCta: 'Katso eSIM-paketit',
    faqTitle: 'Matkojen varaaminen Flytrovalla',
    internationalTitle: 'Kansainväliset sivustomme',
    footerExplore: 'Tutki',
    footerPartners: 'Kumppanit',
    footerPrivacy: 'Tietosuoja',
    footerTerms: 'Käyttöehdot',
  },
};

export const SERVICES_OVERVIEW: Array<{
  num: string;
  id: ServiceTab;
  partners: string;
  title: Record<LangCode, string>;
  desc: Record<LangCode, string>;
}> = [
  {
    num: '01',
    id: 'flights',
    partners: 'Aviasales · Kiwi.com · AirHelp',
    title: {
      en: 'Global flights & flexible calendars',
      ar: 'رحلات الطيران العالمية ومقارنة الأيام المرنة',
      fr: 'Vols internationaux & dates flexibles',
      es: 'Vuelos globales y fechas flexibles',
      de: 'Weltweite Flüge & flexible Kalender',
      fi: 'Maailmanlaajuiset lennot ja joustavat päivät',
    },
    desc: {
      en: 'Compare direct routes, low-cost carriers, and multi-stop options across hundreds of airlines.',
      ar: 'قارن الرحلات المباشرة، الطيران الاقتصادي، والخيارات متعددة التوقفات بوضوح.',
      fr: 'Comparez les vols directs, compagnies low-cost et escales en quelques secondes.',
      es: 'Compara vuelos directos, aerolíneas de bajo coste y escalas fácilmente.',
      de: 'Vergleiche Direktflüge, Billigairlines und Umsteigeverbindungen übersichtlich.',
      fi: 'Vertaile suorat lennot, halpalentoyhtiöt ja välilaskut selkeästi.',
    },
  },
  {
    num: '02',
    id: 'hotels',
    partners: 'Klook Stays · KKday · Radical Storage',
    title: {
      en: 'Hotels, riads & short-stay apartments',
      ar: 'الفنادق، الرياضات والشقق المفروشة',
      fr: 'Hôtels, riads & appartements',
      es: 'Hoteles, riads y apartamentos',
      de: 'Hotels, Riads & Apartments',
      fi: 'Hotellit, riadit ja huoneistot',
    },
    desc: {
      en: 'Higher partner commissions per booking than airfare alone, with free-cancellation filters.',
      ar: 'عمولات أعلى لكل حجز مقارنة بالطيران بوحدو، مع خيار الإلغاء المجاني.',
      fr: 'Des commissions partenaires plus élevées que les vols seuls, avec annulation gratuite.',
      es: 'Mayores comisiones por reserva que solo vuelos, con filtro de cancelación gratuita.',
      de: 'Höhere Provisionen pro Buchung als bei Flügen allein, inkl. kostenloser Stornierung.',
      fi: 'Korkeammat palkkiot kuin pelkistä lennoista, maksuttoman peruutuksen suodattimella.',
    },
  },
  {
    num: '03',
    id: 'cars',
    partners: 'Localrent · GetRentacar · QEEQ · EconomyBookings',
    title: {
      en: 'Airport & city car rentals',
      ar: 'كراء السيارات من المطارات والمدن',
      fr: 'Location de voiture aéroport & ville',
      es: 'Alquiler de coches en aeropuerto y ciudad',
      de: 'Mietwagen am Flughafen & in der Stadt',
      fi: 'Autonvuokraus kentältä ja kaupungista',
    },
    desc: {
      en: 'Transparent fuel policies, deposit terms, and instant pickup comparisons.',
      ar: 'مقارنة سريعة لشروط الوقود، الضمان (Caution)، وأرخص الأسعار عند الوصول.',
      fr: 'Politiques de carburant transparentes et comparaison immédiate au départ.',
      es: 'Políticas de combustible claras y comparación rápida de recogida.',
      de: 'Klare Tankregeln, Kautionsbedingungen und sofortiger Preisvergleich.',
      fi: 'Selkeät polttoaine-ehdot ja nopea noutohintojen vertailu.',
    },
  },
  {
    num: '04',
    id: 'tours',
    partners: 'Klook · Tiqets · Go City · WeGoTrip',
    title: {
      en: 'Day trips, museum passes & local tours',
      ar: 'الجولات اليومية، تذاكر المتاحف والأنشطة',
      fr: 'Excursions, musées & visites guidées',
      es: 'Excursiones, museos y tours locales',
      de: 'Tagesausflüge, Museen & Führungen',
      fi: 'Päiväretket, museot ja opastetut kierrokset',
    },
    desc: {
      en: 'Help travelers book experiences before departure and earn steady ancillary revenue.',
      ar: 'ساعد المسافرين يحجزو الأنشطة قبل الوصول وربح عمولات إضافية ممتازة.',
      fr: 'Des réservations d’activités simples avant le départ pour compléter vos revenus.',
      es: 'Reserva experiencias antes de viajar con ingresos adicionales constantes.',
      de: 'Buche Erlebnisse vor der Abreise für zusätzliche, stabile Einnahmen.',
      fi: 'Varaa elämykset ennen lähtöä ja kasvata kumppanituloja.',
    },
  },
  {
    num: '05',
    id: 'esim',
    partners: 'GigSky · Yesim · Saily · Airalo',
    title: {
      en: 'Instant travel eSIM data packs',
      ar: 'شرائح الإنترنت الدولية eSIM فورية',
      fr: 'Forfaits eSIM internationaux instantanés',
      es: 'Planes eSIM internacionales al instante',
      de: 'Sofortige Reise-eSIM-Datenpakete',
      fi: 'Välittömät matka-eSIM-datapaketit',
    },
    desc: {
      en: 'No physical SIM swapping at the airport—ideal for cross-border routes.',
      ar: 'بلا ما تبدّل شريحة فالمطار — كتخدم مباشرة فالعالم كامل بعمولة مزيانة.',
      fr: 'Aucune carte SIM physique à changer à l’arrivée.',
      es: 'Sin cambiar tarjeta física al llegar al aeropuerto.',
      de: 'Kein physischer SIM-Wechsel am Flughafen nötig.',
      fi: 'Ei fyysisen SIM-kortin vaihtoa lentokentällä.',
    },
  },
];

export interface FaqItem {
  id: string;
  q: Record<LangCode, string>;
  a: Record<LangCode, string>;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'how-it-works',
    q: {
      en: 'How does Flytrova work?',
      ar: 'كيفاش كيخدم موقع Flytrova؟',
      fr: 'Comment fonctionne Flytrova ?',
      es: '¿Cómo funciona Flytrova?',
      de: 'Wie funktioniert Flytrova?',
      fi: 'Miten Flytrova toimii?',
    },
    a: {
      en: 'Flytrova compares options from airlines, hotels, car rental agencies, tours, and eSIM providers in one view, then sends you directly to the partner site to complete booking.',
      ar: 'Flytrova كيقارن العروض من شركات الطيران، الفنادق، كراء السيارات، الجولات، وشرائح eSIM فبلاصة وحدة، ومن بعد كيوجهك مباشرة لموقع الشريك باش تكمل الحجز.',
      fr: 'Flytrova compare les offres des compagnies aériennes, hôtels, loueurs, excursions et eSIM puis vous redirige directement vers le partenaire.',
      es: 'Flytrova compara aerolíneas, hoteles, alquiler de coches, tours y eSIM y te dirige directamente al proveedor para finalizar la reserva.',
      de: 'Flytrova vergleicht Airlines, Hotels, Mietwagen, Touren und eSIMs und leitet dich direkt zur Buchung an den Anbieter weiter.',
      fi: 'Flytrova vertailee lentoyhtiöt, hotellit, autonvuokraukset, retket ja eSIM-liittymät ja ohjaa sinut suoraan kumppanin sivustolle varaamaan.',
    },
  },
  {
    id: 'cheapest-flight',
    q: {
      en: 'How can I find the cheapest flight?',
      ar: 'كيفاش نلقى أرخص تذكرة طيران؟',
      fr: 'Comment trouver le vol le moins cher ?',
      es: '¿Cómo encuentro el vuelo más barato?',
      de: 'Wie finde ich den günstigsten Flug?',
      fi: 'Miten löydän halvimman lennon?',
    },
    a: {
      en: 'Try nearby departure or arrival airports, check mid-week dates, and compare direct routes against short-stop itineraries.',
      ar: 'جرّب خيار المطارات القريبة، قارن تواريخ وسط الأسبوع، وشوف الفرق بين الرحلات المباشرة والرحلات بتوقف قصير.',
      fr: 'Activez les aéroports proches, testez les dates en milieu de semaine et comparez vols directs et escales courtes.',
      es: 'Prueba aeropuertos cercanos, revisa fechas entre semana y compara vuelos directos con escalas cortas.',
      de: 'Nutze nahe Flughäfen, vergleiche Termine unter der Woche und prüfe Direktflüge gegen kurze Zwischenstopps.',
      fi: 'Kokeile lähikenttiä, tarkista arkipäivälähdöt ja vertaile suorien ja lyhyen välilaskun lentojen hintoja.',
    },
  },
  {
    id: 'book-hotels',
    q: {
      en: 'Does Flytrova compare hotels and riads too?',
      ar: 'واش Flytrova كيقارن حتى الفنادق والرياضات؟',
      fr: 'Flytrova compare-t-il aussi les hôtels ?',
      es: '¿Flytrova también compara hoteles?',
      de: 'Vergleicht Flytrova auch Hotels?',
      fi: 'Vertaileeko Flytrova myös hotelleja?',
    },
    a: {
      en: 'Yes. Switch to the Hotels tab to compare stays, apartments, and riads across partners such as Klook Stays, KKday, and city-pass bundles.',
      ar: 'نعم. بدل لتبويب الفنادق باش تقارن الفنادق، الرياضات، والشقق عند شركاء بحال Klook وKKday وبطاقات المدن.',
      fr: 'Oui. Passez à l’onglet Hôtels pour comparer séjours et appartements via Klook, KKday et offres combinées.',
      es: 'Sí. Cambia a la pestaña Hoteles para comparar alojamientos en Klook, KKday y paquetes urbanos.',
      de: 'Ja. Im Tab Hotels vergleichst du Unterkünfte über Klook, KKday und Kombi-Angeboten.',
      fi: 'Kyllä. Vaihda Hotellit-välilehdelle vertaillaksesi majoituksia Klookin ja KKdayn kautta.',
    },
  },
  {
    id: 'car-rentals',
    q: {
      en: 'What about airport car rentals?',
      ar: 'وشنُو بخصوص كراء السيارات من المطار؟',
      fr: 'Et pour la location de voiture ?',
      es: '¿Qué hay del alquiler de coches?',
      de: 'Wie funktioniert die Mietwagensuche?',
      fi: 'Entä autonvuokraus lentokentältä?',
    },
    a: {
      en: 'Use the Cars tab to compare daily rates, fuel policies, and mileage limits across Localrent.com, GetRentacar.com, QEEQ, and EconomyBookings.',
      ar: 'استعمل تبويب السيارات باش تقارن الثمن اليومي وشروط الوقود والمسافة عند Localrent وGetRentacar وQEEQ وEconomyBookings.',
      fr: 'Utilisez l’onglet Voitures pour comparer les tarifs journaliers et conditions carburant via Localrent, GetRentacar, QEEQ et EconomyBookings.',
      es: 'Usa la pestaña Coches para comparar tarifas, combustible y kilometraje con Localrent, GetRentacar, QEEQ y EconomyBookings.',
      de: 'Nutze den Tab Mietwagen für Tagespreise und Tankregeln bei Localrent, GetRentacar, QEEQ und EconomyBookings.',
      fi: 'Käytä Autot-välilehteä vertaillaksesi päivähintoja ja polttoaine-ehtoja Localrentin, GetRentacarin, QEEQin ja EconomyBookingsin kautta.',
    },
  },
  {
    id: 'direct-booking',
    q: {
      en: 'Do I pay directly on Flytrova?',
      ar: 'واش كنخلّص مباشرة فموقع Flytrova؟',
      fr: 'Est-ce que je paie sur Flytrova ?',
      es: '¿Pago directamente en Flytrova?',
      de: 'Zahle ich direkt bei Flytrova?',
      fi: 'Maksanko suoraan Flytrovassa?',
    },
    a: {
      en: 'No. Flytrova never adds booking markups. Payment, tickets, and customer support are always handled directly by the airline or travel partner you choose.',
      ar: 'لا. Flytrova ما كيزيد حتى رسوم إضافية. الأداء والتذاكر وخدمة الزبناء كيتدارو مباشرة عند شركة الطيران أو وكالة السفر اللي ختاريتي.',
      fr: 'Non. Aucun frais supplémentaire : le paiement et les billets sont gérés directement par le partenaire choisi.',
      es: 'No. Flytrova no cobra comisiones extra: el pago y la gestión siempre se hacen con la aerolínea o agencia.',
      de: 'Nein. Flytrova erhebt keine Aufschläge. Zahlung und Tickets erfolgen direkt beim gewählten Anbieter.',
      fi: 'Et. Flytrova ei lisää varausmaksuja — maksu ja liput hoidetaan suoraan valitsemasi kumppanin sivustolla.',
    },
  },
  {
    id: 'country-links',
    q: {
      en: 'Why does the link end with my country code (like /fi or /ma)?',
      ar: 'علاش الرابط كيسالي برمز البلد بحال /fi ولا /ma؟',
      fr: 'Pourquoi l’URL se termine-t-elle par /fr ou /fi ?',
      es: '¿Por qué el enlace termina en /es o /fi?',
      de: 'Warum endet der Link auf /de oder /fi?',
      fi: 'Miksi osoite päättyy maakoodiin (esim. /fi)?',
    },
    a: {
      en: 'So your default departure airport, currency, and language match where you are searching from. You can switch country anytime in the header or footer.',
      ar: 'باش يتضبط لك مطار الانطلاق الافتراضي، العملة، واللغة حسب البلد ديالك. وتقدر تبدل البلد فأي وقت من الفوق ولا الفوتر.',
      fr: 'Pour adapter automatiquement l’aéroport de départ, la devise et la langue. Vous pouvez changer de pays à tout moment.',
      es: 'Para ajustar tu aeropuerto de salida, moneda e idioma automáticamente. Puedes cambiar de país cuando quieras.',
      de: 'Damit Abflughafen, Währung und Sprache direkt passen. Du kannst das Land jederzeit im Menü wechseln.',
      fi: 'Jotta lähtökenttä, valuutta ja kieli vastaavat sijaintiasi. Voit vaihtaa maata milloin tahansa ylä- tai alapalkista.',
    },
  },
  {
    id: 'esim-plans',
    q: {
      en: 'How do travel eSIM data packs work?',
      ar: 'كيفاش كتخدم شرائح eSIM للسفر؟',
      fr: 'Comment fonctionnent les eSIM de voyage ?',
      es: '¿Cómo funcionan las eSIM de viaje?',
      de: 'Wie funktionieren Reise-eSIMs?',
      fi: 'Miten matka-eSIM toimii?',
    },
    a: {
      en: 'Choose your destination and data allowance (1 GB to 20 GB), install the QR code before takeoff, and connect as soon as you land with no roaming surprise.',
      ar: 'كتختار البلد وحجم البيانات (من 1GB حتى 20GB)، كتثبّت رمز QR قبل السفر، وغير كتهبط للطائرة كيخدم لك الأنترنيت بلا رسوم تجوال.',
      fr: 'Choisissez le pays et le volume de données, installez le QR code avant le départ et profitez d’internet dès l’atterrissage.',
      es: 'Elige país y datos, instala el código QR antes de volar y conéctate al aterrizar sin roaming.',
      de: 'Wähle Land und Datenvolumen, installiere den QR-Code vor dem Abflug und surfe direkt nach der Landung.',
      fi: 'Valitse maa ja datapaketti, asenna QR-koodi ennen lentoa ja yhdistä verkkoon heti laskeutumisen jälkeen.',
    },
  },
  {
    id: 'after-booking',
    q: {
      en: 'What happens after I complete my booking?',
      ar: 'شنو كيوقع من بعد ما نكمّل الحجز؟',
      fr: 'Que se passe-t-il après ma réservation ?',
      es: '¿Qué ocurre después de reservar?',
      de: 'Was passiert nach der Buchung?',
      fi: 'Mitä tapahtuu varauksen jälkeen?',
    },
    a: {
      en: 'Your confirmation email, invoice, and change/cancellation options come directly from the airline or partner site where you finalized your order.',
      ar: 'إيمايل التأكيد، الفاتورة، وخيارات التعديل أو الإلغاء كيجيوك مباشرة من شركة الطيران أو الموقع الشريك فين كملتي الطلب.',
      fr: 'L’e-mail de confirmation, la facture et les conditions de modification sont envoyés directement par le partenaire.',
      es: 'La confirmación, factura y cambios llegan directamente del proveedor donde completaste tu reserva.',
      de: 'Bestätigung, Rechnung und Umbuchungsoptionen erhältst du direkt vom jeweiligen Anbieter.',
      fi: 'Vahvistussähköposti, kuitti sekä muutos- ja peruutusehdot tulevat suoraan kumppanilta, jolta varauksen teit.',
    },
  },
];
