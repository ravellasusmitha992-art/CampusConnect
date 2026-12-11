import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { exportCsv, makeId, storageKey, useWorkspaceRecords } from './storage.js';
import './workspace.css';

function initialValues(fields) {
  return Object.fromEntries(fields.map(field => [field.name, typeof field.initial === 'function' ? field.initial() : field.initial ?? '']));
}

function Field({ field, value, onChange }) {
  const id = `workspace-${field.name}`;
  const props = { id, name: field.name, value: value ?? '', required: field.required, onChange: event => onChange(event.target.value) };
  return <label className="ws-field" htmlFor={id}>
    <span>{field.label}{field.required ? ' *' : ''}</span>
    {field.options ? <select {...props}>
      {field.options.map(option => <option key={option} value={option}>{option}</option>)}
    </select> : field.type === 'textarea' ? <textarea {...props} rows={3} maxLength={field.maxLength ?? 1000} /> :
      <input {...props} type={field.type ?? 'text'} min={field.min} max={field.max} step={field.step} maxLength={field.maxLength ?? 200} />}
    {field.help && <small>{field.help}</small>}
  </label>;
}

function RecordValue({ field, value }) {
  if (field.type === 'url' && value) {
    try {
      const url = new URL(value);
      if (['https:', 'http:'].includes(url.protocol)) return <a href={url.href} target="_blank" rel="noopener noreferrer">Open link</a>;
    } catch { /* Show invalid legacy data as text. */ }
  }
  return <>{field.format ? field.format(value) : String(value ?? '') || '—'}</>;
}

function WorkspaceBody({ config, validate, summarize, actions, filter, Report, accountKey }) {
  const { records, error, change } = useWorkspaceRecords(accountKey);
  const [draft, setDraft] = useState(() => initialValues(config.fields));
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState('');
  const [selection, setSelection] = useState('All');
  const [order, setOrder] = useState('default');
  const [notice, setNotice] = useState('');
  const [formError, setFormError] = useState('');
  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    const result = records.filter(record => (!term || config.fields.some(field => String(record[field.name] ?? '').toLowerCase().includes(term))) && filter(record, selection));
    if (order === 'title') result.sort((a,b) => String(a[config.titleField]).localeCompare(String(b[config.titleField])));
    else if (order === 'recent') result.sort((a,b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
    else result.sort(config.compare);
    return result;
  }, [records, query, selection, order, config, filter]);
  const metrics = summarize(records);
  function reset() {
    setDraft(initialValues(config.fields));
    setEditing(null);
    setFormError('');
  }
  function save(event) {
    event.preventDefault();
    const cleaned = Object.fromEntries(config.fields.map(field => [field.name, String(draft[field.name] ?? '').trim()]));
    const problem = validate(cleaned, records, editing);
    if (problem) { setFormError(problem); return; }
    const now = new Date().toISOString();
    if (change(current => {
      if (editing && !current.some(record => record.id === editing)) throw new Error('Record removed');
      const nextProblem = validate(cleaned, current, editing);
      if (nextProblem) throw new Error(nextProblem);
      return editing ? current.map(record => record.id === editing ? { ...record, ...cleaned, updatedAt: now } : record) : [...current, { ...cleaned, id: makeId(), createdAt: now, updatedAt: now }];
    })) {
      setNotice(editing ? 'Changes saved.' : 'Record added.');
      reset();
    }
  }
  function edit(record) {
    setEditing(record.id);
    setDraft(Object.fromEntries(config.fields.map(field => [field.name, record[field.name] ?? ''])));
    setFormError('');
    setNotice('Editing selected record.');
    document.getElementById('ws-editor')?.scrollIntoView({ block: 'nearest' });
  }
  function remove(record) {
    if (!window.confirm(`Delete ${record[config.titleField]}?`)) return;
    if (change(current => current.filter(item => item.id !== record.id))) {
      if (editing === record.id) reset();
      setNotice('Record deleted.');
    }
  }
  function apply(record, action) {
    if (change(current => current.map(item => {
      if (item.id !== record.id) return item;
      const updated = { ...item, ...action.update(item), updatedAt: new Date().toISOString() };
      const problem = validate(updated, current, item.id);
      if (problem) throw new Error(problem);
      return updated;
    }))) {
      if (editing === record.id) reset();
      setNotice(`${action.label}: saved.`);
    }
  }
  return <main className="ws-shell">
    <Link to="/workspace" className="ws-back">← Campus workspace</Link>
    <header className="ws-heading"><div><h1>{config.title}</h1><p>{config.description}</p></div>
      <button className="ws-button" disabled={!visible.length} onClick={() => exportCsv(`${config.key}.csv`, config.fields, visible)}>Export filtered CSV</button>
    </header>
    <p className="ws-muted">Private to this browser profile; not synchronized with the campus server. Do not store sensitive information.</p>
    {error && <p className="ws-error" role="alert">{error}</p>}
    {notice && <p className="ws-notice" role="status">{notice}</p>}
    <section className="ws-metrics" aria-label="Overview">{metrics.map(metric => <article key={metric.label}><small>{metric.label}</small><strong>{metric.value}</strong><span>{metric.detail}</span></article>)}</section>
    <Report records={records} />
    <div className="ws-layout">
      <section className="ws-panel" id="ws-editor"><h2>{editing ? 'Edit record' : config.addLabel}</h2>
        <form onSubmit={save}>{config.fields.map(field => <Field key={field.name} field={field} value={draft[field.name]} onChange={value => setDraft(previous => ({ ...previous, [field.name]: value }))} />)}
          {formError && <p className="ws-error" role="alert">{formError}</p>}
          <div className="ws-actions"><button className="ws-button ws-primary" type="submit">{editing ? 'Save changes' : 'Add record'}</button><button className="ws-button" type="button" onClick={reset}>{editing ? 'Cancel edit' : 'Clear'}</button></div>
        </form>
      </section>
      <section className="ws-panel"><h2>{config.listLabel}</h2>
        <div className="ws-filters"><label>Search<span className="ws-search-control">
          <input className={config.key === 'events' ? 'ws-search-input-with-clear' : undefined} type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search records" />
          {config.key === 'events' && query && <button className="ws-search-clear" type="button" aria-label="Clear search" onClick={() => setQuery('')}>×</button>}
        </span></label>
        <label>Filter<select value={selection} onChange={event => setSelection(event.target.value)}>{config.filters.map(option => <option key={option}>{option}</option>)}</select></label>
        <label>Sort<select value={order} onChange={event => setOrder(event.target.value)}><option value="default">Recommended</option><option value="title">Name A–Z</option><option value="recent">Recently changed</option></select></label></div>
        <p className="ws-muted">Showing {visible.length} of {records.length} records</p>
        {!visible.length && <p className="ws-empty">{records.length ? 'No matching records. Try another filter.' : 'No records yet. Add one using the form.'}</p>}
        <div className="ws-list">{visible.map(record => <article className="ws-record" key={record.id}>
          <h3>{record[config.titleField]}</h3><dl>{config.fields.filter(field => field.name !== config.titleField).map(field => <div key={field.name}><dt>{field.label}</dt><dd><RecordValue field={field} value={record[field.name]} /></dd></div>)}</dl>
          <div className="ws-actions">{actions(record).map(action => <button type="button" className="ws-button" key={action.label} onClick={() => apply(record, action)}>{action.label}</button>)}<button className="ws-button" onClick={() => edit(record)}>Edit</button><button className="ws-button ws-delete" onClick={() => remove(record)}>Delete</button></div>
        </article>)}</div>
      </section>
    </div>
  </main>;
}

export default function Workspace(props) {
  const { user } = useAuth();
  const key = storageKey(user, props.config.key);
  return <WorkspaceBody key={key} accountKey={key} {...props} />;
}
