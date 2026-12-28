import React, { useEffect, useRef, useState } from 'react';
import {
  BedDouble,
  CarFront,
  ChevronDown,
  Compass,
  Globe,
  Plane,
  Smartphone,
} from 'lucide-react';
import {
  DESTINATIONS,
  FAQ_ITEMS,
  HERO_IMAGE,
  SERVICES_OVERVIEW,
  ServiceTab,
  UI_COPY,
} from './data/travelData';
import {
  WORLD_COUNTRIES,
  formatAmountInCurrency,
  getWorldCountry,
  getWorldLanguage,
} from './data/regionalData';
import { FlytrovaLogo } from './components/FlytrovaLogo';
import { FlytrovaSplash } from './components/FlytrovaSplash';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { RegionalSettingsModal } from './components/RegionalSettingsModal';
import { SearchDesk, SearchPayload } from './components/SearchDesk';
import { PartnerResultsModal } from './components/PartnerResultsModal';
import { TravelExtrasSection } from './components/TravelExtrasSection';
import { TravelGuidesSection } from './components/TravelGuidesSection';
import {
  detectCountryViaIp,
  getCountryFromBrowser,
  getCountryFromPath,
  getCountryProfile,
  syncUrlCountryPath,
} from './utils/countryRouting';
import { getDriveScriptUrl } from './utils/travelpayouts';
import {
  updateSeoForLegalPage,
  updateSeoForRoute,
  updateSeoForServicePage,
} from './utils/seoManager';
import { LegalPageView } from './components/LegalPageView';
import {
  LEGAL_PAGES,
  LEGAL_PAGE_IDS,
  LegalPageId,
  getLegalPageFromPath,
} from './data/legalPagesData';
import { ServiceSeoPageView } from './components/ServiceSeoPageView';
import {
  SEO_SERVICE_PAGES,
  SEO_SERVICE_PAGE_IDS,
  SEO_SERVICE_UI_COPY,
  SeoServicePageId,
  getSeoServicePageFromPath,
} from './data/seoPagesData';

export default function App() {
  const initialCountryCode =
    getCountryFromPath(window.location.pathname) ?? getCountryFromBrowser();
  const initialWorldCountry = getWorldCountry(initialCountryCode);
  const initialProfile = getCountryProfile(initialCountryCode);

  const [countryCode, setCountryCode] = useState<string>(initialCountryCode);
  const [languageId, setLanguageId] = useState<string>(
    () => initialWorldCountry?.defaultLangId ?? (initialProfile.lang === 'ar' ? 'ar' : initialProfile.lang === 'en' ? 'en-GB' : initialProfile.lang)
  );
  const [currencyCode, setCurrencyCode] = useState<string>(
    () => initialWorldCountry?.defaultCurrency ?? initialProfile.currency
  );
  const [hasClickedLang, setHasClickedLang] = useState(false);
  const [regionalOpen, setRegionalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ServiceTab>('flights');
  const [origin, setOrigin] = useState<string>(
    () => initialWorldCountry?.defaultAirport ?? initialProfile.defaultOrigin
  );
  const [originTouched, setOriginTouched] = useState(false);
  const originTouchedRef = useRef(false);
  originTouchedRef.current = originTouched;

  const [destination, setDestination] = useState('Paris (PAR)');
  const [searchResult, setSearchResult] = useState<SearchPayload | null>(null);
  const [bannerImgFailed, setBannerImgFailed] = useState(false);
  const [failedDestIds, setFailedDestIds] = useState<Record<string, boolean>>({});
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});
  const [sitesExpanded, setSitesExpanded] = useState(false);
  const [openFooterGroup, setOpenFooterGroup] = useState<string | null>(null);
  const [manualChoice, setManualChoice] = useState<boolean>(() => {
    return (
      getCountryFromPath(window.location.pathname) !== null ||
      getLegalPageFromPath(window.location.pathname) !== null ||
      getSeoServicePageFromPath(window.location.pathname) !== null
    );
  });
  const [activeLegalPage, setActiveLegalPage] = useState<LegalPageId | null>(() => {
    return getLegalPageFromPath(window.location.pathname);
  });
  const [activeServicePage, setActiveServicePage] = useState<SeoServicePageId | null>(() => {
    return getSeoServicePageFromPath(window.location.pathname);
  });

  const countryProfile = getCountryProfile(countryCode);
  const activeWorldCountry = getWorldCountry(countryCode);
  const countryDisplayName = activeWorldCountry?.name ?? countryProfile.name;
  const activeWorldLang = getWorldLanguage(languageId);
  const language = activeWorldLang.uiLang;
  const dir = activeWorldLang.dir;
  const t = UI_COPY[language];

  useEffect(() => {
    document.documentElement.lang = activeWorldLang.id;
    document.documentElement.dir = dir;
    if (activeLegalPage) {
      updateSeoForLegalPage({
        pageId: activeLegalPage,
        language,
        languageId,
      });
    } else if (activeServicePage) {
      updateSeoForServicePage({
        pageId: activeServicePage,
        language,
        languageId,
      });
    } else {
      updateSeoForRoute({
        language,
        languageId,
        countryCode,
        countryName: countryDisplayName,
      });
    }
  }, [
    activeLegalPage,
    activeServicePage,
    activeWorldLang.id,
    dir,
    language,
    languageId,
    countryCode,
    countryDisplayName,
  ]);

  useEffect(() => {
    if (activeServicePage) {
      setActiveTab(SEO_SERVICE_PAGES[activeServicePage].searchTab);
    }
  }, [activeServicePage]);

  useEffect(() => {
    if (activeLegalPage || activeServicePage) return;
    syncUrlCountryPath(countryCode, 'replace');
  }, [activeLegalPage, activeServicePage, countryCode]);

  // Inject Travelpayouts Drive script only when configured via VITE_TRAVELPAYOUTS_DRIVE_SCRIPT_URL
  useEffect(() => {
    const driveUrl = getDriveScriptUrl();
    if (!driveUrl || !driveUrl.startsWith('https://')) return;
    if (document.querySelector(`script[data-tp-drive="true"]`)) return;
    const script = document.createElement('script');
    script.src = driveUrl;
    script.async = true;
    script.dataset.tpDrive = 'true';
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (manualChoice) return;

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 2500);

    detectCountryViaIp(controller.signal).then((ipCode) => {
      window.clearTimeout(timer);
      if (controller.signal.aborted || !ipCode) return;
      const worldMatch = getWorldCountry(ipCode);
      const profile = getCountryProfile(ipCode);
      setCountryCode(ipCode);
      setLanguageId(
        worldMatch?.defaultLangId ?? (profile.lang === 'ar' ? 'ar' : profile.lang === 'en' ? 'en-GB' : profile.lang)
      );
      setCurrencyCode(worldMatch?.defaultCurrency ?? profile.currency);
      setOrigin((prev) =>
        originTouchedRef.current ? prev : worldMatch?.defaultAirport ?? profile.defaultOrigin
      );
      syncUrlCountryPath(ipCode, 'replace');
    });

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [manualChoice]);

  useEffect(() => {
    const handlePopState = () => {
      const legalMatch = getLegalPageFromPath(window.location.pathname);
      if (legalMatch) {
        setActiveServicePage(null);
        setActiveLegalPage(legalMatch);
        setManualChoice(true);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const serviceMatch = getSeoServicePageFromPath(window.location.pathname);
      if (serviceMatch) {
        setActiveLegalPage(null);
        setActiveServicePage(serviceMatch);
        setActiveTab(SEO_SERVICE_PAGES[serviceMatch].searchTab);
        setManualChoice(true);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      setActiveLegalPage(null);
      setActiveServicePage(null);
      const pathCode = getCountryFromPath(window.location.pathname);
      if (!pathCode) return;
      const worldMatch = getWorldCountry(pathCode);
      const profile = getCountryProfile(pathCode);
      setManualChoice(true);
      setCountryCode(pathCode);
      setLanguageId(
        worldMatch?.defaultLangId ?? (profile.lang === 'ar' ? 'ar' : profile.lang === 'en' ? 'en-GB' : profile.lang)
      );
      setCurrencyCode(worldMatch?.defaultCurrency ?? profile.currency);
      setOrigin((prev) =>
        originTouchedRef.current ? prev : worldMatch?.defaultAirport ?? profile.defaultOrigin
      );
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectCountry = (nextCountry: string) => {
    const worldMatch = getWorldCountry(nextCountry);
    const nextProfile = getCountryProfile(nextCountry);
    setManualChoice(true);
    setCountryCode(nextProfile.code);
    setLanguageId(
      worldMatch?.defaultLangId ?? (nextProfile.lang === 'ar' ? 'ar' : nextProfile.lang === 'en' ? 'en-GB' : nextProfile.lang)
    );
    setCurrencyCode(worldMatch?.defaultCurrency ?? nextProfile.currency);
    if (!originTouchedRef.current) {
      setOrigin(worldMatch?.defaultAirport ?? nextProfile.defaultOrigin);
    }
    syncUrlCountryPath(nextProfile.code, 'push');
  };

  const handleSaveRegionalSettings = (settings: {
    languageId: string;
    countryCode: string;
    currencyCode: string;
  }) => {
    const worldMatch = getWorldCountry(settings.countryCode);
    const nextProfile = getCountryProfile(settings.countryCode);
    const countryChanged = settings.countryCode !== countryCode;

    setManualChoice(true);
    setLanguageId(settings.languageId);
    setCountryCode(nextProfile.code);
    setCurrencyCode(settings.currencyCode);
    if (countryChanged && !originTouchedRef.current) {
      setOrigin(worldMatch?.defaultAirport ?? nextProfile.defaultOrigin);
    }
    if (!activeLegalPage && !activeServicePage) {
      syncUrlCountryPath(nextProfile.code, 'push');
    }
  };

  const openLegalPage = (pageId: LegalPageId) => {
    setActiveServicePage(null);
    setActiveLegalPage(pageId);
    setManualChoice(true);
    try {
      window.history.pushState({ legalPage: pageId }, '', `/${pageId}`);
    } catch {
      // Ignore History API restrictions in sandboxed iframes
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openServicePage = (pageId: SeoServicePageId) => {
    setActiveLegalPage(null);
    setActiveServicePage(pageId);
    setActiveTab(SEO_SERVICE_PAGES[pageId].searchTab);
    setManualChoice(true);
    try {
      window.history.pushState({ servicePage: pageId }, '', `/${pageId}`);
    } catch {
      // Ignore History API restrictions in sandboxed iframes
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = (scrollTargetId?: string, tab?: ServiceTab) => {
    const wasSubPage = activeLegalPage !== null || activeServicePage !== null;
    if (tab) setActiveTab(tab);
    setActiveLegalPage(null);
    setActiveServicePage(null);
    syncUrlCountryPath(countryProfile.code, wasSubPage ? 'push' : 'replace');

    const doScroll = () => {
      if (scrollTargetId) {
        const el = document.getElementById(scrollTargetId);
        if (el) {
          el.scrollIntoView({
            behavior: 'smooth',
            block: scrollTargetId === 'search-desk' ? 'center' : 'start',
          });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    if (wasSubPage) {
      window.setTimeout(doScroll, 60);
    } else {
      doScroll();
    }
  };

  const jumpToService = (tab: ServiceTab) => {
    navigateHome('search-desk', tab);
  };

  const scrollToSection = (id: string) => {
    navigateHome(id);
  };

  const handleSelectDestination = (destCity: string, destCode: string) => {
    setDestination(`${destCity} (${destCode})`);
    setActiveTab('flights');
    const el = document.getElementById('search-desk');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const midFaqIndex = Math.ceil(FAQ_ITEMS.length / 2);
  const leftFaqs = FAQ_ITEMS.slice(0, midFaqIndex);
  const rightFaqs = FAQ_ITEMS.slice(midFaqIndex);

  return (
    <div dir={dir} className="min-h-screen flex flex-col bg-white text-[#05203C]">
      <FlytrovaSplash language={language} />
      {/* Unified Midnight Navy Header & Search Canopy */}
      <div className="bg-[#05203C] text-white">
        <header className="border-b border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-8">
            <a
              href={`/${countryProfile.code}`}
              onClick={(e) => {
                e.preventDefault();
                navigateHome();
              }}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] rounded-lg"
            >
              <FlytrovaLogo inverted />
            </a>

            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-200">
              <button
                type="button"
                onClick={() => scrollToSection('destinations')}
                className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.navDestinations}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('partners')}
                className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.navPartners}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('faq')}
                className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.navFaq}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('guides')}
                className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.navGuides}
              </button>
            </nav>

            <LanguageSwitcher
              variant="dark"
              languageId={languageId}
              countryCode={countryCode}
              currencyCode={currencyCode}
              hasInteracted={hasClickedLang}
              onFirstInteract={() => setHasClickedLang(true)}
              onOpenModal={() => setRegionalOpen(true)}
            />
          </div>
        </header>

        {!activeLegalPage && (
          <section className="max-w-6xl mx-auto px-5 sm:px-6 pt-6 pb-10 sm:pb-12">
            <SearchDesk
              activeTab={activeTab}
              language={language}
              originValue={origin}
              destinationPrefill={destination}
              onChangeTab={setActiveTab}
              onOriginChange={(value) => {
                setOriginTouched(true);
                setOrigin(value);
              }}
              onDestinationChange={setDestination}
              onSearch={setSearchResult}
            />
          </section>
        )}
      </div>

      {/* Main White Body Canvas */}
      {activeLegalPage ? (
        <main className="flex-1 bg-white">
          <LegalPageView
            pageId={activeLegalPage}
            language={language}
            dir={dir}
            countryCode={countryProfile.code}
            onNavigateLegal={openLegalPage}
            onBackHome={() => navigateHome()}
          />
        </main>
      ) : activeServicePage ? (
        <main className="flex-1 bg-white">
          <ServiceSeoPageView
            pageId={activeServicePage}
            language={language}
            countryCode={countryProfile.code}
            onNavigateService={openServicePage}
            onBackHome={() => navigateHome()}
          />
        </main>
      ) : (
        <main id="top" className="flex-1 bg-white">
        {/* 4 Dark Navy Quick-Action Service Tiles (matches reference rhythm) */}
        <section className="max-w-6xl mx-auto px-5 sm:px-6 pt-10 pb-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              type="button"
              onClick={() => jumpToService('hotels')}
              className="group rounded-xl bg-[#05203C] hover:bg-[#0B2E52] text-white px-5 py-5 text-start flex flex-col justify-between gap-4 transition-colors cursor-pointer min-h-[96px]"
            >
              <BedDouble className="w-5 h-5 text-[#7DD3FC]" strokeWidth={1.9} />
              <span className="font-display text-sm sm:text-base font-bold leading-tight">
                {t.tabHotels}
              </span>
            </button>

            <button
              type="button"
              onClick={() => jumpToService('cars')}
              className="group rounded-xl bg-[#05203C] hover:bg-[#0B2E52] text-white px-5 py-5 text-start flex flex-col justify-between gap-4 transition-colors cursor-pointer min-h-[96px]"
            >
              <CarFront className="w-5 h-5 text-[#7DD3FC]" strokeWidth={1.9} />
              <span className="font-display text-sm sm:text-base font-bold leading-tight">
                {t.tabCars}
              </span>
            </button>

            <button
              type="button"
              onClick={() => jumpToService('tours')}
              className="group rounded-xl bg-[#05203C] hover:bg-[#0B2E52] text-white px-5 py-5 text-start flex flex-col justify-between gap-4 transition-colors cursor-pointer min-h-[96px]"
            >
              <Compass className="w-5 h-5 text-[#7DD3FC]" strokeWidth={1.9} />
              <span className="font-display text-sm sm:text-base font-bold leading-tight">
                {t.tabTours}
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('destinations')}
              className="group rounded-xl bg-[#05203C] hover:bg-[#0B2E52] text-white px-5 py-5 text-start flex flex-col justify-between gap-4 transition-colors cursor-pointer min-h-[96px]"
            >
              <Globe className="w-5 h-5 text-[#7DD3FC]" strokeWidth={1.9} />
              <span className="font-display text-sm sm:text-base font-bold leading-tight">
                {t.tileExplore}
              </span>
            </button>
          </div>
        </section>

        {/* Wide Editorial Feature Banner */}
        <section className="max-w-6xl mx-auto px-5 sm:px-6 pb-14">
          <div className="relative rounded-2xl overflow-hidden bg-[#05203C] min-h-[280px] sm:min-h-[340px] flex items-center">
            {!bannerImgFailed ? (
              <img
                src={HERO_IMAGE}
                alt="Airplane wing gliding above sunlit clouds and coastline"
                referrerPolicy="no-referrer"
                onError={() => setBannerImgFailed(true)}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#05203C] via-[#0C4A6E] to-[#0062E3]" />
            )}

            <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-[#05203C]/90 via-[#05203C]/58 to-[#05203C]/18" />

            <div className="relative z-10 w-full px-6 sm:px-12 py-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="max-w-md space-y-4">
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-[-0.025em] leading-[1.1] [text-wrap:balance]">
                  {t.bannerTitle}
                </h2>
                <p className="text-sm sm:text-[15px] text-slate-100/90 leading-relaxed">
                  {t.bannerSub}
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => jumpToService('esim')}
                    className="px-5 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-[#05203C] text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {t.bannerCta}
                  </button>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="hidden md:flex items-center gap-4 shrink-0"
              >
                <span className="w-16 h-16 rounded-full bg-[#BAE6FD]/95 text-[#05203C] flex items-center justify-center shadow-lg">
                  <Plane className="w-7 h-7" strokeWidth={1.8} />
                </span>
                <span className="w-16 h-16 rounded-full bg-[#BAE6FD]/95 text-[#05203C] flex items-center justify-center shadow-lg">
                  <BedDouble className="w-7 h-7" strokeWidth={1.8} />
                </span>
                <span className="w-16 h-16 rounded-full bg-[#BAE6FD]/95 text-[#05203C] flex items-center justify-center shadow-lg">
                  <Smartphone className="w-7 h-7" strokeWidth={1.8} />
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Routes Grid (compact editorial showcase using all 5 destination photos) */}
        <section id="destinations" className="max-w-6xl mx-auto px-5 sm:px-6 pb-16 space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#05203C]">
              {t.destinationsTitle}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{t.destinationsSub}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DESTINATIONS.map((dest) => (
              <button
                key={dest.id}
                type="button"
                onClick={() => handleSelectDestination(dest.city[language], dest.code)}
                className="group rounded-xl overflow-hidden border border-slate-200 bg-white text-start hover:border-[#0062E3]/50 transition-colors cursor-pointer flex flex-col"
              >
                <div className="relative h-36 bg-[#05203C] overflow-hidden">
                  {!failedDestIds[dest.id] && (
                    <img
                      src={dest.image}
                      alt={dest.city[language]}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedDestIds((prev) => ({ ...prev, [dest.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                      <span className="truncate">{dest.country[language]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">{dest.code}</span>
                    </div>
                    <div className="font-display text-base font-bold text-[#05203C] mt-0.5 truncate">
                      {dest.city[language]}
                    </div>
                  </div>
                  <div className="text-xs text-slate-500 flex items-baseline justify-between gap-2 pt-1 border-t border-slate-100">
                    <span>{t.fromLabel}</span>
                    <span className="font-mono-num text-sm font-bold text-[#0062E3]">
                      {formatAmountInCurrency(dest.fromPriceEur, currencyCode)}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        <TravelExtrasSection language={language} />

        <TravelGuidesSection language={language} />

        {/* Crawlable Service Hub Strip (internal SEO links to all 6 dedicated service landing pages) */}
        <section className="max-w-6xl mx-auto px-5 sm:px-6 pb-12 space-y-5">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#05203C]">
              {SEO_SERVICE_UI_COPY[language].browseServices}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {SEO_SERVICE_UI_COPY[language].browseServicesSub}
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {SEO_SERVICE_PAGE_IDS.map((id) => (
              <a
                key={id}
                href={`/${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  openServicePage(id);
                }}
                className="rounded-xl border border-slate-200 hover:border-[#0062E3] bg-slate-50/70 hover:bg-[#EFF6FF] px-4 py-3.5 text-sm font-bold text-[#05203C] hover:text-[#0062E3] transition-colors"
              >
                {SEO_SERVICE_PAGES[id].navLabel[language]}
              </a>
            ))}
          </div>
        </section>

        {/* Two-Column FAQ Accordion (matches Skyscanner reference layout) */}
        <section id="faq" className="max-w-6xl mx-auto px-5 sm:px-6 pb-12 space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#05203C]">
            {t.faqTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            {[leftFaqs, rightFaqs].map((column, colIdx) => (
              <div key={colIdx} className="divide-y divide-slate-200 border-b border-slate-200">
                {column.map((item) => {
                  const isOpen = !!openFaqIds[item.id];
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleFaq(item.id)}
                        className="w-full py-4 flex items-center justify-between gap-4 text-start text-sm font-semibold text-[#05203C] hover:text-[#0062E3] transition-colors cursor-pointer"
                      >
                        <span>{item.q[language]}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-[#0062E3]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-4 text-sm text-slate-600 leading-relaxed pe-6">
                          {item.a[language]}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </section>

        {/* Expandable International Sites Directory */}
        <section
          id="international-sites"
          className="max-w-6xl mx-auto px-5 sm:px-6 pb-16"
        >
          <div className="border-b border-slate-200">
            <button
              type="button"
              aria-expanded={sitesExpanded}
              onClick={() => setSitesExpanded((prev) => !prev)}
              className="w-full py-5 flex items-center justify-between gap-4 text-start font-display text-lg font-bold text-[#05203C] hover:text-[#0062E3] transition-colors cursor-pointer"
            >
              <span>{t.internationalTitle}</span>
              <ChevronDown
                className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                  sitesExpanded ? 'rotate-180 text-[#0062E3]' : ''
                }`}
              />
            </button>

            {sitesExpanded && (
              <div className="pb-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-2.5">
                {WORLD_COUNTRIES.map((site) => {
                  const isActive = site.code === countryProfile.code;
                  return (
                    <button
                      key={site.code}
                      type="button"
                      onClick={() => handleSelectCountry(site.code)}
                      className={`py-1 text-start text-sm flex items-center gap-2 cursor-pointer transition-colors ${
                        isActive
                          ? 'text-[#0062E3] font-semibold'
                          : 'text-slate-600 hover:text-[#05203C]'
                      }`}
                    >
                      <span className="font-mono-num text-[11px] text-slate-400">
                        /{site.code}
                      </span>
                      <span className="truncate">{site.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>
      )}

      {/* Deep Midnight Navy Footer */}
      <footer id="partners" className="bg-[#05203C] text-slate-200 pt-12 pb-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
            {/* Active Region / Language Selector Chip */}
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  if (!hasClickedLang) setHasClickedLang(true);
                  setRegionalOpen(true);
                }}
                className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-[#16324F] hover:bg-[#1E4166] text-xs font-semibold text-white inline-flex items-center justify-between gap-3 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>
                  {countryDisplayName} · {activeWorldLang.label.split(' ')[0]} · {currencyCode}
                </span>
                <span className="font-mono-num text-[#93C5FD]">/{countryProfile.code}</span>
              </button>
              <FlytrovaLogo inverted size="sm" />
            </div>

            {/* Crawlable SEO Service Links */}
            <ul className="space-y-2.5 text-sm">
              {SEO_SERVICE_PAGE_IDS.map((id) => (
                <li key={id}>
                  <a
                    href={`/${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      openServicePage(id);
                    }}
                    className={`transition-colors ${
                      activeServicePage === id
                        ? 'text-white font-semibold underline underline-offset-4'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    {SEO_SERVICE_PAGES[id].navLabel[language]}
                  </a>
                </li>
              ))}
            </ul>

            {/* Policies, About, Contact & Support */}
            <ul className="space-y-2.5 text-sm">
              {LEGAL_PAGE_IDS.map((id) => (
                <li key={id}>
                  <a
                    href={`/${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      openLegalPage(id);
                    }}
                    className={`transition-colors ${
                      activeLegalPage === id
                        ? 'text-white font-semibold underline underline-offset-4'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    {LEGAL_PAGES[id].navLabel[language]}
                  </a>
                </li>
              ))}
            </ul>

            {/* Compact Expandable Footer Groups */}
            <div className="space-y-2 text-sm">
              {[
                {
                  key: 'explore',
                  label: t.footerExplore,
                  items: DESTINATIONS.map((d) => `${d.city[language]} (${d.code})`),
                },
                {
                  key: 'partners',
                  label: t.footerPartners,
                  items: SERVICES_OVERVIEW.map((s) => s.partners),
                },
              ].map((group) => {
                const open = openFooterGroup === group.key;
                return (
                  <div key={group.key} className="border-b border-white/10 pb-2">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() =>
                        setOpenFooterGroup((prev) => (prev === group.key ? null : group.key))
                      }
                      className="w-full py-1.5 flex items-center justify-between gap-2 text-start font-semibold text-white hover:text-[#93C5FD] transition-colors cursor-pointer"
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <ul className="pt-1.5 pb-1 space-y-1 text-xs text-slate-300">
                        {group.items.map((text) => (
                          <li key={text}>{text}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 text-center space-y-1.5 text-xs text-slate-400">
            <p className="max-w-2xl mx-auto">
              {t.footerDisclosure}{' '}
              <a
                href="/affiliate-disclosure"
                onClick={(e) => {
                  e.preventDefault();
                  openLegalPage('affiliate-disclosure');
                }}
                className="underline underline-offset-2 text-slate-300 hover:text-white transition-colors"
              >
                {LEGAL_PAGES['affiliate-disclosure'].navLabel[language]}
              </a>
            </p>
            <p>© Flytrova 2026</p>
          </div>
        </div>
      </footer>

      <PartnerResultsModal
        payload={searchResult}
        language={language}
        languageId={languageId}
        currencyCode={currencyCode}
        onClose={() => setSearchResult(null)}
      />

      <RegionalSettingsModal
        open={regionalOpen}
        languageId={languageId}
        countryCode={countryCode}
        currencyCode={currencyCode}
        onClose={() => setRegionalOpen(false)}
        onSave={handleSaveRegionalSettings}
      />
    </div>
  );
}
