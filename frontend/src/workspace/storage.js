import { useEffect, useState } from 'react';

export function storageKey(user, module) {
  const identity = user?.userId ?? user?.email;
  if (!identity) throw new Error('A signed-in account is required.');
  return `cc.workspace.v1:${encodeURIComponent(identity)}:${module}`;
}

export function useWorkspaceRecords(key) {
  const [snapshot, setSnapshot] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      const records = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(records) || records.some(record => !record || typeof record.id !== 'string')) {
        throw new Error('Unexpected saved data');
      }
      return { records, error: '' };
    } catch {
      return { records: [], error: 'Saved data could not be read. Changes are disabled to protect it.' };
    }
  });
  const [writeError, setWriteError] = useState('');
  useEffect(() => {
    function sync(event) {
      if (event.key !== key && event.key !== null) return;
      try {
        const records = JSON.parse(localStorage.getItem(key) || '[]');
        if (!Array.isArray(records) || records.some(record => !record || typeof record.id !== 'string')) throw new Error();
        setSnapshot({ records, error: '' });
        setWriteError('');
      } catch {
        setSnapshot(previous => ({ ...previous, error: 'Saved data changed and could not be read.' }));
      }
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [key]);
  function change(transform) {
    if (snapshot.error) return false;
    try {
      const current = JSON.parse(localStorage.getItem(key) || '[]');
      if (!Array.isArray(current) || current.some(record => !record || typeof record.id !== 'string')) throw new Error('Invalid saved data');
      const records = transform(current);
      localStorage.setItem(key, JSON.stringify(records));
      setSnapshot({ records, error: '' });
      setWriteError('');
      return true;
    } catch {
      setWriteError('Could not save changes. Check browser storage availability.');
      return false;
    }
  }
  return { records: snapshot.records, error: snapshot.error || writeError, change };
}

export function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function localDate(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

export function exportCsv(filename, fields, records) {
  function cell(value) {
    let text = String(value ?? '');
    if (/^[\s]*[=+@-]/.test(text)) text = "'" + text;
    return '"' + text.replaceAll('"', '""') + '"';
  }
  const lines = [fields.map(field => cell(field.label)).join(',')];
  for (const record of records) lines.push(fields.map(field => cell(record[field.name])).join(','));
  const url = URL.createObjectURL(new Blob(['\uFEFF', lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
