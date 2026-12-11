const transitions = [
  [
    "Start preparation",
    "Preparing"
  ],
  [
    "Mark ready",
    "Ready"
  ],
  [
    "Finish exam",
    "Finished"
  ]
];
export function actions(record) {
  return transitions.filter(([,status]) => status !== record.status).map(([label,status]) => ({ label, update: () => ({ status }) }));
}
