import React, { useEffect, useState } from 'react';
import api from '../api/axios.js';
import { useAuth } from '../context/AuthContext.jsx';
import Modal from '../components/Modal.jsx';

export default function Announcements() {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState([]);
  const [form, setForm] = useState({ title: '', content: '', posterUrl: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState('');
  const [detailsTarget, setDetailsTarget] = useState(null);
  const [copiedAnnouncementId, setCopiedAnnouncementId] = useState(null);
  const [copiedAnnouncementTextId, setCopiedAnnouncementTextId] = useState(null);

  const canPost = user && user.role === 'FACULTY';
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredAnnouncements = announcements.filter((announcement) => (
    !normalizedQuery
    || [announcement.title, announcement.content].some((value) => (
      String(value ?? '').toLowerCase().includes(normalizedQuery)
    ))
  ));

  const load = async () => {
    try {
      const res = await api.get('/announcements');
      setAnnouncements(res.data);
    } catch (err) {
      setError('Failed to load announcements.');
    }
  };

  useEffect(() => { load(); }, []);

  useEffect(() => {
    const announcementId = new URLSearchParams(window.location.search).get('announcement');
    const announcement = announcements.find((item) => String(item.id) === announcementId);
    if (announcement) setDetailsTarget(announcement);
  }, [announcements]);

  useEffect(() => {
    if (copiedAnnouncementId === null) return undefined;
    const timeoutId = window.setTimeout(() => setCopiedAnnouncementId(null), 2000);
    return () => window.clearTimeout(timeoutId);
  }, [copiedAnnouncementId]);

  useEffect(() => {
    if (copiedAnnouncementTextId === null) return undefined;
    const timeoutId = window.setTimeout(() => setCopiedAnnouncementTextId(null), 2000);
    return () => window.clearTimeout(timeoutId);
  }, [copiedAnnouncementTextId]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/announcements', form);
      setForm({ title: '', content: '', posterUrl: '' });
      load();
    } catch (err) {
      setError('Failed to post announcement.');
    }
  };

  const copyAnnouncementLink = async (event, announcement) => {
    event.stopPropagation();
    const url = new URL(window.location.href);
    url.searchParams.set('announcement', announcement.id);
    url.hash = '';

    try {
      await navigator.clipboard.writeText(url.toString());
      setCopiedAnnouncementId(announcement.id);
    } catch {
      setError('Could not copy announcement link. Please check clipboard permissions.');
    }
  };

  const copyAnnouncementText = async (event, announcement) => {
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(`${announcement.title}\n\n${announcement.content}`);
      setCopiedAnnouncementTextId(announcement.id);
    } catch {
      setError('Could not copy announcement text. Please check clipboard permissions.');
    }
  };

  return (
    <div className="container">
      <h2>Announcements</h2>
      {error && <div className="error">{error}</div>}

      {canPost && (
        <div className="card">
          <h3>Post Announcement</h3>
          <form onSubmit={handleCreate}>
            <input placeholder="Title" value={form.title}
                   onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            <textarea placeholder="Content" rows="3" value={form.content}
                      onChange={(e) => setForm({ ...form, content: e.target.value })} required />
            <small className="announcement-character-count">{form.content.length} characters</small>
            <input placeholder="Poster image URL (optional)" value={form.posterUrl}
                   onChange={(e) => setForm({ ...form, posterUrl: e.target.value })} />
            <button className="primary" type="submit">Post</button>
          </form>
        </div>
      )}

      <label className="announcement-search">
        <span>Search announcements</span>
        <input
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search by title or content"
        />
      </label>
      <p className="announcement-result-count" aria-live="polite">
        {filteredAnnouncements.length} {filteredAnnouncements.length === 1 ? 'announcement' : 'announcements'} found
      </p>
      <div className="poster-grid">
        {filteredAnnouncements.map((a) => (
          <div className="poster-card poster-card-clickable" key={a.id} onClick={() => setDetailsTarget(a)}>
            {a.posterUrl && (
              <img className="poster-image" src={a.posterUrl} alt={a.title} />
            )}
            <div className="poster-body">
              <h3>{a.title}</h3>
              <p className="poster-excerpt">{a.content}</p>
              <p className="poster-meta">
                By {a.postedBy?.fullName || 'Faculty'} · {a.createdAt ? new Date(a.createdAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : ''}
              </p>
              <div className="announcement-card-actions">
                <span className="read-more-link">Read full announcement →</span>
                <button
                  type="button"
                  className="announcement-copy-button"
                  aria-live="polite"
                  onClick={(event) => copyAnnouncementLink(event, a)}
                >
                  {copiedAnnouncementId === a.id ? 'Link copied!' : 'Copy link'}
                </button>
                <button
                  type="button"
                  className="announcement-copy-button"
                  aria-live="polite"
                  onClick={(event) => copyAnnouncementText(event, a)}
                >
                  {copiedAnnouncementTextId === a.id ? 'Copied successfully' : 'Copy text'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {detailsTarget && (
        <Modal onClose={() => setDetailsTarget(null)}>
          {detailsTarget.posterUrl && (
            <img className="modal-poster-image" src={detailsTarget.posterUrl} alt={detailsTarget.title} />
          )}
          <h2 style={{ fontSize: 24, marginTop: 16, marginBottom: 6 }}>{detailsTarget.title}</h2>
          <p className="poster-meta" style={{ marginBottom: 18 }}>
            By {detailsTarget.postedBy?.fullName || 'Faculty'} · {detailsTarget.createdAt ? new Date(detailsTarget.createdAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''}
          </p>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--ink)' }}>{detailsTarget.content}</p>
        </Modal>
      )}
    </div>
  );
}
