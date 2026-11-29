'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { assetPath } from '@/lib/assets';
import { ensureGsapRegistered, gsap, prefersReducedMotion } from '@/lib/motion';

export function IdentitySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.identity-reveal',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 15%',
            toggleActions: 'play reverse play reverse',
            invalidateOnRefresh: true,
          },
        },
      );

      gsap.fromTo(
        '.identity-photo-mask',
        { clipPath: 'inset(14% 4% 14% 4%)', scale: 0.95, opacity: 0.65 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            end: 'top 20%',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="identity" ref={sectionRef} className="home-about home-snap-section">
      <div className="container about-split">
        <div className="about-copy">
          <span className="eyebrow identity-reveal">School Identity</span>
          <h2 className="identity-reveal">Built on Curiosity, Rigor, and Transformation</h2>
          <p className="about-lead identity-reveal">
            &ldquo;Education at NCSS is not about memorization—it is about transformation, equipping
            students to investigate real challenges and build tangible solutions.&rdquo;
          </p>
          <p className="identity-reveal">
            Founded in 2024 with support from USAID, World Learning, and the Egyptian Ministry of
            Education, New Cairo STEM School merges rigorous high-school curricula with hands-on
            research. Students learn to lead inquiry, collaborate across disciplines, and prepare for
            top universities worldwide.
          </p>
          <div className="about-pillars identity-reveal">
            <div className="about-pillar">
              <strong>10 Challenges</strong>
              <span>Grand Challenges of Egypt</span>
            </div>
            <div className="about-pillar">
              <strong>130 Students</strong>
              <span>Annual Selective Cohort</span>
            </div>
            <div className="about-pillar">
              <strong>2024</strong>
              <span>Founded in New Cairo</span>
            </div>
          </div>
          <div className="identity-reveal">
            <Link href="/about" className="btn btn-primary">
              Read Our Story &amp; Profile <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="about-visual">
          <div className="about-visual__frame identity-photo-mask">
            <img
              src={assetPath('/images/IMG_20250918_103816.jpg')}
              alt="Students collaborating at New Cairo STEM School"
              loading="lazy"
            />
          </div>
          <div className="about-visual__caption identity-reveal">
            <span>NCSS Campus · South Academy, New Cairo</span>
            <span>Residential STEM Community</span>
          </div>
        </div>
      </div>
    </section>
  );
}
