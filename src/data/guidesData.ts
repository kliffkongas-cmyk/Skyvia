import { LangCode } from './travelData';

export interface GuideSection {
  heading: string;
  paragraphs: string[];
}

export interface GuidePartnerLink {
  label: string;
  url: string;
  note: string;
}

export interface BlogGuide {
  id: string;
  image: string;
  readMin: number;
  date: Record<LangCode, string>;
  category: Record<LangCode, string>;
  title: Record<LangCode, string>;
  excerpt: Record<LangCode, string>;
  sections: {
    en: GuideSection[];
    ar: GuideSection[];
  };
  partners: GuidePartnerLink[];
}

export const BLOG_GUIDES: BlogGuide[] = [
  {
    id: 'cheap-flights-strategy',
    image: '/src/assets/images/dest_paris_1798223440600.jpg',
    readMin: 5,
    date: {
      en: 'March 2026',
      ar: 'مارس 2026',
      fr: 'Mars 2026',
      es: 'Marzo 2026',
      de: 'März 2026',
      fi: 'Maaliskuu 2026',
    },
    category: {
      en: 'Flights',
      ar: 'الطيران',
      fr: 'Vols',
      es: 'Vuelos',
      de: 'Flüge',
      fi: 'Lennot',
    },
    title: {
      en: 'How to find lower fares from Helsinki and Casablanca to Europe',
      ar: 'كيفاش تلقى أرخص تذاكر الطيران من الدار البيضاء وأوروبا',
      fr: 'Comment trouver des vols moins chers vers l’Europe',
      es: 'Cómo encontrar vuelos más baratos hacia Europa',
      de: 'So findest du günstigere Flüge nach Europa',
      fi: 'Näin löydät edullisemmat lennot Helsingistä Eurooppaan',
    },
    excerpt: {
      en: 'A practical breakdown of nearby airport swaps, carry-on baggage fees, mid-week booking windows, and when indirect tickets are worth it.',
      ar: 'دليل عملي لاستعمال المطارات القريبة، تفادي رسوم الأمتعة، اختيار أيام السفر الأرخص، ومتى كتكون الرحلة بتوقف أوفر.',
      fr: 'Aéroports secondaires, bagages cabine, jours flexibles et correspondances expliqués simplement.',
      es: 'Aeropuertos cercanos, equipaje de cabina, días entre semana y escalas bien elegidas.',
      de: 'Nebenflughäfen, Handgepäckgebühren, Wochentage und sinnvolle Umstiege einfach erklärt.',
      fi: 'Lähikentät, käsimatkatavaramaksut, arkipäivälähdöt ja välilaskujen vertailu käytännössä.',
    },
    sections: {
      en: [
        {
          heading: 'Compare nearby airports before picking dates',
          paragraphs: [
            'Most travelers search only a single major airport code, yet switching to nearby alternatives often trims 25–45% off round-trip pricing. On flights into Paris, checking Orly and Beauvais alongside Charles de Gaulle immediately widens low-cost carrier options.',
            'Before locking in a cheaper secondary airport, always factor in the train or transfer cost into the city center. A €20 ticket saving disappears quickly if the late-night taxi costs €60.',
          ],
        },
        {
          heading: 'Watch total price including baggage',
          paragraphs: [
            'Budget airlines advertise bare fares that include only a small under-seat bag. Add your cabin bag or checked suitcase during comparison so you can see whether a standard airline actually ends up cheaper overall.',
            'Traveling mid-week (Tuesday to Thursday) and booking 4–7 weeks ahead for short European routes usually delivers the most reliable balance of price and direct flight availability.',
          ],
        },
        {
          heading: 'Know your rights on delayed flights',
          paragraphs: [
            'If a flight departing from the EU (such as Helsinki, Paris, or Madrid) arrives more than three hours late due to airline-controlled issues, passengers may qualify for fixed compensation under EU261 rules. Always keep your boarding pass and delay confirmation screenshot.',
          ],
        },
      ],
      ar: [
        {
          heading: 'قارن المطارات القريبة قبل ما تحدد التاريخ',
          paragraphs: [
            'بزاف ديال المسافرين كيقلّبو غير بمطار رئيسي واحد، بينما تفعيل خيار المطارات القريبة كينقص غالباً ما بين 25% و45% من ثمن التذكرة. مثلاً فالسفر لباريس، مقارنة CDG مع Orly وBeauvais كتبين لك خيارات أكثر وأرخص.',
            'وقبل ما تختار مطار ثانوي غير على قبل الثمن، حسب دائماً ثمن القطار أو النقل لوسط المدينة باش تتأكد أنك رابح فعلاً.',
          ],
        },
        {
          heading: 'شوف الثمن النهائي مع الحقيبة (Baggage)',
          paragraphs: [
            'شركات الطيران الاقتصادي كتعرض أثمنة رخيصة بزاف ولكن غير بصاك صغير تحت الكرسي. قارن دائماً الثمن بعد ما تزيد حقيبة الكابين أو السفر باش تعرف واش شركة عادية غتطلع لك أوفر.',
            'الرحلات وسط الأسبوع (الثلاثاء حتى الخميس) والحجز قبل 4 حتى 7 أسابيع فالمسارات الأوروبية القصيرة كيعطيو أحسن توازن بين الثمن والتوقيت.',
          ],
        },
        {
          heading: 'عرف حقك إلى تأخرات الرحلة',
          paragraphs: [
            'إلى أقلعت رحلتك من أوروبا وتأخرات أكثر من 3 ساعات بسبب الشركة، كيكون عندك غالباً حق فتعويض مالي حسب قوانين الاتحاد الأوروبي. احتفظ دائماً بتذكرة الصعود (Boarding Pass) ورسالة التأخير.',
          ],
        },
      ],
    },
    partners: [
      { label: 'Aviasales', url: 'https://www.aviasales.com/', note: 'Compare flights' },
      { label: 'Kiwi.com', url: 'https://www.kiwi.com/', note: 'Multi-airline routes' },
      { label: 'AirHelp', url: 'https://www.airhelp.com/', note: 'Check delay claims' },
    ],
  },
  {
    id: 'marrakech-4-day-guide',
    image: '/src/assets/images/dest_marrakech_1798223443845.jpg',
    readMin: 6,
    date: {
      en: 'March 2026',
      ar: 'مارس 2026',
      fr: 'Mars 2026',
      es: 'Marzo 2026',
      de: 'März 2026',
      fi: 'Maaliskuu 2026',
    },
    category: {
      en: 'Destination',
      ar: 'وجهة سياحية',
      fr: 'Destination',
      es: 'Destino',
      de: 'Reiseziel',
      fi: 'Kohde',
    },
    title: {
      en: '4 days in Marrakech: choosing a riad, getting around, and day trips',
      ar: '4 أيام في مراكش: اختيار الرياض، التنقل، وأحسن الجولات اليومية',
      fr: '4 jours à Marrakech : choisir son riad et organiser ses excursions',
      es: '4 días en Marrakech: riads, transporte y excursiones cercanas',
      de: '4 Tage in Marrakesch: Riads, Transfer und Tagesausflüge',
      fi: '4 päivää Marrakechissa: riadin valinta ja parhaat päiväretket',
    },
    excerpt: {
      en: 'What first-time visitors should know about staying inside the Medina vs Gueliz, airport pickups, renting a car for the Atlas, and booking desert trips.',
      ar: 'كل ما خاصك تعرف قبل ما تزور مراكش: السكن فالمدينة القديمة ولا كيليز، النقل من المطار، كراء السيارة للأطلس، ورحلات الصحراء.',
      fr: 'Médina ou Guéliz, transfert aéroport, voiture pour l’Atlas et excursions fiables.',
      es: 'Medina o Gueliz, traslado desde el aeropuerto y excursiones al Atlas.',
      de: 'Medina oder Gueliz, Flughafentransfer und Ausflüge ins Atlasgebirge.',
      fi: 'Medina vai Gueliz, lentokenttäkuljetus ja luotettavat retket Atlasvuorille.',
    },
    sections: {
      en: [
        {
          heading: 'Medina riad vs modern hotel in Gueliz',
          paragraphs: [
            'If it is your first visit, spending at least two nights in a restored Medina riad near Mouassine or Kasbah places you within walking distance of Jemaa el-Fna, Ben Youssef Madrasa, and quiet rooftop terraces.',
            'Travelers renting a car or visiting in July and August often prefer Gueliz or Hivernage, where wide boulevards, parking, and larger pools make logistics much easier.',
          ],
        },
        {
          heading: 'Airport arrival without stress',
          paragraphs: [
            'Marrakech Menara Airport (RAK) sits only 15–20 minutes from the Medina. Because cars cannot enter narrow alleyways, pre-booking a fixed-price transfer ensures a driver drops you at the nearest accessible gate and coordinates with your riad.',
          ],
        },
        {
          heading: 'One day in the Atlas or Agafay desert',
          paragraphs: [
            'Set aside day three for a trip outside the city—either hiking waterfalls in the Ourika Valley and Imlil, or a sunset dinner camp in the rocky Agafay desert. Free-cancellation day tours let you adjust smoothly if the weather changes.',
          ],
        },
      ],
      ar: [
        {
          heading: 'رياض فالمدينة القديمة ولا فندق فكيليز؟',
          paragraphs: [
            'إلى كانت أول زيارة ليك، السكن فرياض وسط المدينة القديمة (حي المواسين أو القصبة) كيخليك قريب مشياً على الأقدام من جامع الفنا، مدرسة بن يوسف، والأسواق التقليدية مع هدوء فالسطح.',
            'أما إلى كنتي كاري سيارة أو مسافر فالصيف، فأحياء كيليز أو إيفيرناج كتكون أريح حيث فيها الباركينغ، المسابح الكبيرة، وسهولة الخروج للطرق.',
          ],
        },
        {
          heading: 'الوصول من مطار مراكش بلا صداع',
          paragraphs: [
            'مطار مراكش المنارة قريب بزاف (15 حتى 20 دقيقة). وبما أن السيارات ما كتدخلش للزنق الضيقة ديال المدينة القديمة، حجز نقل مسبق بثمن ثابت كيخلي السائق يوصلك لأقرب باب للرياض ديالك مباشرة.',
          ],
        },
        {
          heading: 'نهار واحد لجبال الأطلس أو صحراء أغافاي',
          paragraphs: [
            'خصّص اليوم الثالث لخرجة برا المدينة: إما وادي أوريكا وإمليل لمحبي الطبيعة والجبال، أو غروب الشمس فصحراء أغافاي. اختار دائماً الجولات اللي فيها خيار الإلغاء المجاني.',
          ],
        },
      ],
    },
    partners: [
      { label: 'Booking.com', url: 'https://www.booking.com/searchresults.html?ss=Marrakech', note: 'Riads & hotels' },
      { label: 'DiscoverCars', url: 'https://www.discovercars.com/search?location=Marrakech', note: 'Car rental' },
      { label: 'GetYourGuide', url: 'https://www.getyourguide.com/s/?q=Marrakech', note: 'Atlas & desert tours' },
    ],
  },
  {
    id: 'istanbul-first-visit',
    image: '/src/assets/images/dest_istanbul_1798223443536.jpg',
    readMin: 5,
    date: {
      en: 'February 2026',
      ar: 'فبراير 2026',
      fr: 'Février 2026',
      es: 'Febrero 2026',
      de: 'Februar 2026',
      fi: 'Helmikuu 2026',
    },
    category: {
      en: 'City guide',
      ar: 'دليل المدينة',
      fr: 'Guide ville',
      es: 'Guía urbana',
      de: 'Städteguide',
      fi: 'Kaupunkiopas',
    },
    title: {
      en: 'First-timer’s guide to Istanbul: neighborhoods, airports, and Bosphorus tips',
      ar: 'دليل إسطنبول لأول زيارة: الأحياء، المطارات، وجولات البوسفور',
      fr: 'Première visite à Istanbul : quartiers, aéroports et Bosphore',
      es: 'Primera vez en Estambul: barrios, aeropuertos y Bósforo',
      de: 'Erstmals in Istanbul: Viertel, Flughäfen und Bosporus',
      fi: 'Ensikertalaisen opas Istanbuliin: alueet, kentät ja Bospori',
    },
    excerpt: {
      en: 'How to choose between IST and SAW airports, stay in Sultanahmet or Karaköy, use public ferries like a local, and skip long museum queues.',
      ar: 'الفرق بين مطاري IST وSAW، اختيار السكن بين السلطان أحمد وكاراكوي، التنقل بالعبّارة، وتفادي الطوابير الطويلة.',
      fr: 'Choisir entre IST et SAW, dormir à Sultanahmet ou Karaköy et éviter les files.',
      es: 'Diferencia entre IST y SAW, dónde alojarse y cómo ahorrar tiempo en monumentos.',
      de: 'IST vs. SAW, beste Viertel zum Wohnen und weniger Wartezeit an Museen.',
      fi: 'IST vai SAW, parhaat majoitusalueet ja jonojen välttäminen nähtävyyksillä.',
    },
    sections: {
      en: [
        {
          heading: 'Check which airport your ticket lands at',
          paragraphs: [
            'Istanbul uses two huge international airports: Istanbul Airport (IST) on the European side and Sabiha Gökçen (SAW) on the Asian side. Transfers into Sultanahmet or Taksim take 45–90 minutes depending on traffic, so check arrival times carefully before choosing a late-night flight.',
          ],
        },
        {
          heading: 'Pick the right base for your style',
          paragraphs: [
            'Sultanahmet puts Hagia Sophia, the Blue Mosque, and Topkapi Palace right outside your door. Karaköy and Beyoğlu offer livelier cafés, tram access, and easy Bosphorus ferry rides over to Kadıköy on the Asian side.',
          ],
        },
        {
          heading: 'Bundle attraction tickets early',
          paragraphs: [
            'Peak-season lines at major palaces and cisterns can take over an hour. Pre-booking timed entry tickets saves half a day of sightseeing and keeps your daily budget predictable.',
          ],
        },
      ],
      ar: [
        {
          heading: 'تأكد من المطار قبل ما تحجز التذكرة',
          paragraphs: [
            'إسطنبول فيها جوج مطارات كبار: مطار إسطنبول (IST) فالجانب الأوروبي، ومطار صبيحة (SAW) فالجانب الآسيوي. الطريق للمدينة كياخد من 45 حتى 90 دقيقة حسب الازدحام، فاحسب الوقت مزيان فالرحلات الليلية.',
          ],
        },
        {
          heading: 'فين تسكن حسب طبيعة سفرك',
          paragraphs: [
            'حي السلطان أحمد كيخليك حدا آيا صوفيا، المسجد الأزرق، وقصر توب كابي. أما كاراكوي وبي أوغلو ففيهم المقاهي، الترامواي، وسهولة ركوب العبّارة للجانب الآسيوي (كاديكوي).',
          ],
        },
        {
          heading: 'احجز تذاكر المعالم مسبقاً',
          paragraphs: [
            'فمواسم الذروة كيكون الانتظار قدام القصور والمتاحف طويل بزاف. الحجز المسبق للتذاكر كيوفر لك وقت كبير وكيخلي ميزانيتك مضبوطة.',
          ],
        },
      ],
    },
    partners: [
      { label: 'Kiwitaxi', url: 'https://kiwitaxi.com/', note: 'IST / SAW transfers' },
      { label: 'Viator', url: 'https://www.viator.com/searchResults/all?text=Istanbul', note: 'Bosphorus cruises' },
      { label: 'Tiqets', url: 'https://www.tiqets.com/en/search/?q=Istanbul', note: 'Skip-the-line passes' },
    ],
  },
  {
    id: 'esim-vs-roaming',
    image: '/src/assets/images/dest_tokyo_1798223443134.jpg',
    readMin: 4,
    date: {
      en: 'January 2026',
      ar: 'يناير 2026',
      fr: 'Janvier 2026',
      es: 'Enero 2026',
      de: 'Januar 2026',
      fi: 'Tammikuu 2026',
    },
    category: {
      en: 'Connectivity',
      ar: 'الإنترنت والسفر',
      fr: 'Connectivité',
      es: 'Conectividad',
      de: 'Internet',
      fi: 'Yhteydet',
    },
    title: {
      en: 'Travel eSIM vs airport SIM: staying online without roaming surprises',
      ar: 'شريحة eSIM ولا شريحة المطار؟ كيفاش تبقى متصل بلا فواتير التجوال',
      fr: 'eSIM de voyage ou carte SIM locale : le guide simple',
      es: 'eSIM de viaje o SIM del aeropuerto: qué conviene más',
      de: 'Reise-eSIM oder Flughafen-SIM: So vermeidest du Roaming-Kosten',
      fi: 'Matka-eSIM vai lentokentän SIM-kortti: kumpi kannattaa?',
    },
    excerpt: {
      en: 'How much mobile data a 7-day trip actually uses, how to install a QR profile before takeoff, and which plans cover multiple countries at once.',
      ar: 'شحال ديال الجيغا كتحتاج فعلاً فرحلة 7 أيام، كيفاش تثبت eSIM قبل السفر، وأحسن الباقات اللي كتخدم فأكثر من دولة.',
      fr: 'Combien de Go prévoir pour 7 jours et comment activer sa QR avant le décollage.',
      es: 'Cuántos GB necesitas para una semana y cómo activar tu eSIM antes de volar.',
      de: 'Wie viel Datenvolumen eine Woche wirklich braucht und wann sich eSIM lohnt.',
      fi: 'Paljonko dataa viikon matka vie ja miten eSIM asennetaan ennen lentoa.',
    },
    sections: {
      en: [
        {
          heading: 'Why install an eSIM before leaving home',
          paragraphs: [
            'Buying a physical SIM card at arrivals often means queueing after a long flight and paying inflated airport tourist prices. With a travel eSIM, you scan a QR code on home Wi-Fi and land with maps, ride-hailing apps, and hotel messages working immediately.',
          ],
        },
        {
          heading: 'How much data do most travelers need?',
          paragraphs: [
            'Light navigation, messaging, and boarding passes use roughly 200–400 MB per day. A 3 GB to 5 GB plan comfortably covers a one-week city break. Choose regional packs (such as Europe or Asia) if you cross borders during one trip.',
          ],
        },
        {
          heading: 'Keep your primary number for bank SMS codes',
          paragraphs: [
            'Most modern phones let you run two lines simultaneously: set the travel eSIM as your mobile data line, turn off roaming on your home SIM, and continue receiving important verification texts safely.',
          ],
        },
      ],
      ar: [
        {
          heading: 'علاش تثبت eSIM قبل ما تخرج من الدار',
          paragraphs: [
            'شراء شريحة عادية فالمطار كياخد وقت وكيكون غالباً بثمن طالع على السياح. بشريحة eSIM كتسكانّي رمز QR فالواي فاي ديال الدار، وغير كتهبط للطائرة كتخدم لك الخرائط والتطبيقات مباشرة.',
          ],
        },
        {
          heading: 'شحال ديال الأنترنيت كتحتاج فعلاً؟',
          paragraphs: [
            'استعمال الخرائط والرسائل كياكل تقريباً 200 حتى 400 ميغا فالنهار. يعني باقة 3GB حتى 5GB كافية مزيان لرحلة ديال أسبوع. وإلى غتدوز من بزاف ديال الدول، اختار باقة إقليمية (بحال أوروبا كاملة).',
          ],
        },
        {
          heading: 'خلي نمرتك الأصلية باش يوصلك كود البنك',
          paragraphs: [
            'أغلب الهواتف الجديدة كتخدم بشريحتين فنفس الوقت: دير شريحة eSIM للإنترنت، وطفي التجوال (Roaming) على شريحتك العادية باش يبقاو يوصلك رسائل البنك بلا مصاريف إضافية.',
          ],
        },
      ],
    },
    partners: [
      { label: 'Yesim', url: 'https://yesim.app/', note: 'Regional data packs' },
      { label: 'Saily', url: 'https://saily.com/', note: 'Fast activation' },
      { label: 'Airalo', url: 'https://www.airalo.com/', note: '130+ countries' },
    ],
  },
];
