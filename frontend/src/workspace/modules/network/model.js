export const config = {
  "key": "network",
  "title": "Professional networking",
  "description": "Maintain a personal contact follow-up schedule and outreach history.",
  "titleField": "contact",
  "addLabel": "Add entry",
  "listLabel": "Saved entries",
  "filters": [
    "All",
    "Pending",
    "Contacted",
    "Archived"
  ],
  "fields": [
    {
      "name": "contact",
      "label": "Contact label",
      "type": "text",
      "required": true
    },
    {
      "name": "organization",
      "label": "Organization",
      "type": "text",
      "required": true
    },
    {
      "name": "last",
      "label": "Last contacted",
      "type": "date",
      "required": true
    },
    {
      "name": "followup",
      "label": "Follow-up date",
      "type": "date",
      "required": true
    },
    {
      "name": "channel",
      "label": "Channel",
      "options": [
        "Email",
        "LinkedIn",
        "In person",
        "Other"
      ],
      "initial": "Email",
      "required": true
    },
    {
      "name": "status",
      "label": "Status",
      "options": [
        "Pending",
        "Contacted",
        "Archived"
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
  compare: (a,b) => String(a[config.titleField]).localeCompare(String(b[config.titleField])),
};

export function filter(record, selection) {
  return selection === "All" || record.status === selection;
}
