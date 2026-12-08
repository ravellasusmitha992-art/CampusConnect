import { config } from './model.js';

export function breakdown(records, today = new Date().toISOString().slice(0,10)) {
  return records.map(r => {
    const seats=Number(r.capacity)-Number(r.registered);
    const balance=Number(r.budget)-Number(r.spent);
    return {key:r.id,label:r.event,detail:`${seats} seats remaining · ${balance<0?'Over budget by':'Budget remaining'} ₹${Math.abs(balance)}`};
  });
}

export function summarize(records) {
  return [{label:'Total',value:records.length,detail:'Saved entries'}, ...config.filters.slice(1).map(status => ({label:status,value:records.filter(r=>r.status===status).length,detail:'Entries'}))];
}
