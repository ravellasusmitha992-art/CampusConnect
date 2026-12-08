import React from 'react';
import { contributions } from './analytics.js';
export default function Report({ records }) {
  return <section className="ws-report"><h2>Volunteer activities overview</h2>
    {!records.length ? <p>No records yet.</p> : <> <ul>{contributions(records).map(row => <li key={row.name}>{row.name}: {row.hours.toFixed(1)} hours across {row.count} activities</li>)}</ul><p>These are personal records, not verified service certificates.</p> </>}
  </section>;
}
