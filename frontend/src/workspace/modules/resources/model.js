export const types = ['Article', 'Video', 'Course', 'Book', 'Documentation', 'Other'];
export const config = {
  key: 'resources', title: 'Learning library', description: 'Keep learning links organized by subject and track your reading queue.',
  titleField: 'title', addLabel: 'Save a learning resource', listLabel: 'Saved resources', filters: ['All', 'Unread', 'Reading', 'Finished', 'Favorite', ...types],
  fields: [
    { name: 'title', label: 'Resource title', required: true },
    { name: 'url', label: 'Web link', type: 'url', required: true, maxLength: 2000 },
    { name: 'subject', label: 'Subject or skill', required: true },
    { name: 'type', label: 'Resource type', options: types, initial: 'Article' },
    { name: 'status', label: 'Reading status', options: ['Unread', 'Reading', 'Finished'], initial: 'Unread' },
    { name: 'favorite', label: 'Favorite', options: ['No', 'Yes'], initial: 'No' },
    { name: 'notes', label: 'Key takeaways', type: 'textarea' },
  ],
  compare: (a,b) => Number(b.favorite === 'Yes') - Number(a.favorite === 'Yes') || a.title.localeCompare(b.title),
};
export function filter(record, selection) {
  if (selection === 'All') return true;
  if (selection === 'Favorite') return record.favorite === 'Yes';
  return record.type === selection || record.status === selection;
}
