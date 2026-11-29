import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/PageHero';
import { ExpandablePanel } from '@/components/shared/ExpandablePanel';
import { SafeImage } from '@/components/shared/SafeImage';
import { ExtracurricularSubnav } from '@/components/extracurriculars/ExtracurricularSubnav';
import { CLUBS_DATA } from '@/data/clubs';
import '@/styles/extracurriculars.css';

export const metadata: Metadata = {
  title: 'Student Clubs — Extracurriculars',
  description:
    'Discover student-founded clubs at New Cairo STEM School, including Elevia Academy and Nutshell.',
};

export default function ClubsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Extracurriculars · Pathway 03"
        title="Student Clubs"
        subtitle="Student-founded organizations fostering peer mentorship, free educational resources, and collaborative campus life. Select any club below to expand its full profile."
      />

      <section className="page-section">
        <div className="container">
          <ExtracurricularSubnav />

          <div className="accordion-list">
            {CLUBS_DATA.map((club, idx) => (
              <ExpandablePanel
                key={club.id}
                title={club.name}
                summary={club.summary}
                thumbnailUrl={club.logoUrl}
                fallbackThumbnail={club.fallbackLogo}
                defaultOpen={idx === 0}
                badges={[
                  { label: `Founded ${club.founded}`, gold: true },
                  ...(club.achievements ? [{ label: `${club.achievements.length} Featured Event` }] : []),
                ]}
              >
                <div className="expanded-detail-grid">
                  <div className="expanded-detail-media">
                    <SafeImage
                      src={club.teamImageUrl}
                      fallbackSrc={club.fallbackTeamImage}
                      alt={`${club.name} team`}
                    />
                  </div>

                  <div className="expanded-detail-body">
                    <dl className="expanded-meta-grid">
                      <div>
                        <dt>Founders</dt>
                        <dd>{club.founders}</dd>
                      </div>
                      <div>
                        <dt>Founded</dt>
                        <dd>{club.founded}</dd>
                      </div>
                      {club.email && (
                        <div>
                          <dt>Contact</dt>
                          <dd>
                            <a href={`mailto:${club.email}`} style={{ color: 'var(--color-primary)' }}>
                              {club.email}
                            </a>
                          </dd>
                        </div>
                      )}
                    </dl>

                    <p style={{ whiteSpace: 'pre-line' }}>{club.description}</p>

                    {club.achievements?.map((ach) => (
                      <div key={ach.title} className="club-milestone-box">
                        <span className="badge badge--gold" style={{ marginBottom: '0.4rem' }}>
                          Club Milestone · {ach.date}
                        </span>
                        <h4>{ach.title}</h4>
                        <div className="club-milestone-box__content">
                          {ach.imageUrl && (
                            <SafeImage
                              src={ach.imageUrl}
                              fallbackSrc={club.fallbackTeamImage}
                              alt={ach.title}
                            />
                          )}
                          <p>{ach.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ExpandablePanel>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
