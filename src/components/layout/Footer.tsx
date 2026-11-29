import Link from 'next/link';
import { Facebook, Mail, MapPin, Phone } from 'lucide-react';
import { NAV_ITEMS, SCHOOL_CONTACT } from '@/data/school';
import { assetPath } from '@/lib/assets';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img src={assetPath('/images/logo.png')} alt="New Cairo STEM School" className="footer-logo-img" />
              <h3>{SCHOOL_CONTACT.name}</h3>
            </div>
            <p>
              Excellence in Science, Technology, Engineering &amp; Mathematics education, preparing students for a
              bright future in STEM fields.
            </p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/extracurriculars/competitions">Competitions</Link>
              </li>
              <li>
                <Link href="/extracurriculars/exchange-programs">Exchange Programs</Link>
              </li>
              <li>
                <Link href="/extracurriculars/clubs">Student Clubs</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="footer-contact">
              <p>
                <MapPin size={16} aria-hidden="true" />
                <a href={SCHOOL_CONTACT.mapLink} target="_blank" rel="noopener noreferrer">
                  {SCHOOL_CONTACT.address}
                </a>
              </p>
              <p>
                <Phone size={16} aria-hidden="true" />
                <a href={SCHOOL_CONTACT.phoneHref}>{SCHOOL_CONTACT.phone}</a>
              </p>
              <p>
                <Mail size={16} aria-hidden="true" />
                <a href={SCHOOL_CONTACT.emailHref}>{SCHOOL_CONTACT.email}</a>
              </p>
              <p>
                <Facebook size={16} aria-hidden="true" />
                <a href={SCHOOL_CONTACT.facebook} target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-credits">
            <p>&copy; 2026 New Cairo STEM School. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
