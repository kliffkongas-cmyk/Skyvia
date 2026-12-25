import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Mail } from 'lucide-react';
import { LangCode } from '../data/travelData';
import {
  CONTACT_EMAIL,
  LEGAL_PAGES,
  LEGAL_PAGE_IDS,
  LEGAL_UI_COPY,
  LegalPageId,
} from '../data/legalPagesData';
import { ContactForm } from './ContactForm';

interface LegalPageViewProps {
  pageId: LegalPageId;
  language: LangCode;
  dir: 'ltr' | 'rtl';
  countryCode: string;
  onNavigateLegal: (nextPage: LegalPageId) => void;
  onBackHome: () => void;
}

export function LegalPageView({
  pageId,
  language,
  dir,
  countryCode,
  onNavigateLegal,
  onBackHome,
}: LegalPageViewProps) {
  const [copied, setCopied] = useState(false);
  const page = LEGAL_PAGES[pageId];
  const ui = LEGAL_UI_COPY[language];
  const sections = language === 'ar' ? page.sections.ar : page.sections.en;
  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  return (
    <div className="bg-white">
      {/* Midnight Navy Page Banner */}
      <section className="bg-[#05203C] text-white">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 pt-8 pb-12 space-y-5">
          <a
            href={`/${countryCode}`}
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#93C5FD] hover:text-white transition-colors"
          >
            <BackIcon className="w-4 h-4 shrink-0" />
            <span>{ui.backToSearch}</span>
          </a>

          <div className="space-y-3">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] leading-tight">
              {page.title[language]}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
              {page.lead[language]}
            </p>
            <p className="text-xs text-slate-400">
              {ui.lastUpdated}: {ui.lastUpdatedDate}
            </p>
          </div>
        </div>
      </section>

      {/* Sibling Legal Navigation Strip */}
      <nav
        aria-label={ui.companyHeading}
        className="border-b border-slate-200 bg-slate-50"
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-6 overflow-x-auto">
          <div className="flex items-center gap-1 py-2">
            {LEGAL_PAGE_IDS.map((id) => {
              const active = id === pageId;
              return (
                <a
                  key={id}
                  href={`/${id}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateLegal(id);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#05203C] text-white'
                      : 'text-slate-600 hover:text-[#05203C] hover:bg-slate-200/70'
                  }`}
                >
                  {LEGAL_PAGES[id].navLabel[language]}
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Editorial Body */}
      <article className="max-w-4xl mx-auto px-5 sm:px-6 py-12 space-y-10">
        {pageId === 'contact' && (
          <div className="space-y-6">
            <ContactForm language={language} />

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {ui.directEmailLabel}
                </div>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-mono-num text-lg sm:text-xl font-bold text-[#0062E3] hover:underline break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=Skyvia%20Inquiry`}
                  className="px-4 py-2.5 rounded-lg bg-[#0062E3] hover:bg-[#0052BF] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" />
                  <span>{ui.openMailApp}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-[#05203C] text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{copied ? ui.emailCopied : ui.copyEmail}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-xl font-bold text-[#05203C] tracking-[-0.015em]">
                {section.heading}
              </h2>
              {section.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-[15px] leading-7 text-slate-700"
                >
                  {para}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2 pt-1 ps-5 list-disc marker:text-[#0062E3]">
                  {section.bullets.map((item) => (
                    <li
                      key={item}
                      className="text-[15px] leading-6 text-slate-700"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Bottom Return CTA */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-display text-lg font-bold text-[#05203C]">
              {ui.ctaTitle}
            </h3>
            <p className="text-sm text-slate-600">{ui.ctaSubtitle}</p>
          </div>
          <a
            href={`/${countryCode}`}
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="px-5 py-2.5 rounded-lg bg-[#0062E3] hover:bg-[#0052BF] text-white text-sm font-bold inline-flex items-center justify-center transition-colors whitespace-nowrap shrink-0"
          >
            {ui.ctaButton}
          </a>
        </div>
      </article>
    </div>
  );
}
