import { config } from './model.js';
import { validate } from './validation.js';

export function actions(record) {
  const result = config.filters.slice(1).filter(status => status !== record.status && !validate({...record,status}, [], record.id)).map(status => ({label:`Set ${status.toLowerCase()}`, update:()=>({status})}));
  if(record.status==='Draft' && Number(record.readyCount)<Number(record.requiredCount)) result.push({label:'Prepare next item',update:()=>({readyCount:String(Number(record.readyCount)+1)})});
  return result;
}
