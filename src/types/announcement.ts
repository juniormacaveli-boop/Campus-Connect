export interface Announcement {
  id: string;
  title: string;
  category: 'Academic' | 'Campus Life' | 'IT & Services';
  summary: string;
  body: string;
  author: string;
  publishedAt: string;
}
