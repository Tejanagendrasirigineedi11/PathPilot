// ─────────────────────────────────────────────────────────────────────────────
// src/data/skillsMatrix.js
//
// WHAT THIS FILE DOES:
//   Defines the complete skill requirements for each role:
//     - technical: array of {skill, required (0–100)} objects
//     - tools: full list of tools needed
//     - projects: project types that interviewers expect to see
//
// The Skills Matrix component calculates each student's current level
// dynamically by comparing their self-reported skills against these targets.
// ─────────────────────────────────────────────────────────────────────────────

export const SKILLS_MATRIX = {

  aiml: {
    technical: [
      { skill: 'Python',              required: 90 },
      { skill: 'NumPy / Pandas',      required: 85 },
      { skill: 'scikit-learn',        required: 80 },
      { skill: 'PyTorch',             required: 85 },
      { skill: 'Statistics & Math',   required: 80 },
      { skill: 'MLflow',              required: 75 },
      { skill: 'XGBoost / LightGBM',  required: 75 },
      { skill: 'SQL',                 required: 70 },
    ],
    tools: ['Python', 'Jupyter', 'Git', 'MLflow', 'Weights & Biases', 'DVC', 'Docker', 'FastAPI'],
    missingForMost: ['MLflow', 'PyTorch', 'XGBoost / LightGBM', 'Weights & Biases'],
    projects: [
      'End-to-end ML pipeline with train/evaluate/serve',
      'Experiment tracking with MLflow',
      'PyTorch custom neural network',
      'Kaggle competition or benchmark submission',
      'NLP classifier with Transformers',
    ],
  },

  genai: {
    technical: [
      { skill: 'Python',              required: 90 },
      { skill: 'RAG Pipeline',        required: 85 },
      { skill: 'LangChain',           required: 90 },
      { skill: 'Vector DB (Pinecone)', required: 85 },
      { skill: 'LLM APIs',            required: 85 },
      { skill: 'LoRA / PEFT',         required: 75 },
      { skill: 'RAGAS Evaluation',    required: 80 },
      { skill: 'Prompt Engineering',  required: 85 },
    ],
    tools: ['Python', 'LangChain', 'Pinecone / Chroma', 'LangSmith', 'RAGAS', 'FastAPI', 'Docker', 'HuggingFace'],
    missingForMost: ['LangChain', 'Pinecone', 'RAGAS', 'LangSmith', 'DeepEval'],
    projects: [
      'Production RAG system with LangChain + Pinecone',
      'LLM evaluation pipeline using RAGAS',
      'Fine-tuned domain model with LoRA',
      'Streaming LLM chat interface',
      'Multi-modal LLM application',
    ],
  },

  agentic: {
    technical: [
      { skill: 'Python',              required: 90 },
      { skill: 'LangGraph',           required: 90 },
      { skill: 'LangChain',           required: 85 },
      { skill: 'CrewAI / AutoGen',    required: 75 },
      { skill: 'Redis (Memory)',       required: 75 },
      { skill: 'LangSmith',           required: 80 },
      { skill: 'Tool Design (Pydantic)', required: 85 },
      { skill: 'FastAPI',             required: 80 },
    ],
    tools: ['Python', 'LangGraph', 'LangSmith', 'CrewAI', 'AutoGen', 'Redis', 'FastAPI', 'Docker'],
    missingForMost: ['LangGraph', 'LangSmith', 'CrewAI', 'AutoGen'],
    projects: [
      'LangGraph multi-step agent workflow',
      'Multi-agent system with CrewAI',
      'Agent with persistent memory (Redis)',
      'Self-correcting agent with reflection loop',
      'Human-in-the-loop approval workflow',
    ],
  },

  devsecops: {
    technical: [
      { skill: 'Docker / Kubernetes',   required: 90 },
      { skill: 'Terraform / IaC',       required: 90 },
      { skill: 'AWS / GCP / Azure',     required: 85 },
      { skill: 'GitHub Actions CI/CD',  required: 85 },
      { skill: 'Security Scanning (Trivy/Snyk)', required: 90 },
      { skill: 'Secrets Management (Vault)', required: 85 },
      { skill: 'Monitoring (Prometheus)', required: 80 },
      { skill: 'RBAC / IAM',            required: 85 },
    ],
    tools: ['Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'AWS CLI', 'Trivy', 'Snyk', 'Vault', 'Prometheus', 'Grafana'],
    missingForMost: ['Terraform', 'Trivy', 'Snyk', 'HashiCorp Vault', 'Prometheus', 'Grafana'],
    projects: [
      'Terraform IaC for cloud infrastructure',
      'Secure CI/CD pipeline with image scanning',
      'Kubernetes cluster with RBAC policies',
      'Secrets management with Vault',
      'Monitoring dashboard with Prometheus + Grafana',
    ],
  },

  swe: {
    technical: [
      { skill: 'React / TypeScript',    required: 85 },
      { skill: 'Node.js / FastAPI',     required: 85 },
      { skill: 'SQL / MongoDB',         required: 80 },
      { skill: 'Testing (Jest/Pytest)', required: 85 },
      { skill: 'Docker',               required: 75 },
      { skill: 'System Design',         required: 80 },
      { skill: 'GraphQL',              required: 70 },
      { skill: 'Message Queues',        required: 70 },
    ],
    tools: ['React', 'TypeScript', 'Node.js / FastAPI', 'PostgreSQL / MongoDB', 'Jest', 'Cypress', 'Docker', 'Git'],
    missingForMost: ['TypeScript', 'Jest / Pytest', 'GraphQL', 'Kafka / RabbitMQ', 'Cypress'],
    projects: [
      'Full-stack app with TypeScript (React + Node)',
      'REST or GraphQL API with full test coverage',
      'System design document for a real product',
      'Real-time feature using WebSockets',
      'Microservices architecture (2+ services)',
    ],
  },
};
