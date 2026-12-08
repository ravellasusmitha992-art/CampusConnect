import React from 'react';
import { pipeline, deadlines } from './analytics.js';
import { localDate } from '../../storage.js';
export default function Report({ records }) {
  const upcoming = deadlines(records);
  return <section className="ws-report"><h2>Application overview</h2><div className="ws-report-grid">
    <div><h3>Pipeline stages</h3>{pipeline(records).map(item => <div key={item.stage}><span>{item.stage}: {item.count}</span><progress aria-label={`${item.stage} applications`} max={Math.max(records.length,1)} value={item.count} /></div>)}</div>
    <div><h3>Next deadlines</h3>{upcoming.length ? <ul>{upcoming.map(item => <li key={item.id}>{item.deadline}: {item.company} — {item.role}{item.deadline < localDate() ? ' (overdue)' : ''}</li>)}</ul> : <p>No active deadlines.</p>}</div>
  </div></section>;
}
