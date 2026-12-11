export function actions(record) {
  const favorite = { label: record.favorite === 'Yes' ? 'Remove favorite' : 'Favorite', update: item => ({ favorite: item.favorite === 'Yes' ? 'No' : 'Yes' }) };
  if (record.status === 'Finished') return [favorite, { label: 'Read again', update: () => ({ status: 'Reading' }) }];
  if (record.status === 'Unread') return [favorite, { label: 'Start reading', update: () => ({ status: 'Reading' }) }];
  return [favorite, { label: 'Finish reading', update: () => ({ status: 'Finished' }) }];
}
