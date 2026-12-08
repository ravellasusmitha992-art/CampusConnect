import { localDate } from '../../storage.js';
function metric(label, value) {
  return { label, value, detail: 'Personal records' };
}
export function portfolio(records) {
  const groups = new Map();
  for (const row of records) {
    const key = row.project.toLowerCase();
    const entry = groups.get(key) || { name: row.project, total: 0, done: 0, blocked: 0, remaining: 0 };
    entry.total++;
    if (row.status === 'Done') entry.done++;
    else entry.remaining += Number(row.hours);
    if (row.status === 'Blocked') entry.blocked++;
    groups.set(key, entry);
  }
  return [...groups.values()];
}
export function summarize(records) {
  const groups = portfolio(records);
  return [metric('Projects', groups.length), metric('Completed milestones', records.filter(row => row.status === 'Done').length), metric('Blocked', records.filter(row => row.status === 'Blocked').length), metric('Overdue', records.filter(row => row.status !== 'Done' && row.date < localDate()).length)];
}
