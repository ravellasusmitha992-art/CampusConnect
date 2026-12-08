export function breakdown(records) {
  const groups = new Map();
  for (const r of records) {
    const row = groups.get(r.month) ?? {key:r.month, label:r.month, limit:0, spent:0};
    row.limit += Number(r.limit);
    row.spent += Number(r.spent);
    groups.set(r.month,row);
  }
  return [...groups.values()].sort((a,b)=>b.key.localeCompare(a.key)).map(r=>({...r, detail:`₹${r.spent.toFixed(2)} spent of ₹${r.limit.toFixed(2)}; ${r.limit-r.spent >= 0 ? 'remaining' : 'over budget'} ₹${Math.abs(r.limit-r.spent).toFixed(2)}`}));
}

export function summarize(records) {
  return [{label:"Total",value:records.length,detail:"Saved entries"}, ...["Active", "Closed"].map(status=>({label:status,value:records.filter(r=>r.status===status).length,detail:"Entries"}))];
}
