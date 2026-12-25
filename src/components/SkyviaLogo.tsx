import React from 'react';

interface SkyviaLogoProps {
  inverted?: boolean;
  size?: 'sm' | 'md';
}

export const SkyviaLogo: React.FC<SkyviaLogoProps> = ({ inverted = false, size = 'md' }) => {
  const iconSize = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  const textClass = inverted
    ? 'text-white'
    : 'text-[#0A2239]';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <svg
        viewBox="0 0 36 36"
        className={`${iconSize} shrink-0`}
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="10"
          fill={inverted ? '#0062E3' : '#05203C'}
        />
        {/* Horizon flight arc */}
        <path
          d="M7 24.5C11.5 19.5 17 17.5 23.5 17.2"
          stroke={inverted ? '#E0F2FE' : '#7DD3FC'}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        {/* Swept geometric aircraft delta silhouette */}
        <path
          d="M28.8 10.2L9.6 18.6L16.7 20.5L19.1 26.8L22.5 21.8L26.2 22.9L28.8 10.2Z"
          fill="#FFFFFF"
        />
        <path
          d="M16.7 20.5L28.8 10.2L20.1 21.1L16.7 20.5Z"
          fill={inverted ? '#BAE6FD' : '#38BDF8'}
        />
      </svg>
      <span
        className={`font-display text-[19px] font-extrabold tracking-[-0.03em] leading-none whitespace-nowrap ${textClass}`}
      >
        Skyvia
      </span>
    </span>
  );
};
