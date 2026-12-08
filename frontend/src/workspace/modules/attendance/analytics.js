import { localDate } from '../../storage.js';
function metric(label, value) {
  return { label, value, detail: 'Personal records' };
}
export function breakdown(records) {
  const subjects = new Map();
  for (const record of records) {
    const name = record.subject.trim().toLowerCase();
    const row = subjects.get(name) || { name: record.subject, present: 0, absent: 0, excused: 0 };
    if (record.status === 'Present') row.present++;
    if (record.status === 'Absent') row.absent++;
    if (record.status === 'Excused') row.excused++;
    subjects.set(name, row);
  }
  return [...subjects.values()].map(row => {
    const total = row.present + row.absent;
    return { ...row, total, percent: total ? 100 * row.present / total : null,
      needed: Math.max(0, Math.ceil((0.75 * total - row.present) / 0.25)) };
  });
}
export function summarize(records) {
  const rows = breakdown(records);
  const present = rows.reduce((sum, row) => sum + row.present, 0);
  const total = rows.reduce((sum, row) => sum + row.total, 0);
  return [metric('Recorded sessions', records.length), metric('Attended', present), metric('Attendance', total ? `${(100 * present / total).toFixed(1)}%` : '—'), metric('Below 75%', rows.filter(row => row.percent !== null && row.percent < 75).length)];
}
