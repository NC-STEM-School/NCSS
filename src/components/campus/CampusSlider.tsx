'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { assetPath } from '@/lib/assets';

interface SliderProps {
  images: string[];
  label: string;
}

export function CampusSlider({ images, label }: SliderProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [images.length]);

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  return (
    <div className="slider" aria-label={label}>
      <div className="slides" style={{ transform: `translateX(-${index * 100}%)` }}>
        {images.map((src, i) => (
          <img key={src} src={assetPath(src)} alt={`${label} ${i + 1}`} />
        ))}
      </div>

      <button
        type="button"
        className="slider-arrow slider-arrow--prev"
        aria-label="Previous photo"
        onClick={prev}
      >
        <ChevronLeft size={20} aria-hidden="true" />
      </button>

      <button
        type="button"
        className="slider-arrow slider-arrow--next"
        aria-label="Next photo"
        onClick={next}
      >
        <ChevronRight size={20} aria-hidden="true" />
      </button>

      <div className="controls">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`control-btn${i === index ? ' active' : ''}`}
            aria-label={`Slide ${i + 1}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
