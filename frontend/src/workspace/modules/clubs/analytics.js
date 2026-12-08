import { localDate } from '../../storage.js';

const closed = new Set(["Completed", "Cancelled"]);
export function breakdown(records, today = localDate()) {
  const active = records.filter(record => !closed.has(record.status));
  const overdue = active.filter(record => record.date < today);
  const upcoming = active.filter(record => record.date >= today).sort((a,b) => a.date.localeCompare(b.date));
  const totals = Object.create(null);
  for (const record of records) {
    totals[record.status] = (totals[record.status] || 0) + Number(record.hours || 0);
  }
  return { active, overdue, upcoming, totals, completed: records.filter(record => record.status === "Completed").length };
}
export function summarize(records) {
  const result = breakdown(records);
  return [
    { label: 'Records', value: records.length, detail: 'All saved entries' },
    { label: 'Active', value: result.active.length, detail: 'Open commitments' },
    { label: 'Overdue', value: result.overdue.length, detail: 'Open entries before today' },
    { label: "Completed", value: result.completed, detail: 'Completed outcome' }
  ];
}

export function weeklyLoad(records, today = localDate()) {
  const end = new Date(today + 'T00:00:00Z');
  end.setUTCDate(end.getUTCDate() + 7);
  const limit = end.toISOString().slice(0, 10);
  return records.filter(item => ['Planned', 'Confirmed'].includes(item.status) && item.date >= today && item.date < limit)
    .reduce((total, item) => total + Number(item.hours), 0);
}
