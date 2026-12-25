import React from 'react';

interface CountryFlagProps {
  code: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses: Record<NonNullable<CountryFlagProps['size']>, string> = {
  sm: 'w-5 h-3.5',
  md: 'w-6 h-4',
  lg: 'w-7 h-5',
};

export const CountryFlag: React.FC<CountryFlagProps> = ({ code, size = 'md' }) => {
  const cls = `${sizeClasses[size]} rounded-[3px] shrink-0 overflow-hidden inline-block ring-1 ring-black/10 dark:ring-white/15`;

  switch (code) {
    case 'FR':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="1" height="2" x="0" fill="#002395" />
          <rect width="1" height="2" x="1" fill="#FFFFFF" />
          <rect width="1" height="2" x="2" fill="#ED2939" />
        </svg>
      );
    case 'DE':
      return (
        <svg viewBox="0 0 5 3" className={cls} aria-hidden="true">
          <rect width="5" height="1" y="0" fill="#000000" />
          <rect width="5" height="1" y="1" fill="#DD0000" />
          <rect width="5" height="1" y="2" fill="#FFCE00" />
        </svg>
      );
    case 'NL':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="0.667" y="0" fill="#AE1C28" />
          <rect width="3" height="0.667" y="0.667" fill="#FFFFFF" />
          <rect width="3" height="0.667" y="1.333" fill="#21468B" />
        </svg>
      );
    case 'GB':
      return (
        <svg viewBox="0 0 60 36" className={cls} aria-hidden="true">
          <rect width="60" height="36" fill="#012169" />
          <path d="M0 0L60 36M60 0L0 36" stroke="#FFFFFF" strokeWidth="7" />
          <path d="M0 0L60 36M60 0L0 36" stroke="#C8102E" strokeWidth="4" />
          <path d="M30 0V36M0 18H60" stroke="#FFFFFF" strokeWidth="12" />
          <path d="M30 0V36M0 18H60" stroke="#C8102E" strokeWidth="7" />
        </svg>
      );
    case 'US':
      return (
        <svg viewBox="0 0 38 24" className={cls} aria-hidden="true">
          <rect width="38" height="24" fill="#B22234" />
          <rect y="2" width="38" height="2" fill="#FFFFFF" />
          <rect y="6" width="38" height="2" fill="#FFFFFF" />
          <rect y="10" width="38" height="2" fill="#FFFFFF" />
          <rect y="14" width="38" height="2" fill="#FFFFFF" />
          <rect y="18" width="38" height="2" fill="#FFFFFF" />
          <rect y="22" width="38" height="2" fill="#FFFFFF" />
          <rect width="16" height="12" fill="#3C3B6E" />
        </svg>
      );
    case 'ES':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="2" fill="#AA151B" />
          <rect y="0.5" width="3" height="1" fill="#F1BF00" />
        </svg>
      );
    case 'CH':
      return (
        <svg viewBox="0 0 32 24" className={cls} aria-hidden="true">
          <rect width="32" height="24" fill="#D52B1E" />
          <rect x="13" y="5" width="6" height="14" fill="#FFFFFF" />
          <rect x="9" y="9" width="14" height="6" fill="#FFFFFF" />
        </svg>
      );
    case 'CA':
      return (
        <svg viewBox="0 0 4 2" className={cls} aria-hidden="true">
          <rect width="1" height="2" x="0" fill="#FF0000" />
          <rect width="2" height="2" x="1" fill="#FFFFFF" />
          <rect width="1" height="2" x="3" fill="#FF0000" />
          <path d="M2 0.45L2.12 0.78L2.35 0.75L2.24 1.02L2.42 1.12L2.18 1.2L2.04 1.18L2.04 1.5H1.96V1.18L1.82 1.2L1.58 1.12L1.76 1.02L1.65 0.75L1.88 0.78Z" fill="#FF0000" />
        </svg>
      );
    case 'JP':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="2" fill="#FFFFFF" />
          <circle cx="1.5" cy="1" r="0.55" fill="#BC002D" />
        </svg>
      );
    case 'SG':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="1" y="0" fill="#EF3340" />
          <rect width="3" height="1" y="1" fill="#FFFFFF" />
          <circle cx="0.72" cy="0.5" r="0.28" fill="#FFFFFF" />
          <circle cx="0.82" cy="0.5" r="0.23" fill="#EF3340" />
        </svg>
      );
    case 'MA':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="2" fill="#C1272D" />
          <polygon
            points="1.5,0.52 1.62,0.88 2.0,0.88 1.69,1.1 1.81,1.46 1.5,1.24 1.19,1.46 1.31,1.1 1.0,0.88 1.38,0.88"
            fill="none"
            stroke="#006233"
            strokeWidth="0.09"
          />
        </svg>
      );
    case 'AE':
      return (
        <svg viewBox="0 0 4 2" className={cls} aria-hidden="true">
          <rect width="3" height="0.667" x="1" y="0" fill="#00732F" />
          <rect width="3" height="0.667" x="1" y="0.667" fill="#FFFFFF" />
          <rect width="3" height="0.667" x="1" y="1.333" fill="#000000" />
          <rect width="1" height="2" x="0" fill="#FF0000" />
        </svg>
      );
    case 'TR':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="2" fill="#E30A17" />
          <circle cx="1.05" cy="1" r="0.5" fill="#FFFFFF" />
          <circle cx="1.18" cy="1" r="0.4" fill="#E30A17" />
          <polygon points="1.78,1 1.98,1.06 1.86,0.9 1.86,1.1 1.98,0.94" fill="#FFFFFF" />
        </svg>
      );
    case 'IT':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="1" height="2" x="0" fill="#009246" />
          <rect width="1" height="2" x="1" fill="#FFFFFF" />
          <rect width="1" height="2" x="2" fill="#CE2B37" />
        </svg>
      );
    case 'PL':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="1" y="0" fill="#FFFFFF" />
          <rect width="3" height="1" y="1" fill="#DC143C" />
        </svg>
      );
    case 'SE':
      return (
        <svg viewBox="0 0 16 10" className={cls} aria-hidden="true">
          <rect width="16" height="10" fill="#006AA7" />
          <rect x="5" width="2" height="10" fill="#FECC00" />
          <rect y="4" width="16" height="2" fill="#FECC00" />
        </svg>
      );
    case 'BR':
      return (
        <svg viewBox="0 0 10 7" className={cls} aria-hidden="true">
          <rect width="10" height="7" fill="#009B3A" />
          <polygon points="5,0.8 9,3.5 5,6.2 1,3.5" fill="#FEDF00" />
          <circle cx="5" cy="3.5" r="1.4" fill="#002776" />
        </svg>
      );
    case 'AU':
      return (
        <svg viewBox="0 0 36 20" className={cls} aria-hidden="true">
          <rect width="36" height="20" fill="#00008B" />
          <path d="M0 0L18 10M18 0L0 10" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M0 0L18 10M18 0L0 10" stroke="#FF0000" strokeWidth="1.2" />
          <path d="M9 0V10M0 5H18" stroke="#FFFFFF" strokeWidth="3.6" />
          <path d="M9 0V10M0 5H18" stroke="#FF0000" strokeWidth="2" />
          <circle cx="27" cy="6" r="1.1" fill="#FFFFFF" />
          <circle cx="23" cy="11" r="1" fill="#FFFFFF" />
          <circle cx="31" cy="10" r="1" fill="#FFFFFF" />
          <circle cx="27" cy="15" r="1.2" fill="#FFFFFF" />
          <circle cx="9" cy="15" r="1.8" fill="#FFFFFF" />
        </svg>
      );
    case 'EG':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="0.667" y="0" fill="#CE1126" />
          <rect width="3" height="0.667" y="0.667" fill="#FFFFFF" />
          <rect width="3" height="0.667" y="1.333" fill="#000000" />
          <rect x="1.35" y="0.82" width="0.3" height="0.36" fill="#C09300" />
        </svg>
      );
    case 'SA':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="2" fill="#006C35" />
          <rect x="0.6" y="0.72" width="1.8" height="0.22" rx="0.06" fill="#FFFFFF" opacity="0.9" />
          <rect x="0.8" y="1.18" width="1.4" height="0.1" fill="#FFFFFF" />
        </svg>
      );
    case 'QA':
      return (
        <svg viewBox="0 0 11 6" className={cls} aria-hidden="true">
          <rect width="11" height="6" fill="#8A1538" />
          <polygon points="0,0 3.2,0 4.1,0.5 3.2,1 4.1,1.5 3.2,2 4.1,2.5 3.2,3 4.1,3.5 3.2,4 4.1,4.5 3.2,5 4.1,5.5 3.2,6 0,6" fill="#FFFFFF" />
        </svg>
      );
    case 'TN':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="2" fill="#E70013" />
          <circle cx="1.5" cy="1" r="0.52" fill="#FFFFFF" />
          <circle cx="1.54" cy="1" r="0.34" fill="#E70013" />
          <circle cx="1.64" cy="1" r="0.27" fill="#FFFFFF" />
          <circle cx="1.72" cy="1" r="0.11" fill="#E70013" />
        </svg>
      );
    case 'DZ':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="1.5" height="2" x="0" fill="#006233" />
          <rect width="1.5" height="2" x="1.5" fill="#FFFFFF" />
          <circle cx="1.5" cy="1" r="0.46" fill="#D21034" />
          <circle cx="1.62" cy="1" r="0.36" fill="#FFFFFF" />
          <circle cx="1.65" cy="1" r="0.11" fill="#D21034" />
        </svg>
      );
    case 'ZA':
      return (
        <svg viewBox="0 0 6 4" className={cls} aria-hidden="true">
          <rect width="6" height="2" y="0" fill="#DE3831" />
          <rect width="6" height="2" y="2" fill="#002395" />
          <path d="M0 0L2.8 2L0 4" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M0 2H6" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M0 0L2.8 2L0 4M2.8 2H6" fill="none" stroke="#007A4D" strokeWidth="0.72" />
          <polygon points="0,0.6 1.7,2 0,3.4" fill="#000000" />
        </svg>
      );
    case 'NG':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="1" height="2" x="0" fill="#008751" />
          <rect width="1" height="2" x="1" fill="#FFFFFF" />
          <rect width="1" height="2" x="2" fill="#008751" />
        </svg>
      );
    case 'PT':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="1.2" height="2" x="0" fill="#006600" />
          <rect width="1.8" height="2" x="1.2" fill="#FF0000" />
          <circle cx="1.2" cy="1" r="0.34" fill="#FFCC00" />
        </svg>
      );
    case 'BE':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="1" height="2" x="0" fill="#000000" />
          <rect width="1" height="2" x="1" fill="#FAE042" />
          <rect width="1" height="2" x="2" fill="#ED2939" />
        </svg>
      );
    case 'AT':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="0.667" y="0" fill="#ED2939" />
          <rect width="3" height="0.667" y="0.667" fill="#FFFFFF" />
          <rect width="3" height="0.667" y="1.333" fill="#ED2939" />
        </svg>
      );
    case 'IE':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="1" height="2" x="0" fill="#169B62" />
          <rect width="1" height="2" x="1" fill="#FFFFFF" />
          <rect width="1" height="2" x="2" fill="#FF883E" />
        </svg>
      );
    case 'NO':
      return (
        <svg viewBox="0 0 11 8" className={cls} aria-hidden="true">
          <rect width="11" height="8" fill="#BA0C2F" />
          <rect x="3" width="2" height="8" fill="#FFFFFF" />
          <rect y="3" width="11" height="2" fill="#FFFFFF" />
          <rect x="3.5" width="1" height="8" fill="#00205B" />
          <rect y="3.5" width="11" height="1" fill="#00205B" />
        </svg>
      );
    case 'DK':
      return (
        <svg viewBox="0 0 14 10" className={cls} aria-hidden="true">
          <rect width="14" height="10" fill="#C8102E" />
          <rect x="4" width="1.8" height="10" fill="#FFFFFF" />
          <rect y="4.1" width="14" height="1.8" fill="#FFFFFF" />
        </svg>
      );
    case 'FI':
      return (
        <svg viewBox="0 0 18 11" className={cls} aria-hidden="true">
          <rect width="18" height="11" fill="#FFFFFF" />
          <rect x="5" width="3" height="11" fill="#003580" />
          <rect y="4" width="18" height="3" fill="#003580" />
        </svg>
      );
    case 'CZ':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="1" y="0" fill="#FFFFFF" />
          <rect width="3" height="1" y="1" fill="#D7141A" />
          <polygon points="0,0 1.4,1 0,2" fill="#11457E" />
        </svg>
      );
    case 'RO':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="1" height="2" x="0" fill="#002B7F" />
          <rect width="1" height="2" x="1" fill="#FCD116" />
          <rect width="1" height="2" x="2" fill="#CE1126" />
        </svg>
      );
    case 'GR':
      return (
        <svg viewBox="0 0 9 6" className={cls} aria-hidden="true">
          <rect width="9" height="6" fill="#0D5EAF" />
          <rect y="0.67" width="9" height="0.67" fill="#FFFFFF" />
          <rect y="2" width="9" height="0.67" fill="#FFFFFF" />
          <rect y="3.33" width="9" height="0.67" fill="#FFFFFF" />
          <rect y="4.67" width="9" height="0.67" fill="#FFFFFF" />
          <rect width="3.33" height="3.33" fill="#0D5EAF" />
          <rect x="1.33" width="0.67" height="3.33" fill="#FFFFFF" />
          <rect y="1.33" width="3.33" height="0.67" fill="#FFFFFF" />
        </svg>
      );
    case 'HU':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="0.667" y="0" fill="#CD2A3E" />
          <rect width="3" height="0.667" y="0.667" fill="#FFFFFF" />
          <rect width="3" height="0.667" y="1.333" fill="#436F4D" />
        </svg>
      );
    case 'UA':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="1" y="0" fill="#005BBB" />
          <rect width="3" height="1" y="1" fill="#FFD500" />
        </svg>
      );
    case 'IN':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="0.667" y="0" fill="#FF9933" />
          <rect width="3" height="0.667" y="0.667" fill="#FFFFFF" />
          <rect width="3" height="0.667" y="1.333" fill="#138808" />
          <circle cx="1.5" cy="1" r="0.22" fill="none" stroke="#000080" strokeWidth="0.06" />
        </svg>
      );
    case 'KR':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="2" fill="#FFFFFF" />
          <circle cx="1.5" cy="1" r="0.45" fill="#CD2E3A" />
          <path d="M1.05 1A0.45 0.45 0 0 0 1.95 1Z" fill="#0047A0" />
        </svg>
      );
    case 'MX':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="1" height="2" x="0" fill="#006847" />
          <rect width="1" height="2" x="1" fill="#FFFFFF" />
          <rect width="1" height="2" x="2" fill="#CE1126" />
          <circle cx="1.5" cy="1" r="0.18" fill="#8C5A2B" />
        </svg>
      );
    case 'AR':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="0.667" y="0" fill="#74ACDF" />
          <rect width="3" height="0.667" y="0.667" fill="#FFFFFF" />
          <rect width="3" height="0.667" y="1.333" fill="#74ACDF" />
          <circle cx="1.5" cy="1" r="0.19" fill="#F6B40E" />
        </svg>
      );
    case 'ID':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="1" y="0" fill="#CE1126" />
          <rect width="3" height="1" y="1" fill="#FFFFFF" />
        </svg>
      );
    case 'TH':
      return (
        <svg viewBox="0 0 6 4" className={cls} aria-hidden="true">
          <rect width="6" height="4" fill="#A51931" />
          <rect y="0.67" width="6" height="2.66" fill="#F4F5F8" />
          <rect y="1.33" width="6" height="1.34" fill="#2D2A4A" />
        </svg>
      );
    case 'MY':
      return (
        <svg viewBox="0 0 14 8" className={cls} aria-hidden="true">
          <rect width="14" height="8" fill="#CC0001" />
          <rect y="1" width="14" height="1" fill="#FFFFFF" />
          <rect y="3" width="14" height="1" fill="#FFFFFF" />
          <rect y="5" width="14" height="1" fill="#FFFFFF" />
          <rect y="7" width="14" height="1" fill="#FFFFFF" />
          <rect width="7" height="4.5" fill="#010066" />
          <circle cx="3" cy="2.25" r="1.15" fill="#FFCC00" />
          <circle cx="3.45" cy="2.25" r="0.95" fill="#010066" />
        </svg>
      );
    case 'CL':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="1" y="0" fill="#FFFFFF" />
          <rect width="3" height="1" y="1" fill="#D52B1E" />
          <rect width="1" height="1" fill="#0039A6" />
          <circle cx="0.5" cy="0.5" r="0.16" fill="#FFFFFF" />
        </svg>
      );
    case 'CO':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="1" y="0" fill="#FCD116" />
          <rect width="3" height="0.5" y="1" fill="#003893" />
          <rect width="3" height="0.5" y="1.5" fill="#CE1126" />
        </svg>
      );
    case 'NZ':
      return (
        <svg viewBox="0 0 36 20" className={cls} aria-hidden="true">
          <rect width="36" height="20" fill="#00247D" />
          <path d="M0 0L18 10M18 0L0 10" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M0 0L18 10M18 0L0 10" stroke="#CC142B" strokeWidth="1.2" />
          <path d="M9 0V10M0 5H18" stroke="#FFFFFF" strokeWidth="3.6" />
          <path d="M9 0V10M0 5H18" stroke="#CC142B" strokeWidth="2" />
          <circle cx="27" cy="5.5" r="1.2" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.4" />
          <circle cx="23.5" cy="9.5" r="1.1" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.4" />
          <circle cx="30.5" cy="9" r="1.1" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.4" />
          <circle cx="27" cy="14.5" r="1.3" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.4" />
        </svg>
      );
    case 'VN':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="2" fill="#DA251D" />
          <polygon points="1.5,0.45 1.65,0.88 2.1,0.88 1.74,1.15 1.88,1.58 1.5,1.32 1.12,1.58 1.26,1.15 0.9,0.88 1.35,0.88" fill="#FFFF00" />
        </svg>
      );
    case 'PH':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="3" height="1" y="0" fill="#0038A8" />
          <rect width="3" height="1" y="1" fill="#CE1126" />
          <polygon points="0,0 1.35,1 0,2" fill="#FFFFFF" />
          <circle cx="0.48" cy="1" r="0.2" fill="#FCD116" />
        </svg>
      );
    case 'PK':
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true">
          <rect width="0.75" height="2" x="0" fill="#FFFFFF" />
          <rect width="2.25" height="2" x="0.75" fill="#01411C" />
          <circle cx="1.88" cy="1" r="0.48" fill="#FFFFFF" />
          <circle cx="2.03" cy="0.88" r="0.4" fill="#01411C" />
        </svg>
      );
    default:
      return (
        <span className={`${cls} bg-slate-200 dark:bg-slate-700 text-[9px] font-bold flex items-center justify-center text-slate-600 dark:text-slate-300`}>
          {code}
        </span>
      );
  }
};
