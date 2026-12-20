export type LostFoundStatus = 'Lost' | 'Found';

export interface LostFoundItem {
  id: string;
  status: LostFoundStatus;
  itemName: string;
  description: string;
  location: string;
  contact: string;
  postedBy: string;
  createdAt: string;
}

export interface CreateLostFoundResult {
  ok: boolean;
  error?: string;
  item?: LostFoundItem;
}
