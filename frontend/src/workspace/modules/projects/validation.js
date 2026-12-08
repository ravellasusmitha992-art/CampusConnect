import { config } from './model.js';
import { localDate } from '../../storage.js';
export function validate(record, records, editing) {
  for (const field of config.fields) {
    if (field.required && !String(record[field.name] ?? '').trim()) return `Enter ${field.label}.`;
    if (field.options && !field.options.includes(record[field.name])) return `Invalid ${field.label}.`;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(record.date) || !Number.isFinite(Date.parse(record.date)) || new Date(record.date).toISOString().slice(0,10) !== record.date) return 'Enter a valid date.';
  if (!record.milestone || !record.project) return 'Enter project and milestone.';
  if (!record.hours || !Number.isFinite(Number(record.hours)) || Number(record.hours) < 0 || Number(record.hours) > 1000) return 'Enter an effort between 0 and 1000 hours.';
  if (record.status === 'Blocked' && !record.notes) return 'Describe the blocker in notes.';
  if (records.some(row => row.id !== editing && row.project.toLowerCase() === record.project.toLowerCase() && row.milestone.toLowerCase() === record.milestone.toLowerCase())) return 'Milestone already exists.';
  return '';
}
