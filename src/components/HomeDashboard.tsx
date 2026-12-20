import { useState } from 'react';
import { INITIAL_ANNOUNCEMENTS } from '../data/announcements';
import type { SessionUser } from '../types/auth';
import { AnnouncementsList } from './AnnouncementsList';
import { LostFoundView } from './LostFoundView';

interface HomeDashboardProps {
  user: SessionUser;
  onSignOut: () => void;
}

const MODULES = [
  {
    id: 'A1–A3',
    key: 'announcements' as const,
    title: 'Announcements',
    description: 'View official campus notices and admin updates.',
    cta: 'Open Announcements',
  },
  {
    id: 'E1–E3',
    key: 'events' as const,
    title: 'Events & Programmes',
    description: 'Browse upcoming campus events, dates, venues, and organisers.',
    cta: null,
  },
  {
    id: 'L1–L3',
    key: 'lost-found' as const,
    title: 'Lost and Found',
    description: 'Report lost or found items and track recovery status.',
    cta: 'Open Lost & Found',
  },
  {
    id: 'M1–M3',
    key: 'marketplace' as const,
    title: 'Student Marketplace',
    description: 'Buy and sell campus items with photos and GHS pricing.',
    cta: null,
  },
  {
    id: 'S1–S3',
    key: 'study-groups' as const,
    title: 'Study Groups',
    description: 'Create or join study groups by course or topic.',
    cta: null,
  },
  {
    id: 'D1–D3',
    key: 'services' as const,
    title: 'Service Directory',
    description: 'Find campus service locations, opening hours, and contacts.',
    cta: null,
  },
];

export function HomeDashboard({ user, onSignOut }: HomeDashboardProps) {
  const [activeView, setActiveView] = useState<'home' | 'announcements' | 'lost-found'>('home');

  return (
    <div className="dashboard-shell">
      <header className="topbar">
        <div>
          <strong className="topbar-title">CampusConnect</strong>
          <span className="topbar-sub">Takoradi Technical University</span>
        </div>
        <div className="topbar-user">
          <div className="user-meta">
            <span className="user-name">{user.fullName}</span>
            <span className="user-index">{user.indexNumber} · {user.email}</span>
          </div>
          <button type="button" className="secondary-btn" onClick={onSignOut}>
            Sign Out
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        {activeView === 'announcements' ? (
          <AnnouncementsList
            announcements={INITIAL_ANNOUNCEMENTS}
            onBack={() => setActiveView('home')}
          />
        ) : activeView === 'lost-found' ? (
          <LostFoundView
            postedBy={`${user.fullName} (${user.indexNumber})`}
            onBack={() => setActiveView('home')}
          />
        ) : (
          <>
            <section className="welcome-banner">
              <h1>Welcome, {user.fullName}</h1>
              <p>
                You are signed in as <strong>{user.indexNumber}</strong>. Select a CampusConnect module below.
              </p>
            </section>

            <section className="module-grid" aria-label="CampusConnect modules">
              {MODULES.map((mod) => (
                <article key={mod.id} className="module-card">
                  <span className="module-tag">{mod.id}</span>
                  <h2>{mod.title}</h2>
                  <p>{mod.description}</p>
                  {mod.cta && (
                    <button
                      type="button"
                      className="module-open-btn"
                      onClick={() =>
                        setActiveView(mod.key === 'lost-found' ? 'lost-found' : 'announcements')
                      }
                    >
                      {mod.cta}
                    </button>
                  )}
                </article>
              ))}
            </section>
          </>
        )}
      </main>
    </div>
  );
}
