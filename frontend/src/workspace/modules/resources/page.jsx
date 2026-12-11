import React from 'react';
import Workspace from '../../Workspace.jsx';
import { config, filter } from './model.js';
import { validate } from './validation.js';
import { summarize } from './analytics.js';
import { actions } from './actions.js';
import Report from './Report.jsx';

export const info = config;

export default function Page() {
  return <Workspace config={config} validate={validate} summarize={summarize} actions={actions} filter={filter} Report={Report} />;
}
