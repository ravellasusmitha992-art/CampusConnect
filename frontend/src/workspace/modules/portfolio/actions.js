const transitions = {
  "Draft": [
    "Reviewed"
  ],
  "Reviewed": [
    "Draft",
    "Published"
  ],
  "Published": [
    "Reviewed"
  ]
};

export function actions(record) {
  return (transitions[record.status] || []).map(status => ({
    label: `Set ${status.toLowerCase()}`,
    update: () => ({ status }),
  }));
}
