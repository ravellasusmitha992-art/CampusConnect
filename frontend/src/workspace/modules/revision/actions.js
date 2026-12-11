const transitions = {
  "Learning": [
    "Reviewing",
    "Mastered"
  ],
  "Reviewing": [
    "Learning",
    "Mastered"
  ],
  "Mastered": [
    "Learning",
    "Reviewing"
  ]
};

export function actions(record) {
  return (transitions[record.status] ?? []).map(status => ({
    label: `Set ${status.toLowerCase()}`,
    update: () => ({ status }),
  }));
}
