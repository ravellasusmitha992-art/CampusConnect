import { config } from './model.js';
import { validate } from './validation.js';

export function actions(record) {
  const result = config.filters.slice(1).filter(status => status !== record.status && !validate({...record,status}, [], record.id)).map(status => ({label:`Set ${status.toLowerCase()}`, update:()=>({status})}));
  if(Number(record.completed)<10000) result.push({label:'Log one hour',update:()=>({completed:String(Number(record.completed)+1),status:Number(record.completed)+1>=Number(record.target)?'Achieved':'Practicing'})});
  return result;
}
