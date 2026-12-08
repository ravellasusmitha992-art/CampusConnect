import { config } from './model.js';
import { localDate } from '../../storage.js';
export function validate(record, records, editing) {
  for (const field of config.fields) {
    if (field.required && !String(record[field.name] ?? '').trim()) return `Enter ${field.label}.`;
    if (field.options && !field.options.includes(record[field.name])) return `Invalid ${field.label}.`;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(record.date) || !Number.isFinite(Date.parse(record.date)) || new Date(record.date).toISOString().slice(0,10) !== record.date) return 'Enter a valid date.';
  if (!record.subject || !record.session) return 'Enter subject and session.';
  if (records.some(item => item.id !== editing && item.subject.toLowerCase() === record.subject.toLowerCase() && item.date === record.date && item.session.toLowerCase() === record.session.toLowerCase())) return 'This class is already recorded.';
  return '';
}
