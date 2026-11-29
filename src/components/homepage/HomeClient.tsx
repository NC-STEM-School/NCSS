'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowRight,
  Facebook,
  FlaskConical,
  Layers,
  Lightbulb,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { SCHOOL_CONTACT } from '@/data/school';
import { assetPath } from '@/lib/assets';
import '@/styles/home.css';

const SECTIONS = [
  { id: 'home', label: 'Hero' },
  { id: 'about', label: 'About NCSS' },
  { id: 'stem-experience', label: 'STEM & Capstone' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'campus-opportunities', label: 'Extracurriculars & Campus' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'location', label: 'Location' },
];

export function HomeClient() {
  const [activeIndex, setActiveIndex] = useState(0);
  const wheelLockRef = useRef(0);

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
      { threshold: 0.45 },
    );

    sectionEls.forEach((el) => observer.observe(el));

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onWheel = (e: WheelEvent) => {
      if (prefersReduced || window.innerWidth < 992) return;
      if (Math.abs(e.deltaY) < 22) return;

      const now = Date.now();
      if (now - wheelLockRef.current < 620) {
        e.preventDefault();
        return;
      }

      const navHeight = 76;
      const currentIdx = sectionEls.reduce((best, el, idx) => {
        const dist = Math.abs(el.getBoundingClientRect().top - navHeight);
        const bestDist = Math.abs(sectionEls[best].getBoundingClientRect().top - navHeight);
        return dist < bestDist ? idx : best;
      }, 0);

      const currentEl = sectionEls[currentIdx];
      const rect = currentEl.getBoundingClientRect();

      // If section overflows viewport, let user scroll inside it before snapping out
      if (e.deltaY > 0 && rect.bottom > window.innerHeight + 24) return;
      if (e.deltaY < 0 && rect.top < navHeight - 24) return;

      const nextIdx = e.deltaY > 0 ? currentIdx + 1 : currentIdx - 1;
      if (nextIdx >= 0 && nextIdx < sectionEls.length) {
        e.preventDefault();
        wheelLockRef.current = now;
        sectionEls[nextIdx].scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      html.classList.remove('home-snap-active');
      observer.disconnect();
      window.removeEventListener('wheel', onWheel);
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
        {/* 1. Hero */}
        <section id="home" className="hero home-snap-section">
          <div className="hero-media" aria-hidden="true">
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
            <div className="hero-scrim" />
          </div>

          <div className="container hero-grid">
            <div>
              <div className="hero-kicker">
                Ministry of Education &amp; Technical Education · Egypt STEM Network
              </div>
              <h1 className="hero-title">
                Where Inquiry Meets <em>Scientific Excellence</em>
              </h1>
              <p className="hero-subtitle">
                New Cairo STEM School — Science, Technology, Engineering &amp; Mathematics
              </p>
              <p className="hero-description">
                A residential public STEM high school in New Cairo empowering Egypt&apos;s brightest young
                minds through research-driven learning, semester Capstone engineering, and collaborative
                campus life.
              </p>
              <div className="hero-actions">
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

          <button
            type="button"
            className="hero-scroll-cue"
            onClick={() => scrollToSection('about')}
          >
            <span>Scroll to explore</span>
            <ArrowDown size={16} aria-hidden="true" />
          </button>
        </section>

        {/* 2. About & Philosophy */}
        <section id="about" className="home-about home-snap-section">
          <div className="container about-split">
            <div className="about-copy">
              <span className="eyebrow">Educational Philosophy</span>
              <h2>Built on Curiosity, Rigor, and Transformation</h2>
              <p className="about-lead">
                &ldquo;Education at NCSS is not about memorization—it is about transformation, equipping
                students to investigate real challenges and build tangible solutions.&rdquo;
              </p>
              <p>
                Founded in 2024 with support from USAID, World Learning, and the Egyptian Ministry of
                Education, New Cairo STEM School merges rigorous high-school curricula with hands-on
                research. Students learn to lead inquiry, collaborate across disciplines, and prepare for
                top universities worldwide.
              </p>
              <div className="about-pillars">
                <div className="about-pillar">
                  <strong>10 Challenges</strong>
                  <span>Grand Challenges of Egypt</span>
                </div>
                <div className="about-pillar">
                  <strong>Fab &amp; Sci Labs</strong>
                  <span>Specialized Research Spaces</span>
                </div>
                <div className="about-pillar">
                  <strong>1st &amp; 2nd Gen</strong>
                  <span>Pioneering Student Cohorts</span>
                </div>
              </div>
              <Link href="/about" className="btn btn-primary">
                Read Our Story &amp; Profile <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="about-visual">
              <div className="about-visual__frame">
                <img
                  src={assetPath('/images/IMG_20250918_103816.jpg')}
                  alt="Students collaborating at New Cairo STEM School"
                />
              </div>
              <div className="about-visual__caption">
                <span>NCSS Campus · South Academy, New Cairo</span>
                <span>Residential STEM Community</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. STEM & Capstone */}
        <section id="stem-experience" className="home-stem home-snap-section">
          <div className="container stem-layout">
            <div className="stem-intro">
              <span className="eyebrow">Academics &amp; Capstone</span>
              <h2>Learning Through Research and Real-World Engineering</h2>
              <p>
                Rather than relying solely on passive lectures, NCSS students prepare lessons, present
                findings, and integrate Biology, Chemistry, Physics, Geology, Pure Mathematics, Mechanics,
                and Computer Science into semester-long Capstone projects.
              </p>
              <Link href="/academics" className="btn btn-accent">
                Explore Curriculum &amp; Labs
              </Link>
            </div>

            <div className="stem-pillars">
              <article className="stem-pillar">
                <div className="stem-pillar__icon" aria-hidden="true">
                  <Lightbulb size={22} />
                </div>
                <div>
                  <h3>Self-Led Inquiry &amp; Presentations</h3>
                  <p>
                    Students actively research, prepare, and present concepts under faculty
                    mentorship—developing critical thinking, technical communication, and confidence.
                  </p>
                </div>
              </article>

              <article className="stem-pillar">
                <div className="stem-pillar__icon" aria-hidden="true">
                  <Layers size={22} />
                </div>
                <div>
                  <h3>Semester Capstone Projects</h3>
                  <p>
                    Every semester, teams tackle Egypt&apos;s 10 Grand Challenges by writing scientific
                    journals, building engineering portfolios, designing posters, and constructing
                    prototypes.
                  </p>
                </div>
              </article>

              <article className="stem-pillar">
                <div className="stem-pillar__icon" aria-hidden="true">
                  <FlaskConical size={22} />
                </div>
                <div>
                  <h3>Fab Lab, Robotics &amp; Science Labs</h3>
                  <p>
                    Dedicated Physics, Chemistry, Biology, Geology, and Language labs alongside a fully
                    equipped Fabrication Lab (Fab Lab) and Robotics Lab.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 4. Leadership */}
        <section id="leadership" className="home-leadership home-snap-section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">School Leadership</span>
              <h2 className="section-title">Guided by Dedicated Educators</h2>
              <p className="section-subtitle">
                Behind every student&apos;s breakthrough stands a mentor who challenges, guides, and
                inspires.
              </p>
            </div>

            <div className="leadership-grid">
              <article className="leader-card">
                <div className="leader-card__media">
                  <img
                    src={assetPath('/images/Dr.marwa.png')}
                    alt="Dr. Marwa Elmoursy, School Principal"
                  />
                </div>
                <div className="leader-card__body">
                  <h3>Dr. Marwa Elmoursy</h3>
                  <p>School Principal</p>
                </div>
              </article>

              <article className="leader-card">
                <div className="leader-card__media">
                  <img
                    src={assetPath('/images/IMG_20250918_130414.jpg')}
                    alt="Dr. Akef Eltahawy, School Deputy"
                  />
                </div>
                <div className="leader-card__body">
                  <h3>Dr. Akef Eltahawy</h3>
                  <p>School Deputy</p>
                </div>
              </article>

              <div className="leadership-quote-panel">
                <blockquote>
                  &ldquo;Every bright mind grows through the inspiration of educators. Our staff are the
                  heart of every achievement at New Cairo STEM School.&rdquo;
                </blockquote>
                <div>
                  <Link href="/staff" className="btn btn-outline">
                    Meet All Faculty &amp; Staff
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Extracurriculars & Campus */}
        <section id="campus-opportunities" className="home-opportunities home-snap-section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Beyond the Classroom</span>
              <h2 className="section-title">Extracurriculars &amp; Campus Life</h2>
              <p className="section-subtitle">
                A residential community where academic ambition meets competitions, exchange programs,
                student clubs, and athletics.
              </p>
            </div>

            <div className="opportunities-grid">
              <article className="campus-feature">
                <img
                  src={assetPath('/images/Campus/lab 1.jpg')}
                  alt="NCSS specialized laboratory and campus facilities"
                />
                <div className="campus-feature__scrim" />
                <div className="campus-feature__content">
                  <h3>Residential Campus &amp; Facilities</h3>
                  <p>
                    On-campus dormitories with dedicated study halls, specialized science and fabrication
                    labs, basketball courts, a paddle court, and a football field.
                  </p>
                  <Link href="/campus" className="btn btn-accent">
                    Tour the Campus
                  </Link>
                </div>
              </article>

              <div className="opportunities-stack">
                <Link href="/extracurriculars/competitions" className="opportunity-link-card">
                  <div>
                    <span className="opportunity-link-card__tag">Pathway 01</span>
                    <h3>Competitions</h3>
                    <p>
                      Explore NCSS&apos;s national and international scientific competition honors, teams,
                      and projects.
                    </p>
                  </div>
                  <span className="opportunity-link-card__arrow" aria-hidden="true">
                    <ArrowRight size={18} />
                  </span>
                </Link>

                <Link href="/extracurriculars/exchange-programs" className="opportunity-link-card">
                  <div>
                    <span className="opportunity-link-card__tag">Pathway 02</span>
                    <h3>Exchange Programs</h3>
                    <p>
                      Discover competitive selection programs, leadership cohorts, and STEM network
                      readiness.
                    </p>
                  </div>
                  <span className="opportunity-link-card__arrow" aria-hidden="true">
                    <ArrowRight size={18} />
                  </span>
                </Link>

                <Link href="/extracurriculars/clubs" className="opportunity-link-card">
                  <div>
                    <span className="opportunity-link-card__tag">Pathway 03</span>
                    <h3>Student Clubs</h3>
                    <p>
                      Student-founded organizations including Elevia Academy and Nutshell, plus club
                      achievements.
                    </p>
                  </div>
                  <span className="opportunity-link-card__arrow" aria-hidden="true">
                    <ArrowRight size={18} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Admissions CTA */}
        <section id="admissions" className="home-admissions home-snap-section">
          <div className="container admissions-banner">
            <div>
              <span className="eyebrow">Admissions 2026 / 2027</span>
              <h2>Join Egypt&apos;s Next Generation of STEM Pioneers</h2>
              <p>
                Applications for Egyptian Preparatory Stage (Grade 9) graduates are governed by the
                Ministry of Education&apos;s Central Unit for STEM Schools, using a transparent 100-point
                cumulative evaluation system.
              </p>
              <Link href="/admissions" className="btn btn-accent">
                View Official 2026/2027 Admission Guide <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>

            <div className="admissions-metrics">
              <div className="admissions-metric">
                <strong>260 / 280</strong>
                <span>Minimum Grade 9 Score (92.8%)</span>
              </div>
              <div className="admissions-metric">
                <strong>100 Points</strong>
                <span>Cumulative Evaluation System</span>
              </div>
              <div className="admissions-metric">
                <strong>Jul 27 – Aug 6</strong>
                <span>2026 Electronic Registration</span>
              </div>
              <div className="admissions-metric">
                <strong>Full Boarding</strong>
                <span>Mandatory Residential System</span>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Location & Contact */}
        <section id="location" className="home-location home-snap-section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Visit &amp; Contact</span>
              <h2 className="section-title">School Location</h2>
              <p className="section-subtitle">{SCHOOL_CONTACT.address}, Cairo, Egypt.</p>
            </div>

            <div className="location-grid">
              <div className="location-details">
                <ul className="location-list">
                  <li>
                    <span className="location-list__icon" aria-hidden="true">
                      <MapPin size={20} />
                    </span>
                    <div>
                      <strong>Address</strong>
                      <a href={SCHOOL_CONTACT.mapLink} target="_blank" rel="noopener noreferrer">
                        {SCHOOL_CONTACT.address}
                      </a>
                    </div>
                  </li>
                  <li>
                    <span className="location-list__icon" aria-hidden="true">
                      <Phone size={20} />
                    </span>
                    <div>
                      <strong>Phone</strong>
                      <a href={SCHOOL_CONTACT.phoneHref}>{SCHOOL_CONTACT.phone}</a>
                    </div>
                  </li>
                  <li>
                    <span className="location-list__icon" aria-hidden="true">
                      <Mail size={20} />
                    </span>
                    <div>
                      <strong>Email</strong>
                      <a href={SCHOOL_CONTACT.emailHref}>{SCHOOL_CONTACT.email}</a>
                    </div>
                  </li>
                  <li>
                    <span className="location-list__icon" aria-hidden="true">
                      <Facebook size={20} />
                    </span>
                    <div>
                      <strong>Official Page</strong>
                      <a href={SCHOOL_CONTACT.facebook} target="_blank" rel="noopener noreferrer">
                        New Cairo STEM School on Facebook
                      </a>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="map-frame">
                <iframe
                  title="New Cairo STEM School Location Map"
                  src={SCHOOL_CONTACT.mapEmbed}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
