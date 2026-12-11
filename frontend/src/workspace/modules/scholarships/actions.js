const transitions = {
  Researching: ['Ready'],
  Ready: ['Researching', 'Submitted'],
  Submitted: ['Awarded', 'Declined'],
  Awarded: ['Submitted'],
  Declined: ['Submitted']
};
export function actions(record) {
  return (transitions[record.status] || []).map(status => ({ label: `Set ${status.toLowerCase()}`, update: () => ({ status }) }));
}
