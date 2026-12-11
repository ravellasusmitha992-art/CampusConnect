export const config = {
  "key": "reading",
  "title": "Reading journal",
  "description": "Track books, reading pace and remaining pages.",
  "titleField": "book",
  "addLabel": "Add entry",
  "listLabel": "Saved entries",
  "filters": [
    "All",
    "Planned",
    "Reading",
    "Finished"
  ],
  "fields": [
    {
      "name": "book",
      "label": "Book title",
      "type": "text",
      "required": true
    },
    {
      "name": "author",
      "label": "Author",
      "type": "text",
      "required": true
    },
    {
      "name": "total",
      "label": "Total pages",
      "type": "number",
      "required": true,
      "min": 1,
      "max": 100000,
      "step": 1
    },
    {
      "name": "read",
      "label": "Pages read",
      "type": "number",
      "required": true,
      "min": 0,
      "max": 100000,
      "step": 1
    },
    {
      "name": "deadline",
      "label": "Target finish date",
      "type": "date",
      "required": true
    },
    {
      "name": "status",
      "label": "Status",
      "options": [
        "Planned",
        "Reading",
        "Finished"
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
