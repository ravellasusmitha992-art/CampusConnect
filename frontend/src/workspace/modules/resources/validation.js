export function canonicalUrl(value) {
  try {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return null;
    url.hash = '';
    return url.href;
  } catch { return null; }
}
export function validate(record, records, editing) {
  if (!record.title || !record.subject) return 'Enter a title and subject.';
  const normalized = canonicalUrl(record.url);
  if (!normalized) return 'Enter a valid HTTP or HTTPS link without credentials.';
  if (records.some(item => item.id !== editing && canonicalUrl(item.url) === normalized)) return 'This link is already in your library.';
  return '';
}
