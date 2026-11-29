'use client';

import Link from 'next/link';
import { ArrowRight, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import { SCHOOL_CONTACT } from '@/data/school';

export function ClosingSection() {
  return (
    <section id="closing" className="home-closing home-snap-section">
      <div className="container closing-stack">
        <div className="admissions-banner">
          <div>
            <span className="eyebrow">Admissions 2026 / 2027</span>
            <h2>Join Egypt&apos;s Next Generation of STEM Pioneers</h2>
            <p>
              Applications for Egyptian Preparatory Stage (Grade 9) graduates are governed by the
              Ministry of Education&apos;s Central Unit for STEM Schools using a 100-point cumulative
              evaluation system.
            </p>
            <div className="hero-actions">
              <Link href="/admissions" className="btn btn-accent">
                Official 2026/2027 Admission Guide <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/about" className="btn btn-outline-light">
                School Profile
              </Link>
            </div>
          </div>

          <div className="admissions-metrics">
            <div className="admissions-metric">
              <strong>260 / 280</strong>
              <span>Minimum Grade 9 Score (92.8%)</span>
            </div>
            <div className="admissions-metric">
              <strong>100 Points</strong>
              <span>Cumulative Evaluation System</span>
            </div>
            <div className="admissions-metric">
              <strong>Jul 27 – Aug 6</strong>
              <span>2026 Electronic Registration</span>
            </div>
            <div className="admissions-metric">
              <strong>Full Boarding</strong>
              <span>Mandatory Residential System</span>
            </div>
          </div>
        </div>

        <div className="location-grid">
          <div className="location-details">
            <ul className="location-list">
              <li>
                <span className="location-list__icon" aria-hidden="true">
                  <MapPin size={20} />
                </span>
                <div>
                  <strong>Address</strong>
                  <a href={SCHOOL_CONTACT.mapLink} target="_blank" rel="noopener noreferrer">
                    {SCHOOL_CONTACT.address}
                  </a>
                </div>
              </li>
              <li>
                <span className="location-list__icon" aria-hidden="true">
                  <Phone size={20} />
                </span>
                <div>
                  <strong>Phone</strong>
                  <a href={SCHOOL_CONTACT.phoneHref}>{SCHOOL_CONTACT.phone}</a>
                </div>
              </li>
              <li>
                <span className="location-list__icon" aria-hidden="true">
                  <Mail size={20} />
                </span>
                <div>
                  <strong>Email</strong>
                  <a href={SCHOOL_CONTACT.emailHref}>{SCHOOL_CONTACT.email}</a>
                </div>
              </li>
              <li>
                <span className="location-list__icon" aria-hidden="true">
                  <Facebook size={20} />
                </span>
                <div>
                  <strong>Official Page</strong>
                  <a href={SCHOOL_CONTACT.facebook} target="_blank" rel="noopener noreferrer">
                    New Cairo STEM School on Facebook
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div className="map-frame">
            <iframe
              title="New Cairo STEM School Location Map"
              src={SCHOOL_CONTACT.mapEmbed}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
