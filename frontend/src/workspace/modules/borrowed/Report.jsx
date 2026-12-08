import React from 'react';
import { outstanding } from './analytics.js';
export default function Report({ records }) {
  return <section className="ws-report"><h2>Borrowed items overview</h2>
    {!records.length ? <p>No records yet.</p> : <> <ul>{outstanding(records).map(row => <li key={row.id}>{row.item} ({row.source}): {row.days < 0 ? `${-row.days} days overdue` : row.days === 0 ? 'Due today' : `Due in ${row.days} days`}</li>)}</ul> </>}
  </section>;
}
