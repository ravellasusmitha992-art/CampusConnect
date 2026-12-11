export function actions(record) {
  if (record.status === 'Completed') return [{ label: 'Reopen', update: () => ({ status: 'Pending' }) }];
  const result = [{ label: 'Complete', update: () => ({ status: 'Completed' }) }];
  if (record.status === 'Pending') result.unshift({ label: 'Start studying', update: () => ({ status: 'In progress' }) });
  return result;
}
