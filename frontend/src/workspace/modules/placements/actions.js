const transitions = {
  Interested: ['Applied', 'Withdrawn'],
  Applied: ['Assessment', 'Interview', 'Rejected', 'Withdrawn'],
  Assessment: ['Interview', 'Rejected', 'Withdrawn'],
  Interview: ['Offer', 'Rejected', 'Withdrawn'],
  Offer: [], Rejected: [], Withdrawn: [],
};
export function actions(record) {
  return (transitions[record.stage] ?? []).map(stage => ({ label: `Mark ${stage.toLowerCase()}`, update: () => ({ stage }) }));
}
