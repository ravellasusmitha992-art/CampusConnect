import React from 'react';
import { subjectWorkload, upcoming } from './analytics.js';
export default function Report({ records }) {
  const workload = subjectWorkload(records);
  const deadlines = upcoming(records);
  const completed = records.filter(item => item.status === 'Completed').length;
  return <section className="ws-report"><h2>Revision overview</h2><div className="ws-report-grid">
    <div><h3>Completion</h3><progress max={Math.max(records.length,1)} value={completed} aria-label="Task completion" /><p>{completed} of {records.length} tasks finished</p></div>
    <div><h3>Subject workload</h3>{workload.length ? <ul>{workload.map(([subject, minutes]) => <li key={subject}>{subject}: {minutes} min</li>)}</ul> : <p>No open workload.</p>}</div>
    <div><h3>Next deadlines</h3>{deadlines.length ? <ul>{deadlines.map(item => <li key={item.id}>{item.due}: {item.topic}</li>)}</ul> : <p>No upcoming tasks.</p>}</div>
  </div></section>;
}
