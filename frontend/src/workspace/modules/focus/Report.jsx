import React from 'react';
import { breakdown } from './analytics.js';

export default function Report({ records }) {
  const rows = breakdown(records);
  return <section className="ws-report">
    <h2>Focus session log breakdown</h2>
    {!rows.length ? <p>No matching entries to summarize.</p> : <ul>
      {rows.map(row => <li key={row.key}>{row.subject}: {row.minutes} min across {row.sessions} sessions · {row.interruptions} interruptions · planned {row.planned} min</li>)}
    </ul>}
  </section>;
}
