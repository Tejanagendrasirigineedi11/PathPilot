// ─────────────────────────────────────────────────────────────────────────────
// src/data/quizzes.js
//
// WHAT THIS FILE DOES:
//   Quiz questions for the Quiz Hub module.
//   Each quiz has a title, role tag, and array of questions.
//   Each question has: q (question), options (4 choices), answer (0-based index),
//   and explanation (shown after the student answers).
//
// HOW TO ADD MORE QUESTIONS:
//   Add objects to any existing array, or add a new key with its own array.
// ─────────────────────────────────────────────────────────────────────────────

export const QUIZZES = {

  python: {
    title: 'Python & FastAPI',
    roleTag: 'All Roles',
    questions: [
      {
        q: 'What does `async def` do in a FastAPI route?',
        options: [
          'Makes the function run in a separate thread',
          'Makes the function non-blocking so other requests can run during I/O waits',
          'Automatically parallelizes the function across CPU cores',
          'Requires every line inside it to use await',
        ],
        answer: 1,
        explanation: 'async def defines a coroutine. FastAPI uses asyncio — while one request waits for a DB or LLM call, the event loop can handle other incoming requests instead of blocking.',
      },
      {
        q: 'What is a Pydantic model used for in FastAPI?',
        options: [
          'Database ORM (like SQLAlchemy)',
          'Request/response schema validation and automatic serialization',
          'HTML template rendering',
          'Authentication middleware',
        ],
        answer: 1,
        explanation: 'Pydantic models define the expected shape of request bodies and responses. FastAPI automatically validates types, raises 422 errors on bad input, and generates OpenAPI docs from them.',
      },
      {
        q: 'What security problem does CORS wildcard `allow_origins=["*"]` create?',
        options: [
          'Blocks all cross-origin requests',
          'Allows only localhost origins',
          'Allows ANY domain to call your API — exposes it to malicious frontend sites',
          'Enables HTTPS-only access',
        ],
        answer: 2,
        explanation: 'The wildcard means any website can make browser-based requests to your API. In production, restrict origins to your known frontend domains (e.g., https://myapp.com).',
      },
      {
        q: 'Why is storing JWT tokens in localStorage a security risk?',
        options: [
          'localStorage tokens expire too quickly',
          'XSS (Cross-Site Scripting) attacks can read localStorage and steal the token',
          'localStorage does not persist across browser tabs',
          'JWTs are too large for localStorage',
        ],
        answer: 1,
        explanation: 'Any JavaScript running on the page can access localStorage — an XSS vulnerability could expose your JWT. The safer alternative is HttpOnly cookies, which JavaScript cannot read.',
      },
    ],
  },

  rag: {
    title: 'RAG & Vector Search',
    roleTag: 'GenAI / Agentic AI',
    questions: [
      {
        q: 'What is the role of a CrossEncoder in a RAG pipeline?',
        options: [
          'Generate dense vector embeddings for document chunks',
          'Re-rank the retrieved chunks by true relevance to the query',
          'Split documents into smaller chunks before indexing',
          'Generate the final answer from context',
        ],
        answer: 1,
        explanation: 'A CrossEncoder takes each (query, chunk) pair and scores their semantic relevance. It is slower than bi-encoders but more accurate — used as a re-ranking step after initial FAISS retrieval to improve precision.',
      },
      {
        q: 'Why use FAISS instead of a traditional SQL database for RAG retrieval?',
        options: [
          'FAISS is faster at exact keyword (BM25) search',
          'FAISS is optimized for approximate nearest-neighbor search over dense embedding vectors',
          'FAISS stores structured relational data more efficiently',
          'FAISS is a graph database that handles relationships',
        ],
        answer: 1,
        explanation: 'RAG needs to find semantically similar chunks by comparing high-dimensional float vectors. FAISS (Facebook AI Similarity Search) is built exactly for this — SQL databases cannot do vector ANN search efficiently.',
      },
      {
        q: 'What does RAGAS measure in a RAG system?',
        options: [
          'API latency and throughput',
          'LLM quality metrics: faithfulness, answer relevance, context precision, context recall',
          'Number of tokens processed per second',
          'Model parameter count and memory usage',
        ],
        answer: 1,
        explanation: 'RAGAS is an evaluation framework for RAG. Faithfulness checks if the answer is grounded in the retrieved context. Relevance checks if the answer addresses the question. Context metrics check retrieval quality.',
      },
      {
        q: 'What is "chunk overlap" in document preprocessing?',
        options: [
          'Duplicate documents stored in the FAISS index',
          'Shared text between adjacent chunks to preserve context at chunk boundaries',
          'Merging two chunks into a single larger chunk',
          'A FAISS index compression technique',
        ],
        answer: 1,
        explanation: 'Without overlap, a sentence split across two chunks loses its context. With 20% overlap, the end of one chunk appears at the start of the next, preserving semantic continuity.',
      },
    ],
  },

  docker: {
    title: 'Docker & DevOps',
    roleTag: 'DevSecOps / SWE',
    questions: [
      {
        q: 'What is the difference between CMD and ENTRYPOINT in a Dockerfile?',
        options: [
          'There is no difference — they are interchangeable',
          'ENTRYPOINT is the fixed main executable; CMD provides default arguments that users can override at runtime',
          'CMD runs before ENTRYPOINT during the build phase',
          'ENTRYPOINT is only used for shell-form scripts',
        ],
        answer: 1,
        explanation: 'ENTRYPOINT sets the main process (e.g., ["python"]). CMD provides default args (e.g., ["app.py"]). When users run docker run myimage train.py, they override CMD but ENTRYPOINT stays fixed.',
      },
      {
        q: 'In Kubernetes, what is the difference between a Pod and a Deployment?',
        options: [
          'A Pod can have multiple containers; a Deployment always has one',
          'A Deployment is a higher-level abstraction that manages ReplicaSets, enabling rolling updates and rollbacks. A Pod is a single running instance',
          'A Deployment is only for stateless apps; Pods work for stateful apps',
          'Pods are for production; Deployments are for local development',
        ],
        answer: 1,
        explanation: 'A Pod is the smallest deployable unit (1+ containers). A Deployment manages a ReplicaSet (desired number of Pod replicas) and handles rolling updates, rollbacks, and self-healing automatically.',
      },
      {
        q: 'What does `docker-compose up --build` do?',
        options: [
          'Only starts existing containers without rebuilding',
          'Rebuilds all images from Dockerfiles, then starts all services defined in docker-compose.yml',
          'Removes all containers and volumes before starting fresh',
          'Updates docker-compose.yml with the latest service configurations',
        ],
        answer: 1,
        explanation: '--build forces Docker to rebuild images even if they already exist. Without it, docker-compose up uses cached images and might run old code. Always use --build after changing source files.',
      },
      {
        q: 'What is Infrastructure as Code (IaC) and why does Terraform enable it?',
        options: [
          'Writing code that documents your infrastructure manually',
          'Defining cloud infrastructure (VPCs, servers, databases) in declarative config files that can be version-controlled, reviewed, and automatically provisioned',
          'A coding style guide for DevOps engineers',
          'An AWS-specific tool for deploying Lambda functions',
        ],
        answer: 1,
        explanation: 'IaC means your infrastructure is defined in code (e.g., Terraform .tf files) and checked into Git. Instead of clicking in the AWS console, you run terraform apply to create/update resources consistently and repeatably.',
      },
    ],
  },

  agentic: {
    title: 'Agentic AI',
    roleTag: 'Agentic AI / GenAI',
    questions: [
      {
        q: 'What is the ReAct (Reasoning + Acting) pattern in agentic AI?',
        options: [
          'A React.js design pattern for AI-powered UIs',
          'A prompting pattern where the agent alternates between Thought (reasoning) and Action (tool call) steps, observing results between each',
          'A REST API design pattern for AI services',
          'A Redux state management pattern for chatbots',
        ],
        answer: 1,
        explanation: 'ReAct agents produce: Thought: "I need to search for X" → Action: search("X") → Observation: [result] → Thought: "Now I can answer" → Final Answer. This structured loop makes reasoning transparent and debuggable.',
      },
      {
        q: 'What is LangGraph used for?',
        options: [
          'A visualization tool for language model outputs',
          'Graph-based orchestration of multi-step, stateful agent workflows with conditional routing between nodes',
          'A graph database for storing LLM embeddings',
          'A frontend charting library for AI dashboards',
        ],
        answer: 1,
        explanation: 'LangGraph models agent workflows as directed graphs. Nodes are functions/agents, edges define routing logic, and a shared state object persists across all steps. It solves the problem of complex multi-step agent control flow.',
      },
      {
        q: 'Why is importing module-level FAISS variables dangerous for an agent?',
        options: [
          'FAISS cannot be imported from Python modules',
          'The imported name binds to the object at import time. If the module later replaces the variable (after indexing), your reference still points to the original empty object',
          'Python does not support mutable global variables',
          'FAISS indexes cannot be stored in module scope',
        ],
        answer: 1,
        explanation: 'from index import faiss_index gives you a snapshot reference. If index.py later does faiss_index = new_index, the old reference in your file still points to the empty original. Fix: import the module and access index.faiss_index at call time.',
      },
      {
        q: 'What does "human-in-the-loop" (HITL) mean in production agentic systems?',
        options: [
          'A human manually writes all the agent\'s tool functions',
          'The agent pauses at defined checkpoints, presents its plan to a human, and waits for approval or modification before continuing',
          'The agent can only run when a human actively monitors it',
          'Human feedback is used after every run to fine-tune the model',
        ],
        answer: 1,
        explanation: 'HITL allows agents to handle high-stakes decisions safely. For example, before sending an email or executing a payment, the agent surfaces its intended action, a human approves or edits it, and then the agent proceeds.',
      },
    ],
  },

  // ─── NEW: TypeScript & React TypeScript ───────────────────────────────────
  typescript: {
    title: 'TypeScript & React',
    roleTag: 'SWE / Full-Stack',
    questions: [
      {
        q: 'What is the key difference between `interface` and `type` in TypeScript?',
        options: [
          'interface is only for objects; type cannot define object shapes',
          'type aliases cannot be extended via declaration merging, while interfaces can be reopened and merged across multiple declarations',
          'interface can only extend other interfaces, while type can extend anything',
          'There is no functional difference — they compile to identical JavaScript',
        ],
        answer: 1,
        explanation: 'Declaration merging is the key distinction: if you define interface Foo twice, TypeScript merges them. With type, a second declaration of the same name is an error. For component props in React, both work, but interfaces are generally preferred for their extensibility.',
      },
      {
        q: 'What does the TypeScript `unknown` type enforce compared to `any`?',
        options: [
          'unknown is an alias for any — they are identical',
          'unknown requires a type check or assertion before you can perform operations on it, making it safer than any which bypasses all checks',
          'unknown only accepts undefined values',
          'unknown disables TypeScript type checking for that variable',
        ],
        answer: 1,
        explanation: 'any tells TypeScript "I don\'t care, trust me" — all type safety is off. unknown says "I don\'t know the type yet but I\'ll check before using it." Use unknown for API responses and user input; avoid any in production code.',
      },
      {
        q: 'In React with TypeScript, what is the correct type for a component\'s `children` prop?',
        options: [
          'children: string',
          'children: JSX.Element',
          'children: React.ReactNode',
          'children: React.Component',
        ],
        answer: 2,
        explanation: 'React.ReactNode is the most permissive type: it accepts strings, numbers, JSX elements, arrays, fragments, null, and undefined. JSX.Element only accepts JSX (not strings or null). Use React.ReactNode for children unless you need to be more restrictive.',
      },
      {
        q: 'What is a TypeScript generic and when would you use one?',
        options: [
          'A way to write JavaScript without types, then add them later',
          'A reusable type parameter that lets a function, class, or interface work with different types while preserving type safety',
          'A built-in TypeScript utility for converting types to strings',
          'A decorator pattern for TypeScript classes',
        ],
        answer: 1,
        explanation: 'Generics are like type variables. function identity<T>(arg: T): T keeps the relationship between input and output type. Without generics, you\'d either use any (losing safety) or duplicate code for each type. Common in useState<User[]>(), Promise<ApiResponse>, etc.',
      },
    ],
  },

  // ─── NEW: System Design Fundamentals ──────────────────────────────────────
  systemdesign: {
    title: 'System Design',
    roleTag: 'SWE / All Roles',
    questions: [
      {
        q: 'What is the CAP theorem and what does it say about distributed systems?',
        options: [
          'A system can achieve Consistency, Availability, and Partition tolerance simultaneously',
          'A distributed system can guarantee at most two of: Consistency, Availability, Partition tolerance — not all three',
          'CAP stands for Cache, API, and Performance optimization',
          'CAP is a design pattern for microservices communication',
        ],
        answer: 1,
        explanation: 'CAP theorem: in a network partition (nodes can\'t communicate), a system must choose between Consistency (all nodes return the same data) or Availability (every request gets a response, possibly stale). DynamoDB favors AP; HBase favors CP. Understanding this helps choose the right database for your use case.',
      },
      {
        q: 'What is the purpose of a message queue (e.g., Kafka, RabbitMQ) in system design?',
        options: [
          'To permanently store all application logs',
          'To decouple producers and consumers so services communicate asynchronously without waiting for each other, enabling independent scaling and fault tolerance',
          'To replace a relational database for high-traffic writes',
          'To load balance HTTP traffic across multiple servers',
        ],
        answer: 1,
        explanation: 'Message queues enable async communication: a producer publishes an event (e.g., "order placed") and continues without waiting. Consumers (e.g., email service, inventory service) process it independently. This prevents cascading failures and allows services to scale separately.',
      },
      {
        q: 'What is database sharding and when do you need it?',
        options: [
          'Encrypting database backups for security',
          'Creating read replicas to handle more read traffic',
          'Horizontally partitioning data across multiple database instances based on a shard key, used when a single DB server cannot handle the data volume or write throughput',
          'Normalizing a database schema to reduce redundancy',
        ],
        answer: 2,
        explanation: 'Sharding splits data by a key (e.g., user_id % N) across N database servers. Each shard owns a subset of data. Used at massive scale (Twitter, Uber) when vertical scaling (bigger server) reaches limits. Adds complexity: cross-shard queries and hotspot risks.',
      },
      {
        q: 'What is the difference between horizontal scaling and vertical scaling?',
        options: [
          'Horizontal scaling adds more powerful hardware to one server; vertical adds more servers',
          'Vertical scaling upgrades a single server (more CPU/RAM); horizontal scaling adds more servers and distributes load across them',
          'They are identical — both add capacity to a system',
          'Horizontal scaling is only for databases; vertical scaling is only for web servers',
        ],
        answer: 1,
        explanation: 'Vertical (scale up): buy a bigger machine — simple but has a ceiling and creates a single point of failure. Horizontal (scale out): add more machines behind a load balancer — nearly unlimited scale but requires stateless services or shared state (Redis, DB). Cloud-native systems prefer horizontal.',
      },
    ],
  },

  // ─── NEW: MLflow & Experiment Tracking ────────────────────────────────────
  mlflow: {
    title: 'MLflow & ML Ops',
    roleTag: 'AI/ML Engineering',
    questions: [
      {
        q: 'What problem does MLflow solve in machine learning projects?',
        options: [
          'It replaces Jupyter notebooks for model training',
          'It tracks experiments (hyperparameters, metrics, artifacts) so you can compare runs, reproduce results, and manage model versions systematically',
          'It automatically selects the best ML algorithm for your dataset',
          'It is a cloud platform exclusively for deploying TensorFlow models',
        ],
        answer: 1,
        explanation: 'Without MLflow, teams lose track of "which hyperparameters gave us 94% accuracy?" MLflow logs params (lr=0.01), metrics (val_acc=0.94), and artifacts (model.pkl) for every run. The UI lets you compare runs side-by-side and reproduce any past experiment.',
      },
      {
        q: 'What is the MLflow Model Registry used for?',
        options: [
          'Storing raw training datasets before preprocessing',
          'A centralized catalog for versioning models and managing their lifecycle: Staging → Production → Archived — with annotations and deployment tracking',
          'A marketplace for downloading pre-trained models',
          'Automatically retraining models when data drifts',
        ],
        answer: 1,
        explanation: 'The Model Registry gives models a lifecycle: a new version is registered, reviewed in Staging, promoted to Production, and eventually Archived. Teams can see which version is live, compare candidates, and safely roll back.',
      },
      {
        q: 'What is model data drift and why should you monitor for it?',
        options: [
          'The gradual increase in model file size over time',
          'The change in the statistical distribution of input features over time, causing a model trained on historical data to perform worse on new data',
          'Memory leaks in ML model inference servers',
          'The difference between training accuracy and test accuracy',
        ],
        answer: 1,
        explanation: 'Data drift occurs when real-world inputs change after deployment (e.g., user behavior shifts, sensor calibration changes). A model trained in January may perform poorly in July. Tools like Evidently, Whylogs, or custom monitoring catch this by comparing current data distributions to the training baseline.',
      },
      {
        q: 'What is the purpose of cross-validation in model evaluation?',
        options: [
          'Running the same model on two different cloud providers',
          'Splitting data into k folds, training on k-1 folds and validating on the remaining fold, rotating k times to get a reliable generalization estimate with all available data',
          'Comparing two different ML libraries on the same dataset',
          'Validating that the production API returns the same results as the training notebook',
        ],
        answer: 1,
        explanation: 'A single train/test split can be lucky or unlucky depending on which samples end up in each set. K-fold cross-validation uses all data for both training and validation (in different folds), giving a more reliable estimate of real-world performance and reducing overfitting to a particular split.',
      },
    ],
  },

  // ─── NEW: Terraform & IaC ─────────────────────────────────────────────────
  terraform: {
    title: 'Terraform & IaC',
    roleTag: 'DevSecOps',
    questions: [
      {
        q: 'What does `terraform plan` do?',
        options: [
          'Applies all infrastructure changes immediately',
          'Destroys the current infrastructure and recreates it',
          'Shows a preview of what changes Terraform will make (add/change/destroy) without actually applying them',
          'Generates a Dockerfile from your Terraform configuration',
        ],
        answer: 2,
        explanation: 'terraform plan compares your .tf files with the current state (terraform.tfstate) and shows exactly what will change: "# aws_instance.web will be created", "+ resource...", "~ updated field". Always review the plan before applying, especially in production.',
      },
      {
        q: 'What is the Terraform state file (terraform.tfstate) and why is it important?',
        options: [
          'A backup of your Terraform configuration files',
          'A JSON file that records the current known state of all managed resources — Terraform uses it to compute diffs between desired and actual infrastructure',
          'A log of all past terraform apply commands',
          'An encrypted secrets file storing cloud API keys',
        ],
        answer: 1,
        explanation: 'The state file maps your .tf resources to real cloud resources (e.g., aws_instance.web → i-0abc123). Without it, Terraform can\'t know what exists. For teams, store state remotely (S3 + DynamoDB lock) to prevent conflicts. Never commit state files to Git — they contain sensitive data.',
      },
      {
        q: 'What is a Terraform module and what problem does it solve?',
        options: [
          'A plugin that adds support for a specific cloud provider',
          'A reusable, self-contained package of Terraform configuration that encapsulates a set of resources — enabling DRY infrastructure code across environments',
          'An automated testing framework for Terraform plans',
          'A Terraform feature for parallel resource creation',
        ],
        answer: 1,
        explanation: 'Without modules, you\'d copy-paste VPC/subnet/security group configs for dev, staging, and prod. A module takes input variables (env, cidr_block) and creates the same resource pattern consistently. Public modules are shared on the Terraform Registry.',
      },
      {
        q: 'What is the difference between Terraform `count` and `for_each`?',
        options: [
          'count creates resources in parallel; for_each creates them sequentially',
          'count creates N identical resources indexed by number; for_each creates resources from a map/set with named keys, making individual management easier',
          'for_each only works with lists; count only works with maps',
          'They are identical — count is just an older alias for for_each',
        ],
        answer: 1,
        explanation: 'count = 3 creates resource[0], resource[1], resource[2]. Deleting resource[1] shifts indices and destroys/recreates resource[2]. for_each = {prod = "us-east-1", staging = "us-west-2"} creates named keys — removing staging only affects that resource. Use for_each for most real infrastructure.',
      },
    ],
  },

  // ─── NEW: Kubernetes & Container Orchestration ────────────────────────────
  kubernetes: {
    title: 'Kubernetes',
    roleTag: 'DevSecOps / SWE',
    questions: [
      {
        q: 'What is the role of a Kubernetes Service?',
        options: [
          'To build Docker images from source code',
          'To provide a stable DNS name and virtual IP that load-balances traffic to matching Pods, abstracting away individual Pod IP changes',
          'To store persistent data for stateful applications',
          'To schedule Pods onto specific nodes in the cluster',
        ],
        answer: 1,
        explanation: 'Pods are ephemeral — they can be killed, rescheduled, and get new IPs. A Service selects Pods by label (app: backend) and gives them a stable endpoint. ClusterIP: internal only. NodePort/LoadBalancer: external traffic. Ingress: HTTP routing with hostnames.',
      },
      {
        q: 'What is the difference between a Kubernetes ConfigMap and a Secret?',
        options: [
          'ConfigMaps store binary data; Secrets store text configuration',
          'ConfigMaps store non-sensitive configuration (env vars, config files) in plain text; Secrets store sensitive data (passwords, tokens) with base64 encoding and access controls',
          'Secrets are encrypted at rest by default; ConfigMaps are not stored in etcd',
          'There is no difference — use whichever is convenient',
        ],
        answer: 1,
        explanation: 'ConfigMaps: database hostnames, feature flags, config.yaml files. Secrets: DB passwords, API keys, TLS certificates. Secrets get base64-encoded (not encrypted by default — enable etcd encryption at rest). RBAC policies restrict which Pods can mount Secrets.',
      },
      {
        q: 'What does a Kubernetes HorizontalPodAutoscaler (HPA) do?',
        options: [
          'Automatically upgrades Pods to larger node types',
          'Scales the number of Pod replicas up or down based on observed metrics (e.g., CPU utilization, custom metrics) to match demand',
          'Distributes Pods evenly across all availability zones',
          'Automatically restarts crashed Pods to maintain availability',
        ],
        answer: 1,
        explanation: 'HPA watches metrics (default: CPU%) and adjusts replica count: if CPU > 70% → scale up pods; if CPU < 20% → scale down. This handles traffic spikes without over-provisioning. For custom metrics (request latency, queue depth), use the custom metrics API with KEDA.',
      },
      {
        q: 'What is a Kubernetes liveness probe and why is it needed?',
        options: [
          'A probe that checks if a Pod is ready to receive traffic before routing to it',
          'A periodic health check that Kubernetes runs against a container — if it fails repeatedly, Kubernetes restarts the container automatically',
          'A monitoring tool that sends alerts when a Pod crashes',
          'A resource limit that prevents a Pod from using too much memory',
        ],
        answer: 1,
        explanation: 'Without a liveness probe, a deadlocked or hung container stays running but serves no traffic — Kubernetes doesn\'t know it\'s broken. A liveness probe (HTTP GET /health, TCP check, or exec command) detects this. If it fails consecutively (failureThreshold times), Kubernetes kills and restarts the container.',
      },
    ],
  },

  // ─── NEW: DevSecOps & Security Scanning ───────────────────────────────────
  security: {
    title: 'Security & DevSecOps',
    roleTag: 'DevSecOps',
    questions: [
      {
        q: 'What is the difference between SAST and DAST in application security?',
        options: [
          'SAST scans running applications; DAST analyzes source code statically',
          'SAST (Static Application Security Testing) analyzes source code without running it; DAST (Dynamic Application Security Testing) tests a running application by sending requests and observing responses',
          'SAST is for containerized apps; DAST is for serverless functions',
          'They are the same tool — just different vendor branding',
        ],
        answer: 1,
        explanation: 'SAST (e.g., SonarQube, Semgrep) catches issues at code review time: SQL injection patterns, hardcoded secrets, unsafe deserialization. DAST (e.g., OWASP ZAP, Burp Suite) finds runtime issues like missing headers, auth bypasses, and XSS that only appear when the app is actually running.',
      },
      {
        q: 'What vulnerability does Trivy scan for in container images?',
        options: [
          'Only Python library vulnerabilities (pip packages)',
          'Known CVEs (Common Vulnerabilities and Exposures) in OS packages, language dependencies (npm, pip, go modules), and misconfigurations in Dockerfiles and IaC',
          'Network firewall rule misconfigurations only',
          'Memory leaks and CPU performance issues in running containers',
        ],
        answer: 1,
        explanation: 'Trivy by Aqua Security scans container images layer-by-layer, checking OS packages (apt, yum), language packages (requirements.txt, package.json), and IaC files (Terraform, Kubernetes manifests). It maps findings to CVE IDs with severity: CRITICAL, HIGH, MEDIUM, LOW. Integrate into CI/CD to block deployments with critical CVEs.',
      },
      {
        q: 'What is secrets management and why is HashiCorp Vault used for it?',
        options: [
          'Storing passwords in environment variables in Kubernetes Secrets',
          'Centralizing storage, access control, and rotation of secrets (API keys, DB passwords, TLS certs) with audit logging, dynamic secret generation, and fine-grained policies',
          'Encrypting .env files with a master password',
          'A Git pre-commit hook that blocks committing passwords',
        ],
        answer: 1,
        explanation: 'Vault addresses the "secret zero" problem. Instead of static DB passwords in K8s Secrets, Vault generates dynamic credentials (valid 1 hour, then auto-revoked). Apps authenticate to Vault using their service identity (AWS IAM, K8s ServiceAccount) and get short-lived secrets. All access is logged and auditable.',
      },
      {
        q: 'What does the principle of "least privilege" mean in cloud security?',
        options: [
          'Give all developers admin access to prevent bottlenecks',
          'Grant each user, service, or process only the minimum permissions required to perform its specific function — nothing more',
          'Restrict all access until a security audit is complete',
          'Use the cheapest cloud tier to minimize the attack surface',
        ],
        answer: 1,
        explanation: 'Least privilege limits blast radius: if an attacker compromises a service with read-only S3 access to one bucket, they can\'t delete data or access other buckets. In AWS, this means scoped IAM roles per service. In Kubernetes, it means RBAC policies per namespace. Auditing unused permissions regularly keeps systems secure.',
      },
    ],
  },
};
