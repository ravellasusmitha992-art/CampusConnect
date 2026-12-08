const transitions = {
  "Pending": [
    "Graded",
    "Excluded"
  ],
  "Graded": [
    "Pending",
    "Excluded"
  ],
  "Excluded": [
    "Pending"
  ]
};

export function actions(record) {
  return (transitions[record.status] || []).map(status => ({
    label: `Set ${status.toLowerCase()}`,
    update: () => ({ status }),
  }));
}
