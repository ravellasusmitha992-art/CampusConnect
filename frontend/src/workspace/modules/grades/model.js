export const config = {
  "key": "grades",
  "title": "Grade calculator",
  "description": "Record assessment scores and estimate weighted course results.",
  "titleField": "assessment",
  "addLabel": "Add entry",
  "listLabel": "Saved entries",
  "filters": [
    "All",
    "Pending",
    "Graded",
    "Excluded"
  ],
  "fields": [
    {
      "name": "assessment",
      "label": "Assessment",
      "type": "text",
      "required": true
    },
    {
      "name": "course",
      "label": "Course",
      "type": "text",
      "required": true
    },
    {
      "name": "date",
      "label": "Assessment date",
      "type": "date",
      "required": true
    },
    {
      "name": "earned",
      "label": "Marks earned",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 10000,
      "step": 0.01
    },
    {
      "name": "possible",
      "label": "Maximum marks",
      "type": "number",
      "required": true,
      "min": 0.01,
      "max": 10000,
      "step": 0.01
    },
    {
      "name": "weight",
      "label": "Course weight (%)",
      "type": "number",
      "required": true,
      "min": 0.01,
      "max": 100,
      "step": 0.01
    },
    {
      "name": "status",
      "label": "Status",
      "options": [
        "Pending",
        "Graded",
        "Excluded"
      ],
      "initial": "Pending",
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
