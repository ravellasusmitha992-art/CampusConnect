import { days } from './model.js';
function minutes(time) {
  const [hour, minute] = time.split(':').map(Number);
  return hour * 60 + minute;
}
export function duration(record) { return minutes(record.end) - minutes(record.start); }
export function weeklyLoad(records) {
  return days.map(day => {
    const sessions = records.filter(item => item.day === day && item.status === 'Scheduled');
    return { day, sessions, minutes: sessions.reduce((sum, item) => sum + duration(item), 0) };
  });
}
export function summarize(records) {
  const load = weeklyLoad(records);
  const total = load.reduce((sum, item) => sum + item.minutes, 0);
  return [
    { label: 'Weekly classes', value: records.filter(item => item.status === 'Scheduled').length, detail: 'Active sessions' },
    { label: 'Class time', value: `${(total / 60).toFixed(1)}h`, detail: 'Per week' },
    { label: 'Free days', value: load.filter(item => !item.sessions.length).length, detail: 'No scheduled sessions' },
    { label: 'Cancelled', value: records.filter(item => item.status === 'Cancelled').length, detail: 'Excluded from workload' },
  ];
}
