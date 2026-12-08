import React from 'react';
import { breakdown } from './analytics.js';

export default function Report({ records }) {
  const rows = breakdown(records);
  return <section className="ws-report">
    <h2>Grade calculator breakdown</h2>
    {!rows.length ? <p>No matching entries to summarize.</p> : <ul>
      {rows.map(row => <li key={row.key}>{row.course}: {row.current === null ? "Not graded" : `${row.current.toFixed(1)}% on graded work`} · {row.points.toFixed(2)} course points · {row.remaining.toFixed(1)}% remaining</li>)}
    </ul>}
  </section>;
}
