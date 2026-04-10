// src/components/CareerFinder.js — Career path recommendation engine
import React, { useState } from 'react';
import { ROLES } from '../data/roles';

function calcFit(role, skills) {
  const lower = skills.map((s) => s.toLowerCase());
  const matched = role.requiredSkills.filter((r) =>
    lower.some((s) => s.includes(r.toLowerCase()) || r.toLowerCase().includes(s))
  ).length;
  return Math.min(role.baseFit + Math.round((matched / role.requiredSkills.length) * 35), 99);
}

const toggle = (arr, val) => arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];

const INTEREST_OPTIONS = ['AI/ML', 'GenAI / LLMs', 'Agentic AI', 'DevOps/Cloud', 'Security', 'Full-Stack Web', 'Data Science', 'Open Source', 'Research'];

export default function CareerFinder({ user, setActive, setSelectedRole }) {
  const [step, setStep]       = useState(1);
  const [interests, setInterests] = useState([]);
  const [results, setResults] = useState(null);

  const analyze = () => {
    const scored = ROLES.map((r) => {
      let fit = calcFit(r, user.skills);
      // Boost if interests align with role
      if (interests.some((i) => r.title.toLowerCase().includes(i.toLowerCase().split('/')[0]))) fit = Math.min(fit + 6, 99);
      return { ...r, fit };
    }).sort((a, b) => b.fit - a.fit);
    setResults(scored);
    setStep(3);
  };

  if (step === 3 && results) return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">🎯 Your Career Path Matches</div>
          <div className="section-subtitle">Ranked by fit score based on your skills and interests</div>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => { setStep(1); setResults(null); }}>↩ Re-analyze</button>
      </div>

      {results.map((r, i) => (
        <div key={r.id} className="role-result-card" style={{ borderLeftColor: r.color }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
            <div style={{ fontSize: '2rem' }}>{r.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
                <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1e3a8a' }}>#{i + 1} {r.title}</span>
                <span className="badge" style={{ background: r.color + '22', color: r.color }}>{r.fit}% Match</span>
                {i === 0 && <span className="badge badge-green">🏆 Best Fit</span>}
              </div>
              <p style={{ fontSize: '.83rem', color: '#64748b', marginBottom: 10 }}>{r.description}</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                <span className="badge badge-blue">{r.market}</span>
                <span className="badge badge-gray">⏱ {r.timeline}</span>
                <span className="badge badge-yellow">🎯 {r.difficulty}</span>
              </div>

              <div style={{ marginBottom: 8 }}>
                <div style={{ fontSize: '.78rem', fontWeight: 600, color: '#16a34a', marginBottom: 4 }}>✅ Skills you already have for this role:</div>
                <div>
                  {r.requiredSkills.filter((req) => user.skills.some((s) => s.toLowerCase().includes(req.toLowerCase()) || req.toLowerCase().includes(s.toLowerCase()))).length > 0
                    ? r.requiredSkills.filter((req) => user.skills.some((s) => s.toLowerCase().includes(req.toLowerCase()) || req.toLowerCase().includes(s.toLowerCase()))).map((s) => <span key={s} className="tag tag-green">{s}</span>)
                    : <span style={{ fontSize: '.78rem', color: '#94a3b8' }}>None matched yet — start with the roadmap below.</span>
                  }
                </div>
              </div>

              <div style={{ marginBottom: 10 }}>
                <div style={{ fontSize: '.78rem', fontWeight: 600, color: '#dc2626', marginBottom: 4 }}>⚠️ Top gaps to close:</div>
                <div>{r.topGaps.map((s) => <span key={s} className="tag tag-red">{s}</span>)}</div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.78rem', marginBottom: 4 }}>
                  <span style={{ fontWeight: 600 }}>Readiness</span>
                  <span style={{ color: r.color, fontWeight: 700 }}>{r.fit}%</span>
                </div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: `${r.fit}%`, background: r.color }} /></div>
              </div>
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => { setSelectedRole(r.id); setActive('roadmap'); }}>View Roadmap →</button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">🎯 Career Path Finder</div>
          <div className="section-subtitle">Tell us your interests — we'll match you to the best role</div>
        </div>
      </div>

      {step === 1 && (
        <div className="card">
          <div className="card-title">💡 What interests you most?</div>
          <p style={{ fontSize: '.85rem', color: '#64748b', marginBottom: 14 }}>Select all areas you enjoy or want to work in:</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
            {INTEREST_OPTIONS.map((i) => (
              <div key={i} className={`radio-card ${interests.includes(i) ? 'selected' : ''}`} onClick={() => setInterests(toggle(interests, i))}>{i}</div>
            ))}
          </div>
          <div style={{ background: '#eff6ff', borderRadius: 8, padding: 14, marginBottom: 20, fontSize: '.83rem', color: '#1d4ed8' }}>
            📋 <strong>Confirmed skills from your profile: {user.skills.length}</strong> — these will be factored into your match score automatically.
          </div>
          <button className="btn btn-primary" onClick={analyze}>Analyze My Career Fit 🔍</button>
        </div>
      )}
    </div>
  );
}
