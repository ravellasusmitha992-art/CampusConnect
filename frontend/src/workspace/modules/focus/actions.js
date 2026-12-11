const transitions = {
  "Planned": [
    "Cancelled"
  ],
  "Completed": [
    "Cancelled"
  ],
  "Cancelled": []
};

export function actions(record) {
  return (transitions[record.status] || []).map(status => ({
    label: `Set ${status.toLowerCase()}`,
    update: () => ({ status }),
  }));
}
