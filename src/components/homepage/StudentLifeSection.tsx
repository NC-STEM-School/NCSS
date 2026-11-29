'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { assetPath } from '@/lib/assets';
import { ensureGsapRegistered, gsap, prefersReducedMotion } from '@/lib/motion';

const PATHWAYS = [
  {
    index: '01',
    title: 'Competitions',
    subtitle: 'IEEE IC-SIT, IC-ESI & National Honors',
    description:
      'Student teams translating Capstone engineering and independent research into national and international competition placements.',
    href: '/extracurriculars/competitions',
    image: '/images/gallery2.jpg',
    alt: 'NCSS students competing in scientific events',
  },
  {
    index: '02',
    title: 'Exchange Programs',
    subtitle: 'Woman 2 Woman & STEM Network',
    description:
      'Competitive leadership cohorts and cross-cultural academic readiness within Egypt’s national STEM schools network.',
    href: '/extracurriculars/exchange-programs',
    image: '/images/Campus/overview 2.jpg',
    alt: 'NCSS student exchange and leadership community',
  },
  {
    index: '03',
    title: 'Student Clubs',
    subtitle: 'Elevia Academy, Nutshell & Campus Societies',
    description:
      'Student-founded organizations producing free STEM curriculum lessons, study guides, and community events.',
    href: '/extracurriculars/clubs',
    image: '/images/Campus/lab 3.jpg',
    alt: 'NCSS student-led clubs and workshops',
  },
];

export function StudentLifeSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pathway-row-card',
        { opacity: 0, y: 32, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            end: 'bottom 14%',
            toggleActions: 'play reverse play reverse',
            invalidateOnRefresh: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="student-life" ref={sectionRef} className="home-student-life home-snap-section">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow">Beyond the Classroom</span>
            <h2 className="section-title">Student Life &amp; Extracurriculars</h2>
          </div>
          <Link href="/extracurriculars" className="btn btn-outline">
            All Extracurriculars <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="pathway-editorial-grid">
          {PATHWAYS.map((item) => (
            <Link key={item.href} href={item.href} className="pathway-row-card">
              <div className="pathway-row-card__media">
                <img src={assetPath(item.image)} alt={item.alt} loading="lazy" />
              </div>
              <div className="pathway-row-card__body">
                <span className="pathway-row-card__index">{item.index} · {item.subtitle}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="pathway-row-card__cta">
                  Explore {item.title} <ArrowRight size={16} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
