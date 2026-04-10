// ─────────────────────────────────────────────────────────────────────────────
// src/data/roles.js
//
// WHAT THIS FILE DOES:
//   Defines the 5 career role objects used throughout the app.
//   Every module (Career Finder, Roadmap, Gap Report, Skills Matrix) reads from
//   this single source of truth so you only need to update one place.
//
// HOW TO ADD A NEW ROLE:
//   1. Add a new object to the ROLES array below.
//   2. Add matching entries in roadmaps.js, skillsMatrix.js, gapData.js.
// ─────────────────────────────────────────────────────────────────────────────

export const ROLES = [
  {
    id: 'aiml',
    title: 'AI / ML Engineer',
    icon: '🤖',
    description: 'Design, build and deploy machine learning models and AI systems at scale.',
    market: '⬆️ High Demand',
    difficulty: 'Hard',
    timeline: '6–9 months',
    baseFit: 60,              // starting readiness % before skill matching
    color: '#7c3aed',

    // Skills a student in this role MUST have
    requiredSkills: ['Python', 'NumPy', 'Pandas', 'scikit-learn', 'PyTorch',
                     'Statistics', 'MLflow', 'XGBoost', 'SQL', 'Git'],

    // Common skills students already bring that count toward this role
    commonSkills: ['Python', 'SQL', 'NumPy', 'Pandas', 'scikit-learn'],

    // Top gaps most students face
    topGaps: ['PyTorch', 'MLflow', 'XGBoost', 'Hypothesis Testing', 'Computer Vision'],

    // Example job titles under this role
    jobTitles: ['ML Engineer', 'Data Scientist', 'AI Engineer', 'Research Engineer'],
  },
  {
    id: 'genai',
    title: 'GenAI Engineer',
    icon: '🧠',
    description: 'Build production LLM applications — RAG systems, fine-tuning, prompt pipelines.',
    market: '⬆️ Very High Demand',
    difficulty: 'Medium-Hard',
    timeline: '4–6 months',
    baseFit: 55,
    color: '#0891b2',

    requiredSkills: ['Python', 'LangChain', 'RAG Pipeline', 'Vector DB (Pinecone/Chroma)',
                     'LLM APIs', 'Prompt Engineering', 'RAGAS', 'FastAPI', 'Docker'],

    commonSkills: ['Python', 'FastAPI', 'Docker', 'Git'],

    topGaps: ['LangChain', 'LlamaIndex', 'Pinecone/Chroma', 'RAGAS Evaluation', 'Guardrails'],

    jobTitles: ['GenAI Engineer', 'LLM Engineer', 'Prompt Engineer', 'AI Application Developer'],
  },
  {
    id: 'agentic',
    title: 'Agentic AI Engineer',
    icon: '🦾',
    description: 'Build autonomous AI agents with planning, memory, and multi-tool orchestration.',
    market: '⬆️ Fastest Growing',
    difficulty: 'Hard',
    timeline: '5–8 months',
    baseFit: 50,
    color: '#059669',

    requiredSkills: ['Python', 'LangGraph', 'LangChain', 'CrewAI', 'LangSmith',
                     'Redis', 'FastAPI', 'Tool Design (Pydantic)', 'Docker'],

    commonSkills: ['Python', 'FastAPI', 'Docker', 'Redis'],

    topGaps: ['LangGraph', 'CrewAI', 'LangSmith', 'Reflection Loops', 'Human-in-the-Loop'],

    jobTitles: ['Agentic AI Engineer', 'AI Systems Engineer', 'Autonomous Agent Developer'],
  },
  {
    id: 'devsecops',
    title: 'DevSecOps Engineer',
    icon: '🔒',
    description: 'Bridge development, security and operations — secure CI/CD, cloud infra, containers.',
    market: '➡️ Stable Demand',
    difficulty: 'Hard',
    timeline: '6–10 months',
    baseFit: 45,
    color: '#dc2626',

    requiredSkills: ['Docker', 'Kubernetes', 'Terraform', 'AWS/GCP/Azure', 'GitHub Actions',
                     'Trivy', 'Snyk', 'HashiCorp Vault', 'Prometheus', 'Grafana'],

    commonSkills: ['Docker', 'GitHub Actions', 'Linux', 'Bash', 'Git'],

    topGaps: ['Terraform', 'Trivy/Snyk', 'HashiCorp Vault', 'Prometheus/Grafana', 'RBAC/IAM'],

    jobTitles: ['DevSecOps Engineer', 'Platform Engineer', 'Site Reliability Engineer', 'Cloud Engineer'],
  },
  {
    id: 'swe',
    title: 'Software Engineer',
    icon: '💻',
    description: 'Design and build full-stack applications — APIs, databases, frontends, cloud services.',
    market: '⬆️ High Demand',
    difficulty: 'Medium',
    timeline: '3–5 months',
    baseFit: 65,
    color: '#0284c7',

    requiredSkills: ['React', 'TypeScript', 'Node.js / FastAPI', 'SQL / MongoDB',
                     'REST APIs', 'Docker', 'Git', 'Testing (Jest/Pytest)', 'System Design'],

    commonSkills: ['JavaScript', 'React', 'HTML', 'CSS', 'Git', 'SQL'],

    topGaps: ['TypeScript', 'Testing (Jest/Pytest)', 'System Design', 'GraphQL', 'Message Queues'],

    jobTitles: ['Software Engineer', 'Full-Stack Developer', 'Backend Engineer', 'Frontend Engineer'],
  },
];

// Helper: get a role object by its id string
export const getRoleById = (id) => ROLES.find((r) => r.id === id);
