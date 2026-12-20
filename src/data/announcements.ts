import type { Announcement } from '../types/announcement';

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Semester Registration & Portal Verification Window',
    category: 'Academic',
    summary: 'Students should verify course registration and index details on the TTU portal before Friday.',
    body: 'All continuing and fresh students are reminded to confirm their registered courses and index numbers on the university portal before the close of business this Friday. Contact the Academic Registry for any discrepancies.',
    author: 'Academic Registry',
    publishedAt: '2026-12-20T09:00:00Z',
  },
  {
    id: 'ann-2',
    title: 'Main Library Extended Revision Hours',
    category: 'Campus Life',
    summary: 'The TTU Main Library will remain open until 10:00 PM on weekdays for exam preparation.',
    body: 'To support students preparing for upcoming assessments, the Main Library reading halls will stay open from 8:00 AM to 10:00 PM Monday through Friday. Students must present their student ID at the entrance.',
    author: 'University Library',
    publishedAt: '2026-12-19T14:30:00Z',
  },
  {
    id: 'ann-3',
    title: 'Campus Wi-Fi Maintenance Notice',
    category: 'IT & Services',
    summary: 'Scheduled network maintenance in the Engineering block on Sunday morning (6:00 AM – 8:00 AM).',
    body: 'ICT Services will perform routine access-point upgrades in the Engineering block this Sunday between 6:00 AM and 8:00 AM. Connectivity in other campus zones will remain unaffected.',
    author: 'ICT Directorate',
    publishedAt: '2026-12-18T11:15:00Z',
  },
];

export function sortAnnouncementsNewestFirst(items: Announcement[]): Announcement[] {
  return [...items].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}
