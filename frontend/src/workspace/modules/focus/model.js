export const config = {
  "key": "focus",
  "title": "Focus session log",
  "description": "Compare planned and completed study time by subject.",
  "titleField": "activity",
  "addLabel": "Add entry",
  "listLabel": "Saved entries",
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
      "name": "subject",
      "label": "Subject",
      "type": "text",
      "required": true
    },
    {
      "name": "date",
      "label": "Session date",
      "type": "date",
      "required": true
    },
    {
      "name": "planned",
      "label": "Planned minutes",
      "type": "number",
      "required": true,
      "min": 1,
      "max": 720,
      "step": 1
    },
    {
      "name": "actual",
      "label": "Actual minutes",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 720,
      "step": 1
    },
    {
      "name": "interruptions",
      "label": "Interruptions",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 100,
      "step": 1
    },
    {
      "name": "status",
      "label": "Status",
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
      "label": "Notes",
      "type": "textarea",
      "maxLength": 1000
    }
  ],
  compare: (a, b) => String(a.date).localeCompare(String(b.date)) || String(a[config.titleField]).localeCompare(String(b[config.titleField])),
};

export function filter(record, selection) {
  return selection === "All" || record.status === selection;
}
