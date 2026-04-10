// ─────────────────────────────────────────────────────────────────────────────
// src/index.js  —  Entry point
// React 18 createRoot API mounts the App component into the #root div.
// ─────────────────────────────────────────────────────────────────────────────
import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/global.css';
import App from './components/App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
