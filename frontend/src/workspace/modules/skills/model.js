export const config = {
  "key": "skills",
  "title": "Skill development",
  "description": "Track target practice hours and proficiency.",
  "titleField": "skill",
  "addLabel": "Add entry",
  "listLabel": "Saved entries",
  "filters": [
    "All",
    "Planned",
    "Practicing",
    "Achieved"
  ],
  "fields": [
    {
      "name": "skill",
      "label": "Skill",
      "type": "text",
      "required": true
    },
    {
      "name": "area",
      "label": "Skill area",
      "type": "text",
      "required": true
    },
    {
      "name": "target",
      "label": "Target hours",
      "type": "number",
      "required": true,
      "min": 1,
      "max": 10000,
      "step": 1
    },
    {
      "name": "completed",
      "label": "Completed hours",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 10000,
      "step": 1
    },
    {
      "name": "weekly",
      "label": "Weekly available hours",
      "type": "number",
      "required": true,
      "min": 1,
      "max": 168,
      "step": 1
    },
    {
      "name": "status",
      "label": "Status",
      "options": [
        "Planned",
        "Practicing",
        "Achieved"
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
  ]
};

config.compare = (a,b) => String(a[config.titleField]).localeCompare(String(b[config.titleField]));

export function filter(record, selection) {
  return selection === "All" || record.status === selection;
}
