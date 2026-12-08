const transitions = [
  [
    "Mark present",
    "Present"
  ],
  [
    "Mark absent",
    "Absent"
  ],
  [
    "Excuse session",
    "Excused"
  ]
];
export function actions(record) {
  return transitions.filter(([,status]) => status !== record.status).map(([label,status]) => ({ label, update: () => ({ status }) }));
}
