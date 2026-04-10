// src/components/SkillsMatrix.js — Skills, Tools & Technologies matrix per role
import React from 'react';
import { ROLES } from '../data/roles';
import { SKILLS_MATRIX } from '../data/skillsMatrix';

// Calculate student's current level for a skill (0–100)
function studentLevel(skill, userSkills) {
  const lower = userSkills.map((s) => s.toLowerCase());
  const match = lower.some((s) => s.includes(skill.toLowerCase()) || skill.toLowerCase().includes(s));
  return match ? 75 : 10;   // rough: has it = 75%, doesn't have it = 10%
}

export default function SkillsMatrix({ user, selectedRole, setSelectedRole }) {
  const data   = SKILLS_MATRIX[selectedRole];
  const role   = ROLES.find((r) => r.id === selectedRole);

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">📊 Skills, Tools & Technologies Matrix</div>
          <div className="section-subtitle">Exactly what you need to learn — your level vs what's required</div>
        </div>
      </div>

      <div className="tab-row">
        {ROLES.map((r) => (
          <div key={r.id} className={`tab ${selectedRole === r.id ? 'active' : ''}`} onClick={() => setSelectedRole(r.id)}>
            {r.icon} {r.title}
          </div>
        ))}
      </div>

      <div className="grid-2">
        {/* Skill level bars */}
        <div className="card">
          <div className="card-title">📈 Technical Skill Levels</div>
          <div style={{ fontSize: '.75rem', color: '#94a3b8', marginBottom: 12 }}>
            🟢 green bar = your level &nbsp;|&nbsp; thin blue line = required level
          </div>
          {data.technical.map((s) => {
            const yours = studentLevel(s.skill, user.skills);
            const gap   = yours < s.required;
            return (
              <div key={s.skill} className="skill-bar-wrap">
                <div className="skill-bar-label">
                  <span style={{ fontWeight: gap ? 600 : 500, color: gap ? '#dc2626' : '#374151' }}>
                    {gap ? '⚠️ ' : '✅ '}{s.skill}
                  </span>
                  <span style={{ color: '#64748b', fontSize: '.72rem' }}>
                    You: ~{yours}% / Need: {s.required}%
                  </span>
                </div>
                {/* Your level */}
                <div className="progress-bar" style={{ height: 7 }}>
                  <div className="progress-fill" style={{ width: `${yours}%`, background: gap ? '#ef4444' : '#16a34a', opacity: .85 }} />
                </div>
                {/* Required level indicator */}
                <div style={{ height: 2, background: '#e2e8f0', borderRadius: 2, marginTop: 2, position: 'relative' }}>
                  <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${s.required}%`, background: '#1d4ed8', opacity: .4 }} />
                </div>
              </div>
            );
          })}
        </div>

        <div>
          {/* Tools */}
          <div className="card">
            <div className="card-title">🛠️ Tools You Need</div>
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: '.78rem', fontWeight: 600, color: '#16a34a', marginBottom: 6 }}>✅ You have (or partially have):</div>
              <div>
                {data.tools.filter((t) => !data.missingForMost.includes(t)).map((t) => (
                  <span key={t} className="tag tag-green">{t}</span>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '.78rem', fontWeight: 600, color: '#dc2626', marginBottom: 6 }}>❌ Most students are missing:</div>
              <div>{data.missingForMost.map((t) => <span key={t} className="tag tag-red">{t}</span>)}</div>
            </div>
          </div>

          {/* Projects */}
          <div className="card">
            <div className="card-title">🔨 Projects Interviewers Expect</div>
            {data.projects.map((p, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '6px 0', borderBottom: i < data.projects.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                <span style={{ color: '#1d4ed8', fontWeight: 700, fontSize: '.8rem', flexShrink: 0 }}>#{i + 1}</span>
                <span style={{ fontSize: '.83rem', color: '#374151' }}>{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
