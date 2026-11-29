'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SCHOOL_CONTACT } from '@/data/school';
import { assetPath } from '@/lib/assets';

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const isActive = (href: string) => {
    const cleanPath = (pathname || '/').replace(/\/$/, '') || '/';
    const cleanHref = href.replace(/\/$/, '') || '/';
    if (cleanHref === '/') return cleanPath === '/';
    return cleanPath === cleanHref || cleanPath.startsWith(`${cleanHref}/`);
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar" aria-label="Primary Navigation">
      <div className="nav-container">
        <Link href="/" className="nav-logo">
          <img src={assetPath('/images/logo.png')} alt="New Cairo STEM School Emblem" className="logo" />
          <span className="logo-text logo-text-full">{SCHOOL_CONTACT.name}</span>
          <span className="logo-text logo-text-short">{SCHOOL_CONTACT.shortName}</span>
        </Link>

        <ul className={`nav-menu${menuOpen ? ' active' : ''}`} id="nav-menu">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <li className="nav-item" key={item.href}>
                <Link
                  href={item.href}
                  className={`nav-link${active ? ' active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="hamburger"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>
    </nav>
  );
}
