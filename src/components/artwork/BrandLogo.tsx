import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showText?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  showText = true,
  className = '',
}) => {
  const isLight = variant === 'light';
  const markBg = isLight ? '#DCEFEB' : '#123F46';
  const markAccent = isLight ? '#123F46' : '#FAFAF6';
  const pulseColor = '#D6E98B';
  const textColor = isLight ? 'text-[#FAFAF6]' : 'text-[#123F46]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimal architectural shield / organic pet ear silhouette */}
        <path
          d="M7 9.5C7 6.8 9.8 5.2 12.1 6.6L14.8 8.3C16.8 7.8 19.2 7.8 21.2 8.3L23.9 6.6C26.2 5.2 29 6.8 29 9.5V19.5C29 25.9 24.1 31 18 31C11.9 31 7 25.9 7 19.5V9.5Z"
          fill={markBg}
        />
        {/* Subtle medical cross */}
        <path
          d="M18 12.5V22.5M13 17.5H23"
          stroke={markAccent}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Heartbeat accent trace */}
        <path
          d="M9.5 23.2H13.6L15.4 20.4L17.6 25.5L19.8 22.1L21.3 23.2H26.5"
          stroke={pulseColor}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showText && (
        <span className={`font-display text-lg font-bold tracking-tight ${textColor}`}>
          Linden Veterinary
        </span>
      )}
    </span>
  );
};
