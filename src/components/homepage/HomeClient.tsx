'use client';

import { useEffect, useState } from 'react';
import { HeroSection } from './HeroSection';
import { IdentitySection } from './IdentitySection';
import { LearningPinnedSection } from './LearningPinnedSection';
import { StudentLifeSection } from './StudentLifeSection';
import { AchievementsSection } from './AchievementsSection';
import { CampusParallaxSection } from './CampusParallaxSection';
import { ClosingSection } from './ClosingSection';
import '@/styles/home.css';

const SECTIONS = [
  { id: 'home', label: 'Hero' },
  { id: 'identity', label: 'School Identity' },
  { id: 'learning', label: 'Learning Experience' },
  { id: 'student-life', label: 'Student Life' },
  { id: 'achievements', label: 'Honors & Leadership' },
  { id: 'campus', label: 'Campus Experience' },
  { id: 'closing', label: 'Admissions & Location' },
];

export function HomeClient() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('home-snap-active');

    const sectionEls = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sectionEls.findIndex((el) => el === entry.target);
            if (idx !== -1) setActiveIndex(idx);
          }
        });
      },
      { threshold: 0.35 },
    );

    sectionEls.forEach((el) => observer.observe(el));

    return () => {
      html.classList.remove('home-snap-active');
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <nav className="snap-rail" aria-label="Homepage section navigation">
        {SECTIONS.map((sec, idx) => (
          <button
            key={sec.id}
            type="button"
            className={`snap-rail__dot${activeIndex === idx ? ' is-active' : ''}`}
            aria-label={`Jump to ${sec.label}`}
            aria-current={activeIndex === idx ? 'true' : undefined}
            onClick={() => scrollToSection(sec.id)}
          />
        ))}
      </nav>

      <main>
        <HeroSection onExploreClick={() => scrollToSection('identity')} />
        <IdentitySection />
        <LearningPinnedSection />
        <StudentLifeSection />
        <AchievementsSection />
        <CampusParallaxSection />
        <ClosingSection />
      </main>
    </>
  );
}
