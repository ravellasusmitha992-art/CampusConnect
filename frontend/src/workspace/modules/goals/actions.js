import { config } from './model.js';
import { validate } from './validation.js';

export function actions(record) {
  const result = config.filters.slice(1).filter(status => status !== record.status && !validate({...record,status}, [], record.id)).map(status => ({label:`Set ${status.toLowerCase()}`, update:()=>({status})}));
  if(record.status==='Active' && Number(record.current)<Number(record.target)) result.push({label:'Advance one unit',update:()=>({current:String(Number(record.current)+1),status:Number(record.current)+1>=Number(record.target)?'Achieved':'Active'})});
  return result;
}
