import { localDate } from '../../storage.js';
export const config = {
  "key": "projects",
  "title": "Project milestones",
  "description": "Manage project deliverables, estimated effort and milestone completion.",
  "titleField": "milestone",
  "addLabel": "Add record",
  "listLabel": "Saved records",
  "filters": [
    "All",
    "Planned",
    "Active",
    "Blocked",
    "Done"
  ],
  "fields": [
    {
      "name": "milestone",
      "label": "Milestone",
      "type": "text",
      "required": true
    },
    {
      "name": "project",
      "label": "Project",
      "type": "text",
      "required": true
    },
    {
      "name": "date",
      "label": "Due date",
      "type": "date",
      "initial": localDate,
      "required": true
    },
    {
      "name": "hours",
      "label": "Estimated effort (hours)",
      "type": "number",
      "min": 0,
      "step": "any",
      "initial": "1",
      "required": true
    },
    {
      "name": "status",
      "label": "Progress",
      "options": [
        "Planned",
        "Active",
        "Blocked",
        "Done"
      ],
      "initial": "Planned",
      "required": true
    },
    {
      "name": "notes",
      "label": "Acceptance criteria or blocker",
      "type": "textarea"
    }
  ],
  compare: (a, b) => a.date.localeCompare(b.date),
};
export function filter(record, selection) {
  return selection === 'All' || record.status === selection;
}
