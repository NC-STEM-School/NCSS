'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { COMPETITIONS_DATA } from '@/data/competitions';
import { SCHOOL_LEADERSHIP } from '@/data/staff';
import { assetPath } from '@/lib/assets';
import { ensureGsapRegistered, gsap, prefersReducedMotion } from '@/lib/motion';

export function AchievementsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.spotlight-reveal',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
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

  const featuredHonors = COMPETITIONS_DATA.slice(0, 3);

  return (
    <section id="achievements" ref={sectionRef} className="home-leadership home-snap-section">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow">Impact &amp; Mentorship</span>
            <h2 className="section-title">Verified Honors &amp; School Leadership</h2>
          </div>
          <Link href="/staff" className="btn btn-outline">
            Faculty Directory <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="spotlight-layout">
          <div className="honors-ledger spotlight-reveal">
            <h3 className="ledger-heading">Recent Competition Placements</h3>
            <ul className="ledger-list">
              {featuredHonors.map((item) => (
                <li key={item.id}>
                  <Link href="/extracurriculars/competitions" className="ledger-row">
                    <div>
                      <span className="ledger-meta">{item.level} · {item.date}</span>
                      <h4>{item.name}</h4>
                      <p>{item.award}</p>
                    </div>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="leadership-pair spotlight-reveal">
            {SCHOOL_LEADERSHIP.map((leader) => (
              <article key={leader.name} className="leader-card">
                <div className="leader-card__media">
                  <img src={assetPath(leader.image)} alt={`${leader.name}, ${leader.role}`} loading="lazy" />
                </div>
                <div className="leader-card__body">
                  <span className="leader-card__role">{leader.role}</span>
                  <h3>{leader.name}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
