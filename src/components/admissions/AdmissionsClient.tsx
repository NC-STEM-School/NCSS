'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, FileText } from 'lucide-react';
import { ExpandablePanel } from '@/components/shared/ExpandablePanel';
import { assetPath } from '@/lib/assets';
import { ensureGsapRegistered, gsap, prefersReducedMotion } from '@/lib/motion';
import '@/styles/admissions.css';
import '@/styles/pages.css';

export function AdmissionsClient() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.fromTo(
        '.adm-hero-anim',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.08, ease: 'power3.out' },
      );

      gsap.fromTo(
        '.adm-hero__media',
        { clipPath: 'inset(10% 4% 10% 4%)', scale: 0.96, opacity: 0.75 },
        { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1, duration: 0.85, ease: 'power3.out' },
      );

      // Scrubbed timeline progress rail
      gsap.fromTo(
        '.adm-timeline-rail__fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.adm-timeline-track',
            start: 'top 76%',
            end: 'bottom 36%',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        },
      );

      // Reversible entrances for eligibility items, timeline steps, and document lists
      gsap.utils.toArray<HTMLElement>('.adm-reveal-row').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              end: 'bottom 12%',
              toggleActions: 'play reverse play reverse',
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
      {/* 1. Admissions Hero */}
      <header className="adm-hero">
        <div className="container adm-hero__grid">
          <div>
            <span className="eyebrow adm-hero-anim">Academic Year 2026 / 2027</span>
            <h1 className="adm-hero__title adm-hero-anim">
              Admissions at New Cairo STEM School
            </h1>
            <p className="adm-hero__subtitle adm-hero-anim">
              Official admission conditions, 100-point cumulative evaluation criteria, application
              procedures, and tuition regulations issued by the Ministry of Education&apos;s Central
              Unit for STEM &amp; Gifted Schools.
            </p>
            <div className="adm-hero__actions adm-hero-anim">
              <a
                href="https://emis.gov.eg"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                Apply via emis.gov.eg <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a href={assetPath('/documents/stem.pdf')} className="btn btn-outline-light" download>
                <FileText size={17} aria-hidden="true" /> Official MOE Guide (PDF)
              </a>
            </div>
          </div>

          <div className="adm-hero__media">
            <img
              src={assetPath('/images/foundation.jpg')}
              alt="New Cairo STEM School campus entrance"
            />
          </div>
        </div>
      </header>

      {/* Quick Section Jump Bar */}
      <nav className="adm-jump-bar" aria-label="Admissions guide sections">
        <div className="container">
          <ul className="adm-jump-list">
            <li><a href="#eligibility">Basic Eligibility</a></li>
            <li><a href="#criteria">100-Point Evaluation</a></li>
            <li><a href="#process">Application Process</a></li>
            <li><a href="#documents">Required Documents</a></li>
            <li><a href="#tuition">Tuition &amp; Rules</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>
      </nav>

      {/* 2. Basic Eligibility (Always Visible, Scannable Ledger) */}
      <section id="eligibility" className="page-section">
        <div className="container">
          <div className="adm-eligibility-grid">
            <div>
              <span className="eyebrow">Section 01</span>
              <h2 className="section-title">Basic Eligibility &amp; Mandatory Conditions</h2>
              <p className="section-subtitle">
                Every applicant must satisfy all baseline criteria established by the Ministry of
                Education before entering the competitive examination.
              </p>
            </div>

            <dl className="adm-ledger-list">
              <div className="adm-ledger-item adm-reveal-row">
                <dt>Nationality</dt>
                <dd>Applicant must hold Egyptian citizenship.</dd>
              </div>
              <div className="adm-ledger-item adm-reveal-row">
                <dt>Age Limit</dt>
                <dd>Must not exceed 18 years of age as of October 1, 2026.</dd>
              </div>
              <div className="adm-ledger-item adm-reveal-row">
                <dt>Graduation</dt>
                <dd>
                  Must hold the Preparatory Stage (Grade 9) completion certificate (First Round / دور
                  أول) for the 2025/2026 academic year.
                </dd>
              </div>
              <div className="adm-ledger-item adm-reveal-row">
                <dt>Minimum Score</dt>
                <dd>
                  A minimum total score of <strong>260 out of 280 (92.8%)</strong> is mandatory to
                  submit an application.
                </dd>
              </div>
              <div className="adm-ledger-item adm-reveal-row">
                <dt>Medical &amp; Health</dt>
                <dd>
                  Must pass the medical examination (conducted for accepted students after results) and
                  be completely free of chronic, contagious, psychological, or special-care conditions.
                </dd>
              </div>
              <div className="adm-ledger-item adm-reveal-row">
                <dt>Boarding &amp; Study</dt>
                <dd>
                  STEM schools teach in <strong>English</strong> and operate under a{' '}
                  <strong>mandatory full residential boarding system</strong>.
                </dd>
              </div>
            </dl>
          </div>

          <div style={{ marginTop: 'var(--space-8)' }}>
            <div className="section-header" style={{ marginBottom: 'var(--space-5)' }}>
              <span className="eyebrow">Eligible Tracks</span>
              <h3 style={{ fontSize: '1.75rem', color: 'var(--color-primary)' }}>
                Eight Eligible Applicant Categories
              </h3>
            </div>

            <div className="adm-categories-grid">
              {[
                'Egyptian students who passed the Preparatory Stage (Grade 9) in 2025/2026 from any governorate in Egypt.',
                'Egyptian students holding an officially certified patent from the Academy of Scientific Research (exempt from the total score condition and awarded 10 evaluation points).',
                'Egyptian students who passed Grade 9 abroad in schools licensed to teach the Egyptian curriculum and meet all requirements.',
                'Egyptian returnees from abroad who studied a foreign curriculum and completed official equivalency via the Central Administration for Exams.',
                'Egyptian returnees who completed "Our Sons Abroad" Grade 9 electronic exams with a "Passed" result, provided they pass the placement exam.',
                'Graduates of international schools in Egypt whose curricula are equated by the Ministry of Education (after calculating equivalent core subject scores).',
                '2025/2026 Grade 9 graduates whose total includes officially accredited Sports Incentive grades.',
                'Al-Azhar Institute Grade 9 graduates (after core subject score equivalency), subject to Al-Azhar Al-Sharif transfer approval upon final acceptance (eligible for STEM schools only).',
              ].map((text, idx) => (
                <div key={idx} className="adm-category-row adm-reveal-row">
                  <span className="adm-category-num">{idx + 1}.</span>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Academic Admission Criteria (100-Point System) */}
      <section id="criteria" className="page-section page-section--tinted">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Section 02</span>
            <h2 className="section-title">100-Point Cumulative Evaluation System</h2>
            <p className="section-subtitle">
              Student selection and school placement are determined competitively through a transparent
              100-point scoring framework.
            </p>
          </div>

          <div className="table-wrap adm-reveal-row">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Criterion</th>
                  <th>Max Points</th>
                  <th>Evaluation Breakdown</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Preparatory Total Score</strong></td>
                  <td><span className="points-badge">10 pts</span></td>
                  <td>0.5 point for every mark above the 260 minimum (full 10 points awarded at 280/280).</td>
                </tr>
                <tr>
                  <td><strong>2. Core Subject Full Marks</strong></td>
                  <td><span className="points-badge">4 pts</span></td>
                  <td>Full marks in Mathematics (1 pt), Science (1 pt), English (1 pt), Arabic (0.5 pt), and Social Studies (0.5 pt).</td>
                </tr>
                <tr>
                  <td><strong>3. Scientific, Cultural &amp; Activity Competitions</strong></td>
                  <td><span className="points-badge">10 pts</span></td>
                  <td>Highest official placement only: International (1st: 10, 2nd: 8, 3rd: 6) · Regional African/Arab (1st: 6, 2nd: 5, 3rd: 4) · National (1st: 4, 2nd: 3, 3rd: 2).</td>
                </tr>
                <tr>
                  <td><strong>4. Accredited Sports Championships</strong></td>
                  <td><span className="points-badge">10 pts</span></td>
                  <td>Highest official placement only: World/International (1st: 10, 2nd: 6, 3rd: 4) · Regional (1st: 6, 2nd: 5, 3rd: 4) · National (1st: 4, 2nd: 3, 3rd: 2).</td>
                </tr>
                <tr>
                  <td><strong>5. Motivation &amp; Self-Statement Letter</strong></td>
                  <td><span className="points-badge">6 pts</span></td>
                  <td>Letter outlining motivation to join, future vision, and a scientific methodological proposal to solve a major challenge facing Egypt.</td>
                </tr>
                <tr>
                  <td><strong>6. Standardized Electronic Admission Exams</strong></td>
                  <td><span className="points-badge">50 pts</span></td>
                  <td>Four tracks: Mathematics (10 pts), Science (10 pts), English Language (10 pts), and IQ &amp; Advanced Mental Abilities (20 pts).</td>
                </tr>
                <tr>
                  <td><strong>7. Competitive Personal Interview</strong></td>
                  <td><span className="points-badge">10 pts</span></td>
                  <td>Held for candidates passing initial conditions and exams to discuss the motivation letter, leadership, communication, and scientific responsiveness.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Application Process (Scroll-Scrubbed Timeline) */}
      <section id="process" className="page-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Section 03</span>
            <h2 className="section-title">Application Process &amp; Official Timeline</h2>
            <p className="section-subtitle">
              Follow the official sequence issued by the Central Unit for STEM &amp; Gifted Schools.
            </p>
          </div>

          <div className="adm-timeline-track">
            <div className="adm-timeline-rail" aria-hidden="true">
              <div className="adm-timeline-rail__fill" />
            </div>

            <div className="adm-timeline-steps">
              <article className="adm-step adm-reveal-row">
                <div>
                  <span className="adm-step__date">July 27 – August 6, 2026</span>
                  <h3>1. Electronic Registration &amp; Fee Payment</h3>
                </div>
                <p>
                  Pay the <strong>400 EGP</strong> exam fee using the student&apos;s National ID at{' '}
                  <strong>Egypt Post, Fawry, or e-finance</strong> outlets (postal money orders and
                  receipts 23 ع ح / 123 ث ع are not accepted). Complete the online form on{' '}
                  <strong>emis.gov.eg</strong>, choose your exam language (English or Arabic), and print
                  the form for parent/guardian signature.
                </p>
              </article>

              <article className="adm-step adm-reveal-row">
                <div>
                  <span className="adm-step__date">During Registration Window</span>
                  <h3>2. Paper File Submission</h3>
                </div>
                <p>
                  <strong>Category 1 (In-Egypt regular students):</strong> Submit signed form and
                  documents to Student Affairs &amp; Exams at your Educational Administration for
                  official stamping. <strong>Categories 2–8 (Special &amp; returnees):</strong> Submit
                  files directly in person to the General Directorate for Secondary Education (MOE, New
                  Administrative Capital, Government District, 5th Floor).
                </p>
              </article>

              <article className="adm-step adm-reveal-row">
                <div>
                  <span className="adm-step__date">August 15 – August 20, 2026</span>
                  <h3>3. Electronic Admission Exams &amp; Interview</h3>
                </div>
                <p>
                  Seat numbers and designated electronic testing centers are delivered via the MOE
                  website. Exams run from Saturday 15/08/2026 through Thursday 20/08/2026 as a
                  single-round competitive exam, followed by the competitive personal interview for
                  qualifying candidates.
                </p>
              </article>

              <article className="adm-step adm-reveal-row">
                <div>
                  <span className="adm-step__date">Within 2 Weeks of Results</span>
                  <h3>4. Admission Results &amp; Final Enrollment</h3>
                </div>
                <p>
                  Results are announced officially on the Ministry of Education website. Accepted
                  students must print their &ldquo;Result Notice,&rdquo; report immediately to their
                  assigned STEM school, obtain an official withdrawal letter for their paper file from
                  their general secondary school, and complete tuition payment within 2 weeks.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Initial Documents vs Post-Acceptance Documents */}
      <section id="documents" className="page-section page-section--tinted">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Section 04</span>
            <h2 className="section-title">Required Documentation</h2>
            <p className="section-subtitle">
              Documents required to enter the admission exam are distinct from the enrollment steps
              completed after acceptance.
            </p>
          </div>

          <div className="adm-docs-split">
            <div className="adm-doc-col adm-reveal-row">
              <h3>Initial Application File</h3>
              <p className="adm-doc-col__sub">Submitted during July 27 – August 6, 2026</p>
              <ul className="adm-doc-list">
                <li>
                  <Check size={18} aria-hidden="true" />
                  <span>
                    Printed electronic application form signed by parent/guardian, with{' '}
                    <strong>2 recent personal photos</strong> affixed.
                  </span>
                </li>
                <li>
                  <Check size={18} aria-hidden="true" />
                  <span>
                    Certified true copy of the Preparatory Stage completion certificate or an official
                    stamped success statement.
                  </span>
                </li>
                <li>
                  <Check size={18} aria-hidden="true" />
                  <span>Clear copy of the computerized birth certificate (National ID).</span>
                </li>
                <li>
                  <Check size={18} aria-hidden="true" />
                  <span>Original electronic fee payment receipt for the 400 EGP exam fee.</span>
                </li>
                <li>
                  <Check size={18} aria-hidden="true" />
                  <span>
                    <strong>Special categories (2–8):</strong> Original placement exam certificate,
                    certified patent filing record, certified sports incentive statement, or supporting
                    documents per category.
                  </span>
                </li>
              </ul>
            </div>

            <div className="adm-doc-col adm-doc-col--post adm-reveal-row">
              <h3>Post-Acceptance Enrollment</h3>
              <p className="adm-doc-col__sub">Completed within 2 weeks of result announcement</p>
              <ul className="adm-doc-list">
                <li>
                  <Check size={18} aria-hidden="true" />
                  <span>Printed official &ldquo;Result Notice&rdquo; from the MOE portal.</span>
                </li>
                <li>
                  <Check size={18} aria-hidden="true" />
                  <span>
                    Official withdrawal letter issued by the STEM school to withdraw the original paper
                    file from the student&apos;s currently enrolled general secondary school.
                  </span>
                </li>
                <li>
                  <Check size={18} aria-hidden="true" />
                  <span>
                    Full original paper file delivered in person by the parent/guardian to Student
                    Affairs at the assigned STEM school.
                  </span>
                </li>
                <li>
                  <Check size={18} aria-hidden="true" />
                  <span>Successful completion of the post-acceptance medical examination.</span>
                </li>
                <li>
                  <Check size={18} aria-hidden="true" />
                  <span>
                    Payment of annual tuition fees plus the 20% laptop insurance deposit within the
                    2-week deadline.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Tuition Fees & Financial Regulations */}
      <section id="tuition" className="page-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Section 05</span>
            <h2 className="section-title">Approved Annual Tuition Fees (STEM Schools)</h2>
            <p className="section-subtitle">
              The Ministry of Education covers actual study and boarding expenses; accepted students pay
              annual fees determined by their previous preparatory school type.
            </p>
          </div>

          <div className="table-wrap adm-reveal-row">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Previous Preparatory School Type</th>
                  <th>Annual Tuition Fee</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Public Official Schools &amp; General Al-Azhar Institutes</td>
                  <td><strong>6,000 EGP</strong></td>
                </tr>
                <tr>
                  <td>Public Official Language Schools</td>
                  <td><strong>7,000 EGP</strong></td>
                </tr>
                <tr>
                  <td>Public Distinguished Official Language Schools</td>
                  <td><strong>8,000 EGP</strong></td>
                </tr>
                <tr>
                  <td>Public Arabic w/ Fees (Japanese / National), Private Arabic &amp; Private Al-Azhar Arabic</td>
                  <td><strong>10,000 EGP</strong></td>
                </tr>
                <tr>
                  <td>Public Language Schools w/ Fees (Japanese / National)</td>
                  <td><strong>12,000 EGP</strong></td>
                </tr>
                <tr>
                  <td>Private Language &amp; Private Al-Azhar Language Schools</td>
                  <td>Same Grade 9 tuition (with official stamped receipt), <strong>min 12,000 – max 35,000 EGP</strong></td>
                </tr>
                <tr>
                  <td>Public International Schools (Nile / National / IPS)</td>
                  <td><strong>35,000 EGP</strong></td>
                </tr>
                <tr>
                  <td>Private International Schools</td>
                  <td><strong>50,000 EGP</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="notice-box">
            <strong>Additional Financial Regulations:</strong> Accepted students pay a{' '}
            <strong>20% laptop insurance deposit</strong> based on the actual purchase value recorded on
            the MOE issue voucher. Existing students in Grades 11 and 12 continue paying their original
            enrollment tuition without increase. Paid fees are non-refundable if a student transfers out
            after file submission.
          </div>
        </div>
      </section>

      {/* 7. FAQ & Closing */}
      <section id="faq" className="page-section page-section--tinted">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Section 06</span>
            <h2 className="section-title">Admissions Regulations &amp; FAQ</h2>
          </div>

          <div className="accordion-list">
            <ExpandablePanel
              title="Can a student transfer between different STEM schools?"
              summary="Transfers between STEM schools are strictly prohibited."
              defaultOpen
            >
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.75 }}>
                STEM schools operate under a mandatory full residential boarding system. Once assigned to
                a STEM school based on competitive score ranking and electronic preferences, students may
                not request a transfer to another STEM school—neither at admission nor during any year of
                study.
              </p>
            </ExpandablePanel>

            <ExpandablePanel
              title="What happens if a student misses the exam or encounters a technical failure?"
              summary="Alternative exam dates apply only in two specific cases."
            >
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.75 }}>
                The electronic admission exam is a single-round competitive test. An alternative exam day
                (set by the Exam General Chair or their deputy) is granted exclusively to: (1) students
                absent due to a force majeure excuse accepted by the Exam General Chair, or (2) students
                who experienced sudden technical failures during the electronic exam preventing
                completion.
              </p>
            </ExpandablePanel>

            <ExpandablePanel
              title="What happens if tuition is not paid within the 2-week deadline?"
              summary="Non-payment within 2 weeks results in automatic transfer to general education."
            >
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.75 }}>
                Accepted students are not finalized on the school database until tuition is paid. A
                strict 2-week grace period applies from the date results are announced; failure to pay
                results in automatic transfer to general secondary education.
              </p>
            </ExpandablePanel>

            <ExpandablePanel
              title="Can a student transfer back to general secondary education later?"
              summary="Yes, subject to settling actual study and boarding costs for the period attended."
            >
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.75 }}>
                Students may transfer at any time to a general secondary school matching their
                preparatory track, provided they settle the actual study and boarding expenses incurred
                during the time spent at the STEM school.
              </p>
            </ExpandablePanel>
          </div>

          <div style={{ marginTop: 'var(--space-7)', display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
            <a
              href="https://emis.gov.eg"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Open Official MOE Portal (emis.gov.eg) <ArrowRight size={16} aria-hidden="true" />
            </a>
            <Link href="/academics" className="btn btn-outline">
              Explore Academics &amp; Skills
            </Link>
            <Link href="/campus" className="btn btn-outline">
              Tour Campus &amp; Dormitories
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
