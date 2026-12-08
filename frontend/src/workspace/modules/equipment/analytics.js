export function breakdown(records) {
  const today = new Date();
  const day = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
  return records.filter(r=>r.status!=='Cancelled').sort((a,b)=>a.due.localeCompare(b.due)).map(r=>({key:r.id,label:r.equipment,detail:r.status==='Completed'?`Serviced ${r.completed}; ₹${Number(r.cost).toFixed(2)}`:`${r.due < day ? 'Overdue' : 'Scheduled'}: ${r.due}; estimated ₹${Number(r.cost).toFixed(2)}`}));
}

export function summarize(records) {
  return [{label:"Total",value:records.length,detail:"Saved entries"}, ...["Scheduled", "Completed", "Cancelled"].map(status=>({label:status,value:records.filter(r=>r.status===status).length,detail:"Entries"}))];
}
