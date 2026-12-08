export const config = {
  "key": "goals",
  "title": "Goal checkpoints",
  "description": "Manage measurable personal goals and checkpoint progress.",
  "titleField": "goal",
  "addLabel": "Add entry",
  "listLabel": "Saved entries",
  "filters": [
    "All",
    "Active",
    "Paused",
    "Achieved"
  ],
  "fields": [
    {
      "name": "goal",
      "label": "Goal name",
      "type": "text",
      "required": true
    },
    {
      "name": "unit",
      "label": "Measurement unit",
      "type": "text",
      "required": true
    },
    {
      "name": "baseline",
      "label": "Starting value",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 1000000,
      "step": 1
    },
    {
      "name": "target",
      "label": "Target value",
      "type": "number",
      "required": true,
      "min": 1,
      "max": 1000000,
      "step": 1
    },
    {
      "name": "current",
      "label": "Current value",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 1000000,
      "step": 1
    },
    {
      "name": "deadline",
      "label": "Target date",
      "type": "date",
      "required": true
    },
    {
      "name": "status",
      "label": "Status",
      "options": [
        "Active",
        "Paused",
        "Achieved"
      ],
      "initial": "Active",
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
