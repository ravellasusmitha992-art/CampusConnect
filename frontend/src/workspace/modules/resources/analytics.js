export function subjectProgress(records) {
  const groups = new Map();
  for (const item of records) {
    const group = groups.get(item.subject) ?? { subject: item.subject, total: 0, finished: 0 };
    group.total++;
    if (item.status === 'Finished') group.finished++;
    groups.set(item.subject, group);
  }
  return [...groups.values()].sort((a,b) => a.subject.localeCompare(b.subject));
}
export function readingQueue(records) {
  return records.filter(item => item.status !== 'Finished').sort((a,b) => Number(b.favorite === 'Yes') - Number(a.favorite === 'Yes') || Number(b.status === 'Reading') - Number(a.status === 'Reading') || a.title.localeCompare(b.title)).slice(0,5);
}
export function summarize(records) {
  return [
    { label: 'Saved', value: records.length, detail: 'All resource links' },
    { label: 'Unread', value: records.filter(item => item.status === 'Unread').length, detail: 'Not started' },
    { label: 'Finished', value: records.filter(item => item.status === 'Finished').length, detail: 'Completed resources' },
    { label: 'Subjects', value: subjectProgress(records).length, detail: 'Learning categories' },
  ];
}
