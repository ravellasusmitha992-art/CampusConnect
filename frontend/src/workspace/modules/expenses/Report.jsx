import React from 'react';
import { categoryTotals, currentMonth, total } from './analytics.js';
import { money } from './model.js';
export default function Report({ records }) {
  const month = currentMonth(records);
  const amount = total(month);
  const categories = categoryTotals(month);
  const claims = records.filter(item => item.status === 'Pending').sort((a,b) => a.date.localeCompare(b.date)).slice(0,5);
  return <section className="ws-report"><h2>Spending breakdown</h2><div className="ws-report-grid">
    <div><h3>Current month by category</h3>{categories.map(item => <div key={item.category}><span>{item.category}: {money(item.amount)}</span><progress aria-label={`${item.category} share`} max={Math.max(amount,1)} value={item.amount} /></div>)}</div>
    <div><h3>Oldest pending claims</h3>{claims.length ? <ul>{claims.map(item => <li key={item.id}>{item.date}: {item.description} — {money(item.amount)}</li>)}</ul> : <p>No outstanding claims.</p>}</div>
  </div></section>;
}
