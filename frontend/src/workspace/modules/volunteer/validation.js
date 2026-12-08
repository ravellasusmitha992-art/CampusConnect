import { config } from './model.js';
import { localDate } from '../../storage.js';
export function validate(record, records, editing) {
  for (const field of config.fields) {
    if (field.required && !String(record[field.name] ?? '').trim()) return `Enter ${field.label}.`;
    if (field.options && !field.options.includes(record[field.name])) return `Invalid ${field.label}.`;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(record.date) || !Number.isFinite(Date.parse(record.date)) || new Date(record.date).toISOString().slice(0,10) !== record.date) return 'Enter a valid date.';
  if (!record.activity || !record.organization) return 'Enter activity and organization.';
  if (!record.hours || !Number.isFinite(Number(record.hours)) || Number(record.hours) <= 0 || Number(record.hours) > 24) return 'Enter service hours above 0 and up to 24.';
  if (record.status === 'Completed' && record.date > localDate()) return 'Future activities cannot be completed yet.';
  const otherHours = records.filter(row => row.id !== editing && row.date === record.date && row.status === 'Completed').reduce((sum,row) => sum + Number(row.hours),0);
  if (record.status === 'Completed' && otherHours + Number(record.hours) > 24) return 'Completed hours cannot exceed 24 per day.';
  return '';
}
