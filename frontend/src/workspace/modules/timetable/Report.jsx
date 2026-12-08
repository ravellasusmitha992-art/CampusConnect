import React from 'react';
import { weeklyLoad } from './analytics.js';
export default function Report({ records }) {
  const load = weeklyLoad(records);
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todaySessions = load.find(item => item.day === today)?.sessions ?? [];
  return <section className="ws-report"><h2>Weekly class load</h2><div className="ws-report-grid">
    <div><h3>Hours by day</h3><ul>{load.map(item => <li key={item.day}>{item.day}: {(item.minutes / 60).toFixed(1)}h</li>)}</ul></div>
    <div><h3>Today — {today}</h3>{todaySessions.length ? <ul>{[...todaySessions].sort((a,b) => a.start.localeCompare(b.start)).map(item => <li key={item.id}>{item.start}–{item.end}: {item.course} {item.room && `(${item.room})`}</li>)}</ul> : <p>No classes scheduled today.</p>}</div>
  </div></section>;
}
