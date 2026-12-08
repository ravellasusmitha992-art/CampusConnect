const transitions = {
  "Pending": [
    "Contacted",
    "Archived"
  ],
  "Contacted": [
    "Pending",
    "Archived"
  ],
  "Archived": [
    "Pending",
    "Contacted"
  ]
};

export function actions(record) {
  return (transitions[record.status] ?? []).map(status => ({
    label: `Set ${status.toLowerCase()}`,
    update: () => ({ status }),
  }));
}
