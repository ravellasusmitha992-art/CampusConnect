
import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Home() {
  const { user } = useAuth();

  return (
    <main style={{ padding: '32px 20px 48px' }}>
      <section
        className="hero"
        style={{
          maxWidth: '1100px',
          margin: '0 auto 40px',
          padding: '48px 32px',
          textAlign: 'center',
          borderRadius: '16px'
        }}
      >
        <div className="hero-eyebrow">Campus Portal</div>

        <h1 style={{ margin: '16px 0', lineHeight: 1.3 }}>
          Welcome{user ? `, ${user.fullName}` : ''} to CampusConnect
        </h1>

        <p style={{
          maxWidth: '700px',
          margin: '0 auto',
          lineHeight: 1.7
        }}>
          A single home for campus events, announcements, and discussions —
          built for students, faculty, and admins.
        </p>
      </section>

      <section
        className="feature-grid"
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          gap: '24px'
        }}
      >
        <div className="feature-card" style={{ padding: '28px', minHeight: '170px' }}>
          <h3 style={{ marginBottom: '14px' }}>Events</h3>
          <p style={{ lineHeight: 1.7 }}>
            Discover what's happening on campus and join in a click.
            Faculty post, students participate.
          </p>
        </div>

        <div className="feature-card" style={{ padding: '28px', minHeight: '170px' }}>
          <h3 style={{ marginBottom: '14px' }}>Announcements</h3>
          <p style={{ lineHeight: 1.7 }}>
            Academic updates and important notices from faculty,
            all in one reliable feed — no more missed emails.
          </p>
        </div>

        <div className="feature-card" style={{ padding: '28px', minHeight: '170px' }}>
          <h3 style={{ marginBottom: '14px' }}>Forum</h3>
          <p style={{ lineHeight: 1.7 }}>
            Ask a question, get an answer from faculty or peers.
            A shared space for campus conversation.
          </p>
        </div>
      </section>
    </main>
  );
}
