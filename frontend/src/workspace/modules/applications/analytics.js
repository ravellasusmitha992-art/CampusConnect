import { config } from './model.js';

export function breakdown(records, today = new Date().toISOString().slice(0,10)) {
  return records.map(r => {
    const missing=Number(r.requiredCount)-Number(r.readyCount);
    const days=Math.ceil((Date.parse(r.deadline)-Date.parse(today))/86400000);
    return {key:r.id,label:r.application,detail:`${missing} items missing · ${days<0?`${Math.abs(days)} days past deadline`:`${days} days until deadline`}`};
  });
}

export function summarize(records) {
  return [{label:'Total',value:records.length,detail:'Saved entries'}, ...config.filters.slice(1).map(status => ({label:status,value:records.filter(r=>r.status===status).length,detail:'Entries'}))];
}
