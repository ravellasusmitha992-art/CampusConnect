function metric(label, value, detail) {
  return { label, value, detail };
}

export function breakdown(records) {
  const groups = new Map();
  for (const record of records) {
    if (record.status !== 'Completed') continue;
    const key = record.subject.trim().toLowerCase();
    const row = groups.get(key) || { key, subject: record.subject, minutes: 0, planned: 0, interruptions: 0, sessions: 0 };
    row.minutes += Number(record.actual);
    row.planned += Number(record.planned);
    row.interruptions += Number(record.interruptions);
    row.sessions++;
    groups.set(key, row);
  }
  return [...groups.values()].sort((a,b) => b.minutes - a.minutes);
}
export function summarize(records) {
  const rows = breakdown(records);
  const minutes = rows.reduce((sum, row) => sum + row.minutes, 0);
  const planned = rows.reduce((sum, row) => sum + row.planned, 0);
  return [metric('Study hours', (minutes / 60).toFixed(1), 'Completed sessions'), metric('Subjects', rows.length, 'With completed sessions'), metric('Plan attainment', planned ? `${Math.round(minutes / planned * 100)}%` : '—', 'Actual versus planned minutes'), metric('Interruptions', rows.reduce((sum,row) => sum + row.interruptions,0), 'Completed sessions')];
}
