const transitions = {
  "Planned": [
    "Completed",
    "Cancelled"
  ],
  "Completed": [],
  "Cancelled": [
    "Planned"
  ]
};

export function actions(record) {
  return (transitions[record.status] || []).map(status => ({
    label: `Set ${status.toLowerCase()}`,
    update: () => ({ status }),
  }));
}
