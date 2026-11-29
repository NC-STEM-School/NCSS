import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, Cpu, FlaskConical, Globe, Layers, Lightbulb } from 'lucide-react';
import { PageHero } from '@/components/shared/PageHero';
import { assetPath } from '@/lib/assets';
import '@/styles/pages.css';

export const metadata: Metadata = {
  title: 'Academics & Skills',
  description:
    'Explore NCSS’s inquiry-based STEM curriculum, semester Capstone projects, specialized science and Fab Labs, and weekly activity sessions.',
};

export default function AcademicsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Academic Excellence"
        title="Academics & Skills"
        subtitle="A comprehensive STEM curriculum merging self-led inquiry, interdisciplinary science and mathematics, and real-world Capstone engineering."
      />

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">STEM Methodology</span>
            <h2 className="section-title">How NCSS Students Learn</h2>
            <p className="section-subtitle">
              Moving beyond rote memorization toward active research, scientific communication, and
              engineering design.
            </p>
          </div>

          <div className="methodology-grid">
            <article className="methodology-card">
              <div className="methodology-card__icon" aria-hidden="true">
                <Lightbulb size={24} />
              </div>
              <h2>Learning Philosophy</h2>
              <p>
                At NCSS, academics go beyond exams with an approach that combines balanced coursework,
                interactivity, and self-led learning. Students focus on preparing lessons and presenting
                them rather than relying solely on lectures. Guided by faculty, this model builds
                communication, presentation, and critical thinking skills while strengthening academic
                confidence.
              </p>
            </article>

            <article className="methodology-card methodology-card--capstone">
              <div className="methodology-card__icon" aria-hidden="true">
                <Layers size={24} />
              </div>
              <h2>Capstone Projects</h2>
              <p>
                Each semester, student teams address the 10 current Grand Challenges facing Egypt by
                connecting knowledge from every subject studied. Through Capstone, students brainstorm,
                research, and engineer solutions to real-world problems while practicing essential
                scientific workflows.
              </p>
              <div className="capstone-deliverables">
                <span className="deliverable-tag">Scientific Journals</span>
                <span className="deliverable-tag">Engineering Portfolios</span>
                <span className="deliverable-tag">Research Posters</span>
                <span className="deliverable-tag">Working Prototypes</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="page-section page-section--tinted">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Academic Program</span>
            <h2 className="section-title">Subjects &amp; Curriculum</h2>
            <p className="section-subtitle">
              A balanced, rigorous program spanning sciences, mathematics, languages, technology, and
              humanities.
            </p>
          </div>

          <div className="curriculum-grid">
            <article className="curriculum-domain">
              <div className="curriculum-domain__head">
                <FlaskConical size={22} aria-hidden="true" />
                <h3>Natural Sciences</h3>
              </div>
              <ul className="subject-pills">
                <li>Biology</li>
                <li>Chemistry</li>
                <li>Physics</li>
                <li>Geology</li>
              </ul>
            </article>

            <article className="curriculum-domain">
              <div className="curriculum-domain__head">
                <BookOpen size={22} aria-hidden="true" />
                <h3>Mathematics</h3>
              </div>
              <ul className="subject-pills">
                <li>Pure Mathematics</li>
                <li>Mechanics</li>
              </ul>
            </article>

            <article className="curriculum-domain">
              <div className="curriculum-domain__head">
                <Globe size={22} aria-hidden="true" />
                <h3>Languages</h3>
              </div>
              <ul className="subject-pills">
                <li>Arabic</li>
                <li>English</li>
                <li>French or German</li>
              </ul>
            </article>

            <article className="curriculum-domain">
              <div className="curriculum-domain__head">
                <Cpu size={22} aria-hidden="true" />
                <h3>Technology &amp; Humanities</h3>
              </div>
              <ul className="subject-pills">
                <li>Computer Science</li>
                <li>Social Studies</li>
                <li>Religion</li>
              </ul>
            </article>
          </div>

          <div className="activity-banner">
            <div>
              <h3>Weekly Creative Activity Sessions</h3>
              <p>
                Every week, students choose a creative activity—such as art, music, sports, or
                reading—ensuring a well-balanced educational experience.
              </p>
            </div>
            <Link href="/extracurriculars/clubs" className="btn btn-outline">
              Explore Student Clubs
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container labs-layout">
          <div>
            <span className="eyebrow">Practical Application</span>
            <h2 className="section-title">Specialized Labs &amp; Facilities</h2>
            <p className="section-subtitle">
              Hands-on experimentation and rapid prototyping are integrated directly into weekly
              coursework and Capstone research.
            </p>
            <ul className="labs-list">
              <li>
                <strong>Natural Science Laboratories</strong>
                <span>
                  Dedicated Physics, Chemistry, Biology, and Geology labs equipped for experimental
                  investigation.
                </span>
              </li>
              <li>
                <strong>Fabrication Lab (Fab Lab) &amp; Robotics Lab</strong>
                <span>
                  Fully equipped engineering and prototyping workspaces for innovation, mechanical design,
                  and robotics.
                </span>
              </li>
              <li>
                <strong>Language Laboratory</strong>
                <span>
                  Specialized environment supporting communication practice and multilingual proficiency.
                </span>
              </li>
            </ul>
          </div>

          <div className="labs-gallery">
            <figure>
              <img src={assetPath('/images/Campus/lab 1.jpg')} alt="NCSS Science Laboratory" />
            </figure>
            <figure>
              <img src={assetPath('/images/Campus/lab 2.jpg')} alt="NCSS Fabrication and Robotics Lab" />
            </figure>
          </div>
        </div>
      </section>
    </main>
  );
}
