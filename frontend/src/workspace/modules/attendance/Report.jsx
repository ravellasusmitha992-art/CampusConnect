import React from 'react';
import { breakdown } from './analytics.js';
export default function Report({ records }) {
  return <section className="ws-report"><h2>Attendance monitor overview</h2>
    {!records.length ? <p>No records yet.</p> : <> <p>Excused classes are excluded from the denominator. The 75% target is a personal planning assumption, not an official college rule.</p><ul>{breakdown(records).map(row => <li key={row.name}>{row.name}: {row.percent === null ? 'No counted classes' : `${row.percent.toFixed(1)}% · ${row.needed} consecutive attended classes needed`}</li>)}</ul> </>}
  </section>;
}
