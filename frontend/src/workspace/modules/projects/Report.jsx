import React from 'react';
import { portfolio } from './analytics.js';
export default function Report({ records }) {
  return <section className="ws-report"><h2>Project milestones overview</h2>
    {!records.length ? <p>No records yet.</p> : <> <ul>{portfolio(records).map(row => <li key={row.name}>{row.name}: <progress max={row.total} value={row.done} aria-label={`${row.name} completion`} /> {row.done}/{row.total} complete · {row.remaining} hours remaining · {row.blocked} blocked</li>)}</ul> </>}
  </section>;
}
