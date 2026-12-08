const transitions = [
  [
    "Start work",
    "Active"
  ],
  [
    "Mark done",
    "Done"
  ],
  [
    "Reopen",
    "Planned"
  ]
];
export function actions(record) {
  return transitions.filter(([,status]) => status !== record.status).map(([label,status]) => ({ label, update: () => ({ status }) }));
}
