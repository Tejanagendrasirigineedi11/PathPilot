// src/components/DocChecklist.js — Job application document readiness tracker
import React, { useState } from 'react';

const DOCUMENTS = [
  { id: 'resume',    label: 'Resume',                      desc: 'Updated, ATS-optimized, tailored to your target role',                    icon: '📄' },
  { id: 'linkedin',  label: 'LinkedIn Profile',            desc: 'Complete: headline, about, all projects, skills, 3+ recommendations',     icon: '💼' },
  { id: 'github',    label: 'GitHub Portfolio',            desc: '3+ polished repos with READMEs, live demos, and clean code',              icon: '🐙' },
  { id: 'portfolio', label: 'Portfolio Website',           desc: 'Personal site showcasing projects, blogs, and contact info',              icon: '🌐' },
  { id: 'cover',     label: 'Cover Letter Template',       desc: 'Role-specific template ready to customize for each application',          icon: '✉️' },
  { id: 'certs',     label: 'Certifications',              desc: 'AWS, GCP, Google, Coursera, or role-relevant certs earned or in progress', icon: '🏅' },
  { id: 'projdoc',   label: 'Project Documentation',       desc: 'README, architecture diagrams, and demo videos for all projects',         icon: '📋' },
  { id: 'refletters',label: 'Reference Letters (optional)','desc': 'From professors, mentors, or previous employers',                       icon: '📝' },
];

export default function DocChecklist() {
  const [checked, setChecked] = useState({});

  const toggle = (id) => setChecked({ ...checked, [id]: !checked[id] });
  const done   = Object.values(checked).filter(Boolean).length;
  const pct    = Math.round((done / DOCUMENTS.length) * 100);
  const scoreColor = pct >= 80 ? '#16a34a' : pct >= 50 ? '#f59e0b' : '#dc2626';

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">✅ Document Readiness Checklist</div>
          <div className="section-subtitle">Track every document you need before applying for jobs</div>
        </div>
      </div>

      {/* Ring + progress */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div className="match-ring" style={{ width: 90, height: 90, fontSize: '1.3rem', borderColor: scoreColor, color: scoreColor }}>
            {pct}%
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: '1rem', color: '#1e3a8a' }}>
              {done}/{DOCUMENTS.length} Documents Ready
            </div>
            <div className="progress-bar" style={{ marginTop: 8, height: 10 }}>
              <div className="progress-fill" style={{ width: `${pct}%`, background: scoreColor }} />
            </div>
            <div style={{ fontSize: '.78rem', color: '#94a3b8', marginTop: 6 }}>
              {pct === 100
                ? '🚀 All documents ready — time to apply!'
                : `${DOCUMENTS.length - done} document${DOCUMENTS.length - done !== 1 ? 's' : ''} still needed`}
            </div>
          </div>
        </div>
      </div>

      {/* Checklist items */}
      {DOCUMENTS.map((d) => (
        <div
          key={d.id}
          className={`checklist-item ${checked[d.id] ? 'done' : ''}`}
          onClick={() => toggle(d.id)}
        >
          {/* Checkbox */}
          <div
            className="checklist-check"
            style={{
              border: `2px solid ${checked[d.id] ? '#16a34a' : '#e2e8f0'}`,
              background: checked[d.id] ? '#16a34a' : '#fff',
              color: '#fff',
            }}
          >
            {checked[d.id] ? '✓' : ''}
          </div>

          <div style={{ fontSize: '1.2rem' }}>{d.icon}</div>

          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: '.9rem', color: checked[d.id] ? '#166534' : '#1e3a8a', textDecoration: checked[d.id] ? 'line-through' : 'none' }}>
              {d.label}
            </div>
            <div style={{ fontSize: '.78rem', color: '#64748b' }}>{d.desc}</div>
          </div>

          <span className={`badge ${checked[d.id] ? 'badge-green' : 'badge-gray'}`}>
            {checked[d.id] ? '✅ Done' : '⏳ Pending'}
          </span>
        </div>
      ))}

      {/* Tips */}
      <div className="card" style={{ marginTop: 16, background: '#eff6ff' }}>
        <div className="card-title">💡 Pro Tips</div>
        <div style={{ fontSize: '.83rem', color: '#374151', lineHeight: 1.7 }}>
          <div>• <strong>Resume:</strong> Use ATS-friendly formatting — simple fonts, no tables, save as PDF.</div>
          <div>• <strong>GitHub:</strong> Pin your 3 best projects. Each needs a clear README with screenshots.</div>
          <div>• <strong>LinkedIn:</strong> Add your GitHub link, a project portfolio link, and write custom connection notes.</div>
          <div>• <strong>Cover Letter:</strong> Keep it to 3 paragraphs — why them, why you, one specific achievement.</div>
          <div>• <strong>Certifications:</strong> AWS Cloud Practitioner or Solutions Architect are worth it for cloud roles.</div>
        </div>
      </div>
    </div>
  );
}
