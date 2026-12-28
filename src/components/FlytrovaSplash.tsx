import React, { useEffect, useState } from 'react';
import { LangCode } from '../data/travelData';

interface FlytrovaSplashProps {
  language: LangCode;
}

const SPLASH_CAPTION: Record<LangCode, string> = {
  en: 'Finding the best routes worldwide',
  ar: 'كنقلّبو ليك على أحسن الرحلات فالعالم',
  fr: 'Recherche des meilleurs itinéraires',
  es: 'Buscando las mejores rutas del mundo',
  de: 'Die besten Routen weltweit',
  fi: 'Etsitään parhaita reittejä maailmalla',
};

const SESSION_KEY = 'flytrova_intro_seen';

export const FlytrovaSplash: React.FC<FlytrovaSplashProps> = ({ language }) => {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!visible) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const holdMs = prefersReduced ? 320 : 1080;
    const exitMs = prefersReduced ? 180 : 420;

    const exitTimer = window.setTimeout(() => {
      setLeaving(true);
    }, holdMs);

    const doneTimer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage restrictions in private browsing/iframes
      }
      setVisible(false);
    }, holdMs + exitMs);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={SPLASH_CAPTION[language]}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05203C] select-none transition-opacity duration-[420ms] ease-out ${
        leaving ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle cobalt radial ambient glow behind the center emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,98,227,0.28)_0%,rgba(5,32,60,0)_56%)]"
      />

      <div className="relative flex flex-col items-center px-6">
        {/* Orbital flight path arc + Flytrova F-wing emblem */}
        <div className="relative flex h-44 w-44 items-center justify-center">
          <svg
            viewBox="0 0 200 200"
            className="absolute inset-0 h-full w-full overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            {/* Soft solid left-arc sweep */}
            <path
              d="M 28 118 A 74 74 0 0 1 102 26"
              stroke="url(#flytrovaArcGrad)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Delicate dotted right-arc continuation */}
            <path
              d="M 102 26 A 74 74 0 0 1 168 82"
              stroke="#7DD3FC"
              strokeOpacity="0.65"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeDasharray="1.5 5"
            />
            <defs>
              <linearGradient id="flytrovaArcGrad" x1="28" y1="118" x2="102" y2="26" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0062E3" stopOpacity="0" />
                <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#BAE6FD" stopOpacity="1" />
              </linearGradient>
            </defs>
          </svg>

          {/* Orbiting minimalist white airplane gliding along the arc */}
          <div
            aria-hidden="true"
            className="flytrova-orbit pointer-events-none absolute inset-0"
          >
            <span className="absolute left-1/2 top-[22px] -translate-x-1/2 -translate-y-1/2">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 rotate-90 text-white drop-shadow-[0_0_8px_rgba(125,211,252,0.85)]"
                fill="currentColor"
              >
                <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z" />
              </svg>
            </span>
          </div>

          {/* Center Flytrova rounded cobalt emblem */}
          <div className="flytrova-emblem relative flex h-20 w-20 items-center justify-center rounded-[22px] bg-[#0062E3] shadow-[0_14px_42px_rgba(0,98,227,0.52),inset_0_1px_0_rgba(255,255,255,0.22)]">
            <svg
              viewBox="0 0 36 36"
              className="h-12 w-12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M9.5 11.2L27.6 9.8L24.8 14.4L14.2 15.2L13.1 17.6L22.1 17.0L19.8 21.0L11.6 21.5L9.5 26.2L9.5 11.2Z"
                fill="#FFFFFF"
              />
              <path
                d="M27.6 9.8L22.1 17.0L24.8 14.4L27.6 9.8Z"
                fill="#BAE6FD"
              />
              <circle cx="26.2" cy="24.2" r="2.2" fill="#7DD3FC" />
            </svg>
          </div>
        </div>

        {/* Two-tone wordmark (always LTR so Arabic RTL never flips the brand name) */}
        <div
          dir="ltr"
          className="mt-1 font-display text-4xl sm:text-[42px] font-extrabold tracking-[-0.035em] leading-none text-white"
        >
          Fly<span className="text-[#7DD3FC]">trova</span>
        </div>

        {/* Slim cobalt-to-sky progress bar */}
        <div
          aria-hidden="true"
          className="mt-7 h-1.5 w-60 sm:w-64 overflow-hidden rounded-full bg-white/10 ring-1 ring-white/10"
        >
          <div className="flytrova-progress h-full rounded-full bg-gradient-to-r from-[#0062E3] via-[#38BDF8] to-[#BAE6FD]" />
        </div>

        {/* Subtle localized caption */}
        <p
          dir={language === 'ar' ? 'rtl' : 'ltr'}
          className="mt-3.5 text-center text-xs sm:text-[13px] font-medium tracking-[0.015em] text-slate-300/85"
        >
          {SPLASH_CAPTION[language]}
        </p>
      </div>
    </div>
  );
};
