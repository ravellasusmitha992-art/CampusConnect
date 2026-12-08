import { config } from './model.js';
import { localDate } from '../../storage.js';
export function validate(record, records, editing) {
  for (const field of config.fields) {
    if (field.required && !String(record[field.name] ?? '').trim()) return `Enter ${field.label}.`;
    if (field.options && !field.options.includes(record[field.name])) return `Invalid ${field.label}.`;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(record.date) || !Number.isFinite(Date.parse(record.date)) || new Date(record.date).toISOString().slice(0,10) !== record.date) return 'Enter a valid date.';
  if (!record.exam || !record.subject) return 'Enter exam and subject.';
  if (!record.hours || !Number.isFinite(Number(record.hours)) || Number(record.hours) < 0 || Number(record.hours) > 500) return 'Enter preparation hours from 0 to 500.';
  if (records.some(item => item.id !== editing && item.exam.toLowerCase() === record.exam.toLowerCase() && item.subject.toLowerCase() === record.subject.toLowerCase() && item.date === record.date)) return 'Exam already scheduled.';
  return '';
}
