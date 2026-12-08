import { config } from './model.js';

export function validate(record, records, editing) {
  for (const field of config.fields) {
    const value = String(record[field.name] ?? '').trim();
    if (field.required && !value) return `Enter ${field.label}.`;
    if (!value) continue;
    if (value.length > (field.maxLength ?? 200)) return `${field.label} is too long.`;
    if (field.options && !field.options.includes(value)) return `Invalid ${field.label}.`;
    if (field.type === 'number') {
      const n = Number(value);
      if (!Number.isFinite(n) || n < field.min || n > field.max) return `Invalid ${field.label}.`;
    }
    if (field.type === 'date' && (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0,10)!==value)) return 'Enter a valid date.';
    if (field.type === 'month' && !/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) return 'Enter a valid month.';
  }
  if(!Number.isInteger(Number(record.interval))) return 'Review interval must be a whole number of days.';
  if(records.some(r=>r.id!==editing && r.topic.toLowerCase()===record.topic.toLowerCase() && r.subject.toLowerCase()===record.subject.toLowerCase())) return 'This topic already exists.';
  return '';
}
