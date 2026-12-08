const transitions = {
  "Active": [
    "Closed"
  ],
  "Closed": [
    "Active"
  ]
};

export function actions(record) {
  return (transitions[record.status] ?? []).map(status => ({
    label: `Set ${status.toLowerCase()}`,
    update: () => ({ status }),
  }));
}
