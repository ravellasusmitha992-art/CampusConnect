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
  try {
    const url = new URL(record.link);
    if (!['https:', 'http:'].includes(url.protocol)) return 'Use an HTTP or HTTPS evidence link.';
  } catch { return 'Enter a valid evidence link.'; }
  if (record.status === 'Published' && Number(record.quality) < 3) return 'Review the evidence before publishing; score must be at least 3.';
  if (records.some(item => item.id !== editing && item.link === record.link && item.artifact.trim().toLowerCase() === record.artifact.trim().toLowerCase())) return 'Evidence already recorded.';
  return '';
}
