function metric(label, value, detail) {
  return { label, value, detail };
}

export function breakdown(records) {
  const groups = new Map();
  for (const record of records) {
    if (record.status !== 'Completed') continue;
    const key = record.mode;
    const row = groups.get(key) || { key, mode: key, trips: 0, cost: 0, minutes: 0, distance: 0 };
    row.trips++;
    row.cost += Number(record.cost);
    row.minutes += Number(record.minutes);
    row.distance += Number(record.distance);
    groups.set(key, row);
  }
  return [...groups.values()].sort((a,b) => b.trips - a.trips);
}
export function summarize(records) {
  const rows = breakdown(records);
  const trips = rows.reduce((sum,row) => sum + row.trips,0);
  const minutes = rows.reduce((sum,row) => sum + row.minutes,0);
  return [metric('Trips', trips, 'Completed journeys'), metric('Total fare', `₹${rows.reduce((sum,row) => sum + row.cost,0).toFixed(2)}`, 'Completed journeys'), metric('Average duration', trips ? `${Math.round(minutes / trips)} min` : '—', 'Per trip'), metric('Distance', `${rows.reduce((sum,row) => sum + row.distance,0).toFixed(1)} km`, 'Completed journeys')];
}
