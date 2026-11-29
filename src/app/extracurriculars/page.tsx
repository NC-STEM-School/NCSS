import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/shared/PageHero';
import { COMPETITIONS_DATA } from '@/data/competitions';
import { EXCHANGE_PROGRAMS_DATA } from '@/data/exchange-programs';
import { CLUBS_DATA } from '@/data/clubs';
import { assetPath } from '@/lib/assets';
import '@/styles/extracurriculars.css';

export const metadata: Metadata = {
  title: 'Extracurriculars',
  description:
    'Explore student Competitions, Exchange Programs, and Student Clubs at New Cairo STEM School.',
};

export default function ExtracurricularsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Student Life & Leadership"
        title="Extracurriculars"
        subtitle="Three dedicated pathways—Competitions, Exchange Programs, and Student Clubs—housing all student initiatives, national and international honors, and campus organizations."
      />

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Select a Pathway</span>
            <h2 className="section-title">Explore Student Opportunities</h2>
            <p className="section-subtitle">
              Choose a pathway below to browse individual competitions, exchange programs, and student
              clubs—each with its own expandable profile.
            </p>
          </div>

          <div className="portal-stage">
            <Link href="/extracurriculars/competitions" className="portal-panel">
              <img
                src={assetPath('/images/gallery2.jpg')}
                alt="NCSS students in scientific competitions"
                className="portal-panel__bg"
              />
              <div className="portal-panel__scrim" />
              <div className="portal-panel__content">
                <span className="portal-panel__index">
                  01 · {COMPETITIONS_DATA.length} Documented Competitions
                </span>
                <h3 className="portal-panel__title">Competitions</h3>
                <p className="portal-panel__desc">
                  International and national honors including IEEE IC-SIT 2025, IC-ESI 2025, National
                  Smart Resource Management, and the Tech Innovation Challenge.
                </p>
                <span className="portal-panel__cta">
                  Explore Competitions <ArrowRight size={18} aria-hidden="true" />
                </span>
              </div>
            </Link>

            <Link href="/extracurriculars/exchange-programs" className="portal-panel">
              <img
                src={assetPath('/images/Campus/overview 2.jpg')}
                alt="NCSS exchange and leadership programs"
                className="portal-panel__bg"
              />
              <div className="portal-panel__scrim" />
              <div className="portal-panel__content">
                <span className="portal-panel__index">
                  02 · {EXCHANGE_PROGRAMS_DATA.length} Programs
                </span>
                <h3 className="portal-panel__title">Exchange Programs</h3>
                <p className="portal-panel__desc">
                  Competitive leadership selection programs such as Woman 2 Woman alongside STEM network
                  academic readiness.
                </p>
                <span className="portal-panel__cta">
                  Explore Exchange Programs <ArrowRight size={18} aria-hidden="true" />
                </span>
              </div>
            </Link>

            <Link href="/extracurriculars/clubs" className="portal-panel">
              <img
                src={assetPath('/images/Campus/lab 3.jpg')}
                alt="NCSS student-led clubs"
                className="portal-panel__bg"
              />
              <div className="portal-panel__scrim" />
              <div className="portal-panel__content">
                <span className="portal-panel__index">03 · {CLUBS_DATA.length} Student Clubs</span>
                <h3 className="portal-panel__title">Clubs</h3>
                <p className="portal-panel__desc">
                  Student-founded organizations—Elevia Academy and Nutshell—driving peer education,
                  study resources, and campus community events.
                </p>
                <span className="portal-panel__cta">
                  Explore Student Clubs <ArrowRight size={18} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
