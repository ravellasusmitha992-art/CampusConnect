import { localDate } from '../../storage.js';
import { categories } from './model.js';
export function validate(record) {
  if (!record.description) return 'Enter an expense description.';
  if (!/^\d+(\.\d{1,2})?$/.test(record.amount) || Number(record.amount) <= 0 || Number(record.amount) > 1000000) return 'Enter an amount between ₹0.01 and ₹10,00,000 with at most two decimals.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(record.date) || Number.isNaN(Date.parse(record.date)) || record.date > localDate()) return 'Enter a valid date that is not in the future.';
  if (!categories.includes(record.category)) return 'Select a category.';
  return '';
}
