// ─────────────────────────────────────────────────────────────────────────────
// src/data/roadmaps.js
//
// WHAT THIS FILE DOES:
//   Contains the 8-week roadmap milestones for each career role.
//   Each milestone has a week label, title, topics to study, and a project
//   to build.  Status is "pending" by default — the Roadmap component
//   manages checked-off progress in React state.
//
// HOW TO CUSTOMIZE:
//   - Add or edit milestones per role below.
//   - Keep 6–10 milestones per role for best UX.
// ─────────────────────────────────────────────────────────────────────────────

export const ROADMAPS = {

  aiml: [
    { week: 'Week 1–2',  title: 'Python & Data Foundations',       topics: ['NumPy arrays', 'Pandas DataFrames', 'EDA patterns', 'Data cleaning'],              project: 'EDA notebook on a Kaggle dataset' },
    { week: 'Week 3–4',  title: 'Machine Learning with sklearn',   topics: ['Pipelines', 'Cross-validation', 'GridSearchCV', 'Model serialization'],            project: 'Customer churn prediction API with FastAPI' },
    { week: 'Week 5–6',  title: 'Model Evaluation & Statistics',   topics: ['AUC-ROC', 'Precision-Recall', 'SMOTE', 'SHAP explainability'],                     project: 'Add full evaluation metrics to your ML project' },
    { week: 'Week 7–8',  title: 'MLflow Experiment Tracking',      topics: ['Log params/metrics', 'Model registry', 'Compare runs', 'Deploy tracked model'],    project: 'Track all experiments with MLflow dashboard' },
    { week: 'Week 9–10', title: 'PyTorch Foundations',             topics: ['Tensors', 'Autograd', 'Custom Dataset', 'MLP training loop'],                      project: 'MNIST classifier from scratch using PyTorch' },
    { week: 'Week 11–12', title: 'NLP with Transformers',          topics: ['HuggingFace Hub', 'Fine-tune BERT', 'Text classification', 'Tokenizers'],          project: 'Sentiment classifier on your own dataset' },
    { week: 'Week 13–14', title: 'Feature Engineering Advanced',   topics: ['Target encoding', 'RFE feature selection', 'PCA', 'UMAP'],                         project: 'Kaggle competition submission (top 40%)' },
    { week: 'Week 15+',  title: 'Interview Prep & Portfolio',      topics: ['DSA for ML interviews', 'System design: ML pipeline', 'Mock interviews'],          project: 'Clean GitHub portfolio — 3 polished ML projects' },
  ],

  genai: [
    { week: 'Week 1–2',  title: 'LangChain Foundations',           topics: ['Chains', 'Prompt templates', 'Document loaders', 'Memory'],                        project: 'Rebuild your RAG chatbot using LangChain' },
    { week: 'Week 3–4',  title: 'Vector Databases',                topics: ['Pinecone setup', 'Chroma local', 'Weaviate', 'Similarity search tuning'],          project: 'Swap FAISS for Pinecone in your RAG project' },
    { week: 'Week 5–6',  title: 'Advanced RAG Patterns',           topics: ['Hybrid search', 'Parent-child chunking', 'Metadata filtering', 'Re-ranking'],      project: 'Production RAG system with eval metrics' },
    { week: 'Week 7–8',  title: 'LLM Evaluation (RAGAS)',          topics: ['Faithfulness', 'Answer relevance', 'Context precision', 'DeepEval framework'],     project: 'Add evaluation dashboard to your LLM platform' },
    { week: 'Week 9–10', title: 'Prompt Engineering Mastery',      topics: ['Few-shot', 'Chain-of-thought', 'ReAct', 'Structured output'],                      project: 'Prompt engineering portfolio with benchmarks' },
    { week: 'Week 11–12', title: 'LLM APIs & Streaming',           topics: ['OpenAI function calling', 'Anthropic tool use', 'Streaming tokens', 'Cost optimization'], project: 'Add streaming to your chatbot' },
    { week: 'Week 13–14', title: 'Fine-tuning & PEFT',             topics: ['QLoRA', 'Dataset preparation', 'Axolotl', 'Inference (GGUF, vLLM)'],               project: 'Domain-specific fine-tune and benchmark it' },
    { week: 'Week 15+',  title: 'Guardrails & Production',         topics: ['NeMo Guardrails', 'Hallucination detection', 'Output validation'],                 project: 'Production-ready GenAI system on cloud' },
  ],

  agentic: [
    { week: 'Week 1–2',  title: 'LangChain Agent Basics',          topics: ['Agent executor', 'Tool definitions', 'ReAct loop', 'Pydantic tool schemas'],       project: 'Build a basic research agent with 3 tools' },
    { week: 'Week 3–4',  title: 'LangGraph Foundations',           topics: ['State graph', 'Nodes and edges', 'Conditional routing', 'Checkpointing'],          project: 'Rebuild your planner as a LangGraph graph' },
    { week: 'Week 5–6',  title: 'Agent Memory & State',            topics: ['Short-term (in-context)', 'Long-term (Redis)', 'Entity memory', 'Episodic memory'], project: 'Add persistent user memory to your agent' },
    { week: 'Week 7–8',  title: 'Multi-Agent Systems (CrewAI)',    topics: ['Crew setup', 'Agent roles', 'Task delegation', 'Parallel agents'],                 project: 'Build a 3-agent career research crew' },
    { week: 'Week 9–10', title: 'Agent Observability (LangSmith)', topics: ['Trace agent runs', 'Debug tool calls', 'Evaluate outcomes', 'Cost tracking'],      project: 'Add LangSmith tracing to all your agents' },
    { week: 'Week 11–12', title: 'Reflection & Self-Correction',   topics: ['Critique-revise loop', 'Self-RAG', 'Constitutional AI'],                           project: 'Self-correcting career advisor agent' },
    { week: 'Week 13–14', title: 'Human-in-the-Loop',              topics: ['Interrupt patterns', 'Approval gates', 'Feedback integration'],                   project: 'Agent that pauses for human approval on key steps' },
    { week: 'Week 15+',  title: 'Production Agentic Systems',      topics: ['Rate limiting', 'Error recovery', 'Async tools', 'Agent benchmarking'],            project: 'Deploy full agent platform on Railway/Render' },
  ],

  devsecops: [
    { week: 'Week 1–2',  title: 'Docker Deep Dive',                topics: ['Multi-stage builds', 'Image optimization', 'Networking', 'Volumes & secrets'],     project: 'Optimize your project Dockerfiles for production' },
    { week: 'Week 3–4',  title: 'Kubernetes Fundamentals',         topics: ['Pods, Deployments, Services', 'ConfigMaps, Secrets', 'RBAC', 'Helm charts'],       project: 'Deploy your app on local Kubernetes (kind/minikube)' },
    { week: 'Week 5–6',  title: 'Terraform / IaC',                 topics: ['AWS provider', 'ECS/VPC resources', 'State management (S3)', 'Modules'],           project: 'Terraform script for AWS ECS deployment' },
    { week: 'Week 7–8',  title: 'Security Scanning in CI/CD',      topics: ['Trivy container scanning', 'Snyk dependency check', 'SARIF reports', 'GitHub Actions integration'], project: 'Add Trivy + Snyk to your existing CI pipeline' },
    { week: 'Week 9–10', title: 'Secrets Management',              topics: ['AWS Secrets Manager', 'HashiCorp Vault basics', 'Dynamic secrets', 'Secret rotation'], project: 'Migrate all .env secrets to AWS Secrets Manager' },
    { week: 'Week 11–12', title: 'Monitoring (Prometheus + Grafana)', topics: ['Metrics scraping', 'Alert rules', 'Grafana dashboards', 'PagerDuty integration'], project: 'Add Prometheus metrics to your FastAPI services' },
    { week: 'Week 13–14', title: 'SAST & Code Quality',            topics: ['SonarQube setup', 'Semgrep rules', 'OWASP Top 10', 'Code review automation'],      project: 'SonarQube integration in CI for all projects' },
    { week: 'Week 15+',  title: 'Network Security & Compliance',   topics: ['VPC design', 'WAF', 'mTLS with Istio', 'SOC2 basics', 'Audit logging'],            project: 'Fully hardened, security-scanned cloud deployment' },
  ],

  swe: [
    { week: 'Week 1–2',  title: 'TypeScript Fundamentals',         topics: ['Type annotations', 'Interfaces', 'Generics', 'React + TypeScript', 'Node + TypeScript'], project: 'Migrate one project component to TypeScript' },
    { week: 'Week 3–4',  title: 'Testing Suite',                   topics: ['Jest for React', 'Pytest for FastAPI', 'React Testing Library', 'E2E with Cypress'], project: 'Add 80%+ test coverage to your main project' },
    { week: 'Week 5–6',  title: 'System Design Fundamentals',      topics: ['Load balancing', 'Caching (Redis)', 'CDN', 'Database sharding', 'CAP theorem'],    project: 'Write architecture design doc for PathPilot' },
    { week: 'Week 7–8',  title: 'Message Queues (Kafka/RabbitMQ)', topics: ['Producer/Consumer', 'Topic partitions', 'Dead letter queues', 'Event-driven patterns'], project: 'Add async job queue to your RAG pipeline' },
    { week: 'Week 9–10', title: 'Advanced React Patterns',         topics: ['Custom hooks', 'Code splitting', 'React Query', 'Suspense'],                       project: 'Refactor your React app with React Query + hooks' },
    { week: 'Week 11–12', title: 'Database Optimization',          topics: ['MongoDB indexing', 'Query explain plans', 'Aggregation pipelines', 'PostgreSQL joins'], project: 'Optimize all DB queries — measure before/after' },
    { week: 'Week 13–14', title: 'GraphQL',                        topics: ['Schema design', 'Resolvers', 'Apollo Client', 'Subscriptions'],                   project: 'Build GraphQL API for your main project' },
    { week: 'Week 15+',  title: 'Microservices Architecture',      topics: ['Service discovery', 'API gateway', 'Circuit breaker', 'Event sourcing'],           project: 'Decompose monolith into 3 microservices' },
  ],
};
