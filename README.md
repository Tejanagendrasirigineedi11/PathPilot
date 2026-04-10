# PathPilot 🧭 — AI Career Journey & Job Readiness Platform

PathPilot is a free, open-source React web app that helps students choose a tech career path, generate a personalized learning roadmap, analyze resume-to-job fit, close skill gaps with curated resources, and prepare with role-specific quizzes.

> Built by [Teja Nagendra Sirigineedi](https://github.com/tejanagendra) — MS CS | AI/ML · GenAI · DevSecOps

---

## ✨ Features

| Module | What it does |
|---|---|
| 🎯 **Career Path Finder** | Recommends best-fit roles based on your interests and skills |
| 🗺️ **Personalized Roadmap** | 8-milestone week-by-week learning plan per role |
| 📊 **Skills Matrix** | Visual breakdown of what you have vs. what each role needs |
| 📋 **Gap Report** | Dynamic skill gap analysis — shows exactly what's missing |
| 📄 **Resume + JD Analyzer** | Paste resume & JD, get fit score + missing keywords |
| 📚 **Resources Library** | 140+ free curated resources across 26 skill categories |
| 🧠 **Quiz Hub** | 40 questions across 10 role-specific quiz categories |
| ✅ **Doc Checklist** | Resume, LinkedIn, GitHub, portfolio readiness tracker |

**Roles covered:** AI/ML Engineer · GenAI Engineer · Agentic AI Engineer · DevSecOps Engineer · Software Engineer

---

## 🚀 Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/tejanagendra/PathPilot.git
cd PathPilot

# 2. Install dependencies
npm install

# 3. Start development server
npm start
# Opens at http://localhost:3000
```

---

## 🗂️ Project Structure

```
PathPilot/
├── public/
│   └── index.html
├── src/
│   ├── components/           # 13 React components (one per module)
│   │   ├── App.js            # Root — user state & page routing
│   │   ├── Onboarding.js     # 3-step profile wizard
│   │   ├── Dashboard.js      # Role readiness cards + fit % calculator
│   │   ├── CareerFinder.js   # Interest → role matching
│   │   ├── Roadmap.js        # Week-by-week milestone tracker
│   │   ├── SkillsMatrix.js   # Skills breakdown by role
│   │   ├── GapReport.js      # Dynamic skill gap analysis
│   │   ├── ResumeMatch.js    # Resume vs JD keyword analyzer
│   │   ├── ResourcesLibrary.js  # 140+ free resources
│   │   ├── QuizHub.js        # Role quizzes with explanations
│   │   ├── DocChecklist.js   # Job application readiness checklist
│   │   ├── Sidebar.js        # Navigation
│   │   └── Topbar.js         # Header
│   ├── data/                 # All app data — edit here to customise
│   │   ├── roles.js          # 5 role definitions + required skills
│   │   ├── roadmaps.js       # 8-milestone roadmaps per role
│   │   ├── skillsMatrix.js   # Skills, tools, projects per role
│   │   ├── resources.js      # 140+ resources across 26 categories
│   │   └── quizzes.js        # 40 questions across 10 categories
│   ├── styles/
│   │   └── global.css        # Design tokens + all component styles
│   └── index.js              # React 18 entry point
├── .gitignore
├── package.json
└── README.md
```

---

## 🌐 Deploy Free on Netlify

```bash
# Build production bundle
npm run build

# Drag the /build folder to netlify.com → live in 30 seconds
# OR use CLI:
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

---

## 🛠️ Customising

All data lives in `src/data/` — no component changes needed:

| File | What to edit |
|---|---|
| `roles.js` | Add a new role, change required skills |
| `roadmaps.js` | Update milestone topics or weeks |
| `resources.js` | Add free resources to any skill category |
| `quizzes.js` | Add questions or new quiz categories |
| `skillsMatrix.js` | Update tools and project suggestions |

---

## 🧰 Tech Stack

- **React 18** — hooks, component architecture, controlled inputs
- **CSS Custom Properties** — design system, responsive layout
- **No backend / No API keys** — fully client-side, works offline

---

## 📄 License

MIT — free to use, modify, and deploy.
