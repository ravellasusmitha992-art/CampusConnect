import { localDate } from '../../storage.js';
export const stages = ['Interested', 'Applied', 'Assessment', 'Interview', 'Offer', 'Rejected', 'Withdrawn'];
export const closed = ['Offer', 'Rejected', 'Withdrawn'];
export const config = {
  key: 'placements', title: 'Placement tracker', description: 'Track internship and job applications, deadlines and interview progress.',
  titleField: 'company', addLabel: 'Add an opportunity', listLabel: 'Applications', filters: ['All', 'Active', 'Overdue', ...stages],
  fields: [
    { name: 'company', label: 'Company', required: true },
    { name: 'role', label: 'Role', required: true },
    { name: 'kind', label: 'Opportunity type', options: ['Internship', 'Full-time', 'Apprenticeship', 'Other'], initial: 'Internship' },
    { name: 'stage', label: 'Stage', options: stages, initial: 'Interested' },
    { name: 'deadline', label: 'Next deadline', type: 'date', help: 'Application, assessment or interview date.' },
    { name: 'link', label: 'Official listing', type: 'url', maxLength: 2000 },
    { name: 'notes', label: 'Preparation notes', type: 'textarea' },
  ],
  compare: (a,b) => Number(closed.includes(a.stage)) - Number(closed.includes(b.stage)) || (a.deadline || '9999').localeCompare(b.deadline || '9999') || a.company.localeCompare(b.company),
};
export function filter(record, selection) {
  if (selection === 'All') return true;
  if (selection === 'Active') return !closed.includes(record.stage);
  if (selection === 'Overdue') return !closed.includes(record.stage) && !!record.deadline && record.deadline < localDate();
  return record.stage === selection;
}
