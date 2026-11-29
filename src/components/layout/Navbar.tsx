'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { NAV_ITEMS, SCHOOL_CONTACT } from '@/data/school';
import { assetPath } from '@/lib/assets';

const EXTRA_SUBMENU = [
  { label: 'Overview', href: '/extracurriculars' },
  { label: 'Competitions', href: '/extracurriculars/competitions' },
  { label: 'Exchange Programs', href: '/extracurriculars/exchange-programs' },
  { label: 'Clubs', href: '/extracurriculars/clubs' },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [extraOpen, setExtraOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setExtraOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setExtraOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setExtraOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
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

            if (item.href === '/extracurriculars') {
              return (
                <li
                  key={item.href}
                  ref={dropdownRef}
                  className={`nav-item nav-item--has-submenu${extraOpen ? ' is-open' : ''}`}
                  onMouseEnter={() => {
                    if (window.innerWidth >= 992) setExtraOpen(true);
                  }}
                  onMouseLeave={() => {
                    if (window.innerWidth >= 992) setExtraOpen(false);
                  }}
                >
                  <div className="nav-submenu-trigger-wrap">
                    <Link
                      href={item.href}
                      className={`nav-link${active ? ' active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      className="nav-submenu-toggle"
                      aria-label="Toggle Extracurriculars submenu"
                      aria-expanded={extraOpen}
                      aria-controls="extracurriculars-submenu"
                      onClick={() => setExtraOpen((prev) => !prev)}
                    >
                      <ChevronDown size={15} aria-hidden="true" />
                    </button>
                  </div>

                  <ul
                    id="extracurriculars-submenu"
                    className={`nav-submenu${extraOpen ? ' is-open' : ''}`}
                  >
                    {EXTRA_SUBMENU.map((sub) => {
                      const subActive =
                        (pathname || '').replace(/\/$/, '') === sub.href.replace(/\/$/, '');
                      return (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            className={`nav-submenu-link${subActive ? ' active' : ''}`}
                            onClick={() => {
                              setExtraOpen(false);
                              setMenuOpen(false);
                            }}
                          >
                            {sub.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              );
            }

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
