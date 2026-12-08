const transitions = {
  "Scheduled": [
    "Completed",
    "Cancelled"
  ],
  "Completed": [
    "Scheduled",
    "Cancelled"
  ],
  "Cancelled": [
    "Scheduled",
    "Completed"
  ]
};

export function actions(record) {
  return (transitions[record.status] ?? []).map(status => ({
    label: `Set ${status.toLowerCase()}`,
    update: () => ({ status }),
  }));
}
