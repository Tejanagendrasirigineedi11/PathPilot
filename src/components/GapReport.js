// src/components/GapReport.js — Dynamic gap report based on student's own skills
import React from 'react';
import { ROLES } from '../data/roles';
import { SKILLS_MATRIX } from '../data/skillsMatrix';

function calcFit(role, userSkills) {
  const lower = userSkills.map((s) => s.toLowerCase());
  const matched = role.requiredSkills.filter((r) =>
    lower.some((s) => s.includes(r.toLowerCase()) || r.toLowerCase().includes(s))
  ).length;
  return Math.min(role.baseFit + Math.round((matched / role.requiredSkills.length) * 35), 99);
}

export default function GapReport({ user, selectedRole, setSelectedRole }) {
  const role     = ROLES.find((r) => r.id === selectedRole);
  const matrix   = SKILLS_MATRIX[selectedRole];
  const readiness = calcFit(role, user.skills);

  // Skills the student has for this role
  const lower = user.skills.map((s) => s.toLowerCase());
  const haveSkills = role.requiredSkills.filter((r) =>
    lower.some((s) => s.includes(r.toLowerCase()) || r.toLowerCase().includes(s))
  );
  // Skills the student is missing
  const missingSkills = role.requiredSkills.filter((r) =>
    !lower.some((s) => s.includes(r.toLowerCase()) || r.toLowerCase().includes(s))
  );

  const toReach85 = missingSkills.slice(0, 5);
  const scoreColor = readiness >= 80 ? '#16a34a' : readiness >= 60 ? '#f59e0b' : '#dc2626';

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">🔍 Career Gap Report</div>
          <div className="section-subtitle">Your personalized gap analysis — based on what you told us you know</div>
        </div>
      </div>

      <div className="tab-row">
        {ROLES.map((r) => (
          <div key={r.id} className={`tab ${selectedRole === r.id ? 'active' : ''}`} onClick={() => setSelectedRole(r.id)}>
            {r.icon} {r.title}
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: 16 }}>
        {/* Readiness ring */}
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '.85rem', fontWeight: 600, color: '#64748b', marginBottom: 8 }}>Your Readiness for {role.title}</div>
          <div className="match-ring" style={{ borderColor: scoreColor, color: scoreColor, margin: '0 auto 14px' }}>{readiness}%</div>
          <div className="progress-bar" style={{ height: 12, marginBottom: 8 }}>
            <div className="progress-fill" style={{ width: `${readiness}%`, background: scoreColor }} />
          </div>
          <div style={{ fontSize: '.78rem', color: '#94a3b8' }}>Based on your {user.skills.length} confirmed skills</div>
        </div>

        {/* To reach 85% */}
        <div className="card">
          <div style={{ fontSize: '.9rem', fontWeight: 700, color: '#7c3aed', marginBottom: 12 }}>
            {readiness >= 85 ? '🎉 You\'re already at 85%+!' : '💡 To reach 85%+ readiness, focus on:'}
          </div>
          {toReach85.length === 0
            ? <div style={{ color: '#16a34a', fontWeight: 600, fontSize: '.9rem' }}>Excellent! Keep building projects to reinforce your skills.</div>
            : toReach85.map((s, i) => (
                <div key={i} className="gap-row">
                  <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#7c3aed22', color: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.72rem', fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
                  <span style={{ fontSize: '.85rem', fontWeight: 500 }}>{s}</span>
                </div>
              ))
          }
        </div>
      </div>

      <div className="grid-3">
        {/* Missing skills */}
        <div className="card">
          <div className="card-title" style={{ color: '#dc2626' }}>⚠️ Missing Skills ({missingSkills.length})</div>
          {missingSkills.length === 0
            ? <p style={{ color: '#16a34a', fontSize: '.85rem' }}>All required skills covered!</p>
            : missingSkills.map((s, i) => (
                <div key={i} className="gap-row">
                  <span className="badge badge-red">Gap</span>
                  <span style={{ fontSize: '.83rem' }}>{s}</span>
                </div>
              ))
          }
        </div>

        {/* Missing tools */}
        <div className="card">
          <div className="card-title" style={{ color: '#f59e0b' }}>🛠️ Missing Tools</div>
          {matrix.missingForMost.map((t, i) => (
            <div key={i} className="gap-row">
              <span className="badge badge-yellow">Tool</span>
              <span style={{ fontSize: '.83rem' }}>{t}</span>
            </div>
          ))}
        </div>

        {/* Missing projects */}
        <div className="card">
          <div className="card-title" style={{ color: '#7c3aed' }}>🔨 Missing Projects</div>
          {matrix.projects.map((p, i) => (
            <div key={i} className="gap-row">
              <span className="badge badge-purple">Build</span>
              <span style={{ fontSize: '.82rem' }}>{p}</span>
            </div>
          ))}
        </div>
      </div>

      {/* What you have */}
      <div className="card">
        <div className="card-title">✅ What You Already Have for {role.title}</div>
        {haveSkills.length > 0
          ? <div>{haveSkills.map((s) => <span key={s} className="tag tag-green">{s}</span>)}</div>
          : <p style={{ fontSize: '.85rem', color: '#94a3b8' }}>No matching skills detected. Start with the <strong>Roadmap</strong> tab to build from scratch.</p>
        }
      </div>
    </div>
  );
}
