// src/components/ResumeMatch.js — Resume + JD keyword match analyzer
import React, { useState } from 'react';

// JD keyword bank per role — maps common JD terms to readable labels
const JD_KEYWORDS = [
  { kw: 'python',         label: 'Python' },
  { kw: 'langchain',      label: 'LangChain' },
  { kw: 'llamaindex',     label: 'LlamaIndex' },
  { kw: 'rag',            label: 'RAG Pipeline' },
  { kw: 'pinecone',       label: 'Pinecone' },
  { kw: 'chroma',         label: 'Chroma' },
  { kw: 'faiss',          label: 'FAISS' },
  { kw: 'openai',         label: 'OpenAI API' },
  { kw: 'groq',           label: 'Groq API' },
  { kw: 'anthropic',      label: 'Anthropic API' },
  { kw: 'ragas',          label: 'RAGAS Evaluation' },
  { kw: 'prompt',         label: 'Prompt Engineering' },
  { kw: 'fastapi',        label: 'FastAPI' },
  { kw: 'flask',          label: 'Flask' },
  { kw: 'docker',         label: 'Docker' },
  { kw: 'kubernetes',     label: 'Kubernetes' },
  { kw: 'lora',           label: 'LoRA Fine-tuning' },
  { kw: 'peft',           label: 'PEFT' },
  { kw: 'guardrail',      label: 'Guardrails' },
  { kw: 'streaming',      label: 'Streaming' },
  { kw: 'transformer',    label: 'Transformers' },
  { kw: 'langgraph',      label: 'LangGraph' },
  { kw: 'pytorch',        label: 'PyTorch' },
  { kw: 'tensorflow',     label: 'TensorFlow' },
  { kw: 'mlflow',         label: 'MLflow' },
  { kw: 'terraform',      label: 'Terraform' },
  { kw: 'react',          label: 'React' },
  { kw: 'typescript',     label: 'TypeScript' },
  { kw: 'nodejs',         label: 'Node.js' },
  { kw: 'node.js',        label: 'Node.js' },
  { kw: 'mongodb',        label: 'MongoDB' },
  { kw: 'postgresql',     label: 'PostgreSQL' },
  { kw: 'redis',          label: 'Redis' },
  { kw: 'aws',            label: 'AWS' },
  { kw: 'gcp',            label: 'GCP' },
  { kw: 'azure',          label: 'Azure' },
  { kw: 'github actions', label: 'GitHub Actions' },
  { kw: 'ci/cd',          label: 'CI/CD' },
  { kw: 'jest',           label: 'Jest Testing' },
  { kw: 'pytest',         label: 'Pytest' },
  { kw: 'graphql',        label: 'GraphQL' },
  { kw: 'kafka',          label: 'Kafka' },
  { kw: 'scikit',         label: 'scikit-learn' },
  { kw: 'xgboost',        label: 'XGBoost' },
  { kw: 'hugging',        label: 'HuggingFace' },
  { kw: 'agent',          label: 'AI Agents' },
  { kw: 'vector',         label: 'Vector DB' },
  { kw: 'embedding',      label: 'Embeddings' },
];

function analyze(resume, jd) {
  const rLow = resume.toLowerCase();
  const jLow = jd.toLowerCase();

  const matched = [];
  const missing = [];

  // Deduplicate labels
  const seen = new Set();
  JD_KEYWORDS.forEach(({ kw, label }) => {
    if (seen.has(label)) return;
    const inJD = jLow.includes(kw);
    if (!inJD) return;
    seen.add(label);
    const inResume = rLow.includes(kw) || rLow.includes(label.toLowerCase());
    inResume ? matched.push(label) : missing.push(label);
  });

  const score = matched.length + missing.length > 0
    ? Math.round((matched.length / (matched.length + missing.length)) * 100)
    : 0;

  // Detect weak resume sections
  const weak = [];
  if (!rLow.includes('project')) weak.push('No "Projects" section detected — add project names and tech used.');
  if (!rLow.includes('github') && !rLow.includes('github.com')) weak.push('No GitHub link found — add your profile URL.');
  if ((resume.match(/\d+/g) || []).length < 3) weak.push('Very few numbers/metrics — quantify your impact (e.g., "reduced latency by 40%").');
  if (resume.split('\n').length < 10) weak.push('Resume appears very short — add more detail to projects and experience.');

  const nextActions = missing.slice(0, 5);

  return { score, matched, missing, weak, nextActions };
}

export default function ResumeMatch() {
  const [resume, setResume] = useState('');
  const [jd,     setJd]     = useState('');
  const [result, setResult] = useState(null);

  const scoreColor = result
    ? result.score >= 80 ? '#16a34a' : result.score >= 60 ? '#f59e0b' : '#dc2626'
    : '#1d4ed8';

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">📄 Resume + JD Match Analyzer</div>
          <div className="section-subtitle">Paste your resume and any job description — get your readiness score instantly</div>
        </div>
      </div>

      <div className="grid-2">
        <div>
          <label className="label">📋 Your Resume (paste full text)</label>
          <textarea className="input" style={{ minHeight: 220 }} value={resume} onChange={(e) => setResume(e.target.value)} placeholder="Paste your resume text here — education, skills, projects, experience..." />
        </div>
        <div>
          <label className="label">💼 Job Description (paste full text)</label>
          <textarea className="input" style={{ minHeight: 220 }} value={jd} onChange={(e) => setJd(e.target.value)} placeholder="Paste the JD from LinkedIn, Glassdoor, Indeed, etc." />
        </div>
      </div>

      <div style={{ textAlign: 'center', margin: '16px 0' }}>
        <button className="btn btn-primary" onClick={() => setResult(analyze(resume, jd))} disabled={!resume.trim() || !jd.trim()}>
          🔍 Analyze Match
        </button>
      </div>

      {result && (
        <div>
          {/* Score */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
              <div className="match-ring" style={{ borderColor: scoreColor, color: scoreColor }}>
                {result.score}%
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1e3a8a' }}>
                  You are <span style={{ color: scoreColor }}>{result.score}% ready</span> for this role
                </div>
                <div style={{ fontSize: '.85rem', color: '#64748b', margin: '6px 0' }}>
                  {result.score >= 80
                    ? '🎉 Great match! Just polish the remaining gaps.'
                    : result.score >= 60
                    ? '👍 Good foundation — close these gaps to be competitive.'
                    : '📖 Significant gaps — use the Roadmap to close them step by step.'}
                </div>
                {result.nextActions.length > 0 && (
                  <div style={{ fontSize: '.82rem', color: '#7c3aed', fontWeight: 600 }}>
                    💡 To reach 85%+: add {result.nextActions.join(', ')} to your profile.
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid-2">
            <div className="card">
              <div className="card-title" style={{ color: '#16a34a' }}>✅ Matched Skills ({result.matched.length})</div>
              {result.matched.length > 0
                ? <div>{result.matched.map((s) => <span key={s} className="tag tag-green">{s}</span>)}</div>
                : <p style={{ fontSize: '.85rem', color: '#94a3b8' }}>No keyword matches found — check your resume text.</p>
              }
            </div>
            <div className="card">
              <div className="card-title" style={{ color: '#dc2626' }}>❌ Missing Skills ({result.missing.length})</div>
              {result.missing.length > 0
                ? <div>{result.missing.map((s) => <span key={s} className="tag tag-red">{s}</span>)}</div>
                : <p style={{ fontSize: '.85rem', color: '#16a34a' }}>No missing skills — excellent match!</p>
              }
            </div>
          </div>

          {result.weak.length > 0 && (
            <div className="card">
              <div className="card-title" style={{ color: '#f59e0b' }}>⚠️ Suggestions to Improve Your Resume</div>
              {result.weak.map((w, i) => (
                <div key={i} className="gap-row">
                  <span style={{ fontSize: '1rem' }}>⚠️</span>
                  <span style={{ fontSize: '.85rem', color: '#374151' }}>{w}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
