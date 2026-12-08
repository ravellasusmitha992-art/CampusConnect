export const config = {
  "key": "applications",
  "title": "Application requirements",
  "description": "Track application document completion and submission deadlines.",
  "titleField": "application",
  "addLabel": "Add entry",
  "listLabel": "Saved entries",
  "filters": [
    "All",
    "Draft",
    "Ready",
    "Submitted"
  ],
  "fields": [
    {
      "name": "application",
      "label": "Application name",
      "type": "text",
      "required": true
    },
    {
      "name": "organization",
      "label": "Organization",
      "type": "text",
      "required": true
    },
    {
      "name": "deadline",
      "label": "Submission deadline",
      "type": "date",
      "required": true
    },
    {
      "name": "requiredCount",
      "label": "Required items",
      "type": "number",
      "required": true,
      "min": 1,
      "max": 1000,
      "step": 1
    },
    {
      "name": "readyCount",
      "label": "Prepared items",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 1000,
      "step": 1
    },
    {
      "name": "status",
      "label": "Status",
      "options": [
        "Draft",
        "Ready",
        "Submitted"
      ],
      "initial": "Draft",
      "required": true
    },
    {
      "name": "notes",
      "label": "Notes",
      "type": "textarea",
      "maxLength": 1000
    }
  ]
};

config.compare = (a,b) => String(a[config.titleField]).localeCompare(String(b[config.titleField]));

export function filter(record, selection) {
  return selection === "All" || record.status === selection;
}
