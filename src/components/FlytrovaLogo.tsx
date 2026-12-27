import React from 'react';

interface FlytrovaLogoProps {
  inverted?: boolean;
  size?: 'sm' | 'md';
}

export const FlytrovaLogo: React.FC<FlytrovaLogoProps> = ({
  inverted = false,
  size = 'md',
}) => {
  const iconSize = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  const textClass = inverted ? 'text-white' : 'text-[#05203C]';
  const accentClass = inverted ? 'text-[#7DD3FC]' : 'text-[#0062E3]';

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
        {/* Rising flight arc */}
        <path
          d="M7.5 25.5C12.2 19.8 18.8 16.5 27.5 14.8"
          stroke={inverted ? '#BAE6FD' : '#38BDF8'}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />
        {/* Stylized ascending wing / F-chevron mark */}
        <path
          d="M9.5 11.2L27.6 9.8L24.8 14.4L14.2 15.2L13.1 17.6L22.1 17.0L19.8 21.0L11.6 21.5L9.5 26.2L9.5 11.2Z"
          fill="#FFFFFF"
        />
        <path
          d="M27.6 9.8L22.1 17.0L24.8 14.4L27.6 9.8Z"
          fill={inverted ? '#BAE6FD' : '#7DD3FC'}
        />
        <circle cx="26.2" cy="24.2" r="2.1" fill={inverted ? '#7DD3FC' : '#38BDF8'} />
      </svg>
      <span
        className={`font-display text-[19px] font-extrabold tracking-[-0.03em] leading-none whitespace-nowrap ${textClass}`}
      >
        Fly<span className={accentClass}>trova</span>
      </span>
    </span>
  );
};
