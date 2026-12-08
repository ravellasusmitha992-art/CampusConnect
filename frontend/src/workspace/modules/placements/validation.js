import { stages } from './model.js';
export function validate(record, records, editing) {
  if (!record.company || !record.role) return 'Enter a company and role.';
  if (!stages.includes(record.stage)) return 'Select a valid application stage.';
  if (record.deadline && (!/^\d{4}-\d{2}-\d{2}$/.test(record.deadline) || Number.isNaN(Date.parse(record.deadline)))) return 'Enter a valid deadline.';
  if (record.link) {
    try {
      const url = new URL(record.link);
      if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return 'Use an HTTP or HTTPS link without credentials.';
    } catch { return 'Enter a valid listing link.'; }
  }
  if (records.some(item => item.id !== editing && item.company.toLowerCase() === record.company.toLowerCase() && item.role.toLowerCase() === record.role.toLowerCase() && item.kind === record.kind)) return 'This company and role are already tracked.';
  return '';
}
