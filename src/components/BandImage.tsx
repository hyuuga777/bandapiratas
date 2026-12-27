import { useState } from 'react';
import { Camera } from 'lucide-react';

interface BandImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function BandImage({
  src,
  alt,
  className = 'w-full h-auto object-cover',
  loading = 'eager',
}: BandImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full aspect-[4/3] bg-gradient-to-br from-tertiary via-surface-container-low to-surface flex flex-col items-center justify-center gap-gutter-sm p-gutter-lg text-center"
      >
        <Camera className="w-10 h-10 text-secondary" aria-hidden="true" />
        <span className="font-headline text-headline-sm text-on-surface uppercase tracking-wide">
          Banda Os Piratas
        </span>
        <span className="font-body text-body-sm text-on-surface-variant max-w-xs">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
