import React from 'react';
import { breakdown, fundingSummary } from './analytics.js';

export default function Report({ records }) {
  const { overdue, upcoming, totals } = breakdown(records);
  const funding = fundingSummary(records);
  return <section className="ws-report">
    <h2>Scholarship tracker overview</h2>
    <p>Awarded funding: ₹{funding.awarded.toLocaleString("en-IN")} · Pending decisions: ₹{funding.awaiting.toLocaleString("en-IN")}</p>
    <h3>Upcoming dates</h3>
    {upcoming.length ? <ul>{upcoming.slice(0, 5).map(record => <li key={record.id}>{record.name} — {record.deadline}</li>)}</ul> : <p>No upcoming entries.</p>}
    <h3>Past due</h3>
    {overdue.length ? <ul>{overdue.map(record => <li key={record.id}>{record.name} — {record.deadline}</li>)}</ul> : <p>No overdue commitments.</p>}
    <h3>Award amount (INR) by status</h3>
    <ul>{Object.entries(totals).map(([status, total]) => <li key={status}>{status}: {total.toLocaleString('en-IN')}</li>)}</ul>
  </section>;
}
