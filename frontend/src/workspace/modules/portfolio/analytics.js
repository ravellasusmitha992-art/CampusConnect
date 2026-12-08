function metric(label, value, detail) {
  return { label, value, detail };
}

export function breakdown(records) {
  const groups = new Map();
  for (const record of records) {
    const key = record.skill.trim().toLowerCase();
    const row = groups.get(key) || { key, skill: record.skill, count: 0, published: 0, reviewed: 0, score: 0 };
    row.count++;
    row.score += Number(record.quality);
    if (record.status === 'Published') row.published++;
    if (record.status === 'Reviewed') row.reviewed++;
    groups.set(key,row);
  }
  return [...groups.values()].sort((a,b) => b.published - a.published);
}
export function summarize(records) {
  const rows = breakdown(records);
  return [metric('Evidence', records.length, 'Recorded artifacts'), metric('Skills', rows.length, 'Distinct skill areas'), metric('Published', rows.reduce((sum,row) => sum + row.published,0), 'Marked published by you'), metric('Reviewed', rows.reduce((sum,row) => sum + row.reviewed,0), 'Ready for publication review')];
}
