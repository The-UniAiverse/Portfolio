// Job-ready programs for individuals: the main thing the Academy sells (app/academy/page.tsx and
// app/academy/[slug]/page.tsx). Corporate courses live in data/training.data.ts and on /academy/teams.
//
// TEAM REVIEW: curricula, projects and roles below are a first draft. Durations are only set where the team
// confirmed them (DSA and MERN / MEAN: 12 weeks). Never add placement rates, guarantees, salaries or prices
// here; placement numbers come from data/placements.data.ts so they are always true.

export type StartFrom = 'beginner' | 'coder' | 'developer'

export const startFrom: Record<StartFrom, { label: string; text: string }> = {
  beginner: { label: 'Beginner friendly', text: 'No coding experience needed' },
  coder: { label: 'Some coding', text: 'You can write basic code in one language' },
  developer: { label: 'For developers', text: 'You already build software' },
}

export interface Program {
  id: string
  title: string
  /** Short name for cards and menus. */
  short: string
  icon: string
  /** The job this program gets you ready for. */
  role: string
  /** One line: what you can do at the end. */
  promise: string
  startFrom: StartFrom
  /** Only when the team has confirmed it, e.g. '12 wk'. */
  duration?: string
  /** Shown first, with a "Most popular" style badge. */
  flagship?: string
  /** Roles learners can apply for afterwards. */
  roles: string[]
  skills: string[]
  /** Portfolio projects: what you will build. */
  projects: { title: string; text: string }[]
  modules: { title: string; points: string[] }[]
  /** "You'll fit right in if" lines. */
  fit: string[]
  /** Placements published under this name in data/placements.data.ts count as this program's. */
  placementProgram?: string
}

export const programs: Program[] = [
  {
    id: 'fullstack-ai-engineering',
    title: 'Full Stack + AI Engineering',
    short: 'Full Stack + AI',
    icon: '🧩',
    role: 'Full Stack AI Engineer',
    promise: 'Build complete web products end to end, and put AI inside them: from the first HTML page to a deployed app with an AI assistant built in.',
    startFrom: 'beginner',
    flagship: 'Flagship · job ready',
    roles: ['Full Stack Developer', 'AI Engineer', 'Software Engineer', 'Frontend / Backend Developer'],
    skills: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'MongoDB', 'PostgreSQL', 'REST APIs', 'Auth', 'LLM APIs', 'RAG', 'Docker', 'Deployment'],
    projects: [
      { title: 'A full-stack product with users', text: 'Sign-up, login, roles, a database and a dashboard, deployed on a real URL.' },
      { title: 'An AI assistant over documents', text: 'Upload files, ask questions, get answers with sources, streamed into your own UI.' },
      { title: 'Capstone: your own AI product', text: 'Plan, build, deploy and demo it. This is what you open in interviews.' },
    ],
    modules: [
      { title: 'Web foundations', points: ['How the web works', 'HTML, CSS and modern JavaScript', 'Git and GitHub'] },
      { title: 'Frontend with React and Next.js', points: ['Components, state and hooks', 'TypeScript', 'Next.js routing, data fetching and SEO'] },
      { title: 'Backend and databases', points: ['Node.js and Express APIs', 'MongoDB and PostgreSQL', 'Authentication and security basics'] },
      { title: 'AI inside your apps', points: ['LLM APIs and prompting', 'Embeddings and RAG', 'Streaming chat, cost and guardrails'] },
      { title: 'Ship it', points: ['Testing', 'Docker and deployment', 'Logs, errors and monitoring'] },
      { title: 'Capstone and interviews', points: ['Build and demo your product', 'Code reviews', 'Mock interviews, resume and portfolio'] },
    ],
    fit: ['You are a student, a fresher or switching careers.', 'You want one program that takes you from zero to a job-ready portfolio.'],
    placementProgram: 'Full Stack GenAI',
  },
  {
    id: 'fde',
    title: 'Forward Deployed Engineer (FDE)',
    short: 'Forward Deployed Engineer',
    icon: '🛰️',
    role: 'Forward Deployed Engineer',
    promise: 'Work with a client, understand the problem and ship an AI system that solves it: the engineer who sits between the product and the customer.',
    startFrom: 'developer',
    flagship: 'New · job ready',
    roles: ['Forward Deployed Engineer', 'AI Solutions Engineer', 'AI Deployment Engineer', 'Customer Engineer'],
    skills: ['Python', 'TypeScript', 'LLM APIs', 'RAG', 'Agents', 'Integrations', 'SQL', 'Docker', 'Cloud', 'Evals', 'Scoping', 'Client communication'],
    projects: [
      { title: 'Deploy AI on a client’s documents', text: 'A grounded assistant on a realistic business dataset, with evaluations and a handover note.' },
      { title: 'Automate a business workflow', text: 'An agent that connects to real APIs and removes manual steps, with a before-and-after measure.' },
      { title: 'Capstone: an end-to-end engagement', text: 'Discovery call, scope, build, demo and handover, the way an FDE runs a real project.' },
    ],
    modules: [
      { title: 'The FDE role and discovery', points: ['What FDEs do', 'Running discovery and scoping', 'Defining success measures'] },
      { title: 'Engineering foundations', points: ['Python and TypeScript for delivery', 'APIs, SQL and data', 'Git and code reviews'] },
      { title: 'LLM apps and RAG', points: ['Prompting and structured output', 'Retrieval on client data', 'Evaluating answers'] },
      { title: 'Agents and integrations', points: ['Tool calling and MCP', 'Connecting CRMs, sheets and internal systems', 'Human-in-the-loop'] },
      { title: 'Production and security', points: ['Docker and cloud deployment', 'Monitoring, cost and guardrails', 'Handling sensitive data'] },
      { title: 'Client delivery and interviews', points: ['Demos, documentation and handover', 'Talking to stakeholders', 'Mock interviews and portfolio'] },
    ],
    fit: ['You already write code and like solving real business problems.', 'You want to work directly with customers, not only on tickets.'],
  },
  {
    id: 'genai-engineering',
    title: 'Generative AI Engineering',
    short: 'GenAI Engineering',
    icon: '🧠',
    role: 'GenAI Engineer',
    promise: 'Build reliable applications on large language models: retrieval, evaluation, guardrails and cost under control.',
    startFrom: 'coder',
    roles: ['GenAI Engineer', 'AI Engineer', 'LLM Application Developer'],
    skills: ['Python', 'LLM APIs', 'Prompting', 'Embeddings', 'Vector databases', 'RAG', 'Evals', 'Guardrails', 'Open-source models', 'FastAPI'],
    projects: [
      { title: 'Document Q&A with citations', text: 'Answers grounded in your sources, with an evaluation set that proves the quality.' },
      { title: 'A structured-data extractor', text: 'Turn messy documents into clean JSON, checked automatically.' },
      { title: 'Capstone: a GenAI product', text: 'An LLM app with an API, a UI, evaluations and a cost report.' },
    ],
    modules: [
      { title: 'How LLMs work', points: ['Tokens, context and cost', 'Choosing a model', 'Open and local models'] },
      { title: 'Prompting and structured output', points: ['Prompt patterns', 'JSON output and validation', 'Function calling'] },
      { title: 'Embeddings and RAG', points: ['Chunking and vector databases', 'Hybrid search and re-ranking', 'Citations'] },
      { title: 'Evaluation and guardrails', points: ['Golden sets and LLM-as-judge', 'Hallucination checks', 'Safety and PII'] },
      { title: 'Shipping GenAI apps', points: ['APIs with FastAPI', 'Streaming and caching', 'Monitoring and cost'] },
      { title: 'Capstone and interviews', points: ['Build and demo your app', 'Code reviews', 'Mock interviews and portfolio'] },
    ],
    fit: ['You can code in Python, or are ready to learn it fast.', 'You want to build with LLMs, not just use ChatGPT.'],
  },
  {
    id: 'agentic-ai-engineering',
    title: 'Agentic AI Engineering',
    short: 'Agentic AI Engineering',
    icon: '🤖',
    role: 'Agentic AI Engineer',
    promise: 'Build AI agents that use tools, remember context and finish multi-step work, and make them reliable enough for production.',
    startFrom: 'developer',
    roles: ['Agentic AI Engineer', 'AI Automation Engineer', 'AI Engineer'],
    skills: ['Python', 'Tool calling', 'MCP', 'Memory', 'Multi-agent workflows', 'LangGraph', 'Evals', 'Guardrails', 'Observability', 'Cost control'],
    projects: [
      { title: 'A research agent', text: 'Searches, reads and writes a sourced report, with every step logged.' },
      { title: 'A workflow automation agent', text: 'Connected to real tools through MCP, with approvals before risky actions.' },
      { title: 'Capstone: a production agent', text: 'An agent with evaluations, guardrails, monitoring and a cost budget.' },
    ],
    modules: [
      { title: 'Agent fundamentals', points: ['Tool calling and planning loops', 'When not to use an agent', 'Cost per task'] },
      { title: 'Tools and MCP', points: ['Designing tools', 'Building MCP servers', 'Connecting real systems'] },
      { title: 'Memory and state', points: ['Short- and long-term memory', 'State machines and graphs', 'Recovering from failure'] },
      { title: 'Multi-agent systems', points: ['Orchestration patterns', 'Hand-offs', 'Human-in-the-loop approvals'] },
      { title: 'Reliability in production', points: ['Agent evaluations', 'Guardrails and permissions', 'Tracing and observability'] },
      { title: 'Capstone and interviews', points: ['Build and demo your agent', 'Code reviews', 'Mock interviews and portfolio'] },
    ],
    fit: ['You build software and have called an LLM API before.', 'You want to move from chatbots to agents that do real work.'],
  },
  {
    id: 'backend-first-principles',
    title: 'Backend Engineering from First Principles',
    short: 'Backend from First Principles',
    icon: '⚙️',
    role: 'Backend Engineer',
    promise: 'Understand how backends really work, from a raw HTTP request to a scaled, deployed service, and build them with confidence in any language.',
    startFrom: 'coder',
    roles: ['Backend Engineer', 'Software Engineer', 'Platform / DevOps Engineer'],
    skills: ['HTTP', 'REST APIs', 'Node.js or Python', 'PostgreSQL', 'Redis', 'Queues', 'Auth', 'System design', 'Docker', 'CI/CD', 'Linux', 'Cloud'],
    projects: [
      { title: 'An HTTP server from scratch', text: 'Sockets, parsing and routing by hand, so frameworks stop being magic.' },
      { title: 'A URL shortener at scale', text: 'Database design, caching and rate limiting, load-tested.' },
      { title: 'Capstone: a production service', text: 'Background jobs, monitoring and a CI/CD pipeline to the cloud.' },
    ],
    modules: [
      { title: 'How the internet works', points: ['TCP, DNS and HTTP', 'Linux and the terminal', 'Building a server by hand'] },
      { title: 'APIs done right', points: ['REST design and validation', 'Authentication and authorisation', 'Errors and versioning'] },
      { title: 'Databases', points: ['SQL and data modelling', 'Indexes and transactions', 'When to use NoSQL'] },
      { title: 'Scale and reliability', points: ['Caching with Redis', 'Queues and background jobs', 'System design basics'] },
      { title: 'DevOps from first principles', points: ['Docker', 'CI/CD pipelines', 'Cloud deployment, logs and monitoring'] },
      { title: 'Capstone and interviews', points: ['Build and demo your service', 'Code reviews', 'System design and mock interviews'] },
    ],
    fit: ['You can write basic code and want to know what happens under the hood.', 'You want backend, platform or DevOps roles.'],
  },
  {
    id: 'mern-mean-nextjs',
    title: 'MERN / MEAN & Next.js',
    short: 'MERN / MEAN & Next.js',
    icon: '⚛️',
    role: 'MERN / MEAN Stack Developer',
    promise: 'Build and deploy modern web apps with MongoDB, Express, React or Angular, Node.js and Next.js.',
    startFrom: 'coder',
    duration: '12 wk',
    roles: ['MERN Stack Developer', 'MEAN Stack Developer', 'Full Stack Developer', 'Frontend Developer'],
    skills: ['JavaScript', 'TypeScript', 'React', 'Angular', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'Auth', 'Deployment'],
    projects: [
      { title: 'A MERN app with auth', text: 'Users, roles, CRUD and file uploads, deployed.' },
      { title: 'A Next.js site that ranks', text: 'Server rendering, SEO and fast pages.' },
      { title: 'Capstone: a complete product', text: 'Your own idea, built on the stack and demoed.' },
    ],
    modules: [
      { title: 'JavaScript and TypeScript', points: ['Modern JavaScript', 'Async code', 'TypeScript basics'] },
      { title: 'React or Angular', points: ['Components and state', 'Routing and forms', 'Calling APIs'] },
      { title: 'Node.js and Express', points: ['REST APIs', 'Middleware and validation', 'Authentication'] },
      { title: 'MongoDB', points: ['Data modelling', 'Queries and aggregation', 'Mongoose'] },
      { title: 'Next.js', points: ['App Router', 'Server rendering and SEO', 'Deployment'] },
      { title: 'Capstone and interviews', points: ['Build and demo your app', 'Code reviews', 'Mock interviews and portfolio'] },
    ],
    fit: ['You know basic JavaScript.', 'You want a web developer job on the most-hired stacks.'],
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms (DSA)',
    short: 'DSA',
    icon: '🧮',
    role: 'Software Engineer',
    promise: 'Solve coding interview problems with the right data structure and explain your thinking clearly under time pressure.',
    startFrom: 'coder',
    duration: '12 wk',
    roles: ['Software Engineer', 'SDE', 'Graduate Engineer Trainee'],
    skills: ['Complexity', 'Arrays & strings', 'Hashing', 'Two pointers', 'Recursion', 'Linked lists', 'Stacks & queues', 'Trees', 'Heaps', 'Graphs', 'Dynamic programming'],
    projects: [
      { title: 'Pattern-by-pattern problem sets', text: 'Problems grouped by the pattern that solves them, so you recognise it in an interview.' },
      { title: 'Timed contests', text: 'Practise solving under the clock, the way online assessments run.' },
      { title: 'Mock interviews', text: 'Explain your approach out loud and get feedback from engineers.' },
    ],
    modules: [
      { title: 'Foundations', points: ['Time and space complexity', 'Arrays and strings', 'Hashing'] },
      { title: 'Core patterns', points: ['Two pointers and sliding window', 'Binary search', 'Recursion and backtracking'] },
      { title: 'Linear structures', points: ['Linked lists', 'Stacks and queues', 'Monotonic stacks'] },
      { title: 'Trees and heaps', points: ['Binary trees and BSTs', 'Heaps and priority queues', 'Tries'] },
      { title: 'Graphs and DP', points: ['BFS, DFS and shortest paths', 'Dynamic programming', 'Greedy'] },
      { title: 'Interview ready', points: ['Timed contests', 'Mock interviews', 'Resume and coding-round strategy'] },
    ],
    fit: ['You can code in one language (C++, Java, Python or JavaScript).', 'You are preparing for placements or product-company interviews.'],
  },
]

export const findProgram = (id: string) => programs.find((p) => p.id === id)

/** "Become an Agentic AI Engineer" / "Become a Backend Engineer". */
export const becomeA = (role: string) => `Become ${/^[AEIOU]/i.test(role) ? 'an' : 'a'} ${role}`

/** "Where are you starting from?" picker on the Academy page. */
export const startingPoints: { id: StartFrom; title: string; text: string; picks: string[] }[] = [
  {
    id: 'beginner',
    title: 'New to coding',
    text: 'Student, fresher or switching careers.',
    picks: ['fullstack-ai-engineering', 'mern-mean-nextjs'],
  },
  {
    id: 'coder',
    title: 'I can code, I want the job',
    text: 'You know the basics and need depth and interview practice.',
    picks: ['dsa', 'backend-first-principles', 'genai-engineering'],
  },
  {
    id: 'developer',
    title: 'Developer moving into AI',
    text: 'You ship software and want an AI role.',
    picks: ['fde', 'agentic-ai-engineering', 'genai-engineering'],
  },
]

/** What every program includes on the way to a job. TEAM REVIEW: confirm each is offered on every program. */
export const jobReadySteps = [
  { title: 'Learn live', text: 'Live classes with engineers who build software and AI for clients. Onsite in Pune or online.' },
  { title: 'Build real projects', text: 'Portfolio projects and a capstone you deploy and can demo, not toy exercises.' },
  { title: 'Get reviewed', text: 'Mentors review your code and projects, so you fix what interviewers would spot.' },
  { title: 'Practise interviews', text: 'Mock interviews, plus feedback on your resume, GitHub and LinkedIn.' },
  { title: 'Apply with proof', text: 'A portfolio of shipped work and a verified certificate linked to your assessment.' },
]

/** "Why us" comparison on the Academy page. */
export const comparison = {
  us: 'uniAiverse Academy',
  them: 'A typical online course',
  rows: [
    { topic: 'Who teaches', us: 'Engineers who build software and AI for clients', them: 'Instructors who mostly teach' },
    { topic: 'What you build', us: 'Deployed projects and a capstone you can demo', them: 'Follow-along exercises' },
    { topic: 'Feedback', us: 'Mentors review your code and projects', them: 'Auto-graded quizzes' },
    { topic: 'Interviews', us: 'Mock interviews and portfolio reviews', them: 'You are on your own' },
    { topic: 'Proof of skill', us: 'Verified certificate linked to an assessment', them: 'A completion certificate' },
  ],
}

export const programFaq = [
  {
    q: 'Will I be job ready at the end?',
    a: 'That is what every program is built for: real projects you can demo, mentor code reviews, mock interviews and a portfolio. We cannot honestly guarantee a job, but we make sure you walk into interviews able to show the work.',
  },
  {
    q: 'Which program should I pick?',
    a: 'Start from where you are. New to coding: Full Stack + AI Engineering. You can code and want the job: DSA plus Backend or MERN / MEAN. Already a developer moving into AI: GenAI, Agentic AI or Forward Deployed Engineer. Not sure? Send an enquiry and a mentor will suggest one.',
  },
  {
    q: 'Who teaches?',
    a: 'Engineers from uniAiverse: the same people who build software and AI products for our clients.',
  },
  {
    q: 'Is it online or in person?',
    a: 'Both. Classes run onsite in Pune or online, in English.',
  },
  {
    q: 'Do I get a certificate?',
    a: 'Yes. Each program ends with an assessment marked against a rubric, and you receive a verified certificate.',
  },
  {
    q: 'How much does it cost, and when does the next batch start?',
    a: 'Fees and dates depend on the program and the format. Send an enquiry and we will reply with the syllabus, fees and the next start date.',
  },
]
