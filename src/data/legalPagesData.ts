import { LangCode } from './travelData';

export type LegalPageId =
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'affiliate-disclosure';

export const LEGAL_PAGE_IDS: LegalPageId[] = [
  'about',
  'contact',
  'privacy',
  'terms',
  'affiliate-disclosure',
];

export function getLegalPageFromPath(pathname: string): LegalPageId | null {
  const cleaned = pathname.replace(/\/+$/, '').replace(/^\/+/, '').toLowerCase();
  if (LEGAL_PAGE_IDS.includes(cleaned as LegalPageId)) {
    return cleaned as LegalPageId;
  }
  return null;
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalPageContent {
  id: LegalPageId;
  navLabel: Record<LangCode, string>;
  title: Record<LangCode, string>;
  seoTitle: Record<LangCode, string>;
  seoDescription: Record<LangCode, string>;
  lead: Record<LangCode, string>;
  schemaType: 'AboutPage' | 'ContactPage' | 'WebPage';
  sections: {
    en: LegalSection[];
    ar: LegalSection[];
  };
}

export const LEGAL_UI_COPY: Record<
  LangCode,
  {
    backToSearch: string;
    lastUpdated: string;
    lastUpdatedDate: string;
    directEmailLabel: string;
    copyEmail: string;
    emailCopied: string;
    openMailApp: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
    companyHeading: string;
  }
> = {
  en: {
    backToSearch: 'Back to search',
    lastUpdated: 'Last updated',
    lastUpdatedDate: 'December 2026',
    directEmailLabel: 'Direct email',
    copyEmail: 'Copy email',
    emailCopied: 'Copied',
    openMailApp: 'Send email',
    ctaTitle: 'Ready to compare your next trip?',
    ctaSubtitle: 'Compare flights, hotels, car rentals, tours, and travel eSIM plans in one place.',
    ctaButton: 'Compare prices',
    companyHeading: 'Company & Legal',
  },
  ar: {
    backToSearch: 'العودة للبحث',
    lastUpdated: 'آخر تحديث',
    lastUpdatedDate: 'دجنبر 2026',
    directEmailLabel: 'البريد الإلكتروني المباشر',
    copyEmail: 'نسخ الإيميل',
    emailCopied: 'تم النسخ',
    openMailApp: 'إرسال إيميل',
    ctaTitle: 'واجد تقارن رحلتك الجاية؟',
    ctaSubtitle: 'قارن تذاكر الطيران، الفنادق، كراء السيارات، الجولات، وباقات eSIM فمكان واحد.',
    ctaButton: 'قارن الأسعار',
    companyHeading: 'عن الموقع والسياسات',
  },
  fr: {
    backToSearch: 'Retour à la recherche',
    lastUpdated: 'Dernière mise à jour',
    lastUpdatedDate: 'Décembre 2026',
    directEmailLabel: 'E-mail direct',
    copyEmail: 'Copier l’e-mail',
    emailCopied: 'Copié',
    openMailApp: 'Envoyer un e-mail',
    ctaTitle: 'Prêt à comparer votre prochain voyage ?',
    ctaSubtitle: 'Comparez vols, hôtels, voitures, visites et eSIM de voyage au même endroit.',
    ctaButton: 'Comparer les prix',
    companyHeading: 'À propos & Légal',
  },
  es: {
    backToSearch: 'Volver a la búsqueda',
    lastUpdated: 'Última actualización',
    lastUpdatedDate: 'Diciembre de 2026',
    directEmailLabel: 'Correo directo',
    copyEmail: 'Copiar correo',
    emailCopied: 'Copiado',
    openMailApp: 'Enviar correo',
    ctaTitle: '¿Listo para comparar tu próximo viaje?',
    ctaSubtitle: 'Compara vuelos, hoteles, coches, tours y planes eSIM en un solo lugar.',
    ctaButton: 'Comparar precios',
    companyHeading: 'Empresa y Legal',
  },
  de: {
    backToSearch: 'Zurück zur Suche',
    lastUpdated: 'Zuletzt aktualisiert',
    lastUpdatedDate: 'Dezember 2026',
    directEmailLabel: 'Direkte E-Mail',
    copyEmail: 'E-Mail kopieren',
    emailCopied: 'Kopiert',
    openMailApp: 'E-Mail senden',
    ctaTitle: 'Bereit für den nächsten Preisvergleich?',
    ctaSubtitle: 'Vergleiche Flüge, Hotels, Mietwagen, Touren und Reise-eSIMs an einem Ort.',
    ctaButton: 'Preise vergleichen',
    companyHeading: 'Über uns & Rechtliches',
  },
  fi: {
    backToSearch: 'Takaisin hakuun',
    lastUpdated: 'Päivitetty viimeksi',
    lastUpdatedDate: 'Joulukuu 2026',
    directEmailLabel: 'Suora sähköposti',
    copyEmail: 'Kopioi sähköposti',
    emailCopied: 'Kopioitu',
    openMailApp: 'Lähetä sähköposti',
    ctaTitle: 'Valmiina vertailemaan seuraavaa matkaa?',
    ctaSubtitle: 'Vertaile lennot, hotellit, vuokra-autot, retket ja matka-eSIMit yhdessä paikassa.',
    ctaButton: 'Vertaile hintoja',
    companyHeading: 'Yritys ja ehdot',
  },
};

export const LEGAL_PAGES: Record<LegalPageId, LegalPageContent> = {
  about: {
    id: 'about',
    schemaType: 'AboutPage',
    navLabel: {
      en: 'About us',
      ar: 'من نحن',
      fr: 'À propos',
      es: 'Sobre nosotros',
      de: 'Über uns',
      fi: 'Meistä',
    },
    title: {
      en: 'About Flytrova',
      ar: 'عن Flytrova',
      fr: 'À propos de Flytrova',
      es: 'Sobre Flytrova',
      de: 'Über Flytrova',
      fi: 'Tietoa Flytrovasta',
    },
    seoTitle: {
      en: 'About Us – Flytrova Travel Comparison',
      ar: 'من نحن – Flytrova لمقارنة السفر',
      fr: 'À propos – Flytrova Comparateur de Voyage',
      es: 'Sobre Nosotros – Flytrova Comparador de Viajes',
      de: 'Über uns – Flytrova Reisevergleich',
      fi: 'Meistä – Flytrova Matkavertailu',
    },
    seoDescription: {
      en: 'Learn how Flytrova helps travelers compare flights, hotels, car rentals, airport transfers, guided tours, and eSIM data plans across trusted global partners.',
      ar: 'تعرّف على كيفاش كتساعد Flytrova المسافرين يقارنو تذاكر الطيران، الفنادق، السيارات، الجولات، وباقات eSIM عبر شركاء عالميين موثوقين.',
      fr: 'Découvrez comment Flytrova aide les voyageurs à comparer vols, hôtels, voitures, transferts, visites et eSIM de voyage.',
      es: 'Descubre cómo Flytrova ayuda a los viajeros a comparar vuelos, hoteles, alquiler de coches, tours y eSIM de viaje.',
      de: 'Erfahre, wie Flytrova Reisenden hilft, Flüge, Hotels, Mietwagen, Touren und Reise-eSIMs zu vergleichen.',
      fi: 'Lue miten Flytrova auttaa matkailijoita vertailemaan lentoja, hotelleja, vuokra-autoja, retkiä ja matka-eSIM-liittymiä.',
    },
    lead: {
      en: 'Flytrova is an independent travel comparison platform built to make planning flights, stays, cars, tours, and mobile data simple, fast, and transparent.',
      ar: 'Flytrova منصة مستقلة لمقارنة عروض السفر، تصاوبات باش تسهّل تخطيط الطيران، الفنادق، كراء السيارات، الجولات، وباقات الإنترنت eSIM بسرعة وبوضوح.',
      fr: 'Flytrova est un comparateur de voyage indépendant conçu pour simplifier la recherche de vols, d’hôtels, de voitures, de visites et d’eSIM.',
      es: 'Flytrova es una plataforma independiente de comparación de viajes para encontrar vuelos, hoteles, coches, tours y eSIM fácilmente.',
      de: 'Flytrova ist eine unabhängige Reisevergleichsplattform für Flüge, Hotels, Mietwagen, Touren und Reise-eSIMs.',
      fi: 'Flytrova on riippumaton matkavertailupalvelu, joka tekee lentojen, hotellien, autojen, retkien ja eSIM-liittymien vertailusta helppoa.',
    },
    sections: {
      en: [
        {
          heading: 'What we do',
          paragraphs: [
            'Instead of opening a dozen browser tabs to check prices across different travel brands, Flytrova brings your search together in one calm, focused interface. You enter your route or destination once, and we connect you directly to live results on established booking platforms.',
          ],
          bullets: [
            'Flights & rail connections across international carriers and online travel agencies',
            'Hotels, apartments, and city-center stays worldwide',
            'Car rentals and pre-booked airport transfers',
            'Guided tours, museum passes, and day trips',
            'International travel eSIM plans so you land connected',
          ],
        },
        {
          heading: 'How Flytrova works',
          paragraphs: [
            'Flytrova does not sell tickets directly, hold traveler funds, or add hidden booking fees. Every booking is completed directly on the partner website you select, under that partner’s own pricing, cancellation terms, and customer support.',
            'We also publish original, practical travel guides covering route selection, neighborhood planning, baggage strategies, and staying connected abroad.',
          ],
        },
        {
          heading: 'Built for global travelers',
          paragraphs: [
            'Our interface adapts automatically to your country, preferred language, and local currency—including full right-to-left Arabic support—with quick switching across 61 countries and 37 currencies.',
          ],
        },
      ],
      ar: [
        {
          heading: 'شنو كدير Flytrova؟',
          paragraphs: [
            'عوض ما تفتح بزاف ديال الصفحات باش تقارن الأسعار عند كل شركة بوحدها، Flytrova كتجمع ليك البحث فواجهة وحدة بسيطة وسريعة، وكتدّيك مباشرة لنتائج البحث الحية عند الشركاء الموثوقين.',
          ],
          bullets: [
            'تذاكر الطيران والقطارات عبر شركات طيران ووكالات حجز عالمية',
            'الفنادق والشقق والإقامات السياحية فمختلف دول العالم',
            'كراء السيارات وخدمات نقل المطار المحجوزة مسبقاً',
            'الجولات السياحية، تذاكر المتاحف، والرحلات اليومية',
            'باقات eSIM الدولية باش تبقى متصل بالإنترنت منين توصل',
          ],
        },
        {
          heading: 'كيفاش خدامة المنصة؟',
          paragraphs: [
            'Flytrova ما كتبيعش التذاكر مباشرة وما كتزيد حتى رسوم إضافية على الحجز. ملي كتختار العرض المناسب، كتكمل الحجز مباشرة فموقع الشركة المزودة تحت الشروط وسياسة الإلغاء والدعم ديالها.',
            'كننشرو أيضاً دلائل سفر أصلية وعملية كتساعدك تختار الأوقات والمطارات المناسبة وتوفر فمصاريف الرحلة.',
          ],
        },
        {
          heading: 'مصمّمة للمسافرين من العالم كامل',
          paragraphs: [
            'الموقع كيتكيّف أوتوماتيكياً مع البلد، اللغة، والعملة ديالك (مع دعم كامل للغة العربية من اليمين لليسار)، مع إمكانية التبديل بسهولة بين 61 دولة و37 عملة.',
          ],
        },
      ],
    },
  },

  contact: {
    id: 'contact',
    schemaType: 'ContactPage',
    navLabel: {
      en: 'Contact',
      ar: 'اتصل بنا',
      fr: 'Contact',
      es: 'Contacto',
      de: 'Kontakt',
      fi: 'Yhteystiedot',
    },
    title: {
      en: 'Contact Flytrova',
      ar: 'تواصل معنا',
      fr: 'Contacter Flytrova',
      es: 'Contactar con Flytrova',
      de: 'Flytrova kontaktieren',
      fi: 'Ota yhteyttä',
    },
    seoTitle: {
      en: 'Contact Us – Flytrova Travel Comparison',
      ar: 'اتصل بنا – Flytrova',
      fr: 'Contact – Flytrova',
      es: 'Contacto – Flytrova',
      de: 'Kontakt – Flytrova',
      fi: 'Yhteystiedot – Flytrova',
    },
    seoDescription: {
      en: 'Reach the Flytrova team for general questions, editorial feedback, partnership inquiries, or website support.',
      ar: 'تواصل مع فريق Flytrova للأسئلة العامة، اقتراحات المحتوى، الشراكات، أو أي ملاحظة حول الموقع.',
      fr: 'Contactez l’équipe Flytrova pour toute question générale, suggestion éditoriale ou demande de partenariat.',
      es: 'Contacta con el equipo de Flytrova para consultas generales, sugerencias o colaboraciones.',
      de: 'Kontaktiere das Flytrova-Team für allgemeine Fragen, Feedback oder Partnerschaftsanfragen.',
      fi: 'Ota yhteyttä Flytrovan tiimiin yleisissä kysymyksissä, palautteessa tai kumppanuusasioissa.',
    },
    lead: {
      en: 'Have a question about our travel guides, spotted an issue on the site, or want to discuss a travel partnership? Send us a message using the form below.',
      ar: 'عندك سؤال حول الموقع أو دلائل السفر، لقيتي شي مشكل تقني، ولا بغيتي تواصل بخصوص شراكة؟ صيفط لينا رسالة عبر النموذج لتحت.',
      fr: 'Une question sur nos guides, un problème technique ou une proposition de partenariat ? Envoyez-nous un message via le formulaire ci-dessous.',
      es: '¿Tienes una pregunta, detectaste un error o quieres proponer una colaboración? Envíanos un mensaje con el formulario de abajo.',
      de: 'Hast du eine Frage zu unseren Ratgebern, einen Fehler entdeckt oder eine Kooperationsanfrage? Schreib uns über das Formular unten.',
      fi: 'Onko sinulla kysyttävää oppaistamme, palautetta sivustosta tai kumppanuusidea? Lähetä viesti alla olevalla lomakkeella.',
    },
    sections: {
      en: [
        {
          heading: 'Booking changes, refunds, and cancellations',
          paragraphs: [
            'Because Flytrova is a comparison website and does not process ticket payments directly, we do not have access to your reservation number, boarding pass, or refund status.',
            'For date changes, baggage additions, cancellations, or refund requests, please contact the airline, hotel, car rental agency, or booking platform listed on your confirmation email.',
          ],
        },
        {
          heading: 'When to contact us',
          paragraphs: ['We typically reply within 1–2 business days for inquiries related to:'],
          bullets: [
            'Broken partner links or currency display feedback',
            'Travel guide corrections and destination suggestions',
            'Affiliate, media, and brand partnership inquiries',
            'Privacy requests or general site questions',
          ],
        },
      ],
      ar: [
        {
          heading: 'تغيير الحجز، الإلغاء، أو استرجاع المبلغ',
          paragraphs: [
            'حيت Flytrova موقع مقارنة فقط وما كيعالجش الدفع أو الحجز مباشرة، ما عندناش وصول لرقم الحجز ديالك أو تفاصيل الاسترجاع.',
            'إيلا بغيتي تبدّل التاريخ، تزيد الأمتعة، تلغي الحجز، أو تطلب استرجاع الفلوس، خاصك تواصل مباشرة مع شركة الطيران أو الفندق أو وكالة الحجز لي وصلاتك منها رسالة التأكيد.',
          ],
        },
        {
          heading: 'فاش تقدر تواصل معنا؟',
          paragraphs: ['كنجاوبو غالباً خلال يوم أو يومين ديال العمل فهاد الحالات:'],
          bullets: [
            'إبلاغ على شي رابط ما خدامش أو خطأ فعرض العملة/اللغة',
            'اقتراح مواضيع جديدة أو تصحيح معلومات فدلائل السفر',
            'طلبات الشراكة والتعاون مع شركات السفر والإعلام',
            'أسئلة الخصوصية أو أي استفسار عام على الموقع',
          ],
        },
      ],
    },
  },

  privacy: {
    id: 'privacy',
    schemaType: 'WebPage',
    navLabel: {
      en: 'Privacy policy',
      ar: 'سياسة الخصوصية',
      fr: 'Confidentialité',
      es: 'Privacidad',
      de: 'Datenschutz',
      fi: 'Tietosuoja',
    },
    title: {
      en: 'Privacy Policy',
      ar: 'سياسة الخصوصية',
      fr: 'Politique de confidentialité',
      es: 'Política de privacidad',
      de: 'Datenschutzerklärung',
      fi: 'Tietosuojakäytäntö',
    },
    seoTitle: {
      en: 'Privacy Policy – Flytrova',
      ar: 'سياسة الخصوصية – Flytrova',
      fr: 'Politique de confidentialité – Flytrova',
      es: 'Política de privacidad – Flytrova',
      de: 'Datenschutzerklärung – Flytrova',
      fi: 'Tietosuojakäytäntö – Flytrova',
    },
    seoDescription: {
      en: 'Read how Flytrova handles regional preferences, IP-based country detection, cookies, and third-party travel partner links.',
      ar: 'تعرّف على كيفاش كتتعامل Flytrova مع إعدادات اللغة والبلد، ملفات تعريف الارتباط، وروابط الشركاء الخارجيين.',
      fr: 'Consultez la politique de confidentialité de Flytrova concernant vos préférences régionales, les cookies et les liens partenaires.',
      es: 'Lee cómo Flytrova gestiona preferencias regionales, cookies y enlaces a socios de viaje.',
      de: 'Erfahre, wie Flytrova regionale Einstellungen, Cookies und Partnerlinks verarbeitet.',
      fi: 'Lue miten Flytrova käsittelee maa-asetuksia, evästeitä ja kumppanilinkkejä.',
    },
    lead: {
      en: 'Your privacy matters. Flytrova is designed to work without user accounts, passwords, or payment card storage.',
      ar: 'الخصوصية ديالك مهمة بزاف. Flytrova مصمّمة باش تخدم بلا ما تحتاج تفتح حساب أو تدخّل كلمة سر أو بيانات بطاقة بنكية.',
      fr: 'Votre vie privée compte. Flytrova fonctionne sans création de compte, mot de passe ni stockage de carte bancaire.',
      es: 'Tu privacidad importa. Flytrova funciona sin cuentas de usuario, contraseñas ni almacenamiento de tarjetas.',
      de: 'Deine Privatsphäre ist uns wichtig. Flytrova funktioniert ohne Benutzerkonto oder Zahlungsdatenspeicherung.',
      fi: 'Yksityisyytesi on meille tärkeää. Flytrova toimii ilman käyttäjätiliä tai maksukorttitietojen tallennusta.',
    },
    sections: {
      en: [
        {
          heading: '1. Information we do not collect',
          paragraphs: [
            'Flytrova does not require registration and does not collect or store your passport information, payment details, booking confirmations, or personal travel history on our servers.',
          ],
        },
        {
          heading: '2. Automatic country, language, and currency preferences',
          paragraphs: [
            'When you visit Flytrova without a country path in the URL, we read your browser’s language and timezone settings locally to suggest a relevant departure airport, language, and currency.',
            'We may also make a lightweight, non-blocking request to an IP geolocation endpoint (geojs.io) solely to determine your approximate country code. We do not store or sell your IP address. You can change your country, language, and currency at any time.',
          ],
        },
        {
          heading: '3. Third-party partner links and affiliate cookies',
          paragraphs: [
            'When you click through to a flight, hotel, car rental, tour, or eSIM provider, you leave Flytrova and visit that third-party website. Outbound links may include a standard affiliate partner identifier (such as Travelpayouts) so the partner can recognize the referral.',
            'Once on a partner site, that provider’s own privacy policy and cookie practices govern any data you enter or bookings you make.',
          ],
        },
        {
          heading: '4. Hosting logs & security',
          paragraphs: [
            'Our website is served over HTTPS via modern cloud hosting (Netlify). Standard technical access logs (such as request time, browser user-agent, and status code) may be processed by the hosting provider solely to maintain uptime, security, and performance.',
          ],
        },
        {
          heading: '5. Your rights and contact',
          paragraphs: [
            'If you have any questions about this Privacy Policy or want to request information regarding messages you have sent us, please reach out through our Contact page.',
          ],
        },
      ],
      ar: [
        {
          heading: '1. معلومات ما كنجمعوهاش',
          paragraphs: [
            'Flytrova ما كتطلب منك حتى تسجيل حساب، وما كتجمع أو تخزّن لا بيانات جواز السفر، لا البطاقة البنكية، ولا تفاصيل الحجوزات ديالك فالسيرفرات ديالنا.',
          ],
        },
        {
          heading: '2. اختيار اللغة والبلد والعملة أوتوماتيكياً',
          paragraphs: [
            'ملي كتدخل لـ Flytrova، الموقع كيقرا إعدادات اللغة والمنطقة الزمنية ديال المتصفح محلياً باش يقترح عليك أقرب مطار انطلاق ولغة وعملة مناسبة.',
            'ممكن أيضاً يدير طلب خفيف لخدمة تحديد البلد بالـ IP (geojs.io) فقط باش يعرف رمز الدولة التقريبي. ما كنخزنوش وما كنبيعوش عنوان الـ IP ديالك، وتقدر تبدّل البلد واللغة والعملة فأي وقت.',
          ],
        },
        {
          heading: '3. روابط الشركاء وملفات الـ Cookies',
          paragraphs: [
            'ملي كتكليكي على عرض طيران أو فندق أو سيارة أو جولة أو eSIM، كتنتاقل مباشرة لموقع الشريك الخارجي. هاد الروابط كتقدر تحتوي على معرّف إحالة (بحال Travelpayouts) باش يعرف الشريك مصدر الزيارة.',
            'بمجرد ما توصل لموقع الشريك، سياسة الخصوصية والـ cookies ديال داك الشريك هي لي كتطبق على الحجز ديالك.',
          ],
        },
        {
          heading: '4. الاستضافة والأمان',
          paragraphs: [
            'الموقع كيخدم عبر اتصال مشفر HTTPS على استضافة سحابية (Netlify)، واللي ممكن تعالج سجلات تقنية أساسية (بحال وقت الزيارة ونوع المتصفح) فقط للحفاظ على الأمان وجودة الأداء.',
          ],
        },
        {
          heading: '5. التواصل بخصوص الخصوصية',
          paragraphs: [
            'إيلا كان عندك أي سؤال حول هاد السياسة أو حول شي رسالة صيفطتيها لينا، تواصل معنا عبر صفحة اتصل بنا.',
          ],
        },
      ],
    },
  },

  terms: {
    id: 'terms',
    schemaType: 'WebPage',
    navLabel: {
      en: 'Terms of service',
      ar: 'شروط الاستخدام',
      fr: 'Conditions',
      es: 'Términos',
      de: 'AGB',
      fi: 'Käyttöehdot',
    },
    title: {
      en: 'Terms of Service',
      ar: 'شروط الاستخدام',
      fr: 'Conditions d’utilisation',
      es: 'Términos de servicio',
      de: 'Nutzungsbedingungen',
      fi: 'Käyttöehdot',
    },
    seoTitle: {
      en: 'Terms of Service – Flytrova',
      ar: 'شروط الاستخدام – Flytrova',
      fr: 'Conditions d’utilisation – Flytrova',
      es: 'Términos de servicio – Flytrova',
      de: 'Nutzungsbedingungen – Flytrova',
      fi: 'Käyttöehdot – Flytrova',
    },
    seoDescription: {
      en: 'Review the terms governing your use of the Flytrova travel comparison platform, partner redirects, and editorial content.',
      ar: 'اطّلع على شروط استخدام موقع Flytrova لمقارنة السفر والروابط الخارجية والمحتوى التحريري.',
      fr: 'Consultez les conditions d’utilisation de la plateforme Flytrova.',
      es: 'Revisa los términos de uso de la plataforma de comparación de viajes Flytrova.',
      de: 'Lies die Nutzungsbedingungen für die Reisevergleichsplattform Flytrova.',
      fi: 'Tutustu Flytrova-matkavertailupalvelun käyttöehtoihin.',
    },
    lead: {
      en: 'By using Flytrova, you agree to the following simple terms regarding travel comparison results, third-party bookings, and website content.',
      ar: 'باستخدامك لموقع Flytrova، كتوافق على هاد الشروط البسيطة المتعلقة بنتائج المقارنة، الحجوزات عند الشركاء، ومحتوى الموقع.',
      fr: 'En utilisant Flytrova, vous acceptez les présentes conditions relatives aux comparaisons et aux réservations auprès de partenaires tiers.',
      es: 'Al utilizar Flytrova, aceptas estos términos sobre comparaciones de viajes, reservas externas y contenido del sitio.',
      de: 'Durch die Nutzung von Flytrova stimmst du diesen Bedingungen zu Vergleichsergebnissen und Drittanbieterbuchungen zu.',
      fi: 'Käyttämällä Flytrovaa hyväksyt nämä ehdot hintavertailun, kolmannen osapuolen varausten ja sivuston sisällön osalta.',
    },
    sections: {
      en: [
        {
          heading: '1. Comparison service only',
          paragraphs: [
            'Flytrova provides travel search links, reference estimates, and editorial guides for informational purposes. We are not an airline, hotel, car rental company, travel agency, or insurer, and we are not a party to any booking contract you enter into with a third-party provider.',
          ],
        },
        {
          heading: '2. Prices and availability',
          paragraphs: [
            'Travel fares, hotel rates, exchange rates, baggage rules, and tour availability change frequently. Indicative prices shown on Flytrova are for planning inspiration only—the final price, taxes, and terms shown on the partner’s checkout page always govern.',
          ],
        },
        {
          heading: '3. Third-party responsibility',
          paragraphs: [
            'All bookings, payments, schedule changes, flight delays, cancellations, visa checks, and refunds are the sole responsibility of you and the chosen travel provider. Please review each partner’s booking conditions carefully before paying.',
          ],
        },
        {
          heading: '4. Acceptable use & intellectual property',
          paragraphs: [
            'The Flytrova brand name, design layout, icons, and original travel guides belong to Flytrova. You may browse and share links freely, but you may not scrape, mirror, or republish our content without permission.',
          ],
        },
        {
          heading: '5. Updates to these terms',
          paragraphs: [
            'We may update these terms as Flytrova grows. Continued use of the website constitutes acceptance of the latest version. Questions? Reach us anytime through our Contact page.',
          ],
        },
      ],
      ar: [
        {
          heading: '1. خدمة مقارنة ومعلومات فقط',
          paragraphs: [
            'Flytrova كتوفّر روابط بحث، أسعار تقريبية، ودلائل سفر لأغراض معلوماتية فقط. حنا ماشي شركة طيران ولا فندق ولا وكالة أسفار، وما كنكونوش طرف فالعقد ديال الحجز لي كديرو مع الشركة المزودة.',
          ],
        },
        {
          heading: '2. الأسعار والتوفر',
          paragraphs: [
            'أثمنة التذاكر والفنادق وأسعار الصرف وشروط الأمتعة كتبدّل باستمرار. الأثمنة لي كتبان فالموقع هي فقط تقريبية، والسعر النهائي والضرائب والشروط هي لي كتبان ليك فصفحة الدفع عند الشريك.',
          ],
        },
        {
          heading: '3. مسؤولية الشركاء الخارجيين',
          paragraphs: [
            'كاع الحجوزات، الأداءات، تغييرات المواعيد، التأخيرات، الإلغاءات، التأشيرات، واسترجاع الأموال هي مسؤولية مباشرة بينك وبين مزود الخدمة لي حجزتي عندو. ديما قرا شروط الحجز قبل ما تخلص.',
          ],
        },
        {
          heading: '4. الاستخدام السليم والملكية الفكرية',
          paragraphs: [
            'اسم Flytrova وتصميم الموقع والأيقونات ودلائل السفر الأصلية مملوكة للموقع. تقدر تصفح وتشارك الروابط بحرية، ولكن ما مسموحش بنسخ أو إعادة نشر المحتوى بلا إذن.',
          ],
        },
        {
          heading: '5. تحديث الشروط',
          paragraphs: [
            'ممكن نحدّثو هاد الشروط مع تطور الموقع، واستمرارك فاستخدامه كيعني موافقتك على آخر نسخة. لأي سؤال تواصل معنا عبر صفحة اتصل بنا.',
          ],
        },
      ],
    },
  },

  'affiliate-disclosure': {
    id: 'affiliate-disclosure',
    schemaType: 'WebPage',
    navLabel: {
      en: 'Affiliate disclosure',
      ar: 'إفصاح الشراكات',
      fr: 'Divulgation d’affiliation',
      es: 'Aviso de afiliación',
      de: 'Partner-Hinweis',
      fi: 'Kumppanuusilmoitus',
    },
    title: {
      en: 'Affiliate Disclosure',
      ar: 'إفصاح الشراكات والعمولات',
      fr: 'Divulgation d’affiliation',
      es: 'Aviso de afiliación',
      de: 'Affiliate-Hinweis',
      fi: 'Kumppanuus- ja mainosilmoitus',
    },
    seoTitle: {
      en: 'Affiliate Disclosure – Flytrova',
      ar: 'إفصاح الشراكات – Flytrova',
      fr: 'Divulgation d’affiliation – Flytrova',
      es: 'Aviso de afiliación – Flytrova',
      de: 'Affiliate-Hinweis – Flytrova',
      fi: 'Kumppanuusilmoitus – Flytrova',
    },
    seoDescription: {
      en: 'Full transparency on how Flytrova stays free through affiliate partnerships with travel booking brands at no extra cost to travelers.',
      ar: 'شفافية كاملة حول كيفاش كتبقى Flytrova مجانية عبر شراكات التسويق بالعمولة مع شركات السفر بلا أي زيادة فالسعر عليك.',
      fr: 'Transparence totale sur le financement gratuit de Flytrova via des partenariats d’affiliation sans surcoût pour vous.',
      es: 'Transparencia total sobre cómo Flytrova sigue siendo gratis mediante enlaces de afiliados sin coste adicional.',
      de: 'Volle Transparenz darüber, wie Flytrova durch Affiliate-Partnerschaften kostenlos bleibt.',
      fi: 'Avoin selvitys siitä, miten Flytrova pysyy maksuttomana kumppanuuslinkkien avulla ilman lisäkuluja matkailijalle.',
    },
    lead: {
      en: 'Transparency first: Flytrova is free to use because we may earn a small commission when you book through partner links—at zero extra cost to you.',
      ar: 'الشفافية أولاً: استخدام Flytrova مجاني بالكامل حيت كنربحو عمولة صغيرة إيلا حجزتي عبر روابط الشركاء، بلا ما يزيد عليك حتى سنتيم فالسعر.',
      fr: 'Transparence totale : Flytrova est gratuit car nous pouvons percevoir une commission lorsque vous réservez via nos liens partenaires, sans frais supplémentaires.',
      es: 'Transparencia primero: Flytrova es gratis porque podemos recibir una pequeña comisión al reservar mediante enlaces de socios, sin coste extra.',
      de: 'Transparenz zuerst: Flytrova ist kostenlos, da wir bei Buchungen über Partnerlinks eine Provision erhalten können – ohne Mehrkosten für dich.',
      fi: 'Avoimuus ensin: Flytrova on maksuton, koska voimme saada pienen komission kumppanilinkkien kautta tehdyistä varauksista ilman lisäkustannuksia sinulle.',
    },
    sections: {
      en: [
        {
          heading: 'How affiliate links work',
          paragraphs: [
            'Flytrova participates in affiliate marketing programs in the travel industry, including the Travelpayouts partner network. Some outbound links on our search results, extras directory, and travel guides contain tracking identifiers.',
            'If you click one of those links and complete a qualifying booking or purchase (such as a flight ticket, hotel stay, car rental, airport transfer, tour, luggage storage, flight compensation claim, or eSIM plan), the partner may pay Flytrova a referral commission.',
          ],
        },
        {
          heading: 'Does this increase the price you pay?',
          paragraphs: [
            'No. The price you see on the partner’s website is the same whether you visit them directly or click through from Flytrova. Commissions are paid out of the partner’s marketing budget, never added to your bill.',
          ],
        },
        {
          heading: 'Editorial independence',
          paragraphs: [
            'We partner with recognized global travel providers—including Aviasales, Kiwi.com, AirHelp, Compensair, Klook, KKday, Localrent.com, GetRentacar.com, QEEQ, EconomyBookings, AutoEurope, BikesBooking, Kiwitaxi, Welcome Pickups, GetTransfer, intui.travel, Tiqets, Go City, WeGoTrip, Radical Storage, GigSky, Yesim, Saily, Airalo, and Drimsim—so travelers can compare multiple options side by side. Affiliate relationships never prevent us from highlighting practical booking tips, hidden fee warnings, or comparing alternatives honestly.',
          ],
        },
        {
          heading: 'Questions about our partnerships',
          paragraphs: [
            'If you have any questions regarding our affiliate disclosures or partner listings, please reach out through our Contact page.',
          ],
        },
      ],
      ar: [
        {
          heading: 'كيفاش كتخدم روابط الشراكة؟',
          paragraphs: [
            'Flytrova كتشارك فبرامج التسويق بالعمولة فمجال السفر، بما فيها شبكة الشركاء Travelpayouts. بعض الروابط لي كتخرج لنتائج البحث أو قسم الخدمات الإضافية أو دلائل السفر كتكون فيها معرّفات إحالة خاصة.',
            'إيلا كليكيتي على شي رابط وكملتي حجز مؤهل (بحال تذكرة طيران، فندق، سيارة، نقل مطار، جولة، حفظ أمتعة، تعويض تأخر الرحلة، أو باقة eSIM)، ممكن يعطينا الشريك عمولة إحالة.',
          ],
        },
        {
          heading: 'واش هاد الشي كيزيد فالسعر عليك؟',
          paragraphs: [
            'لا أبداً. السعر لي كتشوف فموقع الشريك هو نفسه سواء دخلتي مباشرة ولا عن طريق Flytrova. العمولة كتخلصها الشركة من ميزانية الإشهار ديالها وما كتزادش فالفاتورة ديالك.',
          ],
        },
        {
          heading: 'استقلالية المحتوى',
          paragraphs: [
            'كنشتاغلو مع شركات سفر عالمية معروفة (بحال Aviasales, Kiwi.com, AirHelp, Compensair, Klook, KKday, Localrent.com, GetRentacar.com, QEEQ, EconomyBookings, AutoEurope, BikesBooking, Kiwitaxi, Welcome Pickups, GetTransfer, intui.travel, Tiqets, Go City, WeGoTrip, Radical Storage, GigSky, Yesim, Saily, Airalo, Drimsim) باش نعطيوك خيارات متعددة وتقارن بحرية. الشراكات ما كتمنعناش نشاركو نصائح واقعية وتحذيرات من الرسوم الإضافية.',
          ],
        },
        {
          heading: 'للاستفسار',
          paragraphs: [
            'إيلا كان عندك أي سؤال حول إفصاح الشراكات، تواصل معنا عبر صفحة اتصل بنا.',
          ],
        },
      ],
    },
  },
};
