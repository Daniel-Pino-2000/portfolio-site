// Single source of truth for site content, transcribed from
// Daniel_Pino_Resume_Standard_2026-12-28 (.docx/.pdf; the PDF is also
// public/Daniel_Pino_Resume.pdf). `projects` may go deeper than the
// one-page resume and is ordered with the strongest projects first; the
// deeper TreasuredWord and CodeHired AI details come from
// Daniel_Pino_Resume_AI_Engineer_2026-12-11 and CodeHired's docs/agent_eval.md.

export interface ContactInfo {
  name: string
  title: string
  location: string
  phone: string
  email: string
  github: string
  githubHandle: string
  linkedin: string
  linkedinHandle: string
  resumePdfPath: string
}

export const contact: ContactInfo = {
  name: 'Daniel Pino',
  title: 'Software Engineer · Android & Full-Stack',
  location: 'Homestead, FL',
  phone: '786-926-0720',
  email: 'pinoponedaniel@gmail.com',
  github: 'https://github.com/Daniel-Pino-2000',
  githubHandle: 'github.com/Daniel-Pino-2000',
  linkedin: 'https://www.linkedin.com/in/daniel-pino-dev',
  linkedinHandle: 'linkedin.com/in/daniel-pino-dev',
  resumePdfPath: '/Daniel_Pino_Resume.pdf',
}

export const summary =
  'Software engineer and Magna Cum Laude Computer Science graduate (FIU, 3.8 GPA) who ships complete products. My flagship, TreasuredWord, is a 10-language Android app live on Google Play, backed by a Ktor/PostgreSQL API I built and deployed, an LLM-powered assistant, and search by meaning. CodeHired is a live job board with a tool-calling AI agent, tested with trajectory evals and built so it never saves anything without the user’s confirmation. I also build full-stack web apps (FastAPI + React, Express + TypeScript) and desktop tools, with 1,900+ automated tests and CI across my projects. Fluent in English and Spanish.'

export interface SkillGroup {
  label: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Kotlin', 'TypeScript', 'JavaScript', 'Python', 'Java', 'SQL', 'C', 'C++'],
  },
  {
    label: 'Mobile',
    items: [
      'Android SDK',
      'Jetpack Compose',
      'Material 3',
      'MVVM',
      'Coroutines & Flow',
      'Room/SQLite',
      'WorkManager',
      'Media3',
      'Glance widgets',
      'Credential Manager',
      'Firebase',
      'Google Play publishing',
    ],
  },
  {
    label: 'Backend & Web',
    items: [
      'Ktor',
      'Exposed',
      'FastAPI',
      'SQLAlchemy',
      'Node.js',
      'Express',
      'React',
      'Next.js',
      'Vite',
      'Tailwind CSS',
      'PostgreSQL',
      'MySQL',
      'SQLite/Turso',
      'REST APIs (OpenAPI, JWT/OAuth2)',
    ],
  },
  {
    label: 'AI & LLMs',
    items: [
      'LLM integration',
      'Tool-calling agents',
      'MCP',
      'Cloudflare Workers AI',
      'Groq',
      'Ollama',
      'OpenAI-compatible APIs',
      'Structured outputs',
      'Prompt engineering',
      'Prompt-injection defenses',
      'Embeddings & pgvector',
      'LLM evals (trajectory, held-out, blind A/B)',
      'Claude Code',
    ],
  },
  {
    label: 'DevOps & Testing',
    items: [
      'Git',
      'GitHub Actions',
      'Docker',
      'AWS (S3, Cognito, Secrets Manager, KMS, CloudWatch)',
      'Render',
      'Vercel',
      'Neon',
      'Flyway',
      'Alembic',
      'JUnit',
      'pytest',
      'Playwright',
      'detekt',
      'Gradle',
    ],
  },
  {
    label: 'Other',
    items: [
      'Fluent in English and Spanish',
      'Agile workflow (GitHub Issues, milestones, PR reviews)',
      'Object-oriented design',
    ],
  },
]

export interface EducationItem {
  degree: string
  school: string
  location: string
  date: string
  detail?: string
}

export const education: EducationItem = {
  degree: 'Bachelor of Science in Computer Science',
  school: 'Florida International University',
  location: 'Miami, FL',
  date: 'August 2026',
  detail: 'Magna Cum Laude · GPA: 3.8 · Dean’s List, 6 consecutive terms',
}

export interface Honor {
  title: string
  description: string
}

export const honors: Honor[] = [
  {
    title: 'Academic Achievement Award',
    description:
      'Knight Foundation School of Computing & Information Sciences, FIU Tech Talent Academy (2026); recognized for outstanding academic performance among top students in the program.',
  },
]

export interface Certification {
  name: string
  issuer: string
  date: string
}

export const certifications: Certification[] = [
  { name: 'Associate Developer (ODC)', issuer: 'OutSystems', date: 'February 2026' },
  { name: 'Professional Communications', issuer: 'Southwest Airlines', date: 'June 2026' },
]

export interface ExperienceItem {
  role: string
  organization: string
  location: string
  date: string
  bullets: string[]
}

export const experience: ExperienceItem[] = [
  {
    role: 'Software Developer (Internship)',
    organization: 'Archangel Education + Technology',
    location: 'North Miami Beach, FL',
    date: 'August 2026 – October 2026',
    bullets: [
      'Built a classroom feature for PixelEDU, a campus communications and device management platform (Next.js, React, Node.js, PostgreSQL), that lets professors schedule Android screens, send slides, layouts, and videos to them, and run timed class activities; resolved conflicts when several screens were scheduled at once.',
      'Fixed a race condition between concurrent requests sharing one API key by adding a request queue, and worked with the IT department on assigning keys following best practices.',
      'Integrated Canva so users can import and edit slides and layouts, then send them to screens via the Radix device management API.',
      'Co-developed AI features with a coworker: a Claude Opus assistant that turns requests into screen commands, and a slide improvement tool, testing multiple models, including Gemini.',
      'Met with professors, stakeholders, and the PM, improved the feature based on their feedback, and wrote documentation.',
      'Used AWS S3 for media, Cognito for accounts, Secrets Manager and KMS for credentials, and CloudWatch for monitoring.',
    ],
  },
  {
    role: 'Programming Tutor',
    organization: 'Miami Dade College',
    location: 'Homestead, FL',
    date: 'November 2024 – August 2026',
    bullets: [
      'Tutored 12+ students weekly, one-on-one and in small groups, on programming fundamentals, data structures, algorithms, object-oriented design, and debugging.',
      'Designed and led hands-on workshops that turned abstract CS concepts into practical coding exercises for students at mixed skill levels, helping raise grades and course engagement.',
    ],
  },
  {
    role: 'AI Trainer',
    organization: 'Remotask & DataAnnotation',
    location: 'Remote',
    date: 'September 2023 – August 2024',
    bullets: [
      'Debugged and rewrote AI-generated code across 500+ tasks; the corrected solutions were used to fine-tune code-generation models.',
      'Compared model response variants and wrote targeted prompts to probe model reasoning, delivering technical feedback used to improve output quality.',
    ],
  },
]

export interface ProjectItem {
  name: string
  stack: string[]
  githubUrl: string
  /** App store listing (e.g. Google Play), shown as the card's first link. */
  storeUrl?: string
  /** Hosted demo of a web app, shown as the card's first link. */
  liveUrl?: string
  /** Public API documentation (e.g. FastAPI's /docs), shown next to GitHub. */
  docsUrl?: string
  downloadUrl?: string
  /** Short badge shown next to the name, e.g. "In active development". */
  status?: string
  /** Spans the full width of the grid (use for the flagship project). */
  featured?: boolean
  description: string[]
  /** Upcoming work from the repo's open issues, shown as its own list. */
  inProgress?: string[]
}

export const projects: ProjectItem[] = [
  {
    name: 'TreasuredWord',
    stack: [
      'Kotlin',
      'Jetpack Compose',
      'WorkManager',
      'Media3',
      'Ktor',
      'Exposed',
      'PostgreSQL + pgvector',
      'Cloudflare Workers AI',
    ],
    githubUrl: 'https://github.com/Daniel-Pino-2000/TreasuredWord',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.treasuredword.app',
    status: 'Live on Google Play',
    featured: true,
    description: [
      'Launched a local-first Android Bible app (Kotlin, Jetpack Compose, MVVM, StateFlow, repository layer) on Google Play production with v1.9, released November 28, 2026: Android 7–16, 10 UI languages, and adaptive landscape layouts.',
      'Offline reading with on-demand translation downloads (one streamed request with progress and retry/backoff, replacing ~1,189 per-chapter calls), licensed NASB/AMP versions, chapter audio, verse memorization, full-text search, footnotes, highlights, and notes, plus Glance home-screen widgets, verse images to share or set as wallpaper, six Material 3 color themes, Google Sign-In, and Play in-app updates.',
      'Designed and deployed a Ktor + Exposed + PostgreSQL backend (Docker on Render, Neon) with JWT access/refresh auth, email verification and password reset, Flyway migrations, and rate limiting, kept in sync by a Mutex-serialized WorkManager push-then-pull worker.',
      'Shipped an AI “Bible Helper” (Gemma 4 on Cloudflare Workers AI behind a provider-agnostic, OpenAI-compatible client) that streams answers in 10 languages with verse citations, crisis handling, prompt-injection resistance, per-user daily quotas, and in-app reporting for Google Play’s AI-content policy, at $0/month.',
      'Gated it with a 57-question eval suite and a 20-question held-out set (automated checks, a rubric, blind A/B grading, and a release gate) across 16 prompt versions; naive RAG made answers worse, so shipped embedding-based routing to 70+ reviewed topic guides instead, raising blind-graded Good answers from 45% to 85% (held-out set: 35% to 85%).',
      'Shipped hybrid search by meaning (pgvector vectors plus BM25 keywords, fused by RRF) over 31,102 verses after benchmarking 2 embedding models and 12 ranking variants: a modern translation plus keywords raised hit@10 from 53% to 63% (MRR 0.38 to 0.46), guarded by a 132-query held-out set.',
      'Fixed a cross-thread SQLite transaction crash and an Android 7–11 startup crash; 1,000+ unit tests and GitHub Actions CI cover the app and the server.',
    ],
  },
  {
    name: 'CodeHired',
    stack: [
      'TypeScript',
      'Express 5',
      'React 19',
      'Turso (libSQL)',
      'Python',
      'FastAPI',
      'MCP',
      'Groq (gpt-oss-120b)',
      'Ollama',
      'Vercel',
      'GitHub Actions',
    ],
    githubUrl: 'https://github.com/Daniel-Pino-2000/CodeHired',
    liveUrl: 'https://codehired.vercel.app',
    status: 'Live demo',
    featured: true,
    description: [
      'Built and deployed a US tech-jobs board at $0/month: an Express 5 + TypeScript API and a React 19 + Vite app on Vercel with Turso (libSQL), serving 10,000+ jobs from 12 official or public APIs (Greenhouse, Lever, Ashby, SmartRecruiters, Workable, USAJobs, Adzuna, Jooble, JSearch, and remote job boards), ingested on a GitHub Actions schedule with deduplication, expiry of filled roles, and per-source API budgets.',
      'Added accounts, saved jobs, application tracking, full-text search (SQLite FTS5), and a candidate profile with private resume upload that ranks every job in “Recommended for you”; 800+ unit, API, and Playwright end-to-end tests run in CI.',
      'Built a tool-calling job-search agent in Python (FastAPI, plus an MCP server that Claude Code and other MCP clients can use) with 5 tools: search, job details, deterministic fit scoring, application tracking, and a save that waits for the user. Writes only create a pending action, so the evals recorded 0 unconfirmed writes in any run, even when an injected job posting fooled the model.',
      'Designed a 30-task trajectory eval (tool choice, arguments, write confirmation, and prompt injection via job postings) plus 6 held-out injection tasks; revising tool schemas raised correct first-tool choice from 73% to 92% on a small local model (granite4:tiny-h), and the hosted model (gpt-oss-120b) resisted all 24 prompt-injection tests across four runs.',
      'Shipped an “Am I a good fit?” check: one structured-output call that quotes each hidden deal-breaker (citizenship, clearance, office days, years of experience), with code dropping any quote not found in the posting and letting the model only lower the rule-based score. On 24 labeled postings, Groq’s gpt-oss-120b found 19 of 20 deal-breakers with none wrong, quoted the posting correctly 47 of 47 times, and resisted 3 of 3 injected postings.',
      'Kept it at $0: the agent runs as a Vercel Python function under a daily token budget (80% of Groq’s free tier, 5 messages per account), and every quota-limited feature stops at caps stored in the database.',
    ],
    inProgress: [
      'Tailored resume and cover letter drafts that add no claim missing from the user’s resume',
      'A daily digest of new jobs worth applying to',
      'One model read per posting, shared across users',
      'A Gemini Flash Lite fallback when Groq’s free budget runs out',
      'The tool-schema eval on Groq’s gpt-oss-120b',
    ],
  },
  {
    name: 'BiblioTech',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'MySQL', 'React', 'TypeScript', 'JWT', 'mypy', 'Docker', 'TiDB Cloud'],
    githubUrl: 'https://github.com/Daniel-Pino-2000/BiblioTech',
    liveUrl: 'https://bibliotech-demo.onrender.com',
    docsUrl: 'https://bibliotech-api-l96n.onrender.com/docs',
    status: 'Live demo',
    description: [
      'Built a full-stack technical bookstore with a FastAPI + MySQL REST API (auto-generated OpenAPI docs) and a React 19 + TypeScript frontend, with JWT (OAuth2 password flow) authentication, role-based authorization, and a service layer separating routers, business logic, and ORM models.',
      'Delivered catalog search, ratings and comments, a shopping cart, and per-user wishlists, backed by Alembic-versioned migrations, SQLAlchemy 2.0 typed models checked with mypy, a 32-test pytest suite, and Docker Compose for local dev.',
      'Deployed it live at $0/month: the API as a Docker web service and the frontend as a static site on Render (declared in a render.yaml Blueprint), with a TiDB Cloud database over TLS, a health check, an idempotent demo-data seed, and one-click demo login. GitHub Actions CI runs mypy and the tests, and applies the migrations to a real TiDB server.',
    ],
  },
  {
    name: 'FastFinder',
    stack: ['Kotlin', 'Compose Desktop', 'Apache Lucene', 'Coroutines', 'JUnit 5'],
    githubUrl: 'https://github.com/Daniel-Pino-2000/FastFinder',
    downloadUrl: 'https://github.com/Daniel-Pino-2000/FastFinder/releases/latest/download/FastFinder-latest.msi',
    description: [
      'Built a Windows desktop search engine (Kotlin, Compose Desktop) that indexes local storage with a parallel, work-stealing fork-join walk into Apache Lucene, about 2x faster than a single-threaded walk (30K files, 28 cores), with debounced search-as-you-type, filtering and sorting, and cancellable searches.',
      'Made index rebuilds crash-safe (fresh temp directory, single-rename swap, rollback on failure) and added opt-in NTFS USN Journal reads for instant incremental updates; shipped an MSI installer with CI running 70+ JUnit 5 tests and detekt.',
    ],
  },
  {
    name: 'Tadu',
    stack: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Room'],
    githubUrl: 'https://github.com/Daniel-Pino-2000/Tadu',
    description: [
      'Built an offline-first Android task manager (MVVM + repository layer) with Firebase Authentication and Firestore sync and Room persistence: deadlines, priorities, labels, location tags, search, and a calendar view.',
      'Scheduled reminders with AlarmManager and a BroadcastReceiver, rescheduled by a BootReceiver after a device restart.',
    ],
  },
  {
    name: 'DocGo',
    stack: ['Next.js', 'TypeScript', 'Tiptap', 'Drizzle', 'PostgreSQL (Neon)', 'Playwright'],
    githubUrl: 'https://github.com/Daniel-Pino-2000/DocGo',
    liveUrl: 'https://docgo-blush.vercel.app',
    status: 'Live demo',
    description: [
      'Built and deployed a document editor with rich-text formatting, autosave that never overwrites newer changes, and .txt, .md and .docx import.',
      'Added sharing with editor and viewer roles, covered by 91 unit and API tests, a Playwright end-to-end test, and CI.',
    ],
  },
]
