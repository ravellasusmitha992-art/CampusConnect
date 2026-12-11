import { config } from './model.js';
export function validate(record, records, editing) {
  if (!record.topic || !record.subject) return 'Enter a topic and subject.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(record.due) || Number.isNaN(Date.parse(record.due))) return 'Enter a valid due date.';
  const minutes = Number(record.minutes);
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > 1440) return 'Estimate between 1 and 1440 whole minutes.';
  if (!config.fields.find(field => field.name === 'status').options.includes(record.status)) return 'Select a valid status.';
  if (records.some(item => item.id !== editing && item.topic.toLowerCase() === record.topic.toLowerCase() && item.subject.toLowerCase() === record.subject.toLowerCase() && item.due === record.due)) return 'A matching task already exists for this date.';
  return '';
}
