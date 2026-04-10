// src/components/ResourcesLibrary.js — Free curated learning resources
import React, { useState } from 'react';
import { RESOURCES, RESOURCE_CATEGORIES } from '../data/resources';

const TYPE_ICONS = { docs: '📖', youtube: '▶️', guide: '📝', repo: '🐙', course: '🎓', cheatsheet: '📌' };
const DIFF_COLORS = { Beginner: 'badge-green', Intermediate: 'badge-yellow', Advanced: 'badge-red', All: 'badge-blue' };

export default function ResourcesLibrary() {
  const [cat, setCat] = useState('langchain');
  const items = RESOURCES[cat] || [];

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">📚 Free Resources Library</div>
          <div className="section-subtitle">Curated free resources for every skill gap — click to open</div>
        </div>
      </div>

      <div className="tab-row">
        {RESOURCE_CATEGORIES.map((c) => (
          <div key={c.id} className={`tab ${cat === c.id ? 'active' : ''}`} onClick={() => setCat(c.id)}>
            {c.icon} {c.label}
          </div>
        ))}
      </div>

      <div className="grid-3">
        {items.map((r, i) => (
          <div key={i} className="resource-card" onClick={() => window.open(r.url, '_blank')}>
            <div style={{ fontSize: '1.5rem' }}>{TYPE_ICONS[r.type] || '🔗'}</div>
            <div style={{ fontWeight: 700, fontSize: '.9rem', color: '#1e3a8a' }}>{r.title}</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span className={`badge ${DIFF_COLORS[r.difficulty]}`}>{r.difficulty}</span>
              {r.free && <span className="badge badge-green">Free</span>}
              <span className="badge badge-gray">{r.type}</span>
            </div>
            <div style={{ fontSize: '.73rem', color: '#94a3b8', wordBreak: 'break-all', marginTop: 'auto' }}>{r.url}</div>
            <button className="btn btn-outline btn-sm" style={{ width: '100%', marginTop: 8 }}
              onClick={(e) => { e.stopPropagation(); window.open(r.url, '_blank'); }}>
              Open Resource →
            </button>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <div className="card" style={{ textAlign: 'center', color: '#94a3b8', padding: 40 }}>
          No resources for this category yet.
        </div>
      )}
    </div>
  );
}
