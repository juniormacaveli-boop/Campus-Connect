import type { CreateLostFoundResult, LostFoundItem, LostFoundStatus } from '../types/lostFound';

const LOST_FOUND_KEY = 'campusconnect_lost_found_v1';

export function readLostFoundItems(): LostFoundItem[] {
  try {
    const raw = localStorage.getItem(LOST_FOUND_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function createLostFoundItem(input: {
  status: LostFoundStatus;
  itemName: string;
  description: string;
  location: string;
  contact: string;
  postedBy: string;
}): CreateLostFoundResult {
  const itemName = input.itemName.trim();
  const description = input.description.trim();
  const location = input.location.trim();
  const contact = input.contact.trim();

  if (itemName.length < 2) {
    return { ok: false, error: 'Please enter the item name (at least 2 characters).' };
  }
  if (description.length < 5) {
    return { ok: false, error: 'Please enter a short description (at least 5 characters).' };
  }
  if (location.length < 2) {
    return { ok: false, error: 'Please enter where the item was lost or found.' };
  }
  if (contact.length < 5) {
    return { ok: false, error: 'Please enter a phone number or email for contact.' };
  }

  const newItem: LostFoundItem = {
    id: crypto.randomUUID(),
    status: input.status,
    itemName,
    description,
    location,
    contact,
    postedBy: input.postedBy,
    createdAt: new Date().toISOString(),
  };

  const existing = readLostFoundItems();
  localStorage.setItem(LOST_FOUND_KEY, JSON.stringify([newItem, ...existing]));
  return { ok: true, item: newItem };
}
