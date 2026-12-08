export const config = {
  "key": "commute",
  "title": "Campus commute log",
  "description": "Track travel time, distance and transport costs for campus journeys.",
  "titleField": "route",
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
      "name": "route",
      "label": "Route",
      "type": "text",
      "required": true
    },
    {
      "name": "date",
      "label": "Travel date",
      "type": "date",
      "required": true
    },
    {
      "name": "mode",
      "label": "Transport",
      "options": [
        "Walk",
        "Cycle",
        "Bus",
        "Train",
        "Car",
        "Other"
      ],
      "initial": "Bus",
      "required": true
    },
    {
      "name": "distance",
      "label": "Distance (km)",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 500,
      "step": 0.1
    },
    {
      "name": "minutes",
      "label": "Travel minutes",
      "type": "number",
      "required": true,
      "min": 1,
      "max": 1440,
      "step": 1
    },
    {
      "name": "cost",
      "label": "Cost (INR)",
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
