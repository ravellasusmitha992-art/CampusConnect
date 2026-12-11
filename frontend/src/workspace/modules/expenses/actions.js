export function actions(record) {
  if (record.status === 'Pending') return [{ label: 'Mark reimbursed', update: () => ({ status: 'Reimbursed' }) }, { label: 'Withdraw claim', update: () => ({ status: 'Not applicable' }) }];
  if (record.status === 'Reimbursed') return [{ label: 'Reopen claim', update: () => ({ status: 'Pending' }) }];
  return [{ label: 'Track reimbursement', update: () => ({ status: 'Pending' }) }];
}
