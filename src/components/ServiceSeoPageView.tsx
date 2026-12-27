import React, { useState } from 'react';
import {
  ArrowUpRight,
  CarFront,
  ChevronDown,
  Compass,
  Hotel,
  Plane,
  PlaneLanding,
  Smartphone,
} from 'lucide-react';
import { LangCode } from '../data/travelData';
import {
  SEO_SERVICE_PAGES,
  SEO_SERVICE_PAGE_IDS,
  SEO_SERVICE_UI_COPY,
  SeoServicePageId,
  getServicePartnerUrl,
} from '../data/seoPagesData';

interface ServiceSeoPageViewProps {
  pageId: SeoServicePageId;
  language: LangCode;
  countryCode: string;
  onNavigateService: (id: SeoServicePageId) => void;
  onBackHome: () => void;
}

const SERVICE_ICONS: Record<SeoServicePageId, React.ElementType> = {
  'cheap-flights': Plane,
  'cheap-hotels': Hotel,
  'car-rental': CarFront,
  'airport-transfers': PlaneLanding,
  'tours-activities': Compass,
  'travel-esim': Smartphone,
};

export function ServiceSeoPageView({
  pageId,
  language,
  countryCode,
  onNavigateService,
  onBackHome,
}: ServiceSeoPageViewProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const page = SEO_SERVICE_PAGES[pageId];
  const ui = SEO_SERVICE_UI_COPY[language];

  return (
    <div className="bg-white">
      {/* Breadcrumb + Sibling Service Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-slate-200 bg-slate-50"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <ol className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
            <li>
              <a
                href={`/${countryCode}`}
                onClick={(e) => {
                  e.preventDefault();
                  onBackHome();
                }}
                className="hover:text-[#0062E3] transition-colors font-medium"
              >
                {ui.breadcrumbHome}
              </a>
            </li>
            <li aria-hidden="true" className="text-slate-400">
              /
            </li>
            <li className="font-semibold text-[#05203C]">{page.navLabel[language]}</li>
          </ol>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {SEO_SERVICE_PAGE_IDS.map((id) => {
              const Icon = SERVICE_ICONS[id];
              const active = id === pageId;
              return (
                <a
                  key={id}
                  href={`/${id}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateService(id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#05203C] text-white'
                      : 'text-slate-600 hover:bg-slate-200/70 hover:text-[#05203C]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{SEO_SERVICE_PAGES[id].navLabel[language]}</span>
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-12 space-y-14">
        {/* Intro Heading (primary H1 for SEO) */}
        <section className="max-w-3xl space-y-3">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#05203C] leading-tight">
            {page.h1[language]}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">{page.lead[language]}</p>
        </section>

        {/* Direct Partner Comparison Cards */}
        <section className="space-y-5">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-[#05203C] tracking-[-0.02em]">
              {page.partnersHeading[language]}
            </h2>
            <p className="text-sm text-slate-500">{ui.disclosureNote}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {page.partners.map((partner) => (
              <a
                key={partner.key}
                href={getServicePartnerUrl(partner)}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="group rounded-xl border border-slate-200 hover:border-[#0062E3] bg-white p-5 flex flex-col justify-between gap-4 transition-colors shadow-2xs"
              >
                <div className="space-y-1.5">
                  <div className="font-display text-lg font-bold text-[#05203C] group-hover:text-[#0062E3] transition-colors">
                    {partner.name}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-snug">
                    {partner.tag[language]}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0062E3]">
                  <span>{ui.openPartner}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Editorial Money-Saving Tips */}
        <section className="space-y-5">
          <h2 className="font-display text-2xl font-bold text-[#05203C] tracking-[-0.02em]">
            {page.tipsHeading[language]}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {page.tips.map((tip) => (
              <article
                key={tip.title.en}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 space-y-2"
              >
                <h3 className="font-display text-base sm:text-lg font-bold text-[#05203C]">
                  {tip.title[language]}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {tip.body[language]}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Service-Specific FAQ Accordion */}
        <section className="space-y-5">
          <h2 className="font-display text-2xl font-bold text-[#05203C] tracking-[-0.02em]">
            {ui.faqHeading}
          </h2>

          <div className="divide-y divide-slate-200 border-y border-slate-200 max-w-3xl">
            {page.faqs.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q.en}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-start text-sm sm:text-[15px] font-semibold text-[#05203C] hover:text-[#0062E3] transition-colors cursor-pointer"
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
        </section>

        {/* Internal Linking Hub across all other services */}
        <section className="pt-8 border-t border-slate-200 space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-[#05203C]">
              {ui.browseServices}
            </h2>
            <p className="text-sm text-slate-600">{ui.browseServicesSub}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {SEO_SERVICE_PAGE_IDS.map((id) => {
              const Icon = SERVICE_ICONS[id];
              const active = id === pageId;
              return (
                <a
                  key={id}
                  href={`/${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateService(id);
                  }}
                  className={`rounded-xl border px-4 py-3.5 flex flex-col gap-2 transition-colors ${
                    active
                      ? 'border-[#05203C] bg-[#05203C] text-white'
                      : 'border-slate-200 bg-white text-[#05203C] hover:border-[#0062E3] hover:text-[#0062E3]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-bold leading-snug">
                    {SEO_SERVICE_PAGES[id].navLabel[language]}
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
