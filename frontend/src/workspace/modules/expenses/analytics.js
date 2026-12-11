import { localDate } from '../../storage.js';
import { money, categories } from './model.js';
export function total(records) {
  return records.reduce((sum, item) => sum + Math.round(Number(item.amount) * 100), 0) / 100;
}
export function currentMonth(records) {
  return records.filter(item => item.date.startsWith(localDate().slice(0,7)));
}
export function categoryTotals(records) {
  return categories.map(category => ({ category, amount: total(records.filter(item => item.category === category)) })).sort((a,b) => b.amount - a.amount);
}
export function summarize(records) {
  const month = currentMonth(records);
  const reimbursed = total(records.filter(item => item.status === 'Reimbursed'));
  return [
    { label: 'This month', value: money(total(month)), detail: 'Gross spending' },
    { label: 'All expenses', value: money(total(records)), detail: 'Lifetime gross amount' },
    { label: 'Pending claims', value: money(total(records.filter(item => item.status === 'Pending'))), detail: 'Awaiting reimbursement' },
    { label: 'Net spending', value: money(total(records) - reimbursed), detail: 'After reimbursements' },
  ];
}
