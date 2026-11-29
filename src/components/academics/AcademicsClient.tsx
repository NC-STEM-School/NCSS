'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { assetPath } from '@/lib/assets';
import { ensureGsapRegistered, gsap, prefersReducedMotion } from '@/lib/motion';
import '@/styles/academics.css';

export function AcademicsClient() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      // 1. Hero Entrance (masked headline + image settle)
      const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      heroTl
        .fromTo(
          '.acad-hero__line-inner',
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.1 },
          0.08,
        )
        .fromTo(
          '.acad-hero__media',
          { clipPath: 'inset(10% 4% 10% 4%)', scale: 0.96, opacity: 0.7 },
          { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1, duration: 0.85 },
          0.15,
        );

      // 2. Learning Philosophy — scrubbed image mask + reversible points
      gsap.fromTo(
        '.philosophy-media',
        { clipPath: 'inset(12% 4% 12% 4%)', scale: 0.94 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.acad-philosophy',
            start: 'top 85%',
            end: 'top 20%',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>('.philosophy-point').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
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
      });

      // 3. Capstone — scroll-scrubbed progress rail + reversible stage reveals
      gsap.fromTo(
        '.capstone-rail__fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.capstone-track',
            start: 'top 75%',
            end: 'bottom 35%',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>('.capstone-stage').forEach((stage) => {
        gsap.fromTo(
          stage,
          { opacity: 0, x: 26 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: stage,
              start: 'top 85%',
              end: 'bottom 15%',
              toggleActions: 'play reverse play reverse',
              invalidateOnRefresh: true,
            },
          },
        );
      });

      // 4. Curriculum Ledger — reversible row entrances
      gsap.utils.toArray<HTMLElement>('.curriculum-row').forEach((row) => {
        gsap.fromTo(
          row,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 88%',
              end: 'bottom 12%',
              toggleActions: 'play reverse play reverse',
              invalidateOnRefresh: true,
            },
          },
        );
      });

      // 5. Labs Gallery — scrubbed image reveals
      gsap.utils.toArray<HTMLElement>('.labs-photo-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { clipPath: 'inset(12% 4% 12% 4%)', y: i % 2 === 0 ? 18 : 28 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              end: 'top 35%',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={rootRef}>
      {/* 1. Academic Introduction */}
      <header className="acad-hero">
        <div className="container acad-hero__grid">
          <div>
            <span className="eyebrow">Academic Program</span>
            <h1 className="acad-hero__title">
              <span className="acad-hero__line">
                <span className="acad-hero__line-inner">Inquiry, Capstone</span>
              </span>
              <span className="acad-hero__line">
                <span className="acad-hero__line-inner">Engineering &amp; STEM Rigor</span>
              </span>
            </h1>
            <p className="acad-hero__subtitle">
              At New Cairo STEM School, students learn by investigating scientific questions, preparing
              and presenting coursework, and applying every discipline to semester Capstone prototypes.
            </p>
          </div>

          <div className="acad-hero__media">
            <img
              src={assetPath('/images/Campus/lab 1.jpg')}
              alt="New Cairo STEM School laboratory environment"
            />
          </div>
        </div>
      </header>

      {/* 2. Learning Philosophy */}
      <section className="acad-philosophy">
        <div className="container philosophy-split">
          <div className="philosophy-media-wrap">
            <div className="philosophy-media">
              <img
                src={assetPath('/images/Campus/overview 1.jpg')}
                alt="NCSS students in collaborative academic session"
                loading="lazy"
              />
            </div>
            <p className="philosophy-caption">
              Collaborative, self-led study inside NCSS academic spaces.
            </p>
          </div>

          <div className="philosophy-content">
            <span className="eyebrow">Learning Philosophy</span>
            <h2>Beyond Passive Lectures</h2>
            <p className="philosophy-lead">
              Academics at NCSS combine balanced coursework, classroom interactivity, and self-led
              preparation—building independent thinkers rather than rote test-takers.
            </p>

            <ul className="philosophy-points">
              <li className="philosophy-point">
                <h3>Self-Led Preparation &amp; Presentation</h3>
                <p>
                  Students prepare lessons and present concepts to their peers rather than relying
                  solely on teacher-delivered lectures.
                </p>
              </li>
              <li className="philosophy-point">
                <h3>Guided Faculty Mentorship</h3>
                <p>
                  Teachers act as mentors and facilitators, guiding scientific inquiry and providing
                  structured academic feedback.
                </p>
              </li>
              <li className="philosophy-point">
                <h3>Communication &amp; Critical Thinking</h3>
                <p>
                  Regular presentations and seminar-style discussions strengthen technical
                  communication, analytical reasoning, and academic confidence.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Capstone Experience */}
      <section className="acad-capstone">
        <div className="container">
          <div className="capstone-header">
            <span className="eyebrow">Interdisciplinary Engineering</span>
            <h2>The Semester Capstone Process</h2>
            <p>
              Every semester, student teams address the 10 current Grand Challenges facing Egypt by
              linking knowledge across every subject they study into a structured engineering cycle.
            </p>
          </div>

          <div className="capstone-track">
            <div className="capstone-rail" aria-hidden="true">
              <div className="capstone-rail__fill" />
            </div>

            <div className="capstone-stages">
              <article className="capstone-stage">
                <div>
                  <span className="capstone-stage__label">Stage 01</span>
                  <h3>Grand Challenges &amp; Brainstorming</h3>
                </div>
                <p>
                  Teams select a problem rooted in Egypt&apos;s 10 Grand Challenges, analyze its
                  scientific constraints, and connect concepts from Biology, Chemistry, Physics,
                  Geology, Mathematics, and Computer Science.
                </p>
              </article>

              <article className="capstone-stage">
                <div>
                  <span className="capstone-stage__label">Stage 02</span>
                  <h3>Research &amp; Solution Design</h3>
                </div>
                <p>
                  Students conduct literature and laboratory research, evaluate prior solutions, and
                  design a testable engineering approach tailored to measurable design requirements.
                </p>
              </article>

              <article className="capstone-stage">
                <div>
                  <span className="capstone-stage__label">Stage 03</span>
                  <h3>Journals, Portfolios, Posters &amp; Prototypes</h3>
                </div>
                <p>
                  Teams construct working prototypes in the Fab Lab and Robotics Lab while documenting
                  their methodology in scientific journals, engineering portfolios, and formal research
                  posters.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Subjects & Curriculum */}
      <section className="acad-curriculum">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Academic Program</span>
            <h2 className="section-title">Subjects &amp; Curriculum</h2>
            <p className="section-subtitle">
              A balanced curriculum spanning natural sciences, mathematics, languages, computer science,
              and humanities.
            </p>
          </div>

          <div className="curriculum-ledger">
            <div className="curriculum-row">
              <h3 className="curriculum-row__group">Sciences</h3>
              <ul className="curriculum-row__list">
                <li>Biology</li>
                <li>Chemistry</li>
                <li>Physics</li>
                <li>Geology</li>
              </ul>
            </div>

            <div className="curriculum-row">
              <h3 className="curriculum-row__group">Mathematics</h3>
              <ul className="curriculum-row__list">
                <li>Pure Mathematics</li>
                <li>Mechanics</li>
              </ul>
            </div>

            <div className="curriculum-row">
              <h3 className="curriculum-row__group">Languages</h3>
              <ul className="curriculum-row__list">
                <li>Arabic</li>
                <li>English</li>
                <li>French or German</li>
              </ul>
            </div>

            <div className="curriculum-row">
              <h3 className="curriculum-row__group">Technology &amp; Humanities</h3>
              <ul className="curriculum-row__list">
                <li>Computer Science</li>
                <li>Social Studies</li>
                <li>Religion</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Labs & Facilities */}
      <section className="acad-labs">
        <div className="container labs-editorial-grid">
          <div>
            <span className="eyebrow">Practical Application</span>
            <h2 className="section-title">Labs &amp; Facilities</h2>
            <p className="section-subtitle">
              Specialized laboratories integrated directly into coursework and Capstone prototyping.
            </p>

            <ul className="labs-inventory">
              <li>
                <strong>Science Laboratories</strong>
                <span>Dedicated Physics Lab, Chemistry Lab, Biology Lab, and Geology Lab.</span>
              </li>
              <li>
                <strong>Fabrication &amp; Robotics</strong>
                <span>
                  Fully equipped Fabrication Lab (Fab Lab) and Robotics Lab for engineering and design.
                </span>
              </li>
              <li>
                <strong>Language Laboratory</strong>
                <span>Dedicated Language Lab supporting communication and presentation practice.</span>
              </li>
            </ul>
          </div>

          <div className="labs-photo-stack">
            <figure className="labs-photo-card labs-photo-card--wide">
              <img src={assetPath('/images/Campus/lab 2.jpg')} alt="NCSS Fabrication and Robotics Lab" loading="lazy" />
            </figure>
            <figure className="labs-photo-card">
              <img src={assetPath('/images/Campus/lab 3.jpg')} alt="NCSS Science Lab" loading="lazy" />
            </figure>
            <figure className="labs-photo-card">
              <img src={assetPath('/images/Campus/lab 4.jpg')} alt="NCSS Laboratory Equipment" loading="lazy" />
            </figure>
          </div>
        </div>
      </section>

      {/* 6. Weekly Activity Sessions & Closing */}
      <section className="acad-activities">
        <div className="container activities-band">
          <div>
            <span className="eyebrow">Balanced Education</span>
            <h2>Weekly Activity Sessions</h2>
            <p>
              Alongside academic coursework, weekly Activity Sessions allow every student to choose a
              creative or athletic outlet—ensuring a balanced residential school experience.
            </p>
            <div className="activities-options" aria-label="Weekly activity choices">
              <span className="activities-option">Art</span>
              <span className="activities-option">Music</span>
              <span className="activities-option">Sports</span>
              <span className="activities-option">Reading</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', alignItems: 'flex-start' }}>
            <Link href="/extracurriculars" className="btn btn-primary">
              Explore Extracurriculars &amp; Clubs <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/admissions" className="btn btn-outline">
              View 2026/2027 Admissions
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
