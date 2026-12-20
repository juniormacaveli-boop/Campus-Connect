import { useState, type FormEvent } from 'react';
import { createLostFoundItem, readLostFoundItems } from '../services/lostFoundStorage';
import type { LostFoundItem, LostFoundStatus } from '../types/lostFound';

interface LostFoundViewProps {
  postedBy: string;
  onBack: () => void;
}

export function LostFoundView({ postedBy, onBack }: LostFoundViewProps) {
  const [items, setItems] = useState<LostFoundItem[]>(() => readLostFoundItems());
  const [status, setStatus] = useState<LostFoundStatus>('Lost');
  const [itemName, setItemName] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [contact, setContact] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const result = createLostFoundItem({
      status,
      itemName,
      description,
      location,
      contact,
      postedBy,
    });

    if (!result.ok || !result.item) {
      setError(result.error ?? 'Could not submit post.');
      return;
    }

    setItems((prev) => [result.item!, ...prev]);
    setItemName('');
    setDescription('');
    setLocation('');
    setContact('');
  }

  return (
    <section className="panel" aria-labelledby="lost-found-heading">
      <div className="panel-header">
        <div>
          <span className="module-tag">L1 · Lost and Found</span>
          <h1 id="lost-found-heading">Post a Lost or Found Item</h1>
        </div>
        <button type="button" className="secondary-btn" onClick={onBack}>
          Back to Modules
        </button>
      </div>

      <form onSubmit={handleSubmit} className="auth-form" noValidate>
        <label className="field">
          <span>Status</span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as LostFoundStatus)}
          >
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>
        </label>

        <label className="field">
          <span>Item Name</span>
          <input
            type="text"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            placeholder="e.g. Black HP Laptop Charger"
            required
          />
        </label>

        <label className="field">
          <span>Description</span>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Distinctive marks, colour, or details"
            required
          />
        </label>

        <label className="field">
          <span>Location</span>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Engineering Block Room 204"
            required
          />
        </label>

        <label className="field">
          <span>Contact Details</span>
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="Phone number or student email"
            required
          />
        </label>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <button type="submit" className="primary-btn">
          Submit Lost &amp; Found Post
        </button>
      </form>

      <h2 className="sub-heading">Recent Lost &amp; Found Posts</h2>
      {items.length === 0 ? (
        <div className="empty-state" role="status">
          No lost or found items posted yet.
        </div>
      ) : (
        <ul className="announcement-list">
          {items.map((item) => (
            <li key={item.id} className="announcement-card">
              <div className="announcement-meta">
                <span className="category-pill">{item.status}</span>
                <span>{item.location}</span>
              </div>
              <h2>{item.itemName}</h2>
              <p>{item.description}</p>
              <p className="contact-line">
                Contact: {item.contact} · Posted by {item.postedBy}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
