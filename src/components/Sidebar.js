// src/components/Sidebar.js — Left navigation sidebar
import React from 'react';

const NAV = [
  { id: 'dashboard', label: 'Dashboard',          icon: '🏠' },
  { section: 'Explore' },
  { id: 'career',    label: 'Career Finder',       icon: '🎯' },
  { id: 'roadmap',   label: 'Roadmap',             icon: '🗺️' },
  { id: 'matrix',    label: 'Skills Matrix',       icon: '📊' },
  { section: 'Analyze' },
  { id: 'match',     label: 'Resume + JD Match',   icon: '📄' },
  { id: 'gap',       label: 'Gap Report',          icon: '🔍' },
  { section: 'Practice' },
  { id: 'resources', label: 'Resources Library',   icon: '📚' },
  { id: 'quiz',      label: 'Quiz Hub',            icon: '🧠' },
  { section: 'Track' },
  { id: 'docs',      label: 'Doc Checklist',       icon: '✅' },
];

export default function Sidebar({ active, setActive, user }) {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <h1>🧭 PathPilot</h1>
        <p>AI Career Journey Platform</p>
      </div>

      {NAV.map((item, i) =>
        item.section ? (
          <div key={i} className="sidebar-section">{item.section}</div>
        ) : (
          <div
            key={item.id}
            className={`nav-item ${active === item.id ? 'active' : ''}`}
            onClick={() => setActive(item.id)}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </div>
        )
      )}

      {user && (
        <div className="sidebar-footer">
          <div className="name">👤 {user.name}</div>
          <div className="degree">{user.degree || user.experience}</div>
        </div>
      )}
    </div>
  );
}
