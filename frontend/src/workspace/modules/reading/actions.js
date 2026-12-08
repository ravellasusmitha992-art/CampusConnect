import { config } from './model.js';
import { validate } from './validation.js';

export function actions(record) {
  const result = config.filters.slice(1).filter(status => status !== record.status && !validate({...record,status}, [], record.id)).map(status => ({label:`Set ${status.toLowerCase()}`, update:()=>({status})}));
  if(record.status !== 'Finished') result.push({label:'Finish book',update:()=>({read:record.total,status:'Finished'})});
  return result;
}
