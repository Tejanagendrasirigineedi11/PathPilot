// ─────────────────────────────────────────────────────────────────────────────
// src/components/Onboarding.js
//
// WHAT THIS FILE DOES:
//   3-step wizard shown to any new student before they enter the app.
//   Collects: name, degree, experience level, current skills.
//   On completion calls onComplete(profile) which sets user state in App.js.
//
// REACT CONCEPTS USED HERE:
//   - useState for multi-step form state
//   - Array toggle helper for multi-select skills
//   - Controlled inputs (value + onChange)
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState } from 'react';

// All skill options students can select from
const ALL_SKILLS = [
  'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'SQL', 'HTML', 'CSS',
  'React', 'Node.js', 'FastAPI', 'Flask', 'Django', 'Express',
  'MongoDB', 'PostgreSQL', 'Redis', 'MySQL',
  'Docker', 'Kubernetes', 'AWS', 'GCP', 'Azure', 'GitHub Actions',
  'scikit-learn', 'PyTorch', 'TensorFlow', 'Pandas', 'NumPy',
  'RAG / LangChain', 'LLM APIs', 'FAISS', 'Transformers (HuggingFace)',
  'Terraform', 'Linux / Bash', 'Git',
];

// Helper: toggle an item in an array
const toggle = (arr, val) =>
  arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];

export default function Onboarding({ onComplete }) {
  const [step, setStep]   = useState(1);
  const [form, setForm]   = useState({
    name       : '',
    email      : '',
    degree     : '',
    experience : 'Entry Level (0–1 yr)',
    country    : 'USA',
    skills     : [],
  });

  const updateField = (field, value) => setForm({ ...form, [field]: value });

  const finish = () => {
    if (!form.name.trim()) { alert('Please enter your name.'); return; }
    onComplete(form);   // passes profile to App.js
  };

  // Step indicators at the top
  const steps = ['Your Details', 'Your Skills', 'Ready'];
  const stepColors = ['#1d4ed8', '#059669', '#7c3aed'];

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#eff6ff,#f0fdf4)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: '#fff', borderRadius: 16, padding: 40, maxWidth: 560, width: '100%', boxShadow: '0 8px 32px rgba(0,0,0,.1)' }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ fontSize: '2.5rem' }}>🧭</div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#1e3a8a', marginTop: 6 }}>PathPilot</h1>
          <p style={{ color: '#64748b', fontSize: '.88rem', marginTop: 4 }}>AI Career Journey & Job Readiness Platform</p>
        </div>

        {/* Step indicators */}
        <div className="step-row">
          {steps.map((s, i) => (
            <React.Fragment key={i}>
              <div className="step-dot" style={{ background: step > i ? stepColors[i] : step === i + 1 ? stepColors[i] : '#e2e8f0', color: step >= i + 1 ? '#fff' : '#94a3b8' }}>
                {step > i + 1 ? '✓' : i + 1}
              </div>
              <span className="step-label" style={{ color: step === i + 1 ? stepColors[i] : '#94a3b8', fontWeight: step === i + 1 ? 700 : 400 }}>{s}</span>
              {i < steps.length - 1 && <span style={{ color: '#e2e8f0', margin: '0 4px' }}>→</span>}
            </React.Fragment>
          ))}
        </div>

        {/* ── Step 1: Details ── */}
        {step === 1 && (
          <div>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1e3a8a', marginBottom: 20 }}>Tell us about yourself</h2>

            <div style={{ marginBottom: 14 }}>
              <label className="label">Full Name *</label>
              <input className="input" value={form.name} onChange={(e) => updateField('name', e.target.value)} placeholder="e.g. Alex Johnson" />
            </div>

            <div style={{ marginBottom: 14 }}>
              <label className="label">Email (optional)</label>
              <input className="input" type="email" value={form.email} onChange={(e) => updateField('email', e.target.value)} placeholder="your@email.com" />
            </div>

            <div className="grid-2" style={{ marginBottom: 14 }}>
              <div>
                <label className="label">Degree / Qualification</label>
                <input className="input" value={form.degree} onChange={(e) => updateField('degree', e.target.value)} placeholder="e.g. BS Computer Science" />
              </div>
              <div>
                <label className="label">Experience Level</label>
                <select className="select" value={form.experience} onChange={(e) => updateField('experience', e.target.value)}>
                  <option>Student (No experience)</option>
                  <option>Entry Level (0–1 yr)</option>
                  <option>Junior (1–2 yrs)</option>
                  <option>Mid-level (3–5 yrs)</option>
                </select>
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label className="label">Target Country</label>
              <select className="select" value={form.country} onChange={(e) => updateField('country', e.target.value)}>
                {['USA', 'Canada', 'UK', 'Germany', 'India', 'Australia', 'UAE', 'Other'].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => setStep(2)}>
              Next: Add Your Skills →
            </button>
          </div>
        )}

        {/* ── Step 2: Skills ── */}
        {step === 2 && (
          <div>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1e3a8a', marginBottom: 6 }}>Select your current skills</h2>
            <p style={{ fontSize: '.82rem', color: '#64748b', marginBottom: 16 }}>Click everything you already know. This personalizes your roadmap and gap report.</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, maxHeight: 300, overflowY: 'auto', marginBottom: 20, padding: '4px 0' }}>
              {ALL_SKILLS.map((s) => (
                <div
                  key={s}
                  className={`radio-card ${form.skills.includes(s) ? 'selected' : ''}`}
                  onClick={() => updateField('skills', toggle(form.skills, s))}
                >
                  {s}
                </div>
              ))}
            </div>

            <div style={{ fontSize: '.78rem', color: '#64748b', marginBottom: 16 }}>
              {form.skills.length} skills selected
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-outline" onClick={() => setStep(1)}>← Back</button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setStep(3)}>
                Next: Review →
              </button>
            </div>
          </div>
        )}

        {/* ── Step 3: Confirm ── */}
        {step === 3 && (
          <div>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1e3a8a', marginBottom: 16 }}>You're all set, {form.name.split(' ')[0]}! 🎉</h2>

            <div className="card" style={{ marginBottom: 14 }}>
              <div style={{ fontSize: '.82rem', color: '#64748b', marginBottom: 8 }}>Your profile summary:</div>
              <div style={{ display: 'grid', gap: 6 }}>
                <div><strong>Name:</strong> {form.name}</div>
                <div><strong>Degree:</strong> {form.degree || '—'}</div>
                <div><strong>Experience:</strong> {form.experience}</div>
                <div><strong>Country:</strong> {form.country}</div>
                <div><strong>Skills selected:</strong> {form.skills.length}</div>
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: '.82rem', fontWeight: 600, color: '#374151', marginBottom: 6 }}>Your selected skills:</div>
              <div>{form.skills.length > 0 ? form.skills.map((s) => <span key={s} className="tag tag-blue">{s}</span>) : <span style={{ color: '#94a3b8', fontSize: '.82rem' }}>No skills selected — you can add them later.</span>}</div>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-outline" onClick={() => setStep(2)}>← Edit Skills</button>
              <button className="btn btn-green" style={{ flex: 1 }} onClick={finish}>
                Enter PathPilot 🚀
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
