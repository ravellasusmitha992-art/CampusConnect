export function breakdown(records) {
  const now = new Date();
  const day = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  return records.filter(r=>r.status!=='Archived').sort((a,b)=>a.followup.localeCompare(b.followup)).map(r=>({key:r.id,label:r.contact,detail:`${r.organization} · ${r.channel} · ${r.followup<=day?'Follow-up due':'Next follow-up'} ${r.followup}`}));
}

export function summarize(records) {
  return [{label:"Total",value:records.length,detail:"Saved entries"}, ...["Pending", "Contacted", "Archived"].map(status=>({label:status,value:records.filter(r=>r.status===status).length,detail:"Entries"}))];
}
