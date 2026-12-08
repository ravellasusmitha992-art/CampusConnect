import { localDate } from '../../storage.js';
export const config = {
  "key": "attendance",
  "title": "Attendance monitor",
  "description": "Track attended and missed classes and estimate the sessions needed to reach your target.",
  "titleField": "subject",
  "addLabel": "Add record",
  "listLabel": "Saved records",
  "filters": [
    "All",
    "Present",
    "Absent",
    "Excused"
  ],
  "fields": [
    {
      "name": "subject",
      "label": "Subject",
      "type": "text",
      "required": true
    },
    {
      "name": "date",
      "label": "Class date",
      "type": "date",
      "initial": localDate,
      "required": true
    },
    {
      "name": "session",
      "label": "Session or period",
      "type": "text",
      "required": true
    },
    {
      "name": "status",
      "label": "Attendance",
      "options": [
        "Present",
        "Absent",
        "Excused"
      ],
      "initial": "Present",
      "required": true
    },
    {
      "name": "notes",
      "label": "Notes",
      "type": "textarea"
    }
  ],
  compare: (a, b) => a.date.localeCompare(b.date),
};
export function filter(record, selection) {
  return selection === 'All' || record.status === selection;
}
