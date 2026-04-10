// ─────────────────────────────────────────────────────────────────────────────
// src/components/Dashboard.js
//
// WHAT THIS FILE DOES:
//   Landing page after onboarding. Shows:
//   - Role readiness scores (calculated dynamically from student's skills)
//   - Best matching role
//   - Student's confirmed skill chips
//   - Quick action buttons to each module
//
// REACT CONCEPTS USED HERE:
//   - Props: receives user object and setActive from App.js
//   - Derived state: calculates fit% by comparing user.skills vs role.requiredSkills
// ─────────────────────────────────────────────────────────────────────────────

import React from 'react';
import { ROLES } from '../data/roles';

// Calculate readiness % for a role given the student's skill list
function calcFit(role, studentSkills) {
  const lower = studentSkills.map((s) => s.toLowerCase());
  const matched = role.requiredSkills.filter((r) =>
    lower.some((s) => s.includes(r.toLowerCase()) || r.toLowerCase().includes(s))
  ).length;
  const base = role.baseFit;
  const bonus = Math.round((matched / role.requiredSkills.length) * 35);
  return Math.min(base + bonus, 99);
}

export default function Dashboard({ user, setActive }) {
  const rolesWithFit = ROLES.map((r) => ({ ...r, fit: calcFit(r, user.skills) }));
  const best = rolesWithFit.reduce((a, b) => (b.fit > a.fit ? b : a));

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">Welcome back, {user.name.split(' ')[0]} 👋</div>
          <div className="section-subtitle">Your career readiness snapshot — personalized from your skills</div>
        </div>
      </div>

      {/* Role readiness cards */}
      <div className="grid-4" style={{ marginBottom: 20 }}>
        {rolesWithFit.map((r) => (
          <div
            key={r.id}
            className="stat-card"
            style={{ cursor: 'pointer', borderTop: `3px solid ${r.color}` }}
            onClick={() => setActive('career')}
          >
            <div style={{ fontSize: '1.4rem', marginBottom: 4 }}>{r.icon}</div>
            <div className="stat-num" style={{ color: r.color, fontSize: '1.4rem' }}>{r.fit}%</div>
            <div className="stat-label">{r.title}</div>
            <div style={{ marginTop: 8 }}>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${r.fit}%`, background: r.color }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        {/* Best match */}
        <div className="card">
          <div className="card-title">🏆 Best Role Match</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div className="match-ring" style={{ borderColor: best.color, color: best.color }}>{best.fit}%</div>
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1e3a8a' }}>{best.icon} {best.title}</div>
              <div style={{ fontSize: '.83rem', color: '#64748b', margin: '6px 0' }}>{best.description}</div>
              <span className="badge badge-blue">{best.market}</span>
              <span className="badge badge-gray" style={{ marginLeft: 6 }}>{best.timeline}</span>
            </div>
          </div>
          <div className="divider" />
          <button className="btn btn-primary btn-sm" onClick={() => setActive('roadmap')}>
            View Your Roadmap →
          </button>
        </div>

        {/* Quick actions */}
        <div className="card">
          <div className="card-title">⚡ Quick Actions</div>
          {[
            { label: '🎯 Find your best career path',     page: 'career' },
            { label: '📄 Analyze your resume vs a JD',    page: 'match' },
            { label: '🔍 See your skill gap report',      page: 'gap' },
            { label: '🧠 Take a quiz on your weak areas', page: 'quiz' },
            { label: '📚 Browse free learning resources', page: 'resources' },
          ].map((a) => (
            <div
              key={a.page}
              className="gap-row"
              style={{ cursor: 'pointer' }}
              onClick={() => setActive(a.page)}
            >
              <span style={{ fontSize: '.88rem', color: '#1e293b', flex: 1 }}>{a.label}</span>
              <span style={{ color: '#94a3b8' }}>→</span>
            </div>
          ))}
        </div>
      </div>

      {/* Skills confirmed */}
      <div className="card">
        <div className="card-title">✅ Your Confirmed Skills ({user.skills.length})</div>
        {user.skills.length > 0
          ? <div>{user.skills.map((s) => <span key={s} className="tag tag-blue">{s}</span>)}</div>
          : <p style={{ fontSize: '.85rem', color: '#94a3b8' }}>No skills added yet. <span style={{ color: '#1d4ed8', cursor: 'pointer' }} onClick={() => window.location.reload()}>Go back to onboarding</span> to add them.</p>
        }
      </div>

      {/* Stats */}
      <div className="grid-3">
        {[
          { label: '🎯 Roles Available',  value: ROLES.length,         sub: 'AI/ML · GenAI · Agentic · DevSecOps · SWE' },
          { label: '✅ Your Skills',       value: user.skills.length,   sub: 'Skills you confirmed during setup' },
          { label: '📈 Best Fit',          value: `${best.fit}%`,       sub: `${best.title}` },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div style={{ fontSize: '.83rem', fontWeight: 600, color: '#64748b', marginBottom: 4 }}>{s.label}</div>
            <div className="stat-num">{s.value}</div>
            <div style={{ fontSize: '.75rem', color: '#94a3b8', marginTop: 4 }}>{s.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
