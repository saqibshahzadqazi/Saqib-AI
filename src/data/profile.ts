/**
 * Single source of truth for every piece of content on the site.
 * Everything here is transcribed from Saqib's CV — edit this file and the
 * whole portfolio updates. No component hard-codes copy.
 */

export const profile = {
  name: "Saqib Shahzad Qazi",
  shortName: "Saqib",
  initials: "SQ",
  role: "Senior AI/ML Engineer",
  tagline: "GenAI & Agentic Systems",
  location: "Virginia, USA",
  availability: "Open to full-time, contract-to-hire & trial engagements",
  workModel: "Fully remote (US) · async, agile delivery",
  email: "saqib.shahzad.se@gmail.com",
  phone: "(201) 479-4770",
  phoneHref: "+12014794770",
  links: {
    linkedin: "https://www.linkedin.com/in/saqib-shahzad-qazi-aa0b083b1/",
    github: "https://github.com/saqibshahzadqazi",
    portfolio: "https://saqibshahzadqazi.github.io/portfolio/"
  },
  /** Rotating words in the hero headline. */
  rotatingRoles: [
    "Multi-Agent Systems",
    "LLM Engineering",
    "Enterprise RAG",
    "Voice AI",
    "AI Safety & Guardrails"
  ],
  intro:
    "I design and ship production AI systems — multi-agent orchestration, retrieval over hundreds of thousands of enterprise documents, and LLM inference that stays fast and safe under real load. My work lives in the places where mistakes are expensive: banking compliance, healthcare, GRC, and payroll.",
  about: [
    "I'm a Senior AI/ML Engineer focused on GenAI and agentic systems. Over the last seven years I've moved from analytics and classical ML into building the LLM platforms that enterprises actually put in front of auditors, clinicians, and compliance teams.",
    "Most of what I build is agentic: planner / tool-use / verifier pipelines with memory, fallback strategies, and human-in-the-loop escalation. The interesting part is rarely the model — it's the guardrails, the confidence scoring, the tenant isolation, and the eval suite that lets you ship into a regulated environment without flinching.",
    "I've led a Tier-1 North American bank engagement under NDA, productionised inference at 1.5M+ requests/day, and mentored a four-engineer ML pod on prompt versioning, drift monitoring, and automated rollback."
  ]
} as const;

export type Stat = {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  detail: string;
};

export const stats: Stat[] = [
  {
    value: 7,
    suffix: "+",
    label: "Years in ML & AI",
    detail: "From BI and classical ML to production GenAI platforms"
  },
  {
    value: 1.5,
    suffix: "M+",
    label: "Requests / day",
    detail: "LLM inference served at p95 under 300ms"
  },
  {
    value: 800,
    suffix: "K+",
    label: "Documents in RAG",
    detail: "HR, payroll & compliance corpus with hybrid retrieval"
  },
  {
    value: 65,
    suffix: "%",
    label: "Manual effort cut",
    detail: "Case-handling time removed from HR operations"
  }
];

export type SkillGroup = {
  title: string;
  icon: string;
  summary: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Agentic AI & Orchestration",
    icon: "agents",
    summary:
      "Multi-agent system design with tool use, memory, human-in-the-loop escalation, and fallback strategies across autonomous pipelines.",
    items: ["CrewAI", "LangGraph", "AutoGen", "ReAct reasoning", "Tool use", "HITL escalation"]
  },
  {
    title: "LLM Engineering",
    icon: "llm",
    summary:
      "Prompt engineering, chaining, and RAG over vector stores — agent pipelines that turn natural language into safe, structured actions.",
    items: ["LangChain", "GPT-4o", "Claude models", "Open-source LLMs", "Pinecone", "FAISS", "Chroma"]
  },
  {
    title: "Enterprise AI Solutions",
    icon: "enterprise",
    summary:
      "AI assistants for GRC, banking compliance, procurement, and document intelligence with guardrails and validation layers.",
    items: ["GRC assistants", "Compliance intelligence", "Procurement automation", "Document AI", "Confidence scoring"]
  },
  {
    title: "Voice AI",
    icon: "voice",
    summary:
      "Real-time telephony pipelines with LLM-driven conversation logic and HIPAA-aware audio design — no audio persistence.",
    items: ["Vapi.ai", "Azure STT/TTS", "Groq", "Real-time telephony", "Conversation design"]
  },
  {
    title: "Python & API Stack",
    icon: "python",
    summary: "Production APIs, async services, and inference endpoints built to hold up under sustained traffic.",
    items: ["FastAPI", "Flask", "Dash", "pandas", "NumPy", "scikit-learn", "TensorFlow", "PyTorch"]
  },
  {
    title: "Data Engineering",
    icon: "data",
    summary:
      "Production-grade ETL with automated ingestion from APIs, databases, and documents — OCR workflows feeding downstream LLM reasoning.",
    items: ["Airflow", "Python ETL", "Tesseract OCR", "API ingestion", "Snowflake", "SQL"]
  },
  {
    title: "Cloud & DevOps",
    icon: "cloud",
    summary: "Deploying and scaling production AI services across the three major clouds.",
    items: ["AWS Lambda", "API Gateway", "GCP", "Azure", "Docker", "Kubernetes", "CI/CD"]
  },
  {
    title: "AI Safety & Reliability",
    icon: "shield",
    summary:
      "The layer that makes enterprise deployment possible: scoring, isolation, and audit-ready traces on every answer.",
    items: [
      "Confidence scoring",
      "Hallucination mitigation",
      "RBAC",
      "Tenant isolation",
      "Audit logging",
      "LLM-as-judge evals"
    ]
  },
  {
    title: "Analytics & Visualization",
    icon: "chart",
    summary: "Decision-critical dashboards backed by strong SQL across relational and enterprise data systems.",
    items: ["Power BI", "Dash", "Plotly", "SQL", "Snowflake", "KPI modelling"]
  }
];

/** Tags for the rotating 3D skill sphere. */
export const orbitTags: string[] = [
  "LangGraph",
  "CrewAI",
  "AutoGen",
  "LangChain",
  "GPT-4o",
  "Claude",
  "RAG",
  "Pinecone",
  "FAISS",
  "Chroma",
  "FastAPI",
  "PyTorch",
  "TensorFlow",
  "scikit-learn",
  "Airflow",
  "Kubernetes",
  "Docker",
  "AWS",
  "GCP",
  "Azure",
  "Snowflake",
  "Vapi.ai",
  "Plotly",
  "Power BI"
];

export type Experience = {
  role: string;
  company: string;
  meta: string;
  period: string;
  start: string;
  summary: string;
  bullets: string[];
  stack: string[];
};

export const experiences: Experience[] = [
  {
    role: "Senior AI/ML Engineer",
    company: "TriNet",
    meta: "Enterprise GRC & Procurement AI",
    period: "Jul 2025 – May 2026",
    start: "2025",
    summary:
      "Built AI-powered GRC and procurement assistants for auditors, risk managers, and procurement teams, including a Tier-1 banking engagement under NDA.",
    bullets: [
      "Architected and delivered AI-powered GRC and procurement assistants, letting auditors, risk managers, and procurement teams query policies, controls, vendors, and risks through natural language.",
      "Led a banking-sector engagement with a Tier-1 North American bank (under NDA), building a compliance intelligence layer over their regulatory schema — automating control mapping, audit evidence retrieval, and regulatory reporting with LLM-powered RAG pipelines.",
      "Designed safe multi-table agentic query pipelines across complex enterprise schemas with full role-based access control and tenant isolation, cutting audit preparation time by 60–70%.",
      "Integrated LLM agents with backend APIs for risk summaries, compliance dashboards, and policy gap analysis, with guardrails and confidence scoring to meet enterprise and regulatory standards.",
      "Collaborated across product, compliance, and engineering to align AI outputs with real enterprise workflows and audit requirements."
    ],
    stack: ["LangChain", "GPT-4o", "RAG", "RBAC", "FastAPI", "Pinecone"]
  },
  {
    role: "AI/ML Engineer — GenAI & Enterprise Systems",
    company: "CureMD RCM",
    meta: "Multi-agent HR & benefits automation",
    period: "Jul 2021 – Jun 2025",
    start: "2021",
    summary:
      "Owned a multi-agent GenAI platform and the AI safety layer behind it, serving 1.5M+ inference requests a day into compliance-sensitive HR environments.",
    bullets: [
      "Architected a multi-agent GenAI platform (planner, tool-use, and verifier stages) automating end-to-end employee onboarding and benefits-resolution workflows, cutting manual case-handling time by 65% across HR operations.",
      "Built a production RAG system over 800K+ HR policy, payroll, and compliance documents with hybrid retrieval and re-ranking — improving answer relevance by 38% and reducing hallucinated responses by 50%.",
      "Productionised LLM inference services handling 1.5M+ requests/day at p95 under 300ms using async FastAPI, request batching, and Kubernetes autoscaling, lowering compute cost per query by 40%.",
      "Established the team's AI safety and evaluation layer — confidence scoring, hallucination detection, RBAC, and an LLM-as-judge eval suite across 12+ quality dimensions — enabling regression-gated releases.",
      "Led and mentored a 4-engineer ML pod, setting standards for prompt versioning, guardrails, and MLOps (CI/CD, drift monitoring, automated rollback) that cut time-to-production for new AI features by 45%."
    ],
    stack: ["Multi-agent", "FastAPI", "Kubernetes", "Hybrid RAG", "LLM-as-judge", "MLOps"]
  },
  {
    role: "Data Scientist & ML Engineer",
    company: "Mind Maze",
    meta: "Leading GenAI · analytics & BI",
    period: "Dec 2018 – Jun 2021",
    start: "2018",
    summary:
      "Led an analytics team building enterprise KPI dashboards, then introduced LLM-powered reporting and OCR automation on top of them.",
    bullets: [
      "Led a team of 5 analysts building enterprise-wide KPI dashboards used by senior leadership for weekly decision-making across sales, product, and marketing.",
      "Analysed 10M+ data rows across marketing, finance, and operations, delivering insights that contributed to a 15% revenue lift and quarterly C-level planning.",
      "Initiated and delivered an LLM-powered business intelligence reporting engine using LangChain — agents summarise KPI data, surface anomalies, and auto-generate executive briefings.",
      "Designed and deployed an OCR-powered text extraction and auto-summarisation pipeline with Tesseract and LangChain, improving document processing speed by 50%.",
      "Automated reporting pipelines with Python and Excel macros, reducing manual reporting time by 40%."
    ],
    stack: ["LangChain", "Tesseract", "Power BI", "Python", "SQL", "Plotly"]
  }
];

export type Project = {
  name: string;
  category: string;
  blurb: string;
  bullets: string[];
  stack: string[];
  metrics: {value: string; label: string}[];
  accent: "cyan" | "violet" | "sky" | "emerald" | "amber";
};

export const projects: Project[] = [
  {
    name: "Agentic Procurement Intelligence Platform",
    category: "Multi-Agent Systems",
    accent: "cyan",
    blurb:
      "A fully autonomous multi-agent procurement workflow — Intake, Vendor Intelligence, Approval Orchestrator, and Audit Trail agents resolving purchase orders from natural language with zero manual triage.",
    bullets: [
      "Architected a fully autonomous multi-agent procurement workflow (Intake, Vendor Intelligence, Approval Orchestrator, Audit Trail) enabling natural-language PO resolution with zero manual triage.",
      "Built a Pinecone vector store over 50K+ procurement documents for real-time clause retrieval and contract risk flagging.",
      "Integrated live ERP APIs with guardrails for spend-threshold enforcement and human-in-the-loop escalation on high-value decisions.",
      "Deployed on AWS Lambda + API Gateway with a FastAPI backend and audit-ready logging, compatible with enterprise GRC and SOX requirements."
    ],
    stack: ["CrewAI", "LangChain", "GPT-4o", "FastAPI", "Pinecone", "AWS"],
    metrics: [
      {value: "55%", label: "Cycle time cut"},
      {value: "50K+", label: "Docs indexed"},
      {value: "0", label: "Manual triage"}
    ]
  },
  {
    name: "Enterprise GRC & Compliance Intelligence",
    category: "Enterprise RAG",
    accent: "violet",
    blurb:
      "An AI-driven governance, risk, and compliance platform letting auditors query controls, risks, and policies in natural language across complex enterprise schemas — deployed with a Tier-1 North American bank under NDA.",
    bullets: [
      "Led end-to-end development of an AI-driven GRC platform for querying controls, risks, and policies via natural language, using LLM-powered RAG pipelines with validation layers and confidence scoring.",
      "Banking-sector deployment with a Tier-1 North American bank (under NDA) automated regulatory control mapping, compliance gap analysis, and audit evidence generation.",
      "Built role-based access controls, tenant isolation, and explainability traces across multi-client deployments.",
      "Cut manual audit preparation time by 60–70% and improved audit decision turnaround by 40%."
    ],
    stack: ["LangChain", "GPT-4o", "RAG", "Pinecone", "FastAPI"],
    metrics: [
      {value: "60–70%", label: "Audit prep cut"},
      {value: "40%", label: "Faster decisions"},
      {value: "Tier-1", label: "Bank deployment"}
    ]
  },
  {
    name: "Voice AI Patient Registration System",
    category: "Voice AI",
    accent: "sky",
    blurb:
      "A production voice agent answering real U.S. phone calls — holding natural LLM-driven conversations to collect and validate patient demographics, then persisting confirmed records with a full audit trail.",
    bullets: [
      "Built a production-ready voice AI agent answering real U.S. phone calls, collecting patient demographics, validating input in real time, and persisting confirmed records to PostgreSQL with duplicate detection and a soft-delete audit trail.",
      "Architected a 4-layer pipeline: Vapi.ai (telephony + STT/TTS), GPT-4o-mini (conversation logic), FastAPI (validation + business logic), PostgreSQL.",
      "Deployed on Railway with a live REST API, full CRUD, and a web dashboard for record management.",
      "Implemented UUID primary keys for horizontal scalability, async endpoints for concurrent call handling, and HIPAA-aware data design with no audio persistence."
    ],
    stack: ["Vapi.ai", "GPT-4o-mini", "FastAPI", "PostgreSQL", "Railway"],
    metrics: [
      {value: "4-layer", label: "Pipeline"},
      {value: "HIPAA", label: "Aware design"},
      {value: "Live", label: "REST API"}
    ]
  },
  {
    name: "OMANI Therapist Voice",
    category: "Voice AI · Mental Health",
    accent: "emerald",
    blurb:
      "A real-time, voice-only mental-health chatbot delivering culturally sensitive therapy in Omani Arabic, with dual-model emotion detection and crisis-keyword safety screening at sub-20s end-to-end latency.",
    bullets: [
      "Engineered a real-time voice-only mental-health chatbot in Omani Arabic, achieving sub-20s end-to-end latency (avg. 12–15s) across Azure STT, dual-model emotion detection, safety screening, GPT-4o/Claude Opus 4 response, and Azure TTS.",
      "Fine-tuned a Hugging Face emotion model on annotated Omani Arabic phrases with CBT-based therapy response generation.",
      "Implemented crisis-keyword safety screening with escalation protocols and cultural embeddings for authentic dialect adaptation.",
      "Deployed on Docker at zero monthly cost using Azure Free Tier and Groq free-tier inference, with HIPAA-aware logging and Kubernetes-compatible architecture."
    ],
    stack: ["Azure STT/TTS", "GPT-4o", "Claude Opus 4", "Groq", "Flask", "Docker", "Hugging Face"],
    metrics: [
      {value: "12–15s", label: "Avg. latency"},
      {value: "$0", label: "Monthly cost"},
      {value: "CBT", label: "Response model"}
    ]
  },
  {
    name: "Healthcare Readmission Risk Prediction",
    category: "ML + GenAI",
    accent: "amber",
    blurb:
      "A predictive XGBoost model over a 1M-row dataset with a real-time Dash command centre — automated risk scoring for 200K patients that cut readmissions and saved millions annually.",
    bullets: [
      "Engineered a predictive XGBoost model on a 1M-row dataset with 5-fold cross-validation, automating risk scoring for 200K test patients — reducing readmissions by 15% and saving $3.5M annually.",
      "Built a real-time Dash dashboard with a Flask API delivering 30-second updates across 6 visualisations for 1K daily patient queries, cutting intervention delays by 30% and saving $1.2M in operational costs.",
      "Identified a 15% winter readmission spike in the 61–80 age group across 600K records, optimising resource allocation to reduce peak-season readmissions by 10% and save a further $2M."
    ],
    stack: ["XGBoost", "Dash", "Flask", "Plotly", "scikit-learn"],
    metrics: [
      {value: "$3.5M", label: "Annual savings"},
      {value: "1M", label: "Row dataset"},
      {value: "15%", label: "Readmissions cut"}
    ]
  }
];

export type Education = {
  degree: string;
  school: string;
  period: string;
  detail: string;
};

export const education: Education[] = [
  {
    degree: "M.S. Computer Science",
    school: "Superior University, Lahore",
    period: "Sep 2015 – Aug 2017",
    detail: "Graduate study in computer science, with the machine learning foundation the rest of my career is built on."
  },
  {
    degree: "B.S. Computer Science",
    school: "FAST University, Lahore",
    period: "Jul 2011 – Jun 2015",
    detail: "Core CS — algorithms, data structures, mathematics, and software engineering."
  }
];

export const navItems = [
  {id: "home", label: "Home"},
  {id: "about", label: "About"},
  {id: "expertise", label: "Expertise"},
  {id: "experience", label: "Experience"},
  {id: "work", label: "Work"},
  {id: "education", label: "Education"},
  {id: "contact", label: "Contact"}
] as const;
