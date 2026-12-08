import { localDate } from '../../storage.js';

const closed = new Set(["Awarded", "Declined", "Submitted"]);
export function breakdown(records, today = localDate()) {
  const active = records.filter(record => !closed.has(record.status));
  const overdue = active.filter(record => record.deadline < today);
  const upcoming = active.filter(record => record.deadline >= today).sort((a,b) => a.deadline.localeCompare(b.deadline));
  const totals = Object.create(null);
  for (const record of records) {
    totals[record.status] = (totals[record.status] || 0) + Number(record.amount || 0);
  }
  return { active, overdue, upcoming, totals, completed: records.filter(record => record.status === "Awarded").length };
}
export function summarize(records) {
  const result = breakdown(records);
  return [
    { label: 'Records', value: records.length, detail: 'All saved entries' },
    { label: 'Active', value: result.active.length, detail: 'Open commitments' },
    { label: 'Overdue', value: result.overdue.length, detail: 'Open entries before today' },
    { label: "Awarded", value: result.completed, detail: 'Completed outcome' }
  ];
}

export function fundingSummary(records) {
  const awarded = records.filter(record => record.status === 'Awarded');
  const awaiting = records.filter(record => record.status === 'Submitted');
  const sum = items => items.reduce((total, item) => total + Number(item.amount), 0);
  return { awarded: sum(awarded), awaiting: sum(awaiting) };
}
