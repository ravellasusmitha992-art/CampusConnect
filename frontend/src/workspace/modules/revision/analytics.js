export function breakdown(records) {
  return records.map(r=>{
    const next = new Date(`${r.reviewed}T00:00:00Z`);
    next.setUTCDate(next.getUTCDate()+Number(r.interval));
    const date = next.toISOString().slice(0,10);
    return {key:r.id,label:r.topic,next:date,detail:`${r.subject} · next review ${date} · ${r.confidence}% recall`};
  }).sort((a,b)=>a.next.localeCompare(b.next));
}

export function summarize(records) {
  return [{label:"Total",value:records.length,detail:"Saved entries"}, ...["Learning", "Reviewing", "Mastered"].map(status=>({label:status,value:records.filter(r=>r.status===status).length,detail:"Entries"}))];
}
