export const config = {
  "key": "internships",
  "title": "Internship work log",
  "description": "Track internship deliverables, review dates and work hours.",
  "titleField": "task",
  "addLabel": "Add record",
  "listLabel": "Saved records",
  "filters": [
    "All",
    "Planned",
    "In progress",
    "In review",
    "Accepted"
  ],
  "fields": [
    {
      "name": "task",
      "label": "Deliverable",
      "type": "text",
      "required": true
    },
    {
      "name": "mentor",
      "label": "Mentor or team",
      "type": "text",
      "required": true
    },
    {
      "name": "deadline",
      "label": "Review date",
      "type": "date",
      "required": true
    },
    {
      "name": "hours",
      "label": "Hours spent",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 1000,
      "step": 0.25
    },
    {
      "name": "notes",
      "label": "Work notes",
      "type": "textarea",
      "required": false
    },
    {
      "name": "status",
      "label": "Status",
      "options": [
        "Planned",
        "In progress",
        "In review",
        "Accepted"
      ],
      "initial": "Planned",
      "required": true
    }
  ],
  compare: (a, b) => a.deadline.localeCompare(b.deadline) || a.task.localeCompare(b.task),
};

export function filter(record, selection) {
  return selection === 'All' || record.status === selection;
}
