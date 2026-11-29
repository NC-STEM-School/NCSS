'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { ensureGsapRegistered, gsap, prefersReducedMotion } from '@/lib/motion';

export type RevealVariant = 'up' | 'mask' | 'left' | 'right' | 'scrub-mask' | 'scrub-scale';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
}

export function ScrollReveal({
  children,
  className = '',
  variant = 'up',
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !ref.current) return;
    ensureGsapRegistered();

    const el = ref.current;
    const ctx = gsap.context(() => {
      if (variant === 'scrub-mask') {
        gsap.fromTo(
          el,
          { clipPath: 'inset(14% 4% 14% 4%)', scale: 0.96, opacity: 0.65 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: 'top 30%',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          },
        );
      } else if (variant === 'scrub-scale') {
        gsap.fromTo(
          el,
          { scale: 0.92, y: 24, opacity: 0.6 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: 'top 35%',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          },
        );
      } else if (variant === 'mask') {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0% 0% 100% 0%)', y: 24, opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            opacity: 1,
            duration: 0.72,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              end: 'bottom 12%',
              toggleActions: 'play reverse play reverse',
              invalidateOnRefresh: true,
            },
          },
        );
      } else {
        const fromVars =
          variant === 'left'
            ? { opacity: 0, x: -28 }
            : variant === 'right'
              ? { opacity: 0, x: 28 }
              : { opacity: 0, y: 24 };

        gsap.fromTo(el, fromVars, {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.6,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            end: 'bottom 12%',
            toggleActions: 'play reverse play reverse',
            invalidateOnRefresh: true,
          },
        });
      }
    }, ref);

    return () => ctx.revert();
  }, [variant, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
