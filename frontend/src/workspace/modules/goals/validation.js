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
      if (!Number.isInteger(n) || n < field.min || n > field.max) return `Invalid ${field.label}.`;
    }
    if (field.type === 'date' && (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0,10)!==value)) return 'Enter a valid date.';
  }
  if(Number(record.target)<=Number(record.baseline)) return 'Target must exceed starting value.';
  if(record.status==='Achieved' && Number(record.current)<Number(record.target)) return 'Reach the target first.';
  return '';
}
