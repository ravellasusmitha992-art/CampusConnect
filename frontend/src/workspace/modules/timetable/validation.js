import { days } from './model.js';
export function validate(record, records, editing) {
  if (!record.course) return 'Enter a course name.';
  if (!days.includes(record.day)) return 'Choose a valid weekday.';
  const clock = /^([01]\d|2[0-3]):[0-5]\d$/;
  if (!clock.test(record.start) || !clock.test(record.end) || record.start >= record.end) return 'End time must be after start time on the same day.';
  if (record.status === 'Scheduled') {
    const conflict = records.find(item => item.id !== editing && item.day === record.day && item.status === 'Scheduled' && record.start < item.end && item.start < record.end);
    if (conflict) return `Conflicts with ${conflict.course} (${conflict.start}–${conflict.end}).`;
  }
  return '';
}
