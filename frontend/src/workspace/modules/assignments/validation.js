import { config } from './model.js';

export function validate(record, records, editing) {
  for (const field of config.fields) {
    const value = String(record[field.name] ?? '').trim();
    if (field.required && !value) return `Enter ${field.label}.`;
    if (field.options && !field.options.includes(value)) return `Invalid ${field.label}.`;
    if (field.type === 'number') {
      const number = Number(value);
      if (!Number.isFinite(number) || number < field.min || number > field.max) return `Invalid ${field.label}.`;
    }
    if (field.type === 'date' && (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value)) return 'Enter a valid date.';
    if (field.type === 'url' && value) {
      try {
        if (!['http:', 'https:'].includes(new URL(value).protocol)) return 'Use an HTTP or HTTPS link.';
      } catch { return 'Enter a valid link.'; }
    }
  }
  if (records.some(item => item.id !== editing && item.title.trim().toLowerCase() === record.title.trim().toLowerCase() && item.deadline === record.deadline)) return 'A matching record already exists for this date.';
  return '';
}
