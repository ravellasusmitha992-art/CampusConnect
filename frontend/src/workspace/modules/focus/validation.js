import { config } from './model.js';

export function validate(record, records, editing) {
  for (const field of config.fields) {
    const value = String(record[field.name] ?? '').trim();
    if (field.required && !value) return `Enter ${field.label}.`;
    if (value.length > (field.maxLength ?? 200)) return `${field.label} is too long.`;
    if (field.options && !field.options.includes(value)) return `Invalid ${field.label}.`;
    if (field.type === 'number') {
      const number = Number(value);
      if (!Number.isFinite(number) || number < field.min || number > field.max) return `Invalid ${field.label}.`;
    }
    if (field.type === 'date') {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value) return 'Enter a valid date.';
    }
  }
  if (record.status === 'Completed' && Number(record.actual) <= 0) return 'Completed sessions need actual study time.';
  if (record.status === 'Planned' && Number(record.actual) !== 0) return 'Planned sessions must have zero actual minutes.';
  return '';
}
