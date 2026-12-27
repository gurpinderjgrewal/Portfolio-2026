/* All the words on the site live here. Edit this file to change the content. */
export type Accent = "lav" | "lime" | "sky" | "sun" | "pink";

export type Bar = {
  label: "before" | "after";
  /** Length of the bar, in percent of the longest one. */
  width: number;
  value: string;
};
export type Result = { headline: string; accent: Accent; text: string; bars: [Bar, Bar] };
export type Job = { role: string; org: string; when: string; accent: Accent; points: string[] };
export type Project = {
  name: string;
  accent: Accent;
  art: "pantry" | "recipes" | "calendar";
  text: string;
  stack: string;
};
export type SkillGroup = { name: string; accent: Accent; skills: string[] };

export const profile = {
  name: "Gurpinder Grewal",
  email: "gurpindergrewal@cmail.carleton.ca",
  linkedin: "https://linkedin.com/in/gurpinder-grewal",
  github: "https://github.com/gurpinderjgrewal",
  /** File in the `public` folder. Replace that file to update the resume. */
  resume: "/gurpinder-grewal-resume.pdf",
  intro:
    "AI and backend engineer. I build AI systems that hold up in production, and I graduate from Carleton University in April 2027.",
};

export const education = {
  school: "Carleton University",
  detail: "Software engineering, September 2022 to April 2027",
  courses: "Data Structures, Computer Vision, Real-Time Concurrent Systems, Human Computer Interaction",
};

export const results: Result[] = [
  {
    headline: "50,000+",
    accent: "lime",
    text: "documents a day through an ingestion pipeline I architected at National Defence. Time to process each document:",
    bars: [
      {
        label: "before",
        width: 100,
        value: "12 s",
      },
      {
        label: "after",
        width: 58.3,
        value: "7 s",
      },
    ],
  },
  {
    headline: "0.68 to 0.83",
    accent: "sky",
    text: "F1-score, after fine-tuning Mistral-7B with LoRA for an enterprise RAG pipeline at National Defence.",
    bars: [
      {
        label: "before",
        width: 82,
        value: "0.68",
      },
      {
        label: "after",
        width: 100,
        value: "0.83",
      },
    ],
  },
  {
    headline: "850 to 140 ms",
    accent: "pink",
    text: "p99 response time at Statistics Canada, after adding multi-tier Redis caching.",
    bars: [
      {
        label: "before",
        width: 100,
        value: "850 ms",
      },
      {
        label: "after",
        width: 16.5,
        value: "140 ms",
      },
    ],
  },
  {
    headline: "$6k to $4.2k",
    accent: "sun",
    text: "monthly cloud cost, after automating infrastructure clean-up with Terraform.",
    bars: [
      {
        label: "before",
        width: 100,
        value: "$6k",
      },
      {
        label: "after",
        width: 70,
        value: "$4.2k",
      },
    ],
  },
];

export const jobs: Job[] = [
  {
    role: "AI Engineer Intern",
    org: "National Defence",
    when: "May to Aug 2026",
    accent: "lime",
    points: [
      "Architected an asynchronous ingestion pipeline with FastAPI, Celery and Redis, separating heavy parsing from client requests.",
      "Ran chunking and embedding in parallel into Azure Cosmos DB, cutting time per document from 12 s to 7 s.",
      "Containerized scraping services with multi-stage Docker builds, cutting CI/CD builds from 10 minutes to under 5.",
      "Added structured logging and Azure Monitor telemetry, reducing average issue-resolution time by 30%.",
    ],
  },
  {
    role: "Data Scientist Intern",
    org: "National Defence",
    when: "May to Dec 2025",
    accent: "sky",
    points: [
      "Engineered a RAG pipeline on AWS SageMaker, fine-tuning Mistral-7B with LoRA on domain data.",
      "Led the design of an automated RAG evaluation framework with RAGAS and presented findings to stakeholders.",
      "Integrated AWS Bedrock Guardrails for safety and PII masking, reducing invalid responses by 30%.",
      "Automated infrastructure with Terraform, taking monthly cost from $6k to $4.2k.",
    ],
  },
  {
    role: "Software Developer Intern",
    org: "Statistics Canada",
    when: "Jan to Apr 2025",
    accent: "pink",
    points: [
      "Combined BM25, vector embeddings and semantic reranking in Azure AI Search, improving top-5 precision by 18% for bilingual queries.",
      "Streamed LLM responses over Server-Sent Events, cutting time to first token from 4.2 s to under 600 ms.",
      "Configured Kubernetes deployments across dev, staging and prod with zero-downtime releases.",
      "Traced API bottlenecks and added multi-tier Redis caching, cutting p99 response time from 850 ms to 140 ms.",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "Second Kitchen",
    accent: "lav",
    art: "pantry",
    text: "Photograph your kitchen and get a structured pantry list. Gemini Vision detects and classifies the food. Compressing photos on the phone took processing from 5.8 s to 2.1 s.",
    stack: "React Native, FastAPI, PostgreSQL, Gemini API",
  },
  {
    name: "Recipe management API",
    accent: "sun",
    art: "recipes",
    text: "A data model and API designed together around how people search for recipes, including by ingredient.",
    stack: "Python, FastAPI, PostgreSQL, Alembic",
  },
  {
    name: "Presentation scheduler",
    accent: "sky",
    art: "calendar",
    text: "Finds a time when a professor and every assigned student are free, then validates the booking.",
    stack: "Java, Spring Boot. Team project at Carleton",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    name: "AI and machine learning",
    accent: "lime",
    skills: [
      "RAG",
      "Intelligent agents",
      "LLM fine-tuning (LoRA)",
      "RAGAS evaluation",
      "Bedrock Guardrails",
      "Vector embeddings",
      "Semantic search",
      "PyTorch",
    ],
  },
  {
    name: "Backend",
    accent: "sky",
    skills: ["FastAPI", "Celery", "Redis", "Server-Sent Events", "WebSockets"],
  },
  {
    name: "Cloud and DevOps",
    accent: "pink",
    skills: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform", "CI/CD"],
  },
  {
    name: "Data",
    accent: "sun",
    skills: ["PostgreSQL", "Azure Cosmos DB", "Snowflake"],
  },
  {
    name: "Languages",
    accent: "lav",
    skills: ["Python", "Go", "Java", "TypeScript", "C", "SQL", "Bash"],
  },
];
