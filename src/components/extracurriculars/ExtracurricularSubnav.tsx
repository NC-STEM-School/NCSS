'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

const PATHWAYS = [
  { label: 'Competitions', href: '/extracurriculars/competitions' },
  { label: 'Exchange Programs', href: '/extracurriculars/exchange-programs' },
  { label: 'Clubs', href: '/extracurriculars/clubs' },
];

export function ExtracurricularSubnav() {
  const pathname = usePathname();
  const cleanPath = (pathname || '').replace(/\/$/, '');

  return (
    <div className="pathway-topbar">
      <Link href="/extracurriculars" className="btn btn-outline">
        <ArrowLeft size={16} aria-hidden="true" /> All Extracurriculars
      </Link>

      <nav className="pathway-tabs" aria-label="Extracurricular Pathways">
        {PATHWAYS.map((p) => {
          const active = cleanPath === p.href;
          return (
            <Link
              key={p.href}
              href={p.href}
              className={`pathway-tab${active ? ' is-active' : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              {p.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
