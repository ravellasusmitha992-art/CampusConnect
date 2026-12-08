import React from 'react';
import { subjectProgress, readingQueue } from './analytics.js';
export default function Report({ records }) {
  const subjects = subjectProgress(records);
  const queue = readingQueue(records);
  return <section className="ws-report"><h2>Learning progress</h2><div className="ws-report-grid">
    <div><h3>Completion by subject</h3>{subjects.length ? subjects.map(item => <div key={item.subject}><span>{item.subject}: {item.finished}/{item.total}</span><progress aria-label={`${item.subject} completion`} max={item.total} value={item.finished} /></div>) : <p>Save resources to begin tracking.</p>}</div>
    <div><h3>Suggested reading queue</h3>{queue.length ? <ul>{queue.map(item => <li key={item.id}>{item.title} — {item.subject} ({item.status})</li>)}</ul> : <p>Nothing waiting to be read.</p>}</div>
  </div></section>;
}
