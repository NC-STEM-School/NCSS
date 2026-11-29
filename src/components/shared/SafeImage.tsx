'use client';

import { useState } from 'react';
import { assetPath } from '@/lib/assets';

interface SafeImageProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
}

export function SafeImage({ src, fallbackSrc, alt, className }: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(assetPath(src));

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      onError={() => {
        const fb = assetPath(fallbackSrc);
        if (currentSrc !== fb) setCurrentSrc(fb);
      }}
    />
  );
}
