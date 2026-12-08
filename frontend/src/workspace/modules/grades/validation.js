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
  if (Number(record.earned) > Number(record.possible)) return 'Earned marks cannot exceed maximum marks.';
  const sameCourse = records.filter(item => item.id !== editing && item.course.trim().toLowerCase() === record.course.trim().toLowerCase());
  if (sameCourse.some(item => item.assessment.trim().toLowerCase() === record.assessment.trim().toLowerCase())) return 'This assessment already exists for this course.';
  const weight = sameCourse.filter(item => item.status !== 'Excluded').reduce((sum, item) => sum + Number(item.weight), 0);
  if (record.status !== 'Excluded' && weight + Number(record.weight) > 100.000001) return 'Course assessment weights cannot exceed 100%.';
  return '';
}
