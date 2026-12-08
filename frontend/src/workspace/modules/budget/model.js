export const config = {
  "key": "budget",
  "title": "Monthly budget planner",
  "description": "Plan category limits and compare actual spending against your budget.",
  "titleField": "category",
  "addLabel": "Add entry",
  "listLabel": "Saved entries",
  "filters": [
    "All",
    "Active",
    "Closed"
  ],
  "fields": [
    {
      "name": "category",
      "label": "Category",
      "type": "text",
      "required": true
    },
    {
      "name": "month",
      "label": "Budget month",
      "type": "month",
      "required": true
    },
    {
      "name": "limit",
      "label": "Budget limit",
      "type": "number",
      "required": true,
      "min": 1,
      "max": 100000,
      "step": 0.01
    },
    {
      "name": "spent",
      "label": "Actual spending",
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
        "Active",
        "Closed"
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
  ],
  compare: (a,b) => String(a[config.titleField]).localeCompare(String(b[config.titleField])),
};

export function filter(record, selection) {
  return selection === "All" || record.status === selection;
}
