import React from 'react';
import { breakdown, mentorSummary } from './analytics.js';

export default function Report({ records }) {
  const { overdue, upcoming, totals } = breakdown(records);
  const mentors = mentorSummary(records);
  return <section className="ws-report">
    <h2>Internship work log overview</h2>
    <h3>Work by mentor or team</h3><ul>{mentors.map(item => <li key={item.mentor}>{item.mentor}: {item.hours} hours · {item.accepted} accepted · {item.review} in review</li>)}</ul>
    <h3>Upcoming dates</h3>
    {upcoming.length ? <ul>{upcoming.slice(0, 5).map(record => <li key={record.id}>{record.task} — {record.deadline}</li>)}</ul> : <p>No upcoming entries.</p>}
    <h3>Past due</h3>
    {overdue.length ? <ul>{overdue.map(record => <li key={record.id}>{record.task} — {record.deadline}</li>)}</ul> : <p>No overdue commitments.</p>}
    <h3>Hours spent by status</h3>
    <ul>{Object.entries(totals).map(([status, total]) => <li key={status}>{status}: {total.toLocaleString('en-IN')}</li>)}</ul>
  </section>;
}
