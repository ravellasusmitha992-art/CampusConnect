import { localDate } from '../../storage.js';

const closed = new Set(["Graded", "Submitted"]);
export function breakdown(records, today = localDate()) {
  const active = records.filter(record => !closed.has(record.status));
  const overdue = active.filter(record => record.deadline < today);
  const upcoming = active.filter(record => record.deadline >= today).sort((a,b) => a.deadline.localeCompare(b.deadline));
  const totals = Object.create(null);
  for (const record of records) {
    totals[record.status] = (totals[record.status] || 0) + Number(record.hours || 0);
  }
  return { active, overdue, upcoming, totals, completed: records.filter(record => record.status === "Graded").length };
}
export function summarize(records) {
  const result = breakdown(records);
  return [
    { label: 'Records', value: records.length, detail: 'All saved entries' },
    { label: 'Active', value: result.active.length, detail: 'Open commitments' },
    { label: 'Overdue', value: result.overdue.length, detail: 'Open entries before today' },
    { label: "Graded", value: result.completed, detail: 'Completed outcome' }
  ];
}

export function subjectWorkload(records) {
  const subjects = new Map();
  for (const item of records) {
    if (['Submitted', 'Graded'].includes(item.status)) continue;
    const subject = item.subject.trim().toLowerCase();
    const row = subjects.get(subject) || { subject: item.subject, hours: 0 };
    row.hours += Number(item.hours);
    subjects.set(subject, row);
  }
  return [...subjects.values()].sort((a,b) => b.hours - a.hours);
}
