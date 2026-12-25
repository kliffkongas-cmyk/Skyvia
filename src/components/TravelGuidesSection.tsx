import React, { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen, X } from 'lucide-react';
import { LangCode } from '../data/travelData';
import { BLOG_GUIDES, BlogGuide } from '../data/guidesData';
import { withTravelpayoutsMarker } from '../utils/travelpayouts';

interface TravelGuidesSectionProps {
  language: LangCode;
}

const COPY: Record<LangCode, { title: string; sub: string; minRead: string; readGuide: string; recommended: string; close: string }> = {
  en: {
    title: 'Travel guides & field notes',
    sub: 'Original, practical articles written to help travelers compare routes, save on fees, and plan with confidence.',
    minRead: 'min read',
    readGuide: 'Read guide',
    recommended: 'Recommended tools for this guide',
    close: 'Close',
  },
  ar: {
    title: 'مقالات وأدلة السفر',
    sub: 'مقالات أصلية وعملية باش تقارن الرحلات، توفر المصاريف، وتخطط سفرك بثقة.',
    minRead: 'دقائق',
    readGuide: 'اقرأ المقال',
    recommended: 'أدوات وشركاء مقترحين لهاد الدليل',
    close: 'إغلاق',
  },
  fr: {
    title: 'Guides et conseils de voyage',
    sub: 'Des articles pratiques pour comparer les vols, éviter les frais et préparer chaque étape.',
    minRead: 'min de lecture',
    readGuide: 'Lire le guide',
    recommended: 'Partenaires recommandés',
    close: 'Fermer',
  },
  es: {
    title: 'Guías prácticas de viaje',
    sub: 'Artículos originales para comparar tarifas, evitar cargos extra y organizar mejor tu viaje.',
    minRead: 'min de lectura',
    readGuide: 'Leer guía',
    recommended: 'Socios recomendados',
    close: 'Cerrar',
  },
  de: {
    title: 'Reiseguides & Praxistipps',
    sub: 'Klare Artikel, um Flüge zu vergleichen, Gebühren zu sparen und entspannt zu reisen.',
    minRead: 'Min. Lesezeit',
    readGuide: 'Guide lesen',
    recommended: 'Empfohlene Anbieter',
    close: 'Schließen',
  },
  fi: {
    title: 'Matkaoppaat ja vinkit',
    sub: 'Käytännön artikkeleita lentojen vertailuun, kulujen säästämiseen ja matkan suunnitteluun.',
    minRead: 'min lukuaika',
    readGuide: 'Lue opas',
    recommended: 'Suositellut kumppanit',
    close: 'Sulje',
  },
};

export const TravelGuidesSection: React.FC<TravelGuidesSectionProps> = ({ language }) => {
  const [activeGuide, setActiveGuide] = useState<BlogGuide | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const t = COPY[language];
  const isAr = language === 'ar';

  useEffect(() => {
    if (!activeGuide) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveGuide(null);
    };
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, [activeGuide]);

  const activeSections = activeGuide
    ? language === 'ar'
      ? activeGuide.sections.ar
      : activeGuide.sections.en
    : [];

  return (
    <section id="guides" className="max-w-6xl mx-auto px-5 sm:px-6 pb-16 space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#05203C]">
          {t.title}
        </h2>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">{t.sub}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {BLOG_GUIDES.map((guide) => (
          <article
            key={guide.id}
            className="group rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col hover:border-[#0062E3]/45 transition-colors"
          >
            <button
              type="button"
              onClick={() => setActiveGuide(guide)}
              className="text-start flex-1 flex flex-col cursor-pointer"
            >
              <div className="relative h-44 w-full bg-[#05203C] overflow-hidden">
                {!failedImages[guide.id] ? (
                  <img
                    src={guide.image}
                    alt={guide.title[language]}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [guide.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-white/30" />
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="text-xs text-slate-500 flex items-center gap-2">
                    <span>{guide.category[language]}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {guide.readMin} {t.minRead}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.date[language]}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#05203C] leading-snug group-hover:text-[#0062E3] transition-colors">
                    {guide.title[language]}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {guide.excerpt[language]}
                  </p>
                </div>

                <div className="pt-2 text-xs font-semibold text-[#0062E3] inline-flex items-center gap-1">
                  <span>{t.readGuide}</span>
                  <ArrowUpRight className={`w-3.5 h-3.5 ${isAr ? '-scale-x-100' : ''}`} />
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>

      {/* Full Readable Article Modal */}
      {activeGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05203C]/65 backdrop-blur-[2px] p-4"
          onClick={() => setActiveGuide(null)}
          role="dialog"
          aria-modal="true"
        >
          <article
            dir={isAr ? 'rtl' : 'ltr'}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88vh] rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="relative h-48 bg-[#05203C] shrink-0">
              {!failedImages[activeGuide.id] && (
                <img
                  src={activeGuide.image}
                  alt={activeGuide.title[language]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#05203C]/85 via-[#05203C]/30 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                aria-label={t.close}
                className="absolute top-4 end-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#05203C] flex items-center justify-center cursor-pointer shadow-sm"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <div className="text-xs text-slate-200 flex items-center gap-2">
                  <span>{activeGuide.category[language]}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {activeGuide.readMin} {t.minRead}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeGuide.date[language]}</span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white mt-1 leading-snug">
                  {activeGuide.title[language]}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-7 overflow-y-auto space-y-6">
              {activeSections.map((sec) => (
                <div key={sec.heading} className="space-y-2.5">
                  <h3 className="font-display text-lg font-bold text-[#05203C]">
                    {sec.heading}
                  </h3>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              ))}

              <div className="pt-5 border-t border-slate-200 space-y-3">
                <div className="text-xs font-semibold text-slate-500">{t.recommended}</div>
                <div className="flex flex-wrap gap-2.5">
                  {activeGuide.partners.map((partner) => (
                    <a
                      key={partner.label}
                      href={withTravelpayoutsMarker(partner.url)}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="px-4 py-2 rounded-lg bg-[#05203C] hover:bg-[#0062E3] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <span>{partner.label}</span>
                      <span className="text-white/60 font-normal">· {partner.note}</span>
                      <ArrowUpRight className={`w-3.5 h-3.5 ${isAr ? '-scale-x-100' : ''}`} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
};
