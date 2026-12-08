import { localDate } from '../../storage.js';

const closed = new Set(["Accepted"]);
export function breakdown(records, today = localDate()) {
  const active = records.filter(record => !closed.has(record.status));
  const overdue = active.filter(record => record.deadline < today);
  const upcoming = active.filter(record => record.deadline >= today).sort((a,b) => a.deadline.localeCompare(b.deadline));
  const totals = Object.create(null);
  for (const record of records) {
    totals[record.status] = (totals[record.status] || 0) + Number(record.hours || 0);
  }
  return { active, overdue, upcoming, totals, completed: records.filter(record => record.status === "Accepted").length };
}
export function summarize(records) {
  const result = breakdown(records);
  return [
    { label: 'Records', value: records.length, detail: 'All saved entries' },
    { label: 'Active', value: result.active.length, detail: 'Open commitments' },
    { label: 'Overdue', value: result.overdue.length, detail: 'Open entries before today' },
    { label: "Accepted", value: result.completed, detail: 'Completed outcome' }
  ];
}

export function mentorSummary(records) {
  const groups = new Map();
  for (const item of records) {
    const key = item.mentor.trim().toLowerCase();
    const row = groups.get(key) || { mentor: item.mentor, hours: 0, accepted: 0, review: 0 };
    row.hours += Number(item.hours);
    if (item.status === 'Accepted') row.accepted++;
    if (item.status === 'In review') row.review++;
    groups.set(key, row);
  }
  return [...groups.values()];
}
