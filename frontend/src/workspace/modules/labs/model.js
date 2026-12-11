export const config = {
  "key": "labs",
  "title": "Lab session planner",
  "description": "Plan laboratory sessions and record experiment completion.",
  "titleField": "experiment",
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
      "name": "experiment",
      "label": "Experiment",
      "type": "text",
      "required": true
    },
    {
      "name": "lab",
      "label": "Laboratory",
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
      "name": "duration",
      "label": "Duration (minutes)",
      "type": "number",
      "required": true,
      "min": 1,
      "max": 720,
      "step": 1
    },
    {
      "name": "attempt",
      "label": "Attempt number",
      "type": "number",
      "required": true,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "name": "result",
      "label": "Outcome",
      "options": [
        "Not assessed",
        "Successful",
        "Partial",
        "Failed"
      ],
      "initial": "Not assessed",
      "required": true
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
