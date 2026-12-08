import React from 'react';
import { breakdown } from './analytics.js';

export default function Report({ records }) {
  const rows = breakdown(records);
  return <section className="ws-report">
    <h2>Portfolio evidence log breakdown</h2>
    {!rows.length ? <p>No matching entries to summarize.</p> : <ul>
      {rows.map(row => <li key={row.key}>{row.skill}: {row.count} artifacts · {row.published} published · average review score {(row.score / row.count).toFixed(1)}/5</li>)}
    </ul>}
  </section>;
}
