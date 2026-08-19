import React from 'react';

interface PapaLogoProps {
  className?: string;
  variant?: 'full' | 'icon' | 'white';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const PapaMustacheIcon: React.FC<{
  className?: string;
  color?: 'red' | 'yellow' | 'white' | string;
  size?: number;
}> = ({ className = '', color = 'red', size = 36 }) => {
  const fillColor =
    color === 'red'
      ? '#FF3008'
      : color === 'yellow'
      ? '#FFD43B'
      : color === 'white'
      ? '#FFFFFF'
      : color;

  return (
    <svg
      width={size}
      height={(size * 22) / 38}
      viewBox="0 0 100 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block flex-shrink-0 ${className}`}
    >
      <path
        d="M50 35C45.2 24.5 35.8 14 22 14C11.5 14 3.5 21 0.5 30C-0.3 32.5 0.1 35.2 1.8 37C4 39.5 7.8 40.5 11 39C19 35.2 27.5 32 36 34.5C41.8 36.2 46.5 41.5 50 47C53.5 41.5 58.2 36.2 64 34.5C72.5 32 81 35.2 89 39C92.2 40.5 96 39.5 98.2 37C99.9 35.2 100.3 32.5 99.5 30C96.5 21 88.5 14 78 14C64.2 14 54.8 24.5 50 35Z"
        fill={fillColor}
      />
    </svg>
  );
};

export const PapaFullLogo: React.FC<PapaLogoProps> = ({
  className = '',
  variant = 'full',
  size = 'md',
}) => {
  const scale =
    size === 'sm'
      ? 'h-8'
      : size === 'md'
      ? 'h-10 sm:h-11'
      : size === 'lg'
      ? 'h-14 sm:h-16'
      : 'h-20';

  if (variant === 'icon') {
    return <PapaMustacheIcon size={size === 'sm' ? 28 : size === 'lg' ? 48 : 36} color="yellow" />;
  }

  return (
    <div className={`flex items-center space-x-2.5 sm:space-x-3 select-none ${className}`}>
      {/* Red Mustache Symbol from full_logo.png */}
      <div className="flex-shrink-0">
        <PapaMustacheIcon
          size={size === 'sm' ? 32 : size === 'lg' ? 56 : 42}
          color={variant === 'white' ? 'white' : 'red'}
        />
      </div>

      {/* Brand Typographic Wordmark */}
      <div className="flex flex-col justify-center leading-none">
        <span
          className={`font-[900] tracking-wider uppercase font-['Rubik',sans-serif] ${
            variant === 'white' ? 'text-white' : 'text-[#FF3008]'
          } ${
            size === 'sm'
              ? 'text-lg tracking-wide'
              : size === 'lg'
              ? 'text-3xl sm:text-4xl'
              : 'text-2xl sm:text-2xl font-black'
          }`}
          style={{ letterSpacing: '0.04em' }}
        >
          PAPA
        </span>
        <div className="flex items-center space-x-1 mt-0.5">
          <span
            className={`font-black uppercase tracking-[0.28em] font-['Rubik',sans-serif] ${
              variant === 'white' ? 'text-yellow-300' : 'text-[#FFD034]'
            } ${size === 'sm' ? 'text-[9px]' : size === 'lg' ? 'text-sm' : 'text-[11px]'}`}
          >
            — PIZZA —
          </span>
        </div>
      </div>
    </div>
  );
};
