import { config } from './model.js';

export function breakdown(records, today = new Date().toISOString().slice(0,10)) {
  return records.map(r => {
    const remaining = Number(r.total)-Number(r.read);
    const days = Math.max(1, Math.ceil((Date.parse(r.deadline)-Date.parse(today))/86400000));
    return {key:r.id,label:r.book,detail:`${remaining} pages remaining · ${Math.ceil(remaining/days)} pages per day · ${Math.round(100*Number(r.read)/Number(r.total))}% read`};
  });
}

export function summarize(records) {
  return [{label:'Total',value:records.length,detail:'Saved entries'}, ...config.filters.slice(1).map(status => ({label:status,value:records.filter(r=>r.status===status).length,detail:'Entries'}))];
}
