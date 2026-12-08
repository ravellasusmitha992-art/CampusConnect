function metric(label, value, detail) {
  return { label, value, detail };
}

export function breakdown(records) {
  const courses = new Map();
  for (const record of records) {
    if (record.status === 'Excluded') continue;
    const key = record.course.trim().toLowerCase();
    const row = courses.get(key) || { key, course: record.course, weight: 0, gradedWeight: 0, points: 0 };
    row.weight += Number(record.weight);
    if (record.status === 'Graded') {
      row.gradedWeight += Number(record.weight);
      row.points += Number(record.earned) / Number(record.possible) * Number(record.weight);
    }
    courses.set(key, row);
  }
  return [...courses.values()].map(row => ({ ...row, current: row.gradedWeight ? 100 * row.points / row.gradedWeight : null, remaining: Math.max(0, 100 - row.gradedWeight) }));
}
export function summarize(records) {
  const rows = breakdown(records);
  return [metric('Courses', rows.length, 'Active courses'), metric('Graded', records.filter(r => r.status === 'Graded').length, 'Recorded results'), metric('Pending', records.filter(r => r.status === 'Pending').length, 'Awaiting marks'), metric('Fully graded', rows.filter(r => r.gradedWeight >= 99.9999).length, 'All course weight graded')];
}
