export const config = {
  "key": "clubs",
  "title": "Club commitments",
  "description": "Organize club activities and expected participation hours.",
  "titleField": "activity",
  "addLabel": "Add record",
  "listLabel": "Saved records",
  "filters": [
    "All",
    "Planned",
    "Confirmed",
    "Completed",
    "Cancelled"
  ],
  "fields": [
    {
      "name": "activity",
      "label": "Activity",
      "type": "text",
      "required": true
    },
    {
      "name": "club",
      "label": "Club",
      "type": "text",
      "required": true
    },
    {
      "name": "date",
      "label": "Activity date",
      "type": "date",
      "required": true
    },
    {
      "name": "hours",
      "label": "Planned hours",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 1000,
      "step": 0.25
    },
    {
      "name": "notes",
      "label": "Responsibilities",
      "type": "textarea",
      "required": false
    },
    {
      "name": "status",
      "label": "Status",
      "options": [
        "Planned",
        "Confirmed",
        "Completed",
        "Cancelled"
      ],
      "initial": "Planned",
      "required": true
    }
  ],
  compare: (a, b) => a.date.localeCompare(b.date) || a.activity.localeCompare(b.activity),
};

export function filter(record, selection) {
  return selection === 'All' || record.status === selection;
}
