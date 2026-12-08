export const config = {
  "key": "portfolio",
  "title": "Portfolio evidence log",
  "description": "Track project evidence, review readiness and publication status.",
  "titleField": "artifact",
  "addLabel": "Add entry",
  "listLabel": "Saved entries",
  "filters": [
    "All",
    "Draft",
    "Reviewed",
    "Published"
  ],
  "fields": [
    {
      "name": "artifact",
      "label": "Artifact title",
      "type": "text",
      "required": true
    },
    {
      "name": "skill",
      "label": "Skill area",
      "type": "text",
      "required": true
    },
    {
      "name": "date",
      "label": "Target review date",
      "type": "date",
      "required": true
    },
    {
      "name": "link",
      "label": "Evidence link",
      "type": "url",
      "required": true
    },
    {
      "name": "quality",
      "label": "Self-review score (1\u20135)",
      "type": "number",
      "required": true,
      "min": 1,
      "max": 5,
      "step": 1
    },
    {
      "name": "kind",
      "label": "Evidence type",
      "options": [
        "Repository",
        "Demo",
        "Design",
        "Report",
        "Presentation"
      ],
      "initial": "Repository",
      "required": true
    },
    {
      "name": "status",
      "label": "Status",
      "options": [
        "Draft",
        "Reviewed",
        "Published"
      ],
      "initial": "Draft",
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
