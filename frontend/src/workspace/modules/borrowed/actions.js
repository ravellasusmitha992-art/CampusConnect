const transitions = [
  [
    "Mark returned",
    "Returned"
  ],
  [
    "Reopen loan",
    "Borrowed"
  ]
];
export function actions(record) {
  return transitions.filter(([,status]) => status !== record.status).map(([label,status]) => ({ label, update: () => ({ status }) }));
}
