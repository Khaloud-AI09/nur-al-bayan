import React from 'react';

export const TazhibBackground: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Ambient radial lighting */}
      <div
        className="absolute -top-48 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(45, 212, 191, 0.18) 0%, rgba(212, 175, 55, 0.12) 45%, transparent 75%)',
        }}
      />
      <div
        className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.16) 0%, transparent 70%)',
        }}
      />

      {/* Subtle 4% opacity geometric Girih / Arabesque 8-pointed star watermark */}
      <svg className="h-full w-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="girih-pattern" width="120" height="120" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="#D4AF37" strokeWidth="1">
              <polygon points="60,8 73,47 112,60 73,73 60,112 47,73 8,60 47,47" />
              <polygon points="23,23 60,34 97,23 86,60 97,97 60,86 23,97 34,60" />
              <circle cx="60" cy="60" r="14" />
              <path d="M0 0 L23 23 M120 0 L97 23 M0 120 L23 97 M120 120 L97 97" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#girih-pattern)" />
      </svg>
    </div>
  );
};

export const CornerFiligree: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br' }> = ({ position }) => {
  const rotation =
    position === 'tl'
      ? 'rotate-0'
      : position === 'tr'
        ? 'rotate-90'
        : position === 'br'
          ? 'rotate-180'
          : '-rotate-90';

  const posClass =
    position === 'tl'
      ? 'top-2 left-2'
      : position === 'tr'
        ? 'top-2 right-2'
        : position === 'bl'
          ? 'bottom-2 left-2'
          : 'bottom-2 right-2';

  return (
    <svg
      className={`pointer-events-none absolute h-7 w-7 text-[#D4AF37]/60 ${posClass} ${rotation}`}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <path d="M2 24V6C2 3.79 3.79 2 6 2H24" stroke="currentColor" strokeWidth="1.4" />
      <path d="M6 17V9C6 7.34 7.34 6 9 6H17" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.65" />
      <circle cx="6" cy="6" r="1.8" fill="currentColor" />
      <path d="M2 12L8 6L12 2" stroke="#2DD4BF" strokeWidth="0.8" strokeOpacity="0.5" />
    </svg>
  );
};
