import React from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { getWorldLanguage } from '../data/regionalData';

interface LanguageSwitcherProps {
  languageId: string;
  countryCode: string;
  currencyCode: string;
  hasInteracted: boolean;
  onFirstInteract: () => void;
  onOpenModal: () => void;
  variant?: 'light' | 'dark';
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  languageId,
  countryCode,
  currencyCode,
  hasInteracted,
  onFirstInteract,
  onOpenModal,
  variant = 'dark',
}) => {
  const activeLang = getWorldLanguage(languageId);
  const shortLangLabel = activeLang.label.split(' ')[0];
  const showInviteMotion = !hasInteracted;
  const isDark = variant === 'dark';

  const handleClick = () => {
    // Permanently stop the inviting attention animation on the very first click
    if (!hasInteracted) {
      onFirstInteract();
    }
    onOpenModal();
  };

  const buttonClasses = isDark
    ? showInviteMotion
      ? 'lang-invite-button border-[#60A5FA] bg-[#0B2E52] text-white shadow-[0_6px_18px_-6px_rgba(0,98,227,0.55)] hover:bg-[#103861]'
      : 'border-white/20 bg-white/10 text-white hover:bg-white/16 hover:border-white/30'
    : showInviteMotion
      ? 'lang-invite-button border-[#0062E3]/70 bg-[#EFF6FF] text-[#05203C] shadow-[0_6px_18px_-8px_rgba(0,98,227,0.45)] hover:bg-[#DBEAFE]'
      : 'border-slate-200 bg-white text-[#05203C] hover:bg-slate-50 hover:border-slate-300';

  return (
    <div className="relative shrink-0">
      {/* Subtle attention beacon ring — ONLY rendered before the user clicks the button once */}
      {showInviteMotion && (
        <span
          aria-hidden="true"
          className={`lang-invite-ring pointer-events-none absolute inset-0 rounded-lg border-2 ${
            isDark ? 'border-[#60A5FA]' : 'border-[#0062E3]'
          }`}
        />
      )}

      <button
        type="button"
        onClick={handleClick}
        aria-haspopup="dialog"
        aria-label={`Regional settings (${activeLang.label}, ${countryCode.toUpperCase()}, ${currencyCode})`}
        className={`relative h-10 px-3 sm:px-3.5 rounded-lg inline-flex items-center gap-2 text-xs sm:text-sm font-medium border transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] ${buttonClasses}`}
      >
        <Globe
          className={`w-4 h-4 shrink-0 ${
            showInviteMotion
              ? isDark
                ? 'lang-invite-globe text-[#93C5FD]'
                : 'lang-invite-globe text-[#0062E3]'
              : isDark
                ? 'text-slate-300'
                : 'text-slate-600'
          }`}
          strokeWidth={1.9}
        />
        <span className="hidden sm:inline">{shortLangLabel}</span>
        <span
          aria-hidden="true"
          className={`hidden sm:inline ${isDark ? 'text-white/35' : 'text-slate-300'}`}
        >
          ·
        </span>
        <span className="font-mono-num text-xs font-semibold tracking-wide">
          {countryCode.toUpperCase()}
        </span>
        <span
          aria-hidden="true"
          className={`hidden sm:inline ${isDark ? 'text-white/35' : 'text-slate-300'}`}
        >
          ·
        </span>
        <span className={`hidden sm:inline text-xs ${isDark ? 'text-slate-200' : 'text-slate-500'}`}>
          {currencyCode}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 ${isDark ? 'text-slate-300' : 'text-slate-500'}`}
        />
      </button>
    </div>
  );
};
