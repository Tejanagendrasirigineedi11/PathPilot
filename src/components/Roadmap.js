// src/components/Roadmap.js — Personalized week-by-week learning roadmap
import React, { useState, useEffect } from 'react';
import { ROLES } from '../data/roles';
import { ROADMAPS } from '../data/roadmaps';

export default function Roadmap({ selectedRole, setSelectedRole }) {
  // Track completed milestones as a Set of indices
  const [completed, setCompleted] = useState(new Set());

  // Reset progress when role changes
  useEffect(() => { setCompleted(new Set()); }, [selectedRole]);

  const role     = ROLES.find((r) => r.id === selectedRole) || ROLES[0];
  const milestones = ROADMAPS[selectedRole] || [];
  const doneCount  = completed.size;
  const pct        = Math.round((doneCount / milestones.length) * 100);

  const toggleDone = (i) => {
    const next = new Set(completed);
    next.has(i) ? next.delete(i) : next.add(i);
    setCompleted(next);
  };

  const statusFor = (i) => {
    if (completed.has(i)) return 'done';
    if (i === [...Array(milestones.length).keys()].find((x) => !completed.has(x))) return 'current';
    return 'pending';
  };

  const statusLabel  = { done: '✅ Done', current: '🔵 In Progress', pending: '⏳ Pending' };
  const statusColor  = { done: '#16a34a', current: '#1d4ed8', pending: '#94a3b8' };

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">🗺️ Personalized Roadmap</div>
          <div className="section-subtitle">Click a milestone to mark it complete — track your real progress</div>
        </div>
      </div>

      {/* Role tabs */}
      <div className="tab-row">
        {ROLES.map((r) => (
          <div key={r.id} className={`tab ${selectedRole === r.id ? 'active' : ''}`} onClick={() => setSelectedRole(r.id)}>
            {r.icon} {r.title}
          </div>
        ))}
      </div>

      {/* Role overview card */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div className="match-ring" style={{ width: 80, height: 80, fontSize: '1.2rem', borderColor: role.color, color: role.color }}>{pct}%</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: '1.05rem', color: '#1e3a8a' }}>{role.icon} {role.title} — {role.timeline}</div>
            <div style={{ fontSize: '.82rem', color: '#64748b', margin: '4px 0' }}>{milestones.length} milestones • Click any to mark done</div>
            <div className="progress-bar" style={{ height: 10 }}>
              <div className="progress-fill" style={{ width: `${pct}%`, background: role.color }} />
            </div>
            <div style={{ fontSize: '.75rem', color: '#64748b', marginTop: 4 }}>{doneCount}/{milestones.length} completed</div>
          </div>
        </div>
      </div>

      {/* Milestone list */}
      {milestones.map((m, i) => {
        const status = statusFor(i);
        return (
          <div key={i} className={`roadmap-week ${status}`} onClick={() => toggleDone(i)} style={{ cursor: 'pointer' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: statusColor[status] + '22', color: statusColor[status], display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '.8rem', flexShrink: 0 }}>
                {completed.has(i) ? '✓' : i + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 700, fontSize: '.92rem', color: '#1e3a8a' }}>{m.week}: {m.title}</span>
                  <span style={{ fontSize: '.72rem', padding: '2px 8px', borderRadius: 10, background: statusColor[status] + '22', color: statusColor[status], fontWeight: 600 }}>
                    {statusLabel[status]}
                  </span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 6 }}>
                  {m.topics.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
                <div style={{ fontSize: '.78rem', color: '#1d4ed8', fontWeight: 500 }}>🔨 Project: {m.project}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
