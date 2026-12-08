export const config = {
  "key": "assignments",
  "title": "Assignment planner",
  "description": "Manage coursework submissions and remaining effort.",
  "titleField": "title",
  "addLabel": "Add record",
  "listLabel": "Saved records",
  "filters": [
    "All",
    "Not started",
    "Working",
    "Submitted",
    "Graded"
  ],
  "fields": [
    {
      "name": "title",
      "label": "Assignment",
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
      "name": "deadline",
      "label": "Due date",
      "type": "date",
      "required": true
    },
    {
      "name": "hours",
      "label": "Remaining hours",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 1000,
      "step": 0.25
    },
    {
      "name": "notes",
      "label": "Requirements",
      "type": "textarea",
      "required": false
    },
    {
      "name": "status",
      "label": "Status",
      "options": [
        "Not started",
        "Working",
        "Submitted",
        "Graded"
      ],
      "initial": "Not started",
      "required": true
    }
  ],
  compare: (a, b) => a.deadline.localeCompare(b.deadline) || a.title.localeCompare(b.title),
};

export function filter(record, selection) {
  return selection === 'All' || record.status === selection;
}
