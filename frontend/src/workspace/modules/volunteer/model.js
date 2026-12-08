import { localDate } from '../../storage.js';
export const config = {
  "key": "volunteer",
  "title": "Volunteer activities",
  "description": "Record planned and completed campus volunteering hours.",
  "titleField": "activity",
  "addLabel": "Add record",
  "listLabel": "Saved records",
  "filters": [
    "All",
    "Planned",
    "Completed",
    "Cancelled"
  ],
  "fields": [
    {
      "name": "activity",
      "label": "Activity",
      "type": "text",
      "required": true
    },
    {
      "name": "organization",
      "label": "Club or organization",
      "type": "text",
      "required": true
    },
    {
      "name": "date",
      "label": "Activity date",
      "type": "date",
      "initial": localDate,
      "required": true
    },
    {
      "name": "hours",
      "label": "Service hours",
      "type": "number",
      "min": 0,
      "step": "any",
      "initial": "1",
      "required": true
    },
    {
      "name": "status",
      "label": "Participation",
      "options": [
        "Planned",
        "Completed",
        "Cancelled"
      ],
      "initial": "Planned",
      "required": true
    },
    {
      "name": "notes",
      "label": "Contribution summary",
      "type": "textarea"
    }
  ],
  compare: (a, b) => a.date.localeCompare(b.date),
};
export function filter(record, selection) {
  return selection === 'All' || record.status === selection;
}
