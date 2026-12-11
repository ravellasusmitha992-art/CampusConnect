export const config = {
  "key": "equipment",
  "title": "Equipment maintenance",
  "description": "Schedule personal equipment checks and monitor maintenance costs.",
  "titleField": "equipment",
  "addLabel": "Add entry",
  "listLabel": "Saved entries",
  "filters": [
    "All",
    "Scheduled",
    "Completed",
    "Cancelled"
  ],
  "fields": [
    {
      "name": "equipment",
      "label": "Equipment",
      "type": "text",
      "required": true
    },
    {
      "name": "due",
      "label": "Maintenance due",
      "type": "date",
      "required": true
    },
    {
      "name": "completed",
      "label": "Completion date",
      "type": "date",
      "required": false
    },
    {
      "name": "cost",
      "label": "Service cost",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 100000,
      "step": 0.01
    },
    {
      "name": "status",
      "label": "Status",
      "options": [
        "Scheduled",
        "Completed",
        "Cancelled"
      ],
      "initial": "Scheduled",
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
