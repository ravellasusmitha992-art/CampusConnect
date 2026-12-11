export const config = {
  "key": "practice",
  "title": "Interview practice",
  "description": "Track practice attempts, rubric scores and topics that need improvement.",
  "titleField": "topic",
  "addLabel": "Add entry",
  "listLabel": "Saved entries",
  "filters": [
    "All",
    "Planned",
    "Completed",
    "Reviewed"
  ],
  "fields": [
    {
      "name": "topic",
      "label": "Topic",
      "type": "text",
      "required": true
    },
    {
      "name": "date",
      "label": "Practice date",
      "type": "date",
      "required": true
    },
    {
      "name": "format",
      "label": "Format",
      "options": [
        "Coding",
        "Behavioral",
        "System design",
        "Technical"
      ],
      "initial": "Coding",
      "required": true
    },
    {
      "name": "score",
      "label": "Score (%)",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 100,
      "step": 0.01
    },
    {
      "name": "minutes",
      "label": "Practice minutes",
      "type": "number",
      "required": true,
      "min": 1,
      "max": 600,
      "step": 0.01
    },
    {
      "name": "status",
      "label": "Status",
      "options": [
        "Planned",
        "Completed",
        "Reviewed"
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
  compare: (a,b) => String(a[config.titleField]).localeCompare(String(b[config.titleField])),
};

export function filter(record, selection) {
  return selection === "All" || record.status === selection;
}
