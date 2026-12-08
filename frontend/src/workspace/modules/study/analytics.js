import { localDate } from '../../storage.js';
export function subjectWorkload(records) {
  const subjects = new Map();
  for (const item of records) {
    if (item.status === 'Completed') continue;
    subjects.set(item.subject, (subjects.get(item.subject) || 0) + Number(item.minutes));
  }
  return [...subjects.entries()].sort((a,b) => b[1] - a[1]);
}
export function upcoming(records) {
  return records.filter(item => item.status !== 'Completed').sort((a,b) => a.due.localeCompare(b.due)).slice(0,5);
}
export function summarize(records) {
  const completed = records.filter(item => item.status === 'Completed').length;
  const overdue = records.filter(item => item.status !== 'Completed' && item.due < localDate()).length;
  const minutes = subjectWorkload(records).reduce((sum, entry) => sum + entry[1], 0);
  return [
    { label: 'Open tasks', value: records.length - completed, detail: 'Not completed' },
    { label: 'Completed', value: completed, detail: 'Finished study tasks' },
    { label: 'Overdue', value: overdue, detail: 'Needs attention' },
    { label: 'Planned time', value: `${Math.floor(minutes / 60)}h ${minutes % 60}m`, detail: 'Remaining estimate' },
  ];
}
