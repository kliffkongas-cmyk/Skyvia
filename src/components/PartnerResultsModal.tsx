import React from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { LangCode, UI_COPY } from '../data/travelData';
import { formatAmountInCurrency } from '../data/regionalData';
import {
  PartnerKey,
  buildPartnerSearchUrl,
  isTravelpayoutsConfigured,
} from '../utils/travelpayouts';
import { SearchPayload } from './SearchDesk';

interface PartnerResultsModalProps {
  payload: SearchPayload | null;
  language: LangCode;
  languageId: string;
  currencyCode: string;
  onClose: () => void;
}

const PARTNER_OFFERS: Record<
  SearchPayload['service'],
  Array<{ key: PartnerKey; partner: string; detail: string; eur: number; unit?: string }>
> = {
  flights: [
    { key: 'aviasales', partner: 'Aviasales · Airline Direct', detail: 'Non-stop & budget carriers · Zero markup', eur: 48 },
    { key: 'kiwi', partner: 'Kiwi.com', detail: 'Multi-airline routing · Lowest fare', eur: 41 },
    { key: 'airhelp', partner: 'AirHelp', detail: 'Flight delay & cancellation claims', eur: 0, unit: 'Claim' },
    { key: 'compensair', partner: 'Compensair', detail: 'Check EU261 compensation eligibility', eur: 0, unit: 'Claim' },
  ],
  hotels: [
    { key: 'klook', partner: 'Klook Stays', detail: 'Hotels, resorts & city-center rooms', eur: 79, unit: '/ night' },
    { key: 'kkday', partner: 'KKday Stays', detail: 'Boutique stays & bundled hotel passes', eur: 72, unit: '/ night' },
    { key: 'kiwitaxi', partner: 'Kiwitaxi', detail: 'Add airport transfer straight to your stay', eur: 28 },
    { key: 'radicalstorage', partner: 'Radical Storage', detail: 'Drop luggage before check-in or late checkout', eur: 6, unit: '/ bag' },
  ],
  cars: [
    { key: 'localrent', partner: 'Localrent.com', detail: 'Local suppliers · Low deposit', eur: 26, unit: '/ day' },
    { key: 'getrentacar', partner: 'GetRentacar.com', detail: 'Verified owners & airport pickup', eur: 24, unit: '/ day' },
    { key: 'qeeq', partner: 'QEEQ', detail: 'Price-drop protection · Global fleets', eur: 29, unit: '/ day' },
    { key: 'economybookings', partner: 'EconomyBookings', detail: 'Value rates · 150+ countries', eur: 31, unit: '/ day' },
    { key: 'autoeurope', partner: 'AutoEurope', detail: 'EU & UK rental comparison', eur: 33, unit: '/ day' },
    { key: 'bikesbooking', partner: 'BikesBooking.com', detail: 'Scooters, motorcycles & city bikes', eur: 14, unit: '/ day' },
    { key: 'kiwitaxi', partner: 'Kiwitaxi', detail: 'Private airport transfer · Fixed price', eur: 28 },
    { key: 'welcomepickups', partner: 'Welcome Pickups', detail: 'English-speaking driver · Flight tracking', eur: 34 },
    { key: 'gettransfer', partner: 'GetTransfer.com', detail: 'Compare driver bids before booking', eur: 25 },
    { key: 'intuitravel', partner: 'intui.travel', detail: 'Door-to-door resort & airport rides', eur: 27 },
  ],
  tours: [
    { key: 'klook', partner: 'Klook', detail: 'Attractions, passes & day trips', eur: 29 },
    { key: 'tiqets', partner: 'Tiqets', detail: 'Museum & landmark instant mobile tickets', eur: 26 },
    { key: 'gocity', partner: 'Go City', detail: 'Multi-attraction sightseeing pass', eur: 69 },
    { key: 'wegotrip', partner: 'WeGoTrip', detail: 'Self-guided audio tours & tickets', eur: 14 },
    { key: 'kkday', partner: 'KKday', detail: 'Local experiences, dining & day tours', eur: 32 },
  ],
  esim: [
    { key: 'gigsky', partner: 'GigSky', detail: 'Land, cruise, inflight & global coverage', eur: 15 },
    { key: 'yesim', partner: 'Yesim', detail: 'Global & regional data · Instant QR', eur: 11 },
    { key: 'saily', partner: 'Saily', detail: 'Travel data plans · Easy activation', eur: 10 },
    { key: 'airalo', partner: 'Airalo', detail: '130+ countries · Prepaid travel eSIM', eur: 12 },
    { key: 'drimsim', partner: 'Drimsim', detail: 'Pay-as-you-go universal SIM & eSIM', eur: 10 },
  ],
};

export const PartnerResultsModal: React.FC<PartnerResultsModalProps> = ({
  payload,
  language,
  languageId,
  currencyCode,
  onClose,
}) => {
  if (!payload) return null;
  const t = UI_COPY[language];
  const isAr = language === 'ar';
  const offers = PARTNER_OFFERS[payload.service];
  const connected = isTravelpayoutsConfigured();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05203C]/65 backdrop-blur-[2px] p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        dir={isAr ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs font-medium text-[#0062E3]">{t.partnerTitle}</div>
            <h2 className="font-display text-lg font-bold text-[#05203C] mt-0.5 truncate">
              {payload.title}
            </h2>
            <p className="font-mono-num text-xs text-slate-500 mt-0.5">{payload.subtitle}</p>
            {payload.filters && payload.filters.length > 0 && (
              <p className="text-xs text-[#0062E3] mt-1">{payload.filters.join(' · ')}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {offers.map((offer) => {
            const partnerUrl = buildPartnerSearchUrl(
              offer.key,
              payload,
              currencyCode,
              languageId
            );
            return (
              <div
                key={offer.key}
                className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#05203C]">{offer.partner}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{offer.detail}</div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono-num text-base font-bold text-[#05203C] whitespace-nowrap">
                    {offer.eur > 0
                      ? `${formatAmountInCurrency(offer.eur, currencyCode)}${offer.unit ? ` ${offer.unit}` : ''}`
                      : offer.unit || ''}
                  </span>
                  <a
                    href={partnerUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    onClick={onClose}
                    className="px-3 py-1.5 rounded-lg bg-[#05203C] hover:bg-[#0062E3] text-white text-xs font-semibold inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                  >
                    <span>{t.continuePartner}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
          {connected
            ? isAr
              ? 'روابط الشركاء مرتبطة بحساب Travelpayouts ديالك وتتحول مباشرة لنتائج البحث الحية.'
              : 'Partner links are connected to your Travelpayouts account and open live search results.'
            : t.partnerNote}
        </div>
      </div>
    </div>
  );
};
