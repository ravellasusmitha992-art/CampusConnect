import React from 'react';
import { breakdown } from './analytics.js';

export default function Report({ records }) {
  const rows = breakdown(records);
  return <section className="ws-report">
    <h2>Campus commute log breakdown</h2>
    {!rows.length ? <p>No matching entries to summarize.</p> : <ul>
      {rows.map(row => <li key={row.key}>{row.mode}: {row.trips} trips · average {Math.round(row.minutes / row.trips)} min · ₹{row.cost.toFixed(2)} total</li>)}
    </ul>}
  </section>;
}
