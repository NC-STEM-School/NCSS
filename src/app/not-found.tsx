import Link from 'next/link';
import { PageHero } from '@/components/shared/PageHero';

export default function NotFoundPage() {
  return (
    <main>
      <PageHero
        eyebrow="404 · Page Not Found"
        title="Page Not Found"
        subtitle="The page you requested could not be found. Return to the main NCSS sections below."
      />
      <section className="page-section">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <Link href="/" className="btn btn-primary">
            Return to Homepage
          </Link>
          <Link href="/staff" className="btn btn-outline">
            Faculty &amp; Staff Directory
          </Link>
          <Link href="/admissions" className="btn btn-outline">
            Admissions Guide
          </Link>
        </div>
      </section>
    </main>
  );
}
