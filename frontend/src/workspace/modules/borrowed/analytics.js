import { localDate } from '../../storage.js';
function metric(label, value) {
  return { label, value, detail: 'Personal records' };
}
export function outstanding(records, today = localDate()) {
  return records.filter(row => row.status === 'Borrowed').map(row => ({ ...row, days: Math.round((Date.parse(row.date) - Date.parse(today)) / 86400000) })).sort((a,b) => a.days - b.days);
}
export function summarize(records) {
  const open = outstanding(records);
  return [metric('Items on loan', open.reduce((sum,row) => sum + Number(row.quantity),0)), metric('Overdue loans', open.filter(row => row.days < 0).length), metric('Due this week', open.filter(row => row.days >= 0 && row.days <= 7).length), metric('Returned items', records.filter(row => row.status === 'Returned').reduce((sum,row) => sum + Number(row.quantity),0))];
}
