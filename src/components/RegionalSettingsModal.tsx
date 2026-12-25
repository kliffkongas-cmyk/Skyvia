import React, { useEffect, useState } from 'react';
import { Coins, Globe, MessageSquare, X } from 'lucide-react';
import {
  WORLD_COUNTRIES,
  WORLD_CURRENCIES,
  WORLD_LANGUAGES,
  getWorldLanguage,
} from '../data/regionalData';

interface RegionalSettingsModalProps {
  open: boolean;
  languageId: string;
  countryCode: string;
  currencyCode: string;
  onClose: () => void;
  onSave: (settings: {
    languageId: string;
    countryCode: string;
    currencyCode: string;
  }) => void;
}

export const RegionalSettingsModal: React.FC<RegionalSettingsModalProps> = ({
  open,
  languageId,
  countryCode,
  currencyCode,
  onClose,
  onSave,
}) => {
  const [draftLang, setDraftLang] = useState(languageId);
  const [draftCountry, setDraftCountry] = useState(countryCode);
  const [draftCurrency, setDraftCurrency] = useState(currencyCode);

  useEffect(() => {
    if (open) {
      setDraftLang(languageId);
      setDraftCountry(countryCode);
      setDraftCurrency(currencyCode);
    }
  }, [open, languageId, countryCode, currencyCode]);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  const activeLang = getWorldLanguage(draftLang);
  const isRtl = activeLang.dir === 'rtl';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      languageId: draftLang,
      countryCode: draftCountry,
      currencyCode: draftCurrency,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05203C]/65 backdrop-blur-[2px] p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="regional-settings-title"
    >
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[440px] rounded-2xl bg-white text-[#05203C] shadow-2xl p-6"
      >
        <div className="flex items-center justify-between gap-4 pb-5">
          <h2
            id="regional-settings-title"
            className="font-display text-lg font-bold tracking-[-0.015em]"
          >
            {isRtl && activeLang.uiLang === 'ar'
              ? 'الإعدادات الإقليمية'
              : 'Regional settings'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Language */}
          <div className="space-y-2">
            <label
              htmlFor="rs-language"
              className="flex items-center gap-2 text-sm font-semibold text-[#05203C]"
            >
              <MessageSquare className="w-4 h-4 text-[#05203C] shrink-0" strokeWidth={2} />
              <span>{isRtl && activeLang.uiLang === 'ar' ? 'اللغة' : 'Language'}</span>
            </label>
            <select
              id="rs-language"
              value={draftLang}
              onChange={(e) => setDraftLang(e.target.value)}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-[#05203C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0062E3] focus-visible:border-[#0062E3] cursor-pointer"
            >
              {WORLD_LANGUAGES.map((lang) => (
                <option key={lang.id} value={lang.id}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          {/* Country / Region */}
          <div className="space-y-2">
            <label
              htmlFor="rs-country"
              className="flex items-center gap-2 text-sm font-semibold text-[#05203C]"
            >
              <Globe className="w-4 h-4 text-[#05203C] shrink-0" strokeWidth={2} />
              <span>
                {isRtl && activeLang.uiLang === 'ar'
                  ? 'البلد / المنطقة'
                  : 'Country / Region'}
              </span>
            </label>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isRtl && activeLang.uiLang === 'ar'
                ? 'اختيار البلد كيضبط لك الرابط (بحال /ma ولا /fi)، مطار الانطلاق، والعروض المناسبة.'
                : 'Selecting the country you’re in will give you local deals and information.'}
            </p>
            <select
              id="rs-country"
              value={draftCountry}
              onChange={(e) => setDraftCountry(e.target.value)}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-[#05203C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0062E3] focus-visible:border-[#0062E3] cursor-pointer"
            >
              {WORLD_COUNTRIES.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.name} (/{country.code})
                </option>
              ))}
            </select>
          </div>

          {/* Currency */}
          <div className="space-y-2">
            <label
              htmlFor="rs-currency"
              className="flex items-center gap-2 text-sm font-semibold text-[#05203C]"
            >
              <Coins className="w-4 h-4 text-[#05203C] shrink-0" strokeWidth={2} />
              <span>{isRtl && activeLang.uiLang === 'ar' ? 'العملة' : 'Currency'}</span>
            </label>
            <select
              id="rs-currency"
              value={draftCurrency}
              onChange={(e) => setDraftCurrency(e.target.value)}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-[#05203C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0062E3] focus-visible:border-[#0062E3] cursor-pointer"
            >
              {WORLD_CURRENCIES.map((curr) => (
                <option key={curr.code} value={curr.code}>
                  {curr.code} - {curr.symbol.trim()} ({curr.name})
                </option>
              ))}
            </select>
          </div>

          {/* Stacked Save / Cancel buttons matching reference */}
          <div className="pt-2 space-y-2.5">
            <button
              type="submit"
              className="w-full h-11 rounded-lg bg-[#05203C] hover:bg-[#0B2E52] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              {isRtl && activeLang.uiLang === 'ar' ? 'حفظ' : 'Save'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full h-11 rounded-lg bg-[#E5E9F0] hover:bg-[#D5DCE6] text-[#05203C] text-sm font-bold transition-colors cursor-pointer"
            >
              {isRtl && activeLang.uiLang === 'ar' ? 'إلغاء' : 'Cancel'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
