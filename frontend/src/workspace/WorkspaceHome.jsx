import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import './workspace.css';

const modules = Object.values(import.meta.glob('./modules/*/page.jsx', { eager: true }));

export default function WorkspaceHome() {
  return <Routes>
    <Route index element={<main className="ws-shell"><header className="ws-heading"><div><h1>Campus workspace</h1><p>Organize your academic and career activities in one place.</p></div></header>
      <p className="ws-muted">These personal tools save on your current browser. They are not shared campus records.</p>
      <div className="ws-home-grid">{modules.map(({ default: Page, info }) => <Link className="ws-panel" key={info.key} to={info.key}><h2>{info.title}</h2><p>{info.description}</p><strong>Open workspace →</strong></Link>)}</div>
    </main>} />
    {modules.map(({ default: Page, info }) => <Route key={info.key} path={info.key} element={<Page />} />)}
    <Route path="*" element={<main className="ws-shell"><h1>Workspace not found</h1><Link to="/workspace">Return to workspace</Link></main>} />
  </Routes>;
}
