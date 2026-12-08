import React from 'react';
import { preparation } from './analytics.js';
export default function Report({ records }) {
  return <section className="ws-report"><h2>Exam calendar overview</h2>
    {!records.length ? <p>No records yet.</p> : <> <ul>{preparation(records).map(row => <li key={row.id}>{row.exam} ({row.date}): {row.daily.toFixed(1)} hours per day across {row.days} preparation day(s)</li>)}</ul> </>}
  </section>;
}
