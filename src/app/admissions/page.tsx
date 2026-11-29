import type { Metadata } from 'next';
import { Check, Circle, FileText } from 'lucide-react';
import { PageHero } from '@/components/shared/PageHero';
import { assetPath } from '@/lib/assets';
import '@/styles/pages.css';

export const metadata: Metadata = {
  title: 'Admissions 2026/2027',
  description:
    'Official 2026/2027 STEM Schools Admission Guide for New Cairo STEM School based on the Ministry of Education Central Unit for STEM Schools regulations.',
};

export default function AdmissionsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Academic Year 2026 / 2027"
        title="STEM Schools Admission Guide"
        subtitle="Official admission requirements, 100-point cumulative evaluation criteria, timelines, and tuition regulations issued by the Ministry of Education’s Central Unit for STEM & Gifted Schools."
      />

      <div className="admissions-banner-bar">
        <div className="container admissions-banner-bar__inner">
          <div className="admissions-banner-bar__meta">
            <FileText size={20} aria-hidden="true" />
            <span>
              Authoritative Source: <strong>MOE Central Unit for STEM Schools (2026/2027)</strong>
            </span>
          </div>
          <div className="admissions-banner-bar__actions">
            <a href={assetPath('/documents/stem.pdf')} className="btn btn-outline" download>
              Download Official PDF (Arabic)
            </a>
            <a
              href="https://emis.gov.eg"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Apply via emis.gov.eg
            </a>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Mandatory Schedule</span>
            <h2 className="section-title">Key Dates &amp; Deadlines (2026)</h2>
            <p className="section-subtitle">
              All applicants must complete registration and testing strictly within the Ministry&apos;s
              announced window.
            </p>
          </div>

          <div className="timeline-grid">
            <article className="timeline-card">
              <span className="timeline-card__date">July 27 – August 6, 2026</span>
              <h3>Electronic Registration</h3>
              <p>
                Online application form available via the official Ministry portal (
                <strong>emis.gov.eg</strong>) from Monday 27/07/2026 until Thursday 06/08/2026.
              </p>
            </article>

            <article className="timeline-card timeline-card--accent">
              <span className="timeline-card__date">August 15 – August 20, 2026</span>
              <h3>Electronic Admission Exams</h3>
              <p>
                Standardized electronic admission exams held from Saturday 15/08/2026 until Thursday
                20/08/2026 at designated MOE testing centers.
              </p>
            </article>

            <article className="timeline-card">
              <span className="timeline-card__date">Within 2 Weeks of Results</span>
              <h3>Final Enrollment &amp; Tuition</h3>
              <p>
                Accepted students must print their Result Notice, withdraw their paper file, and pay
                annual tuition within 2 weeks of result announcement.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Mandatory Conditions & Model */}
      <section className="page-section page-section--tinted">
        <div className="container tracks-grid">
          <div className="info-panel">
            <h3>Mandatory Application Conditions</h3>
            <ul className="check-list">
              <li>
                <Check size={18} aria-hidden="true" />
                <span>
                  <strong>Nationality:</strong> Must hold Egyptian citizenship.
                </span>
              </li>
              <li>
                <Check size={18} aria-hidden="true" />
                <span>
                  <strong>Age Limit:</strong> Must not exceed 18 years of age as of October 1, 2026.
                </span>
              </li>
              <li>
                <Check size={18} aria-hidden="true" />
                <span>
                  <strong>Preparatory Graduation:</strong> Must hold the Preparatory Stage (Grade 9)
                  completion certificate (First Round / دور أول) for 2025/2026.
                </span>
              </li>
              <li>
                <Check size={18} aria-hidden="true" />
                <span>
                  <strong>Minimum Score:</strong> A minimum total score of{' '}
                  <strong>260 out of 280 (92.8%)</strong> is mandatory to submit an application.
                </span>
              </li>
              <li>
                <Check size={18} aria-hidden="true" />
                <span>
                  <strong>Medical &amp; Health Fitness:</strong> Must pass the medical examination
                  (conducted after acceptance) and be completely free of chronic, contagious,
                  psychological, or special-care conditions.
                </span>
              </li>
            </ul>
          </div>

          <div className="info-panel">
            <h3>STEM Educational System</h3>
            <ul className="check-list">
              <li>
                <Circle size={16} aria-hidden="true" />
                <span>
                  <strong>Curriculum:</strong> Specialized STEM curricula built on scientific research,
                  innovation, and semester Capstone projects.
                </span>
              </li>
              <li>
                <Circle size={16} aria-hidden="true" />
                <span>
                  <strong>Language of Study:</strong> Curricula at STEM schools (including New Cairo
                  Co-ed STEM School) are taught in <strong>English</strong>.
                </span>
              </li>
              <li>
                <Circle size={16} aria-hidden="true" />
                <span>
                  <strong>Mandatory Boarding:</strong> All STEM schools operate on a full mandatory
                  residential boarding system.
                </span>
              </li>
              <li>
                <Circle size={16} aria-hidden="true" />
                <span>
                  <strong>Transfer Policy:</strong> Transfers between STEM schools are strictly prohibited
                  upon acceptance and throughout all years of study.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 8 Eligible Categories */}
      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Eligibility</span>
            <h2 className="section-title">Eight Eligible Applicant Categories</h2>
            <p className="section-subtitle">
              Egyptian students meeting one of the following official categories may apply for admission.
            </p>
          </div>

          <div className="eligibility-grid">
            {[
              'Egyptian students who passed the Preparatory Stage (Grade 9) in 2025/2026 from any governorate in Egypt.',
              'Egyptian students holding an officially certified patent from the Academy of Scientific Research (exempt from the total score threshold and awarded 10 evaluation points).',
              'Egyptian students who passed Grade 9 abroad in schools licensed to teach the Egyptian curriculum and meet all requirements.',
              'Egyptian returnees from abroad who studied a foreign curriculum and completed official equivalency via the Central Administration for Exams.',
              'Egyptian returnees who completed "Our Sons Abroad" Grade 9 electronic exams with a "Passed" result, provided they pass the placement exam.',
              'Graduates of international schools in Egypt whose curricula are equated by the Ministry of Education (using equivalent core subject scores).',
              '2025/2026 Grade 9 graduates whose total includes officially accredited Sports Incentive grades.',
              'Al-Azhar Institute Grade 9 graduates (after core subject score equivalency), subject to Al-Azhar Al-Sharif transfer approval upon final acceptance (eligible for STEM schools only).',
            ].map((text, idx) => (
              <div key={idx} className="eligibility-item">
                <span className="eligibility-num">{idx + 1}</span>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 100-Point Evaluation System */}
      <section className="page-section page-section--tinted">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Selection Criteria</span>
            <h2 className="section-title">100-Point Cumulative Evaluation System</h2>
            <p className="section-subtitle">
              Student placement and school assignment are determined competitively using a 100-point
              cumulative scoring framework.
            </p>
          </div>

          <div className="table-wrap">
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
                  <td>
                    <strong>1. Preparatory Total Score</strong>
                  </td>
                  <td>
                    <span className="points-badge">10 pts</span>
                  </td>
                  <td>
                    0.5 point for every mark above the 260 minimum (full 10 points awarded at 280/280).
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>2. Core Subject Full Marks</strong>
                  </td>
                  <td>
                    <span className="points-badge">4 pts</span>
                  </td>
                  <td>
                    Full marks in Mathematics (1 pt), Science (1 pt), English (1 pt), Arabic (0.5 pt),
                    and Social Studies (0.5 pt).
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>3. Scientific, Cultural &amp; Activity Competitions</strong>
                  </td>
                  <td>
                    <span className="points-badge">10 pts</span>
                  </td>
                  <td>
                    Highest official placement only: International (1st: 10, 2nd: 8, 3rd: 6) · Regional
                    African/Arab (1st: 6, 2nd: 5, 3rd: 4) · National (1st: 4, 2nd: 3, 3rd: 2).
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>4. Accredited Sports Championships</strong>
                  </td>
                  <td>
                    <span className="points-badge">10 pts</span>
                  </td>
                  <td>
                    Highest official placement only: World/International (1st: 10, 2nd: 6, 3rd: 4) ·
                    Regional (1st: 6, 2nd: 5, 3rd: 4) · National (1st: 4, 2nd: 3, 3rd: 2).
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>5. Motivation &amp; Self-Statement Letter</strong>
                  </td>
                  <td>
                    <span className="points-badge">6 pts</span>
                  </td>
                  <td>
                    Well-structured letter outlining motivation to join, future vision, and a scientific
                    methodological proposal to solve a major challenge facing Egypt.
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>6. Standardized Electronic Admission Exams</strong>
                  </td>
                  <td>
                    <span className="points-badge">50 pts</span>
                  </td>
                  <td>
                    Four tracks: Mathematics (10 pts), Science (10 pts), English Language (10 pts), and IQ
                    &amp; Advanced Mental Abilities (20 pts).
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>7. Competitive Personal Interview</strong>
                  </td>
                  <td>
                    <span className="points-badge">10 pts</span>
                  </td>
                  <td>
                    Conducted for candidates who pass initial conditions and exams to discuss the
                    motivation letter, leadership, communication, and scientific responsiveness.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Fees, Submission & Documents */}
      <section className="page-section">
        <div className="container steps-grid">
          <div className="info-panel">
            <h3>Application Fee &amp; Submission Channels</h3>
            <ul className="check-list">
              <li>
                <Circle size={16} aria-hidden="true" />
                <span>
                  <strong>Exam Fee (400 EGP):</strong> Paid via the student&apos;s National ID at{' '}
                  <strong>Egypt Post, Fawry, or e-finance</strong> outlets nationwide.
                </span>
              </li>
              <li>
                <Circle size={16} aria-hidden="true" />
                <span>
                  <strong>Category 1 (In-Egypt Regular Students):</strong> Complete registration at{' '}
                  <strong>emis.gov.eg</strong>, print and have a parent/guardian sign the form, and
                  submit with documents to Student Affairs &amp; Exams at the local Educational
                  Administration.
                </span>
              </li>
              <li>
                <Circle size={16} aria-hidden="true" />
                <span>
                  <strong>Categories 2–8 (Special &amp; Returnees):</strong> Submit files directly in
                  person to the General Directorate for Secondary Education (MOE, New Administrative
                  Capital, Government District, 5th Floor) during the registration window.
                </span>
              </li>
              <li>
                <Circle size={16} aria-hidden="true" />
                <span>
                  <strong>Exam Language Choice:</strong> Applicants must select their preferred exam
                  language (English or Arabic) when completing the online form.
                </span>
              </li>
            </ul>
            <div className="notice-box">
              <strong>Important Payment Notice:</strong> Postal money orders, receipt (23 ع ح), and
              receipt (123 ث ع) are strictly not accepted. Attach the original electronic payment receipt.
            </div>
          </div>

          <div className="info-panel">
            <h3>Required Application Documents</h3>
            <ul className="check-list">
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
                  <strong>Special Categories:</strong> Original placement exam certificate, certified
                  patent filing record, certified sports incentive statement, or other supporting
                  documents per category.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Tuition Fees */}
      <section className="page-section page-section--tinted">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Financial System</span>
            <h2 className="section-title">Approved Annual Tuition Fees (STEM Schools)</h2>
            <p className="section-subtitle">
              The Ministry of Education covers actual study and boarding expenses; accepted students pay
              annual fees based on their previous preparatory school type.
            </p>
          </div>

          <div className="table-wrap">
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
                  <td>
                    <strong>6,000 EGP</strong>
                  </td>
                </tr>
                <tr>
                  <td>Public Official Language Schools</td>
                  <td>
                    <strong>7,000 EGP</strong>
                  </td>
                </tr>
                <tr>
                  <td>Public Distinguished Official Language Schools</td>
                  <td>
                    <strong>8,000 EGP</strong>
                  </td>
                </tr>
                <tr>
                  <td>
                    Public Arabic w/ Fees (Japanese / National), Private Arabic &amp; Private Al-Azhar
                    Arabic
                  </td>
                  <td>
                    <strong>10,000 EGP</strong>
                  </td>
                </tr>
                <tr>
                  <td>Public Language Schools w/ Fees (Japanese / National)</td>
                  <td>
                    <strong>12,000 EGP</strong>
                  </td>
                </tr>
                <tr>
                  <td>Private Language &amp; Private Al-Azhar Language Schools</td>
                  <td>
                    Same Grade 9 tuition (with official stamped receipt),{' '}
                    <strong>min 12,000 – max 35,000 EGP</strong>
                  </td>
                </tr>
                <tr>
                  <td>Public International Schools (Nile / National / IPS)</td>
                  <td>
                    <strong>35,000 EGP</strong>
                  </td>
                </tr>
                <tr>
                  <td>Private International Schools</td>
                  <td>
                    <strong>50,000 EGP</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="notice-box">
            <strong>Additional Financial Regulations:</strong> All accepted STEM students pay a{' '}
            <strong>laptop insurance deposit equal to 20%</strong> of the actual purchase value recorded
            on the MOE issue voucher. Tuition must be paid within <strong>2 weeks</strong> of result
            announcement (otherwise the student is transferred to general education), and paid fees are
            non-refundable if a student transfers out after file submission.
          </div>
        </div>
      </section>
    </main>
  );
}
