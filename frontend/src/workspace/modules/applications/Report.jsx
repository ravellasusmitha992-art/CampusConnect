import React from 'react';
import { breakdown } from './analytics.js';

export default function Report({ records }) {
  const rows = breakdown(records);
  return <section className="ws-report">
    <h2>Application requirements overview</h2>
    {rows.length ? <ul>{rows.map(row => <li key={row.key}><strong>{row.label}</strong>: {row.detail}</li>)}</ul> : <p>No entries to summarize yet.</p>}
  </section>;
}
