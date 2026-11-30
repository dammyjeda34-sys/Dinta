import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'white';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const DintaLogo: React.FC<LogoProps> = ({
  variant = 'dark',
  className = '',
  size = 'md',
}) => {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-14',
    xl: 'h-20',
  };

  const imageSrc =
    variant === 'white'
      ? '/images/dinta_logo_white.png'
      : '/images/dinta_logo_dark.png';

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src={imageSrc}
        alt="Dinta"
        className={`${sizeClasses[size]} w-auto object-contain transition-transform duration-200 hover:scale-[1.02]`}
      />
    </div>
  );
};
