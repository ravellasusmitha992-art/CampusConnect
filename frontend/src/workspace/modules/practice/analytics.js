export function breakdown(records) {
  const groups = new Map();
  for(const r of records.filter(r=>r.status !== 'Planned')) {
    const row = groups.get(r.format) ?? {key:r.format,label:r.format,count:0,score:0,minutes:0};
    row.count++; row.score += Number(r.score); row.minutes += Number(r.minutes);
    groups.set(r.format,row);
  }
  return [...groups.values()].map(r=>({...r,detail:`${r.count} attempts; average ${(r.score/r.count).toFixed(1)}%; ${r.minutes} minutes${r.score/r.count<70?' — needs revision':''}`}));
}

export function summarize(records) {
  return [{label:"Total",value:records.length,detail:"Saved entries"}, ...["Planned", "Completed", "Reviewed"].map(status=>({label:status,value:records.filter(r=>r.status===status).length,detail:"Entries"}))];
}
