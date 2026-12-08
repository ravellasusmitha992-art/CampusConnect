export const config = {
  "key": "certificates",
  "title": "Certification tracker",
  "description": "Plan certification exams and track credential renewals.",
  "titleField": "name",
  "addLabel": "Add record",
  "listLabel": "Saved records",
  "filters": [
    "All",
    "Planned",
    "Registered",
    "Earned",
    "Expired"
  ],
  "fields": [
    {
      "name": "name",
      "label": "Certification",
      "type": "text",
      "required": true
    },
    {
      "name": "issuer",
      "label": "Issuer",
      "type": "text",
      "required": true
    },
    {
      "name": "deadline",
      "label": "Exam or renewal date",
      "type": "date",
      "required": true
    },
    {
      "name": "cost",
      "label": "Exam fee (INR)",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 10000000,
      "step": 0.01
    },
    {
      "name": "link",
      "label": "Credential link",
      "type": "url",
      "required": false
    },
    {
      "name": "notes",
      "label": "Preparation notes",
      "type": "textarea",
      "required": false
    },
    {
      "name": "status",
      "label": "Status",
      "options": [
        "Planned",
        "Registered",
        "Earned",
        "Expired"
      ],
      "initial": "Planned",
      "required": true
    }
  ],
  compare: (a, b) => a.deadline.localeCompare(b.deadline) || a.name.localeCompare(b.name),
};

export function filter(record, selection) {
  return selection === 'All' || record.status === selection;
}
