import { localDate } from '../../storage.js';
export const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(Number(value) || 0);
export const categories = ['Food', 'Travel', 'Books', 'Fees', 'Supplies', 'Other'];
export const config = {
  key: 'expenses', title: 'Campus expenses', description: 'Record academic and everyday spending and monitor pending reimbursements.',
  titleField: 'description', addLabel: 'Record an expense', listLabel: 'Expense ledger', filters: ['All', 'This month', 'Pending', 'Reimbursed', ...categories],
  fields: [
    { name: 'description', label: 'Expense description', required: true },
    { name: 'amount', label: 'Amount (INR)', type: 'number', min: 0.01, max: 1000000, step: 0.01, required: true, format: money },
    { name: 'date', label: 'Expense date', type: 'date', initial: localDate, required: true },
    { name: 'category', label: 'Category', options: categories, initial: 'Food' },
    { name: 'method', label: 'Payment method', options: ['Cash', 'UPI', 'Card', 'Bank transfer', 'Other'], initial: 'UPI' },
    { name: 'status', label: 'Reimbursement', options: ['Not applicable', 'Pending', 'Reimbursed'], initial: 'Not applicable' },
    { name: 'notes', label: 'Notes', type: 'textarea' },
  ],
  compare: (a,b) => b.date.localeCompare(a.date),
};
export function filter(record, selection) {
  if (selection === 'All') return true;
  if (selection === 'This month') return record.date.startsWith(localDate().slice(0,7));
  return record.category === selection || record.status === selection;
}
