import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/PageHero';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { SPECIAL_THANKS, WEBSITE_FOUNDERS } from '@/data/school';
import { assetPath } from '@/lib/assets';
import '@/styles/pages.css';

export const metadata: Metadata = {
  title: 'About & School Profile',
  description:
    'Learn about New Cairo STEM School (NCSS), our founding story, institutional profile, mission, vision, and student web team.',
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="Institutional Overview"
        title="About New Cairo STEM School"
        subtitle="Part of Egypt’s national network of STEM high schools—uniting scientific inquiry, collaborative research, and student leadership in New Cairo."
      />

      {/* Our Journey */}
      <section className="page-section">
        <div className="container journey-layout">
          <div className="journey-heading">
            <span className="eyebrow">History</span>
            <h2>Our Journey</h2>
          </div>
          <div className="journey-body">
            <p>
              Founded in 2024 in the heart of New Cairo, New Cairo STEM School (NCSS) began with a bold
              vision: originally designed to unite Egypt&apos;s brightest STEM students into one hub of
              innovation. Though later reshaped as a public STEM high school, its spirit of excellence,
              ambition, and discovery remains at its core.
            </p>
            <p>
              From the very first day, NCSS stood out not because of history, but because of potential. As
              the first generations of students, we are building traditions, writing stories, and setting
              the foundation for the future of our school.
            </p>
          </div>
        </div>
      </section>

      {/* Our Foundation */}
      <section className="page-section page-section--tinted">
        <div className="container foundation-layout">
          <div className="foundation-copy">
            <span className="eyebrow">National Network</span>
            <h2>Our Foundation</h2>
            <p>
              With support from USAID, World Learning, and the Egyptian Ministry of Education, NCSS is
              part of a growing national network of STEM schools dedicated to developing leaders in
              science, technology, engineering, and mathematics. Each year, NCSS enrolls 130 students (65
              girls and 65 boys) through a highly competitive admission process that looks beyond
              grades—focusing on creativity, resilience, and problem-solving skills.
            </p>
          </div>
          <ScrollReveal variant="scrub-mask" className="foundation-media">
            <img
              src={assetPath('/images/foundation.jpg')}
              alt="New Cairo STEM School campus building and grounds"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* School Profile */}
      <section className="page-section" id="school-profile">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Institutional Facts</span>
            <h2 className="section-title">School Profile</h2>
            <p className="section-subtitle">
              Key institutional details for prospective students, families, and university admissions
              officers.
            </p>
          </div>

          <div className="profile-card">
            <div className="profile-card__header">
              <h2>New Cairo STEM School (NCSS)</h2>
              <span>Official Institutional Profile</span>
            </div>
            <dl className="profile-grid">
              <div className="profile-item">
                <dt>School Type &amp; Oversight</dt>
                <dd>
                  Public Co-educational STEM High School (Grades 10–12), supervised by the Central Unit for
                  STEM Schools, Ministry of Education &amp; Technical Education
                </dd>
              </div>
              <div className="profile-item">
                <dt>Year Established</dt>
                <dd>
                  2024 (with foundational support from USAID, World Learning, and the Ministry of Education)
                </dd>
              </div>
              <div className="profile-item">
                <dt>Educational Model</dt>
                <dd>
                  Inquiry-based, self-led STEM curriculum centered on scientific research, innovation, and
                  semester Capstone projects
                </dd>
              </div>
              <div className="profile-item">
                <dt>Language of Instruction</dt>
                <dd>English (for STEM curricula)</dd>
              </div>
              <div className="profile-item">
                <dt>Annual Enrollment</dt>
                <dd>130 students per cohort (65 boys &amp; 65 girls), selected via national competitive examination</dd>
              </div>
              <div className="profile-item">
                <dt>Residential System</dt>
                <dd>Full mandatory on-campus boarding with dedicated dormitories and study halls</dd>
              </div>
              <div className="profile-item">
                <dt>Location</dt>
                <dd>Block number 22, South Academy, New Cairo City, Cairo, Egypt</dd>
              </div>
              <div className="profile-item">
                <dt>Official Contact</dt>
                <dd>Phone: +20 11 24530393 · Email: newcairosch@stemnewcairo.moe.edu.eg</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Our Vision */}
      <section className="page-section page-section--tinted">
        <div className="container vision-layout">
          <div className="vision-copy">
            <span className="eyebrow">Mission &amp; Vision</span>
            <h2>Our Vision</h2>
            <p>
              NCSS is more than buildings and labs. As one of Egypt&apos;s newest STEM schools, our
              students are the foundation of a story still being written—a community of thinkers, dreamers,
              and doers who are innovators, problem-solvers, and leaders in the making. We believe that
              education is not about memorization, but about transformation.
            </p>
            <div className="vision-motto">The future starts here.</div>
          </div>
          <div className="vision-identity">
            <img
              src={assetPath('/images/NC STEM School Visual identity project.png')}
              alt="New Cairo STEM School Visual Identity"
            />
            <p>New Cairo STEM School Visual Identity</p>
          </div>
        </div>
      </section>

      {/* Website Founders & Special Thanks (Preserved from original site) */}
      <section className="page-section" id="website-founders">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Student Initiative</span>
            <h2 className="section-title">Website Founders &amp; Web Developers</h2>
            <p className="section-subtitle">
              This website was originally created by the students of New Cairo STEM School—reflecting
              creativity, teamwork, and dedication to our school community.
            </p>
          </div>

          <div className="founders-grid">
            {WEBSITE_FOUNDERS.map((person) =>
              person.url ? (
                <a
                  key={person.name}
                  href={person.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="founder-card"
                >
                  <div className="founder-card__media">
                    <img src={assetPath(person.image)} alt={person.name} />
                  </div>
                  <div className="founder-card__body">
                    <h4>{person.name}</h4>
                    <span>Web Developer</span>
                  </div>
                </a>
              ) : (
                <div key={person.name} className="founder-card">
                  <div className="founder-card__media">
                    <img src={assetPath(person.image)} alt={person.name} />
                  </div>
                  <div className="founder-card__body">
                    <h4>{person.name}</h4>
                    <span>Web Developer</span>
                  </div>
                </div>
              ),
            )}
          </div>

          <div className="section-header">
            <h3 className="section-title" style={{ fontSize: '1.7rem' }}>
              Special Thanks
            </h3>
            <p className="section-subtitle">
              Sincere gratitude to the students who contributed design, content, and campus photography.
            </p>
          </div>

          <div className="thanks-grid">
            {SPECIAL_THANKS.map((person) => (
              <div key={person.name} className="thanks-card">
                <h4>
                  {person.url ? (
                    <a href={person.url} target="_blank" rel="noopener noreferrer">
                      {person.name}
                    </a>
                  ) : (
                    person.name
                  )}
                </h4>
                <p>{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
