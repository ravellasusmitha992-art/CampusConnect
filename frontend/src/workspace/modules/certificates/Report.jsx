import React from 'react';
import { breakdown, renewalSchedule } from './analytics.js';

export default function Report({ records }) {
  const { overdue, upcoming, totals } = breakdown(records);
  const renewals = renewalSchedule(records);
  return <section className="ws-report">
    <h2>Certification tracker overview</h2>
    <h3>Renewals due within 30 days or earlier</h3><ul>{renewals.map(item => <li key={item.id}>{item.name}: {item.deadline}</li>)}</ul>
    <h3>Upcoming dates</h3>
    {upcoming.length ? <ul>{upcoming.slice(0, 5).map(record => <li key={record.id}>{record.name} — {record.deadline}</li>)}</ul> : <p>No upcoming entries.</p>}
    <h3>Past due</h3>
    {overdue.length ? <ul>{overdue.map(record => <li key={record.id}>{record.name} — {record.deadline}</li>)}</ul> : <p>No overdue commitments.</p>}
    <h3>Exam fee (INR) by status</h3>
    <ul>{Object.entries(totals).map(([status, total]) => <li key={status}>{status}: {total.toLocaleString('en-IN')}</li>)}</ul>
  </section>;
}
