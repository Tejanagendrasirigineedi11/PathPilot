// src/components/QuizHub.js — Interactive quiz with scoring and explanations
import React, { useState, useEffect } from 'react';
import { QUIZZES } from '../data/quizzes';

export default function QuizHub() {
  const [cat,        setCat]        = useState('python');
  const [answers,    setAnswers]    = useState({});
  const [current,    setCurrent]    = useState(0);
  const [showResult, setShowResult] = useState(false);

  const quiz = QUIZZES[cat];

  // Reset when switching quiz category
  useEffect(() => {
    setAnswers({});
    setCurrent(0);
    setShowResult(false);
  }, [cat]);

  const score = Object.entries(answers).filter(([i, a]) => quiz.questions[+i].answer === a).length;
  const total = quiz.questions.length;

  const selectAnswer = (i) => {
    if (answers[current] !== undefined) return;   // already answered
    setAnswers({ ...answers, [current]: i });
  };

  const reset = () => { setAnswers({}); setCurrent(0); setShowResult(false); };

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">🧠 Quiz & Self-Test Hub</div>
          <div className="section-subtitle">Test your knowledge on each skill gap area</div>
        </div>
      </div>

      {/* Category tabs */}
      <div className="tab-row">
        {Object.entries(QUIZZES).map(([id, q]) => (
          <div key={id} className={`tab ${cat === id ? 'active' : ''}`} onClick={() => setCat(id)}>
            {q.title}
          </div>
        ))}
      </div>

      {/* Role tag */}
      <div style={{ marginBottom: 14 }}>
        <span className="badge badge-purple">🎯 Relevant for: {quiz.roleTag}</span>
      </div>

      {/* Quiz body */}
      {!showResult ? (
        <div className="card">
          {/* Progress */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span className="badge badge-blue">Question {current + 1} of {total}</span>
            <span style={{ fontSize: '.78rem', color: '#64748b' }}>{Object.keys(answers).length} answered</span>
          </div>
          <div className="progress-bar" style={{ marginBottom: 18 }}>
            <div className="progress-fill" style={{ width: `${((current + 1) / total) * 100}%`, background: '#1d4ed8' }} />
          </div>

          {/* Question */}
          <div style={{ fontSize: '1rem', fontWeight: 700, color: '#1e3a8a', marginBottom: 18, lineHeight: 1.5 }}>
            {quiz.questions[current].q}
          </div>

          {/* Options */}
          {quiz.questions[current].options.map((opt, i) => {
            const answered = answers[current] !== undefined;
            const selected = answers[current] === i;
            const correct  = quiz.questions[current].answer === i;
            let cls = 'quiz-option';
            if (answered && correct)         cls += ' correct';
            else if (answered && selected)   cls += ' wrong';
            else if (selected)               cls += ' selected';
            return (
              <div key={i} className={cls} onClick={() => selectAnswer(i)}>
                <strong>{String.fromCharCode(65 + i)}.</strong> {opt}
              </div>
            );
          })}

          {/* Explanation */}
          {answers[current] !== undefined && (
            <div className="explanation-box">
              💡 <strong>Explanation:</strong> {quiz.questions[current].explanation}
            </div>
          )}

          {/* Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18 }}>
            <button className="btn btn-outline btn-sm" onClick={() => setCurrent(Math.max(0, current - 1))} disabled={current === 0}>
              ← Prev
            </button>
            {current < total - 1 ? (
              <button className="btn btn-primary btn-sm" onClick={() => setCurrent(current + 1)} disabled={answers[current] === undefined}>
                Next →
              </button>
            ) : (
              <button className="btn btn-green btn-sm" onClick={() => setShowResult(true)} disabled={Object.keys(answers).length < total}>
                Submit Quiz ✓
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Results */
        <div className="card" style={{ textAlign: 'center', padding: '32px 20px' }}>
          <div style={{ fontSize: '3rem', marginBottom: 10 }}>
            {score === total ? '🏆' : score >= total / 2 ? '👍' : '📖'}
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: score >= 3 ? '#16a34a' : '#f59e0b' }}>
            {score}/{total}
          </div>
          <div style={{ color: '#64748b', fontSize: '.9rem', margin: '8px 0 4px' }}>{quiz.title}</div>
          <div style={{ fontSize: '1rem', fontWeight: 600, color: '#1e3a8a', marginBottom: 20 }}>
            {score === total
              ? 'Perfect score! You\'re solid on this topic.'
              : score >= total / 2
              ? 'Good understanding — review the explanations for any misses.'
              : 'Keep studying — this is a key gap area. Use the Resources library.'}
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            <button className="btn btn-outline" onClick={reset}>Try Again</button>
            <button className="btn btn-primary" onClick={() => {
              const next = Object.keys(QUIZZES);
              const idx  = next.indexOf(cat);
              setCat(next[(idx + 1) % next.length]);
            }}>Next Quiz →</button>
          </div>
        </div>
      )}
    </div>
  );
}
