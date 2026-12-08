import { localDate } from '../../storage.js';
export const config = {
  key: 'study', title: 'Study planner', description: 'Plan assignments and revision sessions, track progress and review deadlines.',
  titleField: 'topic', addLabel: 'Plan a study task', listLabel: 'Study tasks',
  filters: ['All', 'Pending', 'In progress', 'Completed', 'Overdue'],
  fields: [
    { name: 'topic', label: 'Topic or assignment', required: true },
    { name: 'subject', label: 'Subject', required: true },
    { name: 'due', label: 'Due date', type: 'date', initial: localDate, required: true },
    { name: 'minutes', label: 'Estimated minutes', type: 'number', min: 1, max: 1440, initial: '30', required: true },
    { name: 'priority', label: 'Priority', options: ['High', 'Medium', 'Low'], initial: 'Medium' },
    { name: 'status', label: 'Status', options: ['Pending', 'In progress', 'Completed'], initial: 'Pending' },
    { name: 'notes', label: 'Study notes', type: 'textarea' },
  ],
  compare: (a,b) => Number(a.status === 'Completed') - Number(b.status === 'Completed') || a.due.localeCompare(b.due) || ['High','Medium','Low'].indexOf(a.priority) - ['High','Medium','Low'].indexOf(b.priority),
};
export function filter(record, selection) {
  if (selection === 'All') return true;
  if (selection === 'Overdue') return record.status !== 'Completed' && record.due < localDate();
  return record.status === selection;
}
