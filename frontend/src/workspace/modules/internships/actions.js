const stages = ["Planned", "In progress", "In review", "Accepted"];
export function actions(record) {
  const index = stages.indexOf(record.status);
  if (index < 0) return [];
  const choices = [];
  if (index > 0) choices.push(stages[index - 1]);
  if (index < stages.length - 1) choices.push(stages[index + 1]);
  return choices.map(status => ({ label: `Set ${status.toLowerCase()}`, update: () => ({ status }) }));
}
