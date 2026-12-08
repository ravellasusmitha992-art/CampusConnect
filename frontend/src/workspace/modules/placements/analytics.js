import { stages, closed } from './model.js';
import { localDate } from '../../storage.js';
export function pipeline(records) {
  return stages.map(stage => ({ stage, count: records.filter(item => item.stage === stage).length }));
}
export function deadlines(records) {
  return records.filter(item => !closed.includes(item.stage) && item.deadline).sort((a,b) => a.deadline.localeCompare(b.deadline)).slice(0,5);
}
export function summarize(records) {
  return [
    { label: 'Active', value: records.filter(item => !closed.includes(item.stage)).length, detail: 'Open opportunities' },
    { label: 'Interviews', value: records.filter(item => item.stage === 'Interview').length, detail: 'Current interview stage' },
    { label: 'Offers', value: records.filter(item => item.stage === 'Offer').length, detail: 'Offers received' },
    { label: 'Overdue', value: records.filter(item => !closed.includes(item.stage) && item.deadline && item.deadline < localDate()).length, detail: 'Past next deadline' },
  ];
}
