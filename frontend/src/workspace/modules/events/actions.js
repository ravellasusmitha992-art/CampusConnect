import { config } from './model.js';
import { validate } from './validation.js';

export function actions(record) {
  const result = config.filters.slice(1).filter(status => status !== record.status && !validate({...record,status}, [], record.id)).map(status => ({label:`Set ${status.toLowerCase()}`, update:()=>({status})}));
  if(['Planning','Ready'].includes(record.status) && Number(record.registered)<Number(record.capacity)) result.push({label:'Add registration',update:()=>({registered:String(Number(record.registered)+1)})});
  return result;
}
