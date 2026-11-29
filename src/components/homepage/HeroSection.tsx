'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { assetPath } from '@/lib/assets';
import { ensureGsapRegistered, gsap, prefersReducedMotion } from '@/lib/motion';

interface HeroSectionProps {
  onExploreClick: () => void;
}

export function HeroSection({ onExploreClick }: HeroSectionProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        '.hero-media-inner',
        { scale: 1.07 },
        { scale: 1, duration: 1.25, ease: 'power2.out' },
        0,
      )
        .fromTo(
          '.hero-kicker',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6 },
          0.12,
        )
        .fromTo(
          '.hero-line-inner',
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.78, stagger: 0.1 },
          0.22,
        )
        .fromTo(
          '.hero-copy-reveal',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.08 },
          0.45,
        )
        .fromTo(
          '.hero-aside',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.5,
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={rootRef} className="hero home-snap-section">
      <div className="hero-media" aria-hidden="true">
        <div className="hero-media-inner">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={assetPath('/images/new_hero_image.jpg')}
            className="hero-video"
          >
            <source src={assetPath('/images/school imaage.mp4')} type="video/mp4" />
          </video>
        </div>
        <div className="hero-scrim" />
      </div>

      <div className="container hero-grid">
        <div>
          <div className="hero-kicker">
            Ministry of Education &amp; Technical Education · Egypt STEM Network
          </div>

          <h1 className="hero-title">
            <span className="hero-line">
              <span className="hero-line-inner">Where Inquiry Meets</span>
            </span>
            <span className="hero-line">
              <span className="hero-line-inner">
                <em>Scientific Excellence</em>
              </span>
            </span>
          </h1>

          <p className="hero-subtitle hero-copy-reveal">
            New Cairo STEM School — Science, Technology, Engineering &amp; Mathematics
          </p>
          <p className="hero-description hero-copy-reveal">
            A residential public STEM high school in New Cairo empowering Egypt&apos;s brightest young
            minds through research-driven learning, semester Capstone engineering, and collaborative
            campus life.
          </p>

          <div className="hero-actions hero-copy-reveal">
            <Link href="/admissions" className="btn btn-accent">
              Admissions 2026/2027 <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/academics" className="btn btn-outline-light">
              Explore Academics
            </Link>
          </div>
        </div>

        <aside className="hero-aside" aria-label="School Snapshot">
          <div className="hero-aside__brand">
            <img src={assetPath('/images/logo.png')} alt="NCSS Crest" />
            <div>
              <strong>New Cairo STEM School</strong>
              <span>South Academy, New Cairo</span>
            </div>
          </div>
          <ul className="hero-facts">
            <li>
              <span>Established</span>
              <strong>2024</strong>
            </li>
            <li>
              <span>Annual Cohort</span>
              <strong>130 Students (65B / 65G)</strong>
            </li>
            <li>
              <span>Instruction</span>
              <strong>English · Inquiry-Based</strong>
            </li>
            <li>
              <span>Campus Model</span>
              <strong>Full Boarding &amp; Labs</strong>
            </li>
          </ul>
        </aside>
      </div>

      <button type="button" className="hero-scroll-cue" onClick={onExploreClick}>
        <span>Scroll to explore</span>
        <ArrowDown size={16} aria-hidden="true" />
      </button>
    </section>
  );
}
