export const config = {
  "key": "revision",
  "title": "Spaced revision planner",
  "description": "Track topic confidence and schedule the next review using recall results.",
  "titleField": "topic",
  "addLabel": "Add entry",
  "listLabel": "Saved entries",
  "filters": [
    "All",
    "Learning",
    "Reviewing",
    "Mastered"
  ],
  "fields": [
    {
      "name": "topic",
      "label": "Topic",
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
      "name": "reviewed",
      "label": "Last review",
      "type": "date",
      "required": true
    },
    {
      "name": "interval",
      "label": "Review interval (days)",
      "type": "number",
      "required": true,
      "min": 1,
      "max": 365,
      "step": 0.01
    },
    {
      "name": "confidence",
      "label": "Recall confidence (%)",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 100,
      "step": 0.01
    },
    {
      "name": "status",
      "label": "Status",
      "options": [
        "Learning",
        "Reviewing",
        "Mastered"
      ],
      "initial": "Learning",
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
