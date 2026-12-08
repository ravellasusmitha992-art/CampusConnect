import { config } from './model.js';

export function breakdown(records, today = new Date().toISOString().slice(0,10)) {
  return records.map(r => {
    const remaining = Math.max(0,Number(r.target)-Number(r.completed));
    return {key:r.id,label:r.skill,detail:`${remaining} hours remaining · ${Math.ceil(remaining/Number(r.weekly))} weeks at planned pace`};
  });
}

export function summarize(records) {
  return [{label:'Total',value:records.length,detail:'Saved entries'}, ...config.filters.slice(1).map(status => ({label:status,value:records.filter(r=>r.status===status).length,detail:'Entries'}))];
}
