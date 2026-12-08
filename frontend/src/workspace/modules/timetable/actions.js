export function actions(record) {
  return record.status === 'Cancelled'
    ? [{ label: 'Restore session', update: () => ({ status: 'Scheduled' }) }]
    : [{ label: 'Cancel session', update: () => ({ status: 'Cancelled' }) }];
}
