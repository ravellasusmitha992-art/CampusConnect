const transitions = [
  [
    "Complete activity",
    "Completed"
  ],
  [
    "Cancel activity",
    "Cancelled"
  ],
  [
    "Plan again",
    "Planned"
  ]
];
export function actions(record) {
  return transitions.filter(([,status]) => status !== record.status).map(([label,status]) => ({ label, update: () => ({ status }) }));
}
