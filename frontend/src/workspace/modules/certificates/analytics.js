import { localDate } from '../../storage.js';

const closed = new Set(["Earned", "Expired"]);
export function breakdown(records, today = localDate()) {
  const active = records.filter(record => !closed.has(record.status));
  const overdue = active.filter(record => record.deadline < today);
  const upcoming = active.filter(record => record.deadline >= today).sort((a,b) => a.deadline.localeCompare(b.deadline));
  const totals = Object.create(null);
  for (const record of records) {
    totals[record.status] = (totals[record.status] || 0) + Number(record.cost || 0);
  }
  return { active, overdue, upcoming, totals, completed: records.filter(record => record.status === "Earned").length };
}
export function summarize(records) {
  const result = breakdown(records);
  return [
    { label: 'Records', value: records.length, detail: 'All saved entries' },
    { label: 'Active', value: result.active.length, detail: 'Open commitments' },
    { label: 'Overdue', value: result.overdue.length, detail: 'Open entries before today' },
    { label: "Earned", value: result.completed, detail: 'Completed outcome' }
  ];
}

export function renewalSchedule(records, today = localDate()) {
  const limit = new Date(today + 'T00:00:00Z');
  limit.setUTCDate(limit.getUTCDate() + 30);
  const end = limit.toISOString().slice(0, 10);
  return records.filter(item => item.status === 'Earned' && item.deadline <= end)
    .sort((a,b) => a.deadline.localeCompare(b.deadline));
}
