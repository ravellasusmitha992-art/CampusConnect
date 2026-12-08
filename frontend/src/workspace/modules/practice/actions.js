const transitions = {
  "Planned": [
    "Completed",
    "Reviewed"
  ],
  "Completed": [
    "Planned",
    "Reviewed"
  ],
  "Reviewed": [
    "Planned",
    "Completed"
  ]
};

export function actions(record) {
  return (transitions[record.status] ?? []).map(status => ({
    label: `Set ${status.toLowerCase()}`,
    update: () => ({ status }),
  }));
}
