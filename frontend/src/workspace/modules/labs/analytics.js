function metric(label, value, detail) {
  return { label, value, detail };
}

export function breakdown(records) {
  const groups = new Map();
  for (const record of records) {
    const key = record.lab.trim().toLowerCase();
    const row = groups.get(key) || { key, lab: record.lab, planned: 0, completed: 0, successful: 0, minutes: 0 };
    if (record.status === 'Planned') row.planned++;
    if (record.status === 'Completed') {
      row.completed++;
      row.minutes += Number(record.duration);
      if (record.result === 'Successful') row.successful++;
    }
    groups.set(key, row);
  }
  return [...groups.values()];
}
export function summarize(records) {
  const rows = breakdown(records);
  const completed = rows.reduce((sum,row) => sum + row.completed,0);
  const successful = rows.reduce((sum,row) => sum + row.successful,0);
  return [metric('Labs', rows.length, 'Distinct laboratories'), metric('Completed', completed, 'Experiment sessions'), metric('Success rate', completed ? `${Math.round(successful / completed * 100)}%` : '—', 'Successful completed sessions'), metric('Lab hours', (rows.reduce((sum,row) => sum + row.minutes,0)/60).toFixed(1), 'Completed sessions')];
}
