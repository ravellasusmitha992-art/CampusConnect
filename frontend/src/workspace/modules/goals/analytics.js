import { config } from './model.js';

export function breakdown(records, today = new Date().toISOString().slice(0,10)) {
  return records.map(r => {
    const progress=Math.max(0,Math.min(100,Math.round(100*(Number(r.current)-Number(r.baseline))/(Number(r.target)-Number(r.baseline)))));
    const remaining=Math.max(0,Number(r.target)-Number(r.current));
    return {key:r.id,label:r.goal,detail:`${progress}% progress · ${remaining} ${r.unit} remaining · target ${r.deadline}`};
  });
}

export function summarize(records) {
  return [{label:'Total',value:records.length,detail:'Saved entries'}, ...config.filters.slice(1).map(status => ({label:status,value:records.filter(r=>r.status===status).length,detail:'Entries'}))];
}
