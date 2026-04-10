// ─────────────────────────────────────────────────────────────────────────────
// src/data/resources.js  —  Free learning resources for EVERY career gap
// ─────────────────────────────────────────────────────────────────────────────

export const RESOURCE_CATEGORIES = [
  // AI / ML
  { id: 'python',      label: 'Python Foundations',         icon: '🐍', role: 'All' },
  { id: 'pytorch',     label: 'PyTorch & Deep Learning',    icon: '🔥', role: 'AI/ML' },
  { id: 'xgboost',     label: 'XGBoost & Tree Models',      icon: '🌲', role: 'AI/ML' },
  { id: 'mlflow',      label: 'MLflow & Experiment Tracking',icon: '📊', role: 'AI/ML' },
  { id: 'optuna',      label: 'Optuna & Hyperparameter Tuning',icon: '🎛️', role: 'AI/ML' },
  { id: 'statistics',  label: 'Statistics & Math for ML',   icon: '📐', role: 'AI/ML' },
  // GenAI
  { id: 'langchain',   label: 'LangChain',                  icon: '🔗', role: 'GenAI' },
  { id: 'vectordb',    label: 'Vector DBs (Pinecone/Chroma)',icon: '🗄️', role: 'GenAI' },
  { id: 'ragas',       label: 'RAGAS & LLM Evaluation',     icon: '🧪', role: 'GenAI' },
  { id: 'guardrails',  label: 'Guardrails & LLM Safety',    icon: '🛡️', role: 'GenAI' },
  { id: 'prompting',   label: 'Prompt Engineering',         icon: '✍️', role: 'GenAI' },
  // Agentic AI
  { id: 'langgraph',   label: 'LangGraph & Agents',         icon: '🦾', role: 'Agentic' },
  { id: 'crewai',      label: 'CrewAI & Multi-Agent',       icon: '🤝', role: 'Agentic' },
  { id: 'langsmith',   label: 'LangSmith & Observability',  icon: '🔭', role: 'Agentic' },
  // DevSecOps
  { id: 'terraform',   label: 'Terraform & IaC',            icon: '🏗️', role: 'DevSecOps' },
  { id: 'docker',      label: 'Docker & Kubernetes',        icon: '🐳', role: 'DevSecOps' },
  { id: 'security',    label: 'Security Scanning (Trivy/Snyk)',icon: '🔒', role: 'DevSecOps' },
  { id: 'prometheus',  label: 'Prometheus & Grafana',       icon: '📡', role: 'DevSecOps' },
  { id: 'sonarqube',   label: 'SonarQube & SAST',           icon: '🕵️', role: 'DevSecOps' },
  { id: 'vault',       label: 'HashiCorp Vault & Secrets',  icon: '🗝️', role: 'DevSecOps' },
  // Software Engineering
  { id: 'typescript',  label: 'TypeScript',                 icon: '📘', role: 'SWE' },
  { id: 'testing',     label: 'Jest, Pytest & Testing',     icon: '🧪', role: 'SWE' },
  { id: 'graphql',     label: 'GraphQL',                    icon: '⚡', role: 'SWE' },
  { id: 'kafka',       label: 'Kafka & Message Queues',     icon: '📨', role: 'SWE' },
  { id: 'system',      label: 'System Design',              icon: '🏛️', role: 'SWE' },
  { id: 'microservices',label: 'Microservices Architecture',icon: '🧩', role: 'SWE' },
];

export const RESOURCES = {

  // ── Python ──────────────────────────────────────────────────────────────────
  python: [
    { title: 'Python Official Documentation',           type: 'docs',    url: 'https://docs.python.org/3/',                              difficulty: 'All',          free: true },
    { title: 'Real Python — Practical Tutorials',       type: 'guide',   url: 'https://realpython.com',                                  difficulty: 'Intermediate', free: true },
    { title: 'Corey Schafer Python YouTube Series',     type: 'youtube', url: 'https://www.youtube.com/@coreyms',                        difficulty: 'Beginner',     free: true },
    { title: 'Python Cheatsheet (gto76 GitHub)',        type: 'repo',    url: 'https://github.com/gto76/python-cheatsheet',              difficulty: 'All',          free: true },
    { title: 'FastAPI Official Docs',                   type: 'docs',    url: 'https://fastapi.tiangolo.com',                            difficulty: 'Intermediate', free: true },
    { title: 'Pydantic Docs — Data Validation',         type: 'docs',    url: 'https://docs.pydantic.dev',                               difficulty: 'Intermediate', free: true },
  ],

  // ── PyTorch ─────────────────────────────────────────────────────────────────
  pytorch: [
    { title: 'PyTorch Official Tutorials',              type: 'docs',    url: 'https://pytorch.org/tutorials/',                          difficulty: 'Beginner',     free: true },
    { title: 'Fast.ai Deep Learning Course (free)',     type: 'course',  url: 'https://course.fast.ai',                                  difficulty: 'Intermediate', free: true },
    { title: 'PyTorch Examples on GitHub',              type: 'repo',    url: 'https://github.com/pytorch/examples',                     difficulty: 'Intermediate', free: true },
    { title: '3Blue1Brown — Neural Networks Series',    type: 'youtube', url: 'https://www.youtube.com/@3blue1brown',                    difficulty: 'Beginner',     free: true },
    { title: 'Andrej Karpathy — Neural Networks Zero to Hero', type: 'youtube', url: 'https://www.youtube.com/@AndrejKarpathy',         difficulty: 'Intermediate', free: true },
    { title: 'HuggingFace Transformers Docs',           type: 'docs',    url: 'https://huggingface.co/docs/transformers',                difficulty: 'Intermediate', free: true },
  ],

  // ── XGBoost ─────────────────────────────────────────────────────────────────
  xgboost: [
    { title: 'XGBoost Official Documentation',          type: 'docs',    url: 'https://xgboost.readthedocs.io',                          difficulty: 'Intermediate', free: true },
    { title: 'LightGBM Official Documentation',         type: 'docs',    url: 'https://lightgbm.readthedocs.io',                         difficulty: 'Intermediate', free: true },
    { title: 'XGBoost Tutorial — Kaggle',               type: 'guide',   url: 'https://www.kaggle.com/learn/intermediate-machine-learning',difficulty: 'Beginner',  free: true },
    { title: 'StatQuest — XGBoost Clearly Explained',   type: 'youtube', url: 'https://www.youtube.com/@statquest',                      difficulty: 'Beginner',     free: true },
    { title: 'SHAP Values for Model Explainability',    type: 'docs',    url: 'https://shap.readthedocs.io',                             difficulty: 'Intermediate', free: true },
    { title: 'Kaggle Machine Learning Competitions',    type: 'guide',   url: 'https://www.kaggle.com/competitions',                     difficulty: 'All',          free: true },
  ],

  // ── MLflow ──────────────────────────────────────────────────────────────────
  mlflow: [
    { title: 'MLflow Official Documentation',           type: 'docs',    url: 'https://mlflow.org/docs/latest/index.html',               difficulty: 'Beginner',     free: true },
    { title: 'MLflow Quickstart — Track Experiments',   type: 'guide',   url: 'https://mlflow.org/docs/latest/quickstart.html',          difficulty: 'Beginner',     free: true },
    { title: 'Weights & Biases Official Docs',          type: 'docs',    url: 'https://docs.wandb.ai',                                   difficulty: 'Intermediate', free: true },
    { title: 'DVC — Data Version Control Docs',         type: 'docs',    url: 'https://dvc.org/doc',                                     difficulty: 'Intermediate', free: true },
    { title: 'MLflow YouTube Tutorial (Krish Naik)',    type: 'youtube', url: 'https://www.youtube.com/@krishnaik06',                    difficulty: 'Beginner',     free: true },
    { title: 'Evidently AI — Model Monitoring',         type: 'docs',    url: 'https://docs.evidentlyai.com',                            difficulty: 'Intermediate', free: true },
  ],

  // ── Optuna ──────────────────────────────────────────────────────────────────
  optuna: [
    { title: 'Optuna Official Documentation',           type: 'docs',    url: 'https://optuna.readthedocs.io',                           difficulty: 'Intermediate', free: true },
    { title: 'Optuna GitHub — Examples',                type: 'repo',    url: 'https://github.com/optuna/optuna-examples',               difficulty: 'Intermediate', free: true },
    { title: 'Ray Tune — Scalable Hyperparameter Tuning',type: 'docs',  url: 'https://docs.ray.io/en/latest/tune/index.html',           difficulty: 'Advanced',     free: true },
    { title: 'Hyperparameter Tuning Guide (Neptune AI)',type: 'guide',   url: 'https://neptune.ai/blog/hyperparameter-tuning-in-python-a-complete-guide-2020', difficulty: 'Intermediate', free: true },
    { title: 'Scikit-learn GridSearchCV Docs',          type: 'docs',    url: 'https://scikit-learn.org/stable/modules/grid_search.html',difficulty: 'Beginner',     free: true },
  ],

  // ── Statistics ──────────────────────────────────────────────────────────────
  statistics: [
    { title: 'StatQuest — Statistics & ML (YouTube)',   type: 'youtube', url: 'https://www.youtube.com/@statquest',                      difficulty: 'Beginner',     free: true },
    { title: 'Khan Academy — Statistics & Probability', type: 'course',  url: 'https://www.khanacademy.org/math/statistics-probability', difficulty: 'Beginner',     free: true },
    { title: 'Think Stats (Free Book)',                 type: 'guide',   url: 'https://greenteapress.com/thinkstats2/',                  difficulty: 'Intermediate', free: true },
    { title: 'Seeing Theory — Visual Statistics',      type: 'guide',   url: 'https://seeing-theory.brown.edu',                        difficulty: 'Beginner',     free: true },
    { title: 'Probability for ML — MIT OpenCourseWare',type: 'course',  url: 'https://ocw.mit.edu/courses/mathematics/',               difficulty: 'Advanced',     free: true },
  ],

  // ── LangChain ───────────────────────────────────────────────────────────────
  langchain: [
    { title: 'LangChain Official Documentation',        type: 'docs',    url: 'https://docs.langchain.com',                              difficulty: 'Intermediate', free: true },
    { title: 'LangChain Crash Course (FreeCodeCamp)',   type: 'youtube', url: 'https://www.youtube.com/c/freecodecamp',                  difficulty: 'Beginner',     free: true },
    { title: 'LangChain Cookbook (GitHub)',             type: 'repo',    url: 'https://github.com/langchain-ai/langchain',               difficulty: 'Intermediate', free: true },
    { title: 'LlamaIndex Official Documentation',       type: 'docs',    url: 'https://docs.llamaindex.ai',                              difficulty: 'Intermediate', free: true },
    { title: 'Prompt Engineering Guide (DAIR AI)',      type: 'guide',   url: 'https://github.com/dair-ai/Prompt-Engineering-Guide',     difficulty: 'Beginner',     free: true },
    { title: 'Building RAG Apps — LangChain Tutorial',  type: 'guide',   url: 'https://python.langchain.com/docs/tutorials/rag/',        difficulty: 'Intermediate', free: true },
  ],

  // ── Vector DBs ──────────────────────────────────────────────────────────────
  vectordb: [
    { title: 'Pinecone Official Documentation',         type: 'docs',    url: 'https://docs.pinecone.io',                                difficulty: 'Intermediate', free: true },
    { title: 'Chroma DB Documentation',                 type: 'docs',    url: 'https://docs.trychroma.com',                              difficulty: 'Beginner',     free: true },
    { title: 'Weaviate Documentation',                  type: 'docs',    url: 'https://weaviate.io/developers/weaviate',                 difficulty: 'Intermediate', free: true },
    { title: 'Qdrant Vector Database Docs',             type: 'docs',    url: 'https://qdrant.tech/documentation/',                      difficulty: 'Intermediate', free: true },
    { title: 'FAISS GitHub & Wiki',                     type: 'repo',    url: 'https://github.com/facebookresearch/faiss/wiki',          difficulty: 'Advanced',     free: true },
    { title: 'Vector DB Comparison Guide',              type: 'guide',   url: 'https://superlinked.com/vector-db-comparison',            difficulty: 'Beginner',     free: true },
  ],

  // ── RAGAS ───────────────────────────────────────────────────────────────────
  ragas: [
    { title: 'RAGAS Official Documentation',            type: 'docs',    url: 'https://docs.ragas.io',                                   difficulty: 'Intermediate', free: true },
    { title: 'TruLens — LLM Evaluation Docs',           type: 'docs',    url: 'https://www.trulens.org/trulens_eval/getting_started/',   difficulty: 'Intermediate', free: true },
    { title: 'DeepEval — LLM Testing Framework',        type: 'docs',    url: 'https://docs.confident-ai.com',                          difficulty: 'Beginner',     free: true },
    { title: 'Arize Phoenix — LLM Observability',       type: 'docs',    url: 'https://docs.arize.com/phoenix',                         difficulty: 'Advanced',     free: true },
    { title: 'LangSmith Evaluation Docs',               type: 'docs',    url: 'https://docs.smith.langchain.com',                       difficulty: 'Intermediate', free: true },
    { title: 'Evaluating RAG Pipelines — Blog',         type: 'guide',   url: 'https://towardsdatascience.com',                         difficulty: 'Intermediate', free: true },
  ],

  // ── Guardrails ──────────────────────────────────────────────────────────────
  guardrails: [
    { title: 'Guardrails AI Official Documentation',    type: 'docs',    url: 'https://docs.guardrailsai.com',                          difficulty: 'Intermediate', free: true },
    { title: 'NVIDIA NeMo Guardrails GitHub',           type: 'repo',    url: 'https://github.com/NVIDIA/NeMo-Guardrails',              difficulty: 'Advanced',     free: true },
    { title: 'LLM Safety & Alignment Guide (Hugging Face)',type: 'guide',url: 'https://huggingface.co/blog/llm-safety',                difficulty: 'Intermediate', free: true },
    { title: 'Output Parsers — LangChain Docs',         type: 'docs',    url: 'https://python.langchain.com/docs/modules/model_io/output_parsers/', difficulty: 'Beginner', free: true },
    { title: 'Responsible AI Practices — Google',       type: 'guide',   url: 'https://ai.google/responsibility/responsible-ai-practices/', difficulty: 'Beginner',  free: true },
  ],

  // ── Prompting ───────────────────────────────────────────────────────────────
  prompting: [
    { title: 'Prompt Engineering Guide (DAIR AI)',      type: 'repo',    url: 'https://github.com/dair-ai/Prompt-Engineering-Guide',     difficulty: 'Beginner',     free: true },
    { title: 'OpenAI Prompt Engineering Best Practices',type: 'docs',    url: 'https://platform.openai.com/docs/guides/prompt-engineering',difficulty: 'Intermediate',free: true },
    { title: 'Anthropic Prompt Engineering Docs',       type: 'docs',    url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview', difficulty: 'Intermediate', free: true },
    { title: 'Learn Prompting (Free Course)',            type: 'course',  url: 'https://learnprompting.org',                              difficulty: 'Beginner',     free: true },
    { title: 'Chain-of-Thought Prompting Paper',        type: 'guide',   url: 'https://arxiv.org/abs/2201.11903',                        difficulty: 'Advanced',     free: true },
  ],

  // ── LangGraph ───────────────────────────────────────────────────────────────
  langgraph: [
    { title: 'LangGraph Official Documentation',        type: 'docs',    url: 'https://langchain-ai.github.io/langgraph/',               difficulty: 'Advanced',     free: true },
    { title: 'LangGraph Tutorials (Official)',           type: 'guide',   url: 'https://langchain-ai.github.io/langgraph/tutorials/',     difficulty: 'Intermediate', free: true },
    { title: 'LangGraph GitHub Examples',               type: 'repo',    url: 'https://github.com/langchain-ai/langgraph',               difficulty: 'Intermediate', free: true },
    { title: 'LangGraph Conceptual Guide',              type: 'guide',   url: 'https://langchain-ai.github.io/langgraph/concepts/',      difficulty: 'Intermediate', free: true },
    { title: 'ReAct Agent Pattern — Paper',             type: 'guide',   url: 'https://arxiv.org/abs/2210.03629',                        difficulty: 'Advanced',     free: true },
  ],

  // ── CrewAI ──────────────────────────────────────────────────────────────────
  crewai: [
    { title: 'CrewAI Official Documentation',           type: 'docs',    url: 'https://docs.crewai.com',                                 difficulty: 'Intermediate', free: true },
    { title: 'CrewAI GitHub Repository',                type: 'repo',    url: 'https://github.com/crewAIInc/crewAI',                     difficulty: 'Intermediate', free: true },
    { title: 'AutoGen — Microsoft Multi-Agent Docs',    type: 'docs',    url: 'https://microsoft.github.io/autogen/',                    difficulty: 'Advanced',     free: true },
    { title: 'AutoGen GitHub',                          type: 'repo',    url: 'https://github.com/microsoft/autogen',                    difficulty: 'Advanced',     free: true },
    { title: 'Multi-Agent Systems Overview (DeepLearning.AI)',type: 'course',url: 'https://www.deeplearning.ai/short-courses/multi-ai-agent-systems-with-crewai/', difficulty: 'Intermediate', free: true },
  ],

  // ── LangSmith ───────────────────────────────────────────────────────────────
  langsmith: [
    { title: 'LangSmith Official Documentation',        type: 'docs',    url: 'https://docs.smith.langchain.com',                        difficulty: 'Intermediate', free: true },
    { title: 'LangSmith Quickstart Guide',              type: 'guide',   url: 'https://docs.smith.langchain.com/how_to_guides',          difficulty: 'Beginner',     free: true },
    { title: 'Arize Phoenix — Open Source Alternative', type: 'docs',    url: 'https://docs.arize.com/phoenix',                         difficulty: 'Intermediate', free: true },
    { title: 'Tracing LLM Apps — Best Practices',       type: 'guide',   url: 'https://python.langchain.com/docs/how_to/debugging/',     difficulty: 'Intermediate', free: true },
  ],

  // ── Terraform ───────────────────────────────────────────────────────────────
  terraform: [
    { title: 'Terraform Official Documentation',        type: 'docs',    url: 'https://developer.hashicorp.com/terraform/docs',          difficulty: 'Intermediate', free: true },
    { title: 'Terraform AWS Tutorials',                 type: 'guide',   url: 'https://developer.hashicorp.com/terraform/tutorials/aws', difficulty: 'Intermediate', free: true },
    { title: 'FreeCodeCamp Terraform Full Course',      type: 'youtube', url: 'https://www.youtube.com/c/freecodecamp',                  difficulty: 'Beginner',     free: true },
    { title: 'Terraform Best Practices (GitHub)',       type: 'repo',    url: 'https://github.com/antonbabenko/terraform-best-practices', difficulty: 'Advanced',     free: true },
    { title: 'Terraform Registry — AWS Modules',        type: 'docs',    url: 'https://registry.terraform.io/providers/hashicorp/aws',   difficulty: 'Intermediate', free: true },
    { title: 'Pulumi — Alternative IaC Tool Docs',      type: 'docs',    url: 'https://www.pulumi.com/docs/',                            difficulty: 'Intermediate', free: true },
  ],

  // ── Docker & Kubernetes ─────────────────────────────────────────────────────
  docker: [
    { title: 'Docker Official Documentation',           type: 'docs',    url: 'https://docs.docker.com',                                 difficulty: 'Beginner',     free: true },
    { title: 'Play with Docker — Interactive Lab',      type: 'guide',   url: 'https://labs.play-with-docker.com',                       difficulty: 'Beginner',     free: true },
    { title: 'Kubernetes Official Documentation',       type: 'docs',    url: 'https://kubernetes.io/docs/home/',                        difficulty: 'Intermediate', free: true },
    { title: 'TechWorld with Nana — Docker & K8s',      type: 'youtube', url: 'https://www.youtube.com/@TechWorldwithNana',              difficulty: 'Beginner',     free: true },
    { title: 'Kubernetes The Hard Way (GitHub)',        type: 'repo',    url: 'https://github.com/kelseyhightower/kubernetes-the-hard-way',difficulty: 'Advanced',    free: true },
    { title: 'Play with Kubernetes — Interactive Lab',  type: 'guide',   url: 'https://labs.play-with-k8s.com',                         difficulty: 'Intermediate', free: true },
  ],

  // ── Security Scanning ───────────────────────────────────────────────────────
  security: [
    { title: 'Trivy — Container Scanning Docs',         type: 'docs',    url: 'https://trivy.dev/latest/docs/',                          difficulty: 'Intermediate', free: true },
    { title: 'Snyk — Dependency Scanning Docs',         type: 'docs',    url: 'https://docs.snyk.io',                                    difficulty: 'Beginner',     free: true },
    { title: 'OWASP Top 10 — Web Security Risks',       type: 'guide',   url: 'https://owasp.org/www-project-top-ten/',                  difficulty: 'Intermediate', free: true },
    { title: 'GitHub Advanced Security Docs',           type: 'docs',    url: 'https://docs.github.com/en/code-security',               difficulty: 'Intermediate', free: true },
    { title: 'Semgrep — Static Analysis Docs',          type: 'docs',    url: 'https://semgrep.dev/docs/',                               difficulty: 'Intermediate', free: true },
    { title: 'DevSecOps Roadmap (GitHub)',              type: 'repo',    url: 'https://github.com/hahwul/DevSecOps',                     difficulty: 'All',          free: true },
  ],

  // ── Prometheus & Grafana ────────────────────────────────────────────────────
  prometheus: [
    { title: 'Prometheus Official Documentation',       type: 'docs',    url: 'https://prometheus.io/docs/introduction/overview/',       difficulty: 'Intermediate', free: true },
    { title: 'Grafana Official Documentation',          type: 'docs',    url: 'https://grafana.com/docs/grafana/latest/',                difficulty: 'Intermediate', free: true },
    { title: 'Prometheus & Grafana Tutorial (YouTube)', type: 'youtube', url: 'https://www.youtube.com/@TechWorldwithNana',              difficulty: 'Beginner',     free: true },
    { title: 'Prometheus Alerting Rules Guide',         type: 'guide',   url: 'https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/', difficulty: 'Advanced', free: true },
    { title: 'OpenTelemetry Docs — Observability',      type: 'docs',    url: 'https://opentelemetry.io/docs/',                          difficulty: 'Advanced',     free: true },
  ],

  // ── SonarQube ───────────────────────────────────────────────────────────────
  sonarqube: [
    { title: 'SonarQube Official Documentation',        type: 'docs',    url: 'https://docs.sonarsource.com/sonarqube/',                 difficulty: 'Intermediate', free: true },
    { title: 'SonarCloud — Free for Open Source',       type: 'guide',   url: 'https://sonarcloud.io',                                   difficulty: 'Beginner',     free: true },
    { title: 'Semgrep Documentation',                   type: 'docs',    url: 'https://semgrep.dev/docs/',                               difficulty: 'Intermediate', free: true },
    { title: 'CodeClimate Quality — Free for Open Source',type: 'guide', url: 'https://codeclimate.com/quality/',                        difficulty: 'Beginner',     free: true },
    { title: 'GitHub CodeQL — Free Security Analysis',  type: 'docs',    url: 'https://codeql.github.com/docs/',                        difficulty: 'Intermediate', free: true },
  ],

  // ── Vault / Secrets ─────────────────────────────────────────────────────────
  vault: [
    { title: 'HashiCorp Vault Official Docs',           type: 'docs',    url: 'https://developer.hashicorp.com/vault/docs',              difficulty: 'Advanced',     free: true },
    { title: 'Vault Getting Started Tutorial',          type: 'guide',   url: 'https://developer.hashicorp.com/vault/tutorials/getting-started', difficulty: 'Beginner', free: true },
    { title: 'AWS Secrets Manager Docs',                type: 'docs',    url: 'https://docs.aws.amazon.com/secretsmanager/',             difficulty: 'Intermediate', free: true },
    { title: 'Doppler — Secrets Management (Free tier)',type: 'docs',    url: 'https://docs.doppler.com',                                difficulty: 'Beginner',     free: true },
    { title: 'Secrets Management Best Practices (GitHub)',type: 'guide', url: 'https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets/Secrets_Management_Cheat_Sheet.md', difficulty: 'Intermediate', free: true },
  ],

  // ── TypeScript ──────────────────────────────────────────────────────────────
  typescript: [
    { title: 'TypeScript Official Handbook',            type: 'docs',    url: 'https://www.typescriptlang.org/docs/handbook/',           difficulty: 'Beginner',     free: true },
    { title: 'React + TypeScript Cheatsheet (GitHub)', type: 'repo',    url: 'https://github.com/typescript-cheatsheets/react',         difficulty: 'Intermediate', free: true },
    { title: 'Matt Pocock — TypeScript Tips YouTube',   type: 'youtube', url: 'https://www.youtube.com/@mattpocockuk',                   difficulty: 'Intermediate', free: true },
    { title: 'Execute Program — TypeScript Course',     type: 'course',  url: 'https://www.executeprogram.com/courses/typescript',       difficulty: 'Beginner',     free: true },
    { title: 'TypeScript Deep Dive (Free Book)',        type: 'guide',   url: 'https://basarat.gitbook.io/typescript/',                  difficulty: 'Intermediate', free: true },
    { title: 'Total TypeScript — Free Workshops',       type: 'course',  url: 'https://www.totaltypescript.com/tutorials',               difficulty: 'Intermediate', free: true },
  ],

  // ── Testing ─────────────────────────────────────────────────────────────────
  testing: [
    { title: 'Jest Official Documentation',             type: 'docs',    url: 'https://jestjs.io/docs/getting-started',                  difficulty: 'Beginner',     free: true },
    { title: 'React Testing Library Docs',              type: 'docs',    url: 'https://testing-library.com/docs/react-testing-library/intro/', difficulty: 'Intermediate', free: true },
    { title: 'Pytest Official Documentation',           type: 'docs',    url: 'https://docs.pytest.org/en/stable/',                      difficulty: 'Beginner',     free: true },
    { title: 'Cypress E2E Testing Docs',                type: 'docs',    url: 'https://docs.cypress.io',                                 difficulty: 'Intermediate', free: true },
    { title: 'FastAPI Testing Guide',                   type: 'docs',    url: 'https://fastapi.tiangolo.com/tutorial/testing/',          difficulty: 'Beginner',     free: true },
    { title: 'Test-Driven Development Guide',           type: 'guide',   url: 'https://testdriven.io',                                   difficulty: 'Intermediate', free: true },
  ],

  // ── GraphQL ─────────────────────────────────────────────────────────────────
  graphql: [
    { title: 'GraphQL Official Documentation',          type: 'docs',    url: 'https://graphql.org/learn/',                              difficulty: 'Beginner',     free: true },
    { title: 'Apollo GraphQL Documentation',            type: 'docs',    url: 'https://www.apollographql.com/docs/',                     difficulty: 'Intermediate', free: true },
    { title: 'How to GraphQL — Full Tutorial',          type: 'course',  url: 'https://www.howtographql.com',                            difficulty: 'Beginner',     free: true },
    { title: 'Strawberry — GraphQL for Python',         type: 'docs',    url: 'https://strawberry.rocks/docs',                           difficulty: 'Intermediate', free: true },
    { title: 'GraphQL Best Practices Guide',            type: 'guide',   url: 'https://graphql.org/learn/best-practices/',               difficulty: 'Intermediate', free: true },
  ],

  // ── Kafka / Message Queues ──────────────────────────────────────────────────
  kafka: [
    { title: 'Apache Kafka Official Documentation',     type: 'docs',    url: 'https://kafka.apache.org/documentation/',                 difficulty: 'Intermediate', free: true },
    { title: 'Confluent Kafka Tutorials (Free)',        type: 'course',  url: 'https://developer.confluent.io/tutorials/',               difficulty: 'Beginner',     free: true },
    { title: 'RabbitMQ Official Documentation',         type: 'docs',    url: 'https://www.rabbitmq.com/documentation.html',            difficulty: 'Intermediate', free: true },
    { title: 'AWS SQS Documentation',                   type: 'docs',    url: 'https://docs.aws.amazon.com/sqs/',                        difficulty: 'Intermediate', free: true },
    { title: 'Kafka YouTube Course (TechWorld Nana)',    type: 'youtube', url: 'https://www.youtube.com/@TechWorldwithNana',              difficulty: 'Beginner',     free: true },
    { title: 'Event-Driven Architecture Guide',         type: 'guide',   url: 'https://microservices.io/patterns/data/event-driven-architecture.html', difficulty: 'Intermediate', free: true },
  ],

  // ── System Design ───────────────────────────────────────────────────────────
  system: [
    { title: 'System Design Primer (GitHub — 260k⭐)',  type: 'repo',    url: 'https://github.com/donnemartin/system-design-primer',     difficulty: 'Intermediate', free: true },
    { title: 'ByteByteGo — System Design YouTube',      type: 'youtube', url: 'https://www.youtube.com/@ByteByteGo',                    difficulty: 'Intermediate', free: true },
    { title: 'ByteByteGo Newsletter & Blog',            type: 'guide',   url: 'https://blog.bytebytego.com',                            difficulty: 'Intermediate', free: true },
    { title: 'Grokking System Design — Educative',      type: 'course',  url: 'https://www.educative.io/courses/grokking-the-system-design-interview', difficulty: 'Intermediate', free: false },
    { title: 'High Scalability Blog',                   type: 'guide',   url: 'http://highscalability.com',                             difficulty: 'Advanced',     free: true },
    { title: 'Designing Data-Intensive Applications (Book)',type: 'guide',url: 'https://dataintensive.net',                             difficulty: 'Advanced',     free: false },
  ],

  // ── Microservices ───────────────────────────────────────────────────────────
  microservices: [
    { title: 'Microservices.io — Patterns & Guides',    type: 'guide',   url: 'https://microservices.io',                               difficulty: 'Intermediate', free: true },
    { title: 'Martin Fowler — Microservices Article',   type: 'guide',   url: 'https://martinfowler.com/articles/microservices.html',   difficulty: 'Intermediate', free: true },
    { title: 'Istio Service Mesh Documentation',        type: 'docs',    url: 'https://istio.io/latest/docs/',                          difficulty: 'Advanced',     free: true },
    { title: 'CQRS Pattern Guide',                      type: 'guide',   url: 'https://martinfowler.com/bliki/CQRS.html',               difficulty: 'Advanced',     free: true },
    { title: 'Docker Compose for Microservices Tutorial',type: 'guide',  url: 'https://docs.docker.com/compose/gettingstarted/',        difficulty: 'Beginner',     free: true },
    { title: 'API Gateway Pattern — AWS Docs',          type: 'docs',    url: 'https://docs.aws.amazon.com/apigateway/',                difficulty: 'Intermediate', free: true },
  ],
};
