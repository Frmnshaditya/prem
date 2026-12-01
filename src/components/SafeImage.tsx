import React, { useState } from 'react';
import { GununganMotif } from './JavaneseOrnaments';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Sekar & Bagas',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-b from-[#420E1B] to-[#6E1828] text-[#D2B47A] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <GununganMotif className="w-16 h-24 text-[#D2B47A]/70 mb-3" />
        <p className="font-display text-sm tracking-wide text-[#F5F0E5]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
