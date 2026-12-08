import { localDate } from '../../storage.js';
export const config = {
  "key": "borrowed",
  "title": "Borrowed items",
  "description": "Keep a personal record of borrowed books and equipment and their return deadlines.",
  "titleField": "item",
  "addLabel": "Add record",
  "listLabel": "Saved records",
  "filters": [
    "All",
    "Borrowed",
    "Returned"
  ],
  "fields": [
    {
      "name": "item",
      "label": "Item name",
      "type": "text",
      "required": true
    },
    {
      "name": "source",
      "label": "Borrowed from",
      "type": "text",
      "required": true
    },
    {
      "name": "date",
      "label": "Return due date",
      "type": "date",
      "initial": localDate,
      "required": true
    },
    {
      "name": "quantity",
      "label": "Quantity",
      "type": "number",
      "min": 0,
      "step": "any",
      "initial": "1",
      "required": true
    },
    {
      "name": "status",
      "label": "Return status",
      "options": [
        "Borrowed",
        "Returned"
      ],
      "initial": "Borrowed",
      "required": true
    },
    {
      "name": "notes",
      "label": "Condition or reference",
      "type": "textarea"
    }
  ],
  compare: (a, b) => a.date.localeCompare(b.date),
};
export function filter(record, selection) {
  return selection === 'All' || record.status === selection;
}
