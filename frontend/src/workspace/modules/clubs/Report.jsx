import React from 'react';
import { breakdown, weeklyLoad } from './analytics.js';

export default function Report({ records }) {
  const { overdue, upcoming, totals } = breakdown(records);
  const weekly = weeklyLoad(records);
  return <section className="ws-report">
    <h2>Club commitments overview</h2>
    <p>Planned participation in the next seven days: {weekly} hours</p>
    <h3>Upcoming dates</h3>
    {upcoming.length ? <ul>{upcoming.slice(0, 5).map(record => <li key={record.id}>{record.activity} — {record.date}</li>)}</ul> : <p>No upcoming entries.</p>}
    <h3>Past due</h3>
    {overdue.length ? <ul>{overdue.map(record => <li key={record.id}>{record.activity} — {record.date}</li>)}</ul> : <p>No overdue commitments.</p>}
    <h3>Planned hours by status</h3>
    <ul>{Object.entries(totals).map(([status, total]) => <li key={status}>{status}: {total.toLocaleString('en-IN')}</li>)}</ul>
  </section>;
}
