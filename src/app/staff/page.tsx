import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/PageHero';
import { StaffDirectory } from '@/components/staff/StaffDirectory';
import { SCHOOL_LEADERSHIP } from '@/data/staff';
import { assetPath } from '@/lib/assets';
import '@/styles/staff.css';

export const metadata: Metadata = {
  title: 'Faculty & Staff Directory',
  description:
    'Meet the school leadership, subject faculty, academic advisors, and lab supervisors at New Cairo STEM School.',
};

export default function StaffPage() {
  return (
    <main>
      <PageHero
        eyebrow="People Directory"
        title="Faculty & Staff"
        subtitle="School leadership, subject educators, advisors, and laboratory supervisors guiding inquiry-based learning and Capstone research at New Cairo STEM School."
      />

      {/* School Leadership */}
      <section className="leadership-band" aria-label="School Leadership">
        <div className="container">
          <div className="section-header" style={{ marginBottom: 'var(--space-5)' }}>
            <span className="eyebrow">Administration</span>
            <h2 className="section-title">School Leadership</h2>
          </div>

          <div className="leadership-row">
            {SCHOOL_LEADERSHIP.map((leader) => (
              <article key={leader.name} className="leadership-profile">
                <div className="leadership-profile__media">
                  <img src={assetPath(leader.image)} alt={`${leader.name}, ${leader.role}`} />
                </div>
                <div>
                  <span className="leadership-profile__role">{leader.role}</span>
                  <h3 className="leadership-profile__name">{leader.name}</h3>
                  <p className="leadership-profile__institution">New Cairo STEM School</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty & Staff Directory */}
      <section className="page-section" aria-label="Faculty Directory">
        <div className="container">
          <div className="section-header" style={{ marginBottom: 'var(--space-5)' }}>
            <span className="eyebrow">Academic &amp; Support Teams</span>
            <h2 className="section-title">Faculty &amp; Staff Directory</h2>
          </div>

          <StaffDirectory />
        </div>
      </section>
    </main>
  );
}
