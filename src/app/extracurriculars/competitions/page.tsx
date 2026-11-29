import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/PageHero';
import { ExpandablePanel } from '@/components/shared/ExpandablePanel';
import { SafeImage } from '@/components/shared/SafeImage';
import { ExtracurricularSubnav } from '@/components/extracurriculars/ExtracurricularSubnav';
import { COMPETITIONS_DATA } from '@/data/competitions';
import '@/styles/extracurriculars.css';

export const metadata: Metadata = {
  title: 'Competitions — Extracurriculars',
  description:
    'Explore NCSS student competitions, research projects, team members, and national and international awards.',
};

export default function CompetitionsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Extracurriculars · Pathway 01"
        title="Student Competitions"
        subtitle="NCSS students apply scientific inquiry and Capstone engineering in national and international competitions. Select any competition below to inspect project details, teams, and awards."
      />

      <section className="page-section">
        <div className="container">
          <ExtracurricularSubnav />

          <div className="accordion-list">
            {COMPETITIONS_DATA.map((comp, idx) => (
              <ExpandablePanel
                key={comp.id}
                title={comp.name}
                summary={comp.summary}
                thumbnailUrl={comp.imageUrl}
                fallbackThumbnail={comp.fallbackImage}
                defaultOpen={idx === 0}
                badges={[
                  { label: comp.level },
                  { label: comp.award, gold: true },
                  { label: comp.date },
                ]}
              >
                <div className="expanded-detail-grid">
                  <div className="expanded-detail-media">
                    <SafeImage
                      src={comp.imageUrl}
                      fallbackSrc={comp.fallbackImage}
                      alt={comp.name}
                    />
                  </div>

                  <div className="expanded-detail-body">
                    <dl className="expanded-meta-grid">
                      <div>
                        <dt>Recognition / Award</dt>
                        <dd>{comp.award}</dd>
                      </div>
                      <div>
                        <dt>Date</dt>
                        <dd>{comp.date}</dd>
                      </div>
                      {comp.projectTitle && (
                        <div>
                          <dt>Project Title</dt>
                          <dd>{comp.projectTitle}</dd>
                        </div>
                      )}
                      {comp.supervisor && (
                        <div>
                          <dt>Supervisor</dt>
                          <dd>{comp.supervisor}</dd>
                        </div>
                      )}
                      {comp.location && (
                        <div>
                          <dt>Host / Location</dt>
                          <dd>{comp.location}</dd>
                        </div>
                      )}
                    </dl>

                    <p>{comp.description}</p>

                    {comp.participants.length > 0 && (
                      <div>
                        <h4 style={{ fontSize: '0.95rem', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>
                          Participating Students
                        </h4>
                        <ul className="participants-chips">
                          {comp.participants.map((student) => (
                            <li key={student}>{student}</li>
                          ))}
                        </ul>
                      </div>
                    )}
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
