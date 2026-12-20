import type { SessionUser } from '../types/auth';

interface HomeDashboardProps {
  user: SessionUser;
  onSignOut: () => void;
}

const MODULES = [
  {
    id: 'A1–A3',
    title: 'Announcements',
    description: 'View official campus notices and admin updates.',
  },
  {
    id: 'E1–E3',
    title: 'Events & Programmes',
    description: 'Browse upcoming campus events, dates, venues, and organisers.',
  },
  {
    id: 'L1–L3',
    title: 'Lost and Found',
    description: 'Report lost or found items and track recovery status.',
  },
  {
    id: 'M1–M3',
    title: 'Student Marketplace',
    description: 'Buy and sell campus items with photos and GHS pricing.',
  },
  {
    id: 'S1–S3',
    title: 'Study Groups',
    description: 'Create or join study groups by course or topic.',
  },
  {
    id: 'D1–D3',
    title: 'Service Directory',
    description: 'Find campus service locations, opening hours, and contacts.',
  },
];

export function HomeDashboard({ user, onSignOut }: HomeDashboardProps) {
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
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
