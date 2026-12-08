import { localDate } from '../../storage.js';
function metric(label, value) {
  return { label, value, detail: 'Personal records' };
}
export function upcoming(records, today = localDate()) {
  return records.filter(row => row.status !== 'Finished' && row.date >= today).sort((a,b) => a.date.localeCompare(b.date));
}
export function preparation(records, today = localDate()) {
  return upcoming(records, today).map(row => {
    const days = Math.max(1, Math.round((Date.parse(row.date) - Date.parse(today)) / 86400000));
    return { ...row, days, daily: Number(row.hours) / days };
  });
}
export function summarize(records) {
  const pending = records.filter(row => row.status !== 'Finished');
  return [metric('Upcoming exams', upcoming(records).length), metric('Remaining hours', pending.reduce((sum,row) => sum + Number(row.hours),0)), metric('Ready', pending.filter(row => row.status === 'Ready').length), metric('Past unfinished', pending.filter(row => row.date < localDate()).length)];
}
