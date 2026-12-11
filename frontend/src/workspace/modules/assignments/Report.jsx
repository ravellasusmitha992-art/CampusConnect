import React from 'react';
import { breakdown, subjectWorkload } from './analytics.js';

export default function Report({ records }) {
  const { overdue, upcoming, totals } = breakdown(records);
  const workload = subjectWorkload(records);
  return <section className="ws-report">
    <h2>Assignment planner overview</h2>
    <h3>Remaining subject workload</h3><ul>{workload.map(item => <li key={item.subject}>{item.subject}: {item.hours} hours</li>)}</ul>
    <h3>Upcoming dates</h3>
    {upcoming.length ? <ul>{upcoming.slice(0, 5).map(record => <li key={record.id}>{record.title} — {record.deadline}</li>)}</ul> : <p>No upcoming entries.</p>}
    <h3>Past due</h3>
    {overdue.length ? <ul>{overdue.map(record => <li key={record.id}>{record.title} — {record.deadline}</li>)}</ul> : <p>No overdue commitments.</p>}
    <h3>Remaining hours by status</h3>
    <ul>{Object.entries(totals).map(([status, total]) => <li key={status}>{status}: {total.toLocaleString('en-IN')}</li>)}</ul>
  </section>;
}
