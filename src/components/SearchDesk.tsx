import React, { useState } from 'react';
import {
  ArrowLeftRight,
  BedDouble,
  CarFront,
  Compass,
  Plane,
  Smartphone,
} from 'lucide-react';
import { LangCode, ServiceTab, UI_COPY } from '../data/travelData';

export interface SearchPayload {
  service: ServiceTab;
  title: string;
  subtitle: string;
  tripType?: 'round' | 'oneway';
  filters?: string[];
  origin?: string;
  destination?: string;
  departDate?: string;
  returnDate?: string;
  travelers?: string;
}

interface SearchDeskProps {
  activeTab: ServiceTab;
  language: LangCode;
  originValue: string;
  destinationPrefill: string;
  onChangeTab: (tab: ServiceTab) => void;
  onOriginChange: (value: string) => void;
  onDestinationChange: (value: string) => void;
  onSearch: (payload: SearchPayload) => void;
}

export const SearchDesk: React.FC<SearchDeskProps> = ({
  activeTab,
  language,
  originValue,
  destinationPrefill,
  onChangeTab,
  onOriginChange,
  onDestinationChange,
  onSearch,
}) => {
  const t = UI_COPY[language];
  const isAr = language === 'ar';

  const [tripType, setTripType] = useState<'round' | 'oneway'>('round');
  const [departDate, setDepartDate] = useState('2026-04-14');
  const [returnDate, setReturnDate] = useState('2026-04-21');
  const [travelers, setTravelers] = useState('1 Adult, Economy');
  const [esimPack, setEsimPack] = useState('5 GB · 30 days');
  const [nearbyFrom, setNearbyFrom] = useState(false);
  const [nearbyTo, setNearbyTo] = useState(false);
  const [directOnly, setDirectOnly] = useState(false);

  const tabs: Array<{ id: ServiceTab; label: string; Icon: React.FC<{ className?: string }> }> = [
    { id: 'flights', label: t.tabFlights, Icon: Plane },
    { id: 'hotels', label: t.tabHotels, Icon: BedDouble },
    { id: 'cars', label: t.tabCars, Icon: CarFront },
    { id: 'tours', label: t.tabTours, Icon: Compass },
    { id: 'esim', label: t.tabEsim, Icon: Smartphone },
  ];

  const handleSwap = () => {
    const prevOrigin = originValue;
    onOriginChange(destinationPrefill);
    onDestinationChange(prevOrigin);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'flights') {
      const filters: string[] = [];
      if (directOnly) filters.push(t.directFlights);
      if (nearbyFrom) filters.push(`${t.from}: ${t.nearbyAirports}`);
      if (nearbyTo) filters.push(`${t.to}: ${t.nearbyAirports}`);

      onSearch({
        service: 'flights',
        title: `${originValue || 'Helsinki (HEL)'} → ${destinationPrefill || 'Paris (PAR)'}`,
        subtitle:
          tripType === 'round'
            ? `${departDate} – ${returnDate} · ${travelers}`
            : `${departDate} · ${travelers}`,
        tripType,
        filters,
        origin: originValue || 'Helsinki (HEL)',
        destination: destinationPrefill || 'Paris (PAR)',
        departDate,
        returnDate: tripType === 'round' ? returnDate : undefined,
        travelers,
      });
    } else if (activeTab === 'hotels') {
      onSearch({
        service: 'hotels',
        title: destinationPrefill || 'Paris',
        subtitle: `${departDate} – ${returnDate} · ${travelers}`,
        destination: destinationPrefill || 'Paris',
        departDate,
        returnDate,
        travelers,
      });
    } else if (activeTab === 'cars') {
      onSearch({
        service: 'cars',
        title: destinationPrefill || 'Marrakech Airport',
        subtitle: `${departDate} – ${returnDate}`,
        destination: destinationPrefill || 'Marrakech Airport',
        departDate,
        returnDate,
      });
    } else if (activeTab === 'tours') {
      onSearch({
        service: 'tours',
        title: destinationPrefill || 'Istanbul',
        subtitle: departDate,
        destination: destinationPrefill || 'Istanbul',
        departDate,
      });
    } else {
      onSearch({
        service: 'esim',
        title: destinationPrefill || 'Europe (39 countries)',
        subtitle: esimPack,
        destination: destinationPrefill || 'Europe',
      });
    }
  };

  const fieldLabel = 'block text-[11px] font-semibold text-slate-600 mb-0.5 truncate';
  const fieldInput =
    'w-full bg-transparent text-sm font-medium text-[#05203C] placeholder:text-slate-400 focus-visible:outline-none truncate';

  return (
    <div id="search-desk" className="space-y-6">
      {/* Service Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {tabs.map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChangeTab(id)}
              className={`h-9 px-4 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0062E3] text-white'
                  : 'bg-[#0B2E52] text-slate-100 border border-white/15 hover:bg-[#123B66]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Headline */}
      <div className="max-w-3xl">
        <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-[-0.025em] leading-[1.12] [text-wrap:balance]">
          {t.heroHeadline}
        </h1>
      </div>

      {/* Joined Horizontal Search Bar */}
      <form onSubmit={handleSubmit} className="space-y-3">
        {activeTab === 'flights' && (
          <div className="flex items-center gap-2">
            <select
              aria-label="Trip type"
              value={tripType}
              onChange={(e) => setTripType(e.target.value as 'round' | 'oneway')}
              className="h-9 px-3 rounded-lg border border-white/25 bg-[#05203C] text-white text-xs sm:text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] cursor-pointer"
            >
              <option value="round">{t.roundTrip}</option>
              <option value="oneway">{t.oneWay}</option>
            </select>
          </div>
        )}

        <div className="flex flex-col lg:flex-row items-stretch gap-2">
          {/* Joined White Segments */}
          {activeTab === 'flights' && (
            <div className="flex-1 bg-white rounded-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.25fr_1.25fr_0.9fr_0.9fr_1.15fr] divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-slate-200 overflow-visible shadow-[0_12px_32px_-16px_rgba(0,0,0,0.45)]">
              <div className="relative px-4 py-3 flex flex-col justify-center">
                <label htmlFor="flight-from" className={fieldLabel}>
                  {t.from}
                </label>
                <input
                  id="flight-from"
                  type="text"
                  value={originValue}
                  onChange={(e) => onOriginChange(e.target.value)}
                  placeholder="Helsinki (HEL)"
                  className={fieldInput}
                />
                {/* Overlapping circular swap button on desktop/tablet seam */}
                <button
                  type="button"
                  onClick={handleSwap}
                  aria-label="Swap origin and destination"
                  className={`hidden sm:flex absolute top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full border border-slate-300 bg-white text-[#05203C] hover:border-[#0062E3] hover:text-[#0062E3] items-center justify-center shadow-sm transition-colors cursor-pointer ${
                    isAr ? '-left-4' : '-right-4'
                  }`}
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="px-4 sm:ps-6 py-3 flex flex-col justify-center">
                <label htmlFor="flight-to" className={fieldLabel}>
                  {t.to}
                </label>
                <input
                  id="flight-to"
                  type="text"
                  value={destinationPrefill}
                  onChange={(e) => onDestinationChange(e.target.value)}
                  placeholder="Country, city or airport"
                  className={fieldInput}
                />
              </div>

              <div className="px-4 py-3 flex flex-col justify-center">
                <label htmlFor="flight-depart" className={fieldLabel}>
                  {t.depart}
                </label>
                <input
                  id="flight-depart"
                  type="date"
                  value={departDate}
                  onChange={(e) => setDepartDate(e.target.value)}
                  className={`${fieldInput} font-mono-num text-xs`}
                />
              </div>

              <div
                className={`px-4 py-3 flex flex-col justify-center ${
                  tripType === 'oneway' ? 'opacity-45' : ''
                }`}
              >
                <label htmlFor="flight-return" className={fieldLabel}>
                  {t.ret}
                </label>
                <input
                  id="flight-return"
                  type="date"
                  disabled={tripType === 'oneway'}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className={`${fieldInput} font-mono-num text-xs disabled:cursor-not-allowed`}
                />
              </div>

              <div className="px-4 py-3 flex flex-col justify-center sm:col-span-2 lg:col-span-1">
                <label htmlFor="flight-travelers" className={fieldLabel}>
                  {t.travelersClass}
                </label>
                <select
                  id="flight-travelers"
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                  className={`${fieldInput} cursor-pointer`}
                >
                  <option>1 Adult, Economy</option>
                  <option>2 Adults, Economy</option>
                  <option>2 Adults, 1 Child</option>
                  <option>1 Adult, Business</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === 'hotels' && (
            <div className="flex-1 bg-white rounded-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.1fr] divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-slate-200 overflow-hidden">
              <div className="px-4 py-3 flex flex-col justify-center">
                <label htmlFor="hotel-dest" className={fieldLabel}>
                  {t.destination}
                </label>
                <input
                  id="hotel-dest"
                  type="text"
                  value={destinationPrefill}
                  onChange={(e) => onDestinationChange(e.target.value)}
                  className={fieldInput}
                />
              </div>
              <div className="px-4 py-3 flex flex-col justify-center">
                <label htmlFor="hotel-in" className={fieldLabel}>
                  {t.checkIn}
                </label>
                <input
                  id="hotel-in"
                  type="date"
                  value={departDate}
                  onChange={(e) => setDepartDate(e.target.value)}
                  className={`${fieldInput} font-mono-num text-xs`}
                />
              </div>
              <div className="px-4 py-3 flex flex-col justify-center">
                <label htmlFor="hotel-out" className={fieldLabel}>
                  {t.checkOut}
                </label>
                <input
                  id="hotel-out"
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className={`${fieldInput} font-mono-num text-xs`}
                />
              </div>
              <div className="px-4 py-3 flex flex-col justify-center">
                <label htmlFor="hotel-guests" className={fieldLabel}>
                  {t.guests}
                </label>
                <select
                  id="hotel-guests"
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                  className={`${fieldInput} cursor-pointer`}
                >
                  <option>1 Adult, Economy</option>
                  <option>2 Guests · 1 Room</option>
                  <option>4 Guests · 2 Rooms</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === 'cars' && (
            <div className="flex-1 bg-white rounded-xl grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr] divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-slate-200 overflow-hidden">
              <div className="px-4 py-3 flex flex-col justify-center">
                <label htmlFor="car-pick" className={fieldLabel}>
                  {t.pickup}
                </label>
                <input
                  id="car-pick"
                  type="text"
                  value={destinationPrefill}
                  onChange={(e) => onDestinationChange(e.target.value)}
                  className={fieldInput}
                />
              </div>
              <div className="px-4 py-3 flex flex-col justify-center">
                <label htmlFor="car-in" className={fieldLabel}>
                  {t.pickupDate}
                </label>
                <input
                  id="car-in"
                  type="date"
                  value={departDate}
                  onChange={(e) => setDepartDate(e.target.value)}
                  className={`${fieldInput} font-mono-num text-xs`}
                />
              </div>
              <div className="px-4 py-3 flex flex-col justify-center">
                <label htmlFor="car-out" className={fieldLabel}>
                  {t.dropoffDate}
                </label>
                <input
                  id="car-out"
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className={`${fieldInput} font-mono-num text-xs`}
                />
              </div>
            </div>
          )}

          {activeTab === 'tours' && (
            <div className="flex-1 bg-white rounded-xl grid grid-cols-1 sm:grid-cols-[2fr_1fr] divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-slate-200 overflow-hidden">
              <div className="px-4 py-3 flex flex-col justify-center">
                <label htmlFor="tour-city" className={fieldLabel}>
                  {t.tourCity}
                </label>
                <input
                  id="tour-city"
                  type="text"
                  value={destinationPrefill}
                  onChange={(e) => onDestinationChange(e.target.value)}
                  className={fieldInput}
                />
              </div>
              <div className="px-4 py-3 flex flex-col justify-center">
                <label htmlFor="tour-date" className={fieldLabel}>
                  {t.tourDate}
                </label>
                <input
                  id="tour-date"
                  type="date"
                  value={departDate}
                  onChange={(e) => setDepartDate(e.target.value)}
                  className={`${fieldInput} font-mono-num text-xs`}
                />
              </div>
            </div>
          )}

          {activeTab === 'esim' && (
            <div className="flex-1 bg-white rounded-xl grid grid-cols-1 sm:grid-cols-[1.6fr_1fr] divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-slate-200 overflow-hidden">
              <div className="px-4 py-3 flex flex-col justify-center">
                <label htmlFor="esim-region" className={fieldLabel}>
                  {t.esimRegion}
                </label>
                <input
                  id="esim-region"
                  type="text"
                  value={destinationPrefill}
                  onChange={(e) => onDestinationChange(e.target.value)}
                  className={fieldInput}
                />
              </div>
              <div className="px-4 py-3 flex flex-col justify-center">
                <label htmlFor="esim-pack" className={fieldLabel}>
                  {t.esimPlan}
                </label>
                <select
                  id="esim-pack"
                  value={esimPack}
                  onChange={(e) => setEsimPack(e.target.value)}
                  className={`${fieldInput} cursor-pointer`}
                >
                  <option>1 GB · 7 days</option>
                  <option>3 GB · 15 days</option>
                  <option>5 GB · 30 days</option>
                  <option>10 GB · 30 days</option>
                  <option>20 GB · 30 days</option>
                </select>
              </div>
            </div>
          )}

          {/* Cobalt Primary Search Button */}
          <button
            type="submit"
            className="h-14 lg:h-auto lg:min-w-[112px] px-6 rounded-xl bg-[#0062E3] hover:bg-[#0052BF] text-white text-sm sm:text-base font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {t.searchAction}
          </button>
        </div>

        {/* Clean Checkboxes Under Flight Bar */}
        {activeTab === 'flights' && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs sm:text-sm text-slate-200">
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={nearbyFrom}
                onChange={(e) => setNearbyFrom(e.target.checked)}
                className="w-4 h-4 rounded accent-[#0062E3] cursor-pointer"
              />
              <span>{t.nearbyAirportsFrom}</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={nearbyTo}
                onChange={(e) => setNearbyTo(e.target.checked)}
                className="w-4 h-4 rounded accent-[#0062E3] cursor-pointer"
              />
              <span>{t.nearbyAirportsTo}</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={directOnly}
                onChange={(e) => setDirectOnly(e.target.checked)}
                className="w-4 h-4 rounded accent-[#0062E3] cursor-pointer"
              />
              <span>{t.directFlights}</span>
            </label>
          </div>
        )}
      </form>
    </div>
  );
};
