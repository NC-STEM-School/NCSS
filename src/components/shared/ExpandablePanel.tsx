'use client';

import { useId, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { assetPath } from '@/lib/assets';

interface ExpandablePanelProps {
  title: string;
  summary: string;
  badges?: Array<{ label: string; gold?: boolean }>;
  thumbnailUrl?: string;
  fallbackThumbnail?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

export function ExpandablePanel({
  title,
  summary,
  badges = [],
  thumbnailUrl,
  fallbackThumbnail = '/images/logo.png',
  defaultOpen = false,
  children,
}: ExpandablePanelProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [imgSrc, setImgSrc] = useState(thumbnailUrl ? assetPath(thumbnailUrl) : '');
  const contentId = useId();
  const prefersReduced = useReducedMotion();

  return (
    <article className={`accordion-panel${isOpen ? ' is-open' : ''}`}>
      <button
        type="button"
        className="accordion-trigger"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <div className="accordion-trigger__main">
          {imgSrc && (
            <img
              src={imgSrc}
              alt={`${title} thumbnail`}
              className="accordion-trigger__thumb"
              onError={() => setImgSrc(assetPath(fallbackThumbnail))}
            />
          )}
          <div className="accordion-trigger__titles">
            {badges.length > 0 && (
              <div className="accordion-trigger__badges">
                {badges.map((b) => (
                  <span key={b.label} className={`badge${b.gold ? ' badge--gold' : ''}`}>
                    {b.label}
                  </span>
                ))}
              </div>
            )}
            <h3 className="accordion-trigger__title">{title}</h3>
            <p className="accordion-trigger__summary">{summary}</p>
          </div>
        </div>
        <span className="accordion-trigger__chevron" aria-hidden="true">
          <ChevronDown size={18} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={contentId}
            initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={prefersReduced ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="accordion-content">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
