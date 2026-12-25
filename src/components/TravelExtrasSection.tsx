import React from 'react';
import { ArrowUpRight, Briefcase, CarTaxiFront, ShieldCheck, TicketCheck } from 'lucide-react';
import { LangCode } from '../data/travelData';
import { withTravelpayoutsMarker } from '../utils/travelpayouts';

interface TravelExtrasSectionProps {
  language: LangCode;
}

const SECTION_COPY: Record<LangCode, { title: string; sub: string }> = {
  en: {
    title: 'Travel essentials beyond the ticket',
    sub: 'Direct links to airport transfers, flight delay claims, travel insurance, trains, and luggage storage.',
  },
  ar: {
    title: 'خدمات سفر إضافية مهمة',
    sub: 'روابط مباشرة لنقل المطار، تعويض تأخير الرحلات، تأمين السفر، القطارات، وتخزين الأمتعة.',
  },
  fr: {
    title: 'Services complémentaires de voyage',
    sub: 'Transferts aéroport, indemnisation retard de vol, assurance voyage, trains et consigne bagages.',
  },
  es: {
    title: 'Servicios adicionales de viaje',
    sub: 'Traslados al aeropuerto, reclamación por retraso, seguro de viaje, trenes y consigna de equipaje.',
  },
  de: {
    title: 'Wichtige Extras für deine Reise',
    sub: 'Flughafentransfers, Flugentschädigung, Reiseversicherung, Züge und Gepäckaufbewahrung.',
  },
  fi: {
    title: 'Matkan lisäpalvelut samassa paikassa',
    sub: 'Lentokenttäkuljetukset, lennon viivästyskorvaukset, matkavakuutukset, junat ja matkatavarasäilytys.',
  },
};

const EXTRAS: Array<{
  id: string;
  Icon: React.FC<{ className?: string }>;
  title: Record<LangCode, string>;
  desc: Record<LangCode, string>;
  links: Array<{ label: string; url: string }>;
}> = [
  {
    id: 'transfers',
    Icon: CarTaxiFront,
    title: {
      en: 'Airport transfers',
      ar: 'نقل من وإلى المطار',
      fr: 'Transferts aéroport',
      es: 'Traslados aeropuerto',
      de: 'Flughafentransfer',
      fi: 'Lentokenttäkuljetus',
    },
    desc: {
      en: 'Pre-booked private drivers with flight tracking and fixed arrival pricing.',
      ar: 'سائق خاص بسعر ثابت مع تتبع توقيت وصول الطائرة.',
      fr: 'Chauffeur privé réservé à l’avance avec prix fixe à l’arrivée.',
      es: 'Conductor privado reservado con precio fijo al aterrizar.',
      de: 'Private Fahrer zum Festpreis mit Flugverfolgung.',
      fi: 'Ennakkoon varattu kuljettaja kiinteällä hinnalla.',
    },
    links: [
      { label: 'Kiwitaxi', url: 'https://kiwitaxi.com/' },
      { label: 'Welcome Pickups', url: 'https://www.welcomepickups.com/' },
      { label: 'GetTransfer', url: 'https://gettransfer.com/' },
    ],
  },
  {
    id: 'compensation',
    Icon: TicketCheck,
    title: {
      en: 'Delayed flight claims',
      ar: 'تعويض تأخير الرحلات',
      fr: 'Vol retardé ou annulé',
      es: 'Reclamación de vuelos',
      de: 'Flugentschädigung',
      fi: 'Viivästyskorvaus',
    },
    desc: {
      en: 'Check eligibility for compensation on delayed, cancelled, or overbooked flights.',
      ar: 'تأكد واش عندك حق فتعويض إلى تأخرات أو تلغات لك الرحلة ديالك.',
      fr: 'Vérifiez votre droit à indemnisation en cas de retard ou d’annulation.',
      es: 'Comprueba si puedes reclamar por vuelos retrasados o cancelados.',
      de: 'Prüfe deinen Anspruch bei verspäteten oder gestrichenen Flügen.',
      fi: 'Tarkista korvausoikeus viivästyneistä tai peruutetuista lennoista.',
    },
    links: [
      { label: 'AirHelp', url: 'https://www.airhelp.com/' },
      { label: 'Compensair', url: 'https://www.compensair.com/' },
    ],
  },
  {
    id: 'insurance',
    Icon: ShieldCheck,
    title: {
      en: 'Travel insurance',
      ar: 'تأمين السفر الدولي',
      fr: 'Assurance voyage',
      es: 'Seguro de viaje',
      de: 'Reiseversicherung',
      fi: 'Matkavakuutus',
    },
    desc: {
      en: 'Compare international medical, cancellation, and visitor coverage policies.',
      ar: 'قارن تغطيات العلاج، الإلغاء، والتأمين الدولي للزوار قبل السفر.',
      fr: 'Comparez les couvertures médicales et annulation pour vos voyages.',
      es: 'Compara cobertura médica internacional y cancelación.',
      de: 'Vergleiche Auslandskranken- und Reiserücktrittsversicherungen.',
      fi: 'Vertaile kansainvälisiä matka- ja peruutusturvia.',
    },
    links: [
      { label: 'VisitorsCoverage', url: 'https://www.visitorscoverage.com/' },
      { label: 'Insubuy', url: 'https://www.insubuy.com/' },
    ],
  },
  {
    id: 'luggage-rail',
    Icon: Briefcase,
    title: {
      en: 'Trains, buses & luggage',
      ar: 'القطارات وتخزين الأمتعة',
      fr: 'Trains, bus & bagages',
      es: 'Trenes y equipaje',
      de: 'Züge & Gepäck',
      fi: 'Junat ja säilytys',
    },
    desc: {
      en: 'Drop your bags near stations or landmarks and compare regional rail passes.',
      ar: 'خلّي حقائبك فبلاصة آمنة وسط المدينة أو حجز تذاكر القطار والباص.',
      fr: 'Déposez vos bagages en ville et comparez trains et bus régionaux.',
      es: 'Guarda tu equipaje en puntos céntricos y compara trenes y autobuses.',
      de: 'Gepäck sicher abgeben und regionale Zug- & Busverbindungen vergleichen.',
      fi: 'Säilytä matkatavarat keskustassa ja vertaile juna- sekä bussireittejä.',
    },
    links: [
      { label: 'Radical Storage', url: 'https://radicalstorage.com/' },
      { label: 'Omio', url: 'https://www.omio.com/' },
      { label: '12Go', url: 'https://12go.asia/' },
    ],
  },
];

export const TravelExtrasSection: React.FC<TravelExtrasSectionProps> = ({ language }) => {
  const copy = SECTION_COPY[language];
  const isAr = language === 'ar';

  return (
    <section id="extras" className="max-w-6xl mx-auto px-5 sm:px-6 pb-16 space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#05203C]">
          {copy.title}
        </h2>
        <p className="text-sm text-slate-600 mt-1">{copy.sub}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {EXTRAS.map(({ id, Icon, title, desc, links }) => (
          <article
            key={id}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <Icon className="w-5 h-5 text-[#0062E3]" />
              <h3 className="font-display text-base font-bold text-[#05203C]">
                {title[language]}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">{desc[language]}</p>
            </div>

            <div className="pt-3 border-t border-slate-200/80 flex flex-wrap gap-x-3 gap-y-1.5">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={withTravelpayoutsMarker(link.url)}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#05203C] hover:text-[#0062E3] transition-colors whitespace-nowrap"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className={`w-3 h-3 shrink-0 ${isAr ? '-scale-x-100' : ''}`}
                  />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
