import { useState } from 'react';

interface AtelierImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function AtelierImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
}: AtelierImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E8E2D5] text-[#122620] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="w-10 h-10 text-[#B85D3B] mb-3"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <rect x="4" y="4" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <rect x="22" y="4" width="14" height="14" rx="2" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.5" />
          <rect x="4" y="22" width="14" height="14" rx="2" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.5" />
          <rect x="22" y="22" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="font-serif text-sm text-[#122620]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
