export const config = {
  "key": "events",
  "title": "Personal event planning",
  "description": "Plan campus event preparation, capacity and costs.",
  "titleField": "event",
  "addLabel": "Add entry",
  "listLabel": "Saved entries",
  "filters": [
    "All",
    "Planning",
    "Ready",
    "Completed",
    "Cancelled"
  ],
  "fields": [
    {
      "name": "event",
      "label": "Event name",
      "type": "text",
      "required": true
    },
    {
      "name": "day",
      "label": "Event date",
      "type": "date",
      "required": true
    },
    {
      "name": "capacity",
      "label": "Capacity",
      "type": "number",
      "required": true,
      "min": 1,
      "max": 100000,
      "step": 1
    },
    {
      "name": "registered",
      "label": "Registered participants",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 100000,
      "step": 1
    },
    {
      "name": "budget",
      "label": "Budget (INR)",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 10000000,
      "step": 1
    },
    {
      "name": "spent",
      "label": "Spent (INR)",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 10000000,
      "step": 1
    },
    {
      "name": "status",
      "label": "Status",
      "options": [
        "Planning",
        "Ready",
        "Completed",
        "Cancelled"
      ],
      "initial": "Planning",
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
