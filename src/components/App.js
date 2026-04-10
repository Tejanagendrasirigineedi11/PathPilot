// ─────────────────────────────────────────────────────────────────────────────
// src/components/App.js
//
// WHAT THIS FILE DOES:
//   Root component.  Manages two things:
//     1. user  — the student's profile (set during onboarding)
//     2. active — which page/module is currently shown
//
// REACT CONCEPTS USED HERE:
//   - useState: stores the current page and user profile in memory
//   - Conditional rendering: shows <Onboarding> until user completes setup,
//     then shows the main app layout
//   - Prop drilling: passes `user` and setters down to child components
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState } from 'react';
import Sidebar        from './Sidebar';
import Topbar         from './Topbar';
import Onboarding     from './Onboarding';
import Dashboard      from './Dashboard';
import CareerFinder   from './CareerFinder';
import Roadmap        from './Roadmap';
import SkillsMatrix   from './SkillsMatrix';
import ResumeMatch    from './ResumeMatch';
import GapReport      from './GapReport';
import ResourcesLibrary from './ResourcesLibrary';
import QuizHub        from './QuizHub';
import DocChecklist   from './DocChecklist';

// Page title map — shown in the topbar
const PAGE_TITLES = {
  dashboard : 'Dashboard',
  career    : 'Career Path Finder',
  roadmap   : 'Personalized Roadmap',
  matrix    : 'Skills Matrix',
  match     : 'Resume + JD Analyzer',
  gap       : 'Gap Report',
  resources : 'Resources Library',
  quiz      : 'Quiz Hub',
  docs      : 'Document Checklist',
};

export default function App() {
  // null = onboarding not done yet; object = student profile
  const [user, setUser]               = useState(null);

  // Which sidebar page is active
  const [active, setActive]           = useState('dashboard');

  // Which role is selected in Roadmap / SkillsMatrix / GapReport
  const [selectedRole, setSelectedRole] = useState('swe');

  // Show onboarding wizard until student fills in their profile
  if (!user) {
    return <Onboarding onComplete={(profile) => setUser(profile)} />;
  }

  // Render the active module
  const renderPage = () => {
    switch (active) {
      case 'dashboard': return <Dashboard  user={user} setActive={setActive} />;
      case 'career':    return <CareerFinder user={user} setActive={setActive} setSelectedRole={setSelectedRole} />;
      case 'roadmap':   return <Roadmap    selectedRole={selectedRole} setSelectedRole={setSelectedRole} />;
      case 'matrix':    return <SkillsMatrix user={user} selectedRole={selectedRole} setSelectedRole={setSelectedRole} />;
      case 'match':     return <ResumeMatch />;
      case 'gap':       return <GapReport  user={user} selectedRole={selectedRole} setSelectedRole={setSelectedRole} />;
      case 'resources': return <ResourcesLibrary />;
      case 'quiz':      return <QuizHub />;
      case 'docs':      return <DocChecklist />;
      default:          return <Dashboard user={user} setActive={setActive} />;
    }
  };

  return (
    <div>
      <Sidebar active={active} setActive={setActive} user={user} />
      <div className="main">
        <Topbar title={PAGE_TITLES[active]} user={user} />
        <div className="page-content">
          {renderPage()}
        </div>
      </div>
    </div>
  );
}
