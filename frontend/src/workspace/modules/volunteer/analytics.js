import { localDate } from '../../storage.js';
function metric(label, value) {
  return { label, value, detail: 'Personal records' };
}
export function contributions(records) {
  const groups = new Map();
  for (const row of records.filter(row => row.status === 'Completed')) {
    const key = row.organization.toLowerCase();
    const group = groups.get(key) || { name: row.organization, hours: 0, count: 0 };
    group.hours += Number(row.hours);
    group.count++;
    groups.set(key, group);
  }
  return [...groups.values()].sort((a,b) => b.hours - a.hours);
}
export function summarize(records) {
  const groups = contributions(records);
  return [metric('Completed hours', groups.reduce((sum,row) => sum + row.hours,0)), metric('Organizations', groups.length), metric('Planned activities', records.filter(row => row.status === 'Planned').length), metric('Completed activities', records.filter(row => row.status === 'Completed').length)];
}
