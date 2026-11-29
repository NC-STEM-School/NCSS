'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { STAFF_FALLBACK, type StaffMember } from '@/data/staff';

const SHEET_CONFIG = {
  sheetId: '1BauNTIeSgsfNfJp6LStdoX3UEZ-BQNYExNDBapr3Kzs',
  range: 'Staff1',
  apiKey: 'AIzaSyCAH2AEtxsa6t4GwoDVjCDIHUq_hhbNbjo',
};

function sanitizeText(value: string): string {
  // Strip decorative Unicode emojis from external sheet cells per design standard
  return value.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '').trim();
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'NC';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function StaffPortrait({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div className="faculty-card__monogram" aria-hidden="true">
        {getInitials(name)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export function StaffDirectory() {
  const [staffList, setStaffList] = useState<StaffMember[]>(STAFF_FALLBACK);
  const [syncing, setSyncing] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [activeMember, setActiveMember] = useState<StaffMember | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const controller = new AbortController();
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_CONFIG.sheetId}/values/${SHEET_CONFIG.range}?key=${SHEET_CONFIG.apiKey}`;

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const [headers, ...rows] = (data.values || []) as string[][];
        if (!headers || !rows.length) {
          setSyncing(false);
          return;
        }
        const parsed: StaffMember[] = rows
          .map((row, idx) => {
            const record: Record<string, string> = {};
            headers.forEach((h, i) => {
              record[h] = row[i] || '';
            });
            return {
              id: `live-staff-${idx}`,
              name: sanitizeText(record.Name || ''),
              title: sanitizeText(record.Title || ''),
              subject: sanitizeText(record.Subject || 'Other') || 'Other',
              info: sanitizeText(record.Info || ''),
              imageUrl: (record['img url'] || '').trim(),
            };
          })
          .filter((m) => m.name.length > 0);

        if (parsed.length > 0) {
          setStaffList(parsed);
        }
        setSyncing(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setSyncing(false);
        }
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!activeMember) return;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMember(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [activeMember]);

  const subjects = useMemo(() => {
    const unique = Array.from(new Set(staffList.map((m) => m.subject))).sort((a, b) =>
      a.localeCompare(b),
    );
    return ['All', ...unique];
  }, [staffList]);

  const filteredStaff = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return staffList.filter((m) => {
      const matchesSubject = selectedSubject === 'All' || m.subject === selectedSubject;
      if (!matchesSubject) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.title.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.info.toLowerCase().includes(q)
      );
    });
  }, [staffList, searchQuery, selectedSubject]);

  const groupedStaff = useMemo(() => {
    const groups: Record<string, StaffMember[]> = {};
    filteredStaff.forEach((member) => {
      if (!groups[member.subject]) groups[member.subject] = [];
      groups[member.subject].push(member);
    });
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  }, [filteredStaff]);

  return (
    <div>
      {/* Directory Controls */}
      <div className="directory-controls">
        <div className="directory-search-row">
          <div className="directory-search">
            <Search size={18} className="directory-search__icon" aria-hidden="true" />
            <input
              type="search"
              className="directory-search__input"
              placeholder="Search faculty by name, role, or subject"
              aria-label="Search faculty by name, role, or subject"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="directory-search__clear"
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="directory-count" aria-live="polite">
            {filteredStaff.length} {filteredStaff.length === 1 ? 'member' : 'members'}
            {syncing ? ' · Updating' : ''}
          </div>
        </div>

        <div className="department-pills" role="group" aria-label="Filter by subject">
          {subjects.map((subject) => (
            <button
              key={subject}
              type="button"
              className={`department-pill${selectedSubject === subject ? ' is-active' : ''}`}
              aria-pressed={selectedSubject === subject}
              onClick={() => setSelectedSubject(subject)}
            >
              {subject}
            </button>
          ))}
        </div>
      </div>

      {/* Faculty Groups */}
      {groupedStaff.length === 0 ? (
        <div className="info-panel" style={{ textAlign: 'center', padding: 'var(--space-7)' }}>
          <h3 style={{ marginBottom: '0.5rem' }}>No matching faculty members</h3>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>
            Try clearing the search query or selecting a different subject filter.
          </p>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setSearchQuery('');
              setSelectedSubject('All');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        groupedStaff.map(([subject, members]) => (
          <section key={subject} className="dept-group" aria-label={subject}>
            <div className="dept-group__header">
              <h2 className="dept-group__title">{subject}</h2>
              <span className="dept-group__count">
                {members.length} {members.length === 1 ? 'member' : 'members'}
              </span>
            </div>

            <div className="faculty-grid">
              {members.map((member) => (
                <button
                  key={member.id}
                  type="button"
                  className="faculty-card"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    setActiveMember(member);
                  }}
                >
                  <div className="faculty-card__media">
                    <StaffPortrait src={member.imageUrl} name={member.name} />
                  </div>
                  <div className="faculty-card__body" dir="auto">
                    <h3 className="faculty-card__name">{member.name}</h3>
                    <p className="faculty-card__title">{member.title}</p>
                    {member.info && <p className="faculty-card__excerpt">{member.info}</p>}
                    <span className="faculty-card__action">
                      View profile <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        ))
      )}

      {/* Profile Modal */}
      <AnimatePresence>
        {activeMember && (
          <motion.div
            className="profile-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="staff-modal-name"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.18 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveMember(null);
            }}
          >
            <motion.div
              className="profile-modal"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              transition={{ duration: prefersReduced ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="profile-modal__header">
                <span className="profile-modal__subject">{activeMember.subject}</span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="profile-modal__close"
                  aria-label="Close profile"
                  onClick={() => setActiveMember(null)}
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="profile-modal__content">
                <div className="profile-modal__media">
                  <StaffPortrait src={activeMember.imageUrl} name={activeMember.name} />
                </div>
                <div className="profile-modal__details" dir="auto">
                  <h2 id="staff-modal-name">{activeMember.name}</h2>
                  <p className="profile-modal__title">{activeMember.title}</p>
                  <p className="profile-modal__bio">
                    {activeMember.info || 'Faculty member at New Cairo STEM School.'}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
