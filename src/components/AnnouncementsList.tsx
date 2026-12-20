import { sortAnnouncementsNewestFirst } from '../data/announcements';
import type { Announcement } from '../types/announcement';

interface AnnouncementsListProps {
  announcements: Announcement[];
  onBack: () => void;
}

export function AnnouncementsList({ announcements, onBack }: AnnouncementsListProps) {
  const sorted = sortAnnouncementsNewestFirst(announcements);

  return (
    <section className="panel" aria-labelledby="announcements-heading">
      <div className="panel-header">
        <div>
          <span className="module-tag">A1 · Announcements</span>
          <h1 id="announcements-heading">Campus Announcements</h1>
        </div>
        <button type="button" className="secondary-btn" onClick={onBack}>
          Back to Modules
        </button>
      </div>

      {sorted.length === 0 ? (
        <div className="empty-state" role="status">
          No announcements have been published yet.
        </div>
      ) : (
        <ul className="announcement-list">
          {sorted.map((item) => (
            <li key={item.id} className="announcement-card">
              <div className="announcement-meta">
                <span className="category-pill">{item.category}</span>
                <time dateTime={item.publishedAt}>
                  {new Date(item.publishedAt).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </time>
              </div>
              <h2>{item.title}</h2>
              <p>{item.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
