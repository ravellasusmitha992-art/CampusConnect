export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const config = {
  key: 'timetable', title: 'Class timetable', description: 'Build a weekly schedule, detect overlapping sessions and review class hours.',
  titleField: 'course', addLabel: 'Schedule a class', listLabel: 'Weekly sessions', filters: ['All', ...days, 'Cancelled'],
  fields: [
    { name: 'course', label: 'Course', required: true },
    { name: 'day', label: 'Day', options: days, initial: 'Monday' },
    { name: 'start', label: 'Start time', type: 'time', initial: '09:00', required: true },
    { name: 'end', label: 'End time', type: 'time', initial: '10:00', required: true },
    { name: 'room', label: 'Room or meeting location' },
    { name: 'teacher', label: 'Instructor' },
    { name: 'kind', label: 'Session type', options: ['Lecture', 'Lab', 'Tutorial', 'Other'], initial: 'Lecture' },
    { name: 'status', label: 'Status', options: ['Scheduled', 'Cancelled'], initial: 'Scheduled' },
  ],
  compare: (a,b) => days.indexOf(a.day) - days.indexOf(b.day) || a.start.localeCompare(b.start),
};
export function filter(record, selection) {
  if (selection === 'All') return true;
  if (selection === 'Cancelled') return record.status === 'Cancelled';
  return record.day === selection;
}
