import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/PageHero';
import { ExpandablePanel } from '@/components/shared/ExpandablePanel';
import { SafeImage } from '@/components/shared/SafeImage';
import { ExtracurricularSubnav } from '@/components/extracurriculars/ExtracurricularSubnav';
import { EXCHANGE_PROGRAMS_DATA } from '@/data/exchange-programs';
import '@/styles/extracurriculars.css';

export const metadata: Metadata = {
  title: 'Exchange Programs — Extracurriculars',
  description:
    'Explore student exchange programs, competitive leadership cohorts, and STEM network readiness at New Cairo STEM School.',
};

export default function ExchangeProgramsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Extracurriculars · Pathway 02"
        title="Exchange Programs"
        subtitle="Competitive leadership programs and cross-cultural academic readiness within Egypt’s national STEM schools network. Select any program below to view details."
      />

      <section className="page-section">
        <div className="container">
          <ExtracurricularSubnav />

          <div className="accordion-list">
            {EXCHANGE_PROGRAMS_DATA.map((prog, idx) => (
              <ExpandablePanel
                key={prog.id}
                title={prog.name}
                summary={prog.summary}
                thumbnailUrl={prog.imageUrl}
                fallbackThumbnail={prog.fallbackImage}
                defaultOpen={idx === 0}
                badges={[
                  { label: prog.category, gold: true },
                  ...(prog.date ? [{ label: prog.date }] : []),
                ]}
              >
                <div className="expanded-detail-grid">
                  <div className="expanded-detail-media">
                    <SafeImage
                      src={prog.imageUrl}
                      fallbackSrc={prog.fallbackImage}
                      alt={prog.name}
                    />
                  </div>

                  <div className="expanded-detail-body">
                    <p>{prog.description}</p>

                    {prog.participants && prog.participants.length > 0 && (
                      <div>
                        <h4 style={{ fontSize: '0.95rem', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>
                          Participating Students
                        </h4>
                        <ul className="participants-chips">
                          {prog.participants.map((student) => (
                            <li key={student}>{student}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div>
                      <h4 style={{ fontSize: '0.95rem', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>
                        Key Outcomes &amp; Highlights
                      </h4>
                      <ul style={{ paddingLeft: '1.25rem', color: 'var(--color-text-secondary)' }}>
                        {prog.outcomes.map((item) => (
                          <li key={item} style={{ marginBottom: '0.35rem' }}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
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
