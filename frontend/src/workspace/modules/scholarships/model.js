export const config = {
  "key": "scholarships",
  "title": "Scholarship tracker",
  "description": "Track funding opportunities, eligibility and application deadlines.",
  "titleField": "name",
  "addLabel": "Add record",
  "listLabel": "Saved records",
  "filters": [
    "All",
    "Researching",
    "Ready",
    "Submitted",
    "Awarded",
    "Declined"
  ],
  "fields": [
    {
      "name": "name",
      "label": "Scholarship",
      "type": "text",
      "required": true
    },
    {
      "name": "provider",
      "label": "Provider",
      "type": "text",
      "required": true
    },
    {
      "name": "deadline",
      "label": "Deadline",
      "type": "date",
      "required": true
    },
    {
      "name": "amount",
      "label": "Award amount (INR)",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 10000000,
      "step": 0.01
    },
    {
      "name": "link",
      "label": "Application link",
      "type": "url",
      "required": false
    },
    {
      "name": "notes",
      "label": "Eligibility notes",
      "type": "textarea",
      "required": false
    },
    {
      "name": "status",
      "label": "Status",
      "options": [
        "Researching",
        "Ready",
        "Submitted",
        "Awarded",
        "Declined"
      ],
      "initial": "Researching",
      "required": true
    }
  ],
  compare: (a, b) => a.deadline.localeCompare(b.deadline) || a.name.localeCompare(b.name),
};

export function filter(record, selection) {
  return selection === 'All' || record.status === selection;
}
