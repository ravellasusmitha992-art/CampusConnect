import { localDate } from '../../storage.js';
export const config = {
  "key": "exams",
  "title": "Exam calendar",
  "description": "Track exam dates, preparation hours and exam readiness.",
  "titleField": "exam",
  "addLabel": "Add record",
  "listLabel": "Saved records",
  "filters": [
    "All",
    "Not started",
    "Preparing",
    "Ready",
    "Finished"
  ],
  "fields": [
    {
      "name": "exam",
      "label": "Exam name",
      "type": "text",
      "required": true
    },
    {
      "name": "subject",
      "label": "Subject",
      "type": "text",
      "required": true
    },
    {
      "name": "date",
      "label": "Exam date",
      "type": "date",
      "initial": localDate,
      "required": true
    },
    {
      "name": "hours",
      "label": "Remaining preparation hours",
      "type": "number",
      "min": 0,
      "step": "any",
      "initial": "1",
      "required": true
    },
    {
      "name": "venue",
      "label": "Venue",
      "type": "text"
    },
    {
      "name": "status",
      "label": "Readiness",
      "options": [
        "Not started",
        "Preparing",
        "Ready",
        "Finished"
      ],
      "initial": "Not started",
      "required": true
    },
    {
      "name": "notes",
      "label": "Topics to revise",
      "type": "textarea"
    }
  ],
  compare: (a, b) => a.date.localeCompare(b.date),
};
export function filter(record, selection) {
  return selection === 'All' || record.status === selection;
}
