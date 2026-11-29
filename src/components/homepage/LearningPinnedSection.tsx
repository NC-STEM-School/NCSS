'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, FlaskConical, Layers, Lightbulb } from 'lucide-react';
import { assetPath } from '@/lib/assets';
import { ensureGsapRegistered, gsap, prefersReducedMotion, ScrollTrigger } from '@/lib/motion';

const STAGES = [
  {
    id: 'inquiry',
    label: '01 · Methodology',
    title: 'Self-Led Inquiry & Presentations',
    description:
      'Rather than relying solely on passive lectures, students prepare lessons, investigate primary scientific literature, and present findings under faculty mentorship.',
    image: '/images/Campus/overview 1.jpg',
    alt: 'Students presenting and collaborating at NCSS',
    Icon: Lightbulb,
  },
  {
    id: 'capstone',
    label: '02 · Engineering',
    title: 'Semester Capstone Projects',
    description:
      'Every semester, student teams address Egypt’s 10 Grand Challenges by integrating Biology, Chemistry, Physics, Geology, Mathematics, and Computer Science into working prototypes.',
    image: '/images/Campus/lab 2.jpg',
    alt: 'NCSS students engineering Capstone prototypes',
    Icon: Layers,
  },
  {
    id: 'labs',
    label: '03 · Infrastructure',
    title: 'Fab Lab, Robotics & Science Labs',
    description:
      'Dedicated Physics, Chemistry, Biology, Geology, and Language labs alongside a fully equipped Fabrication Lab (Fab Lab) and Robotics Lab for hands-on experimentation.',
    image: '/images/Campus/lab 1.jpg',
    alt: 'Specialized science and fabrication laboratory at NCSS',
    Icon: FlaskConical,
  },
];

export function LearningPinnedSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    ensureGsapRegistered();

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=150%',
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const next = Math.min(STAGES.length - 1, Math.floor(self.progress * STAGES.length));
          setActiveStage((prev) => (prev !== next ? next : prev));
        },
      });

      return () => trigger.kill();
    });

    return () => mm.revert();
  }, []);

  const current = STAGES[activeStage];

  return (
    <section id="learning" ref={sectionRef} className="home-stem home-snap-section">
      <div className="container stem-layout">
        <div className="stem-intro">
          <span className="eyebrow">Academics &amp; Capstone</span>
          <h2>Learning Through Research and Real-World Engineering</h2>
          <p>
            NCSS merges self-led inquiry with interdisciplinary Capstone engineering—turning every
            semester into an applied research cycle.
          </p>

          <div className="stem-stage-visual" aria-live="polite">
            <img src={assetPath(current.image)} alt={current.alt} loading="lazy" />
            <div className="stem-stage-visual__bar">
              <span>{current.label}</span>
              <div className="stem-progress-dots" aria-hidden="true">
                {STAGES.map((s, idx) => (
                  <span
                    key={s.id}
                    className={`stem-progress-dot${idx === activeStage ? ' is-active' : ''}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginTop: 'var(--space-5)' }}>
            <Link href="/academics" className="btn btn-accent">
              Explore Curriculum &amp; Labs <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="stem-pillars">
          {STAGES.map((stage, idx) => {
            const Icon = stage.Icon;
            const isActive = idx === activeStage;
            return (
              <button
                key={stage.id}
                type="button"
                className={`stem-pillar${isActive ? ' is-active' : ''}`}
                onClick={() => setActiveStage(idx)}
                aria-pressed={isActive}
              >
                <div className="stem-pillar__icon" aria-hidden="true">
                  <Icon size={22} />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <span className="stem-pillar__kicker">{stage.label}</span>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
