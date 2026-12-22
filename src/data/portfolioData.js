/* ============================================================
   ANKIT THAKUR — Portfolio Content
   Single source of truth for all section data
   ============================================================ */

export const meta = {
  name: 'Ankit Thakur',
  title: 'Ankit Thakur | Full Stack Developer',
  description:
    'Full Stack Developer building modern web applications and AI-powered products using JavaScript, React, Node.js, PostgreSQL and modern technologies.',
  email: 'ankitthakur960ak@gmail.com',
  phone: '+91 9608103697',
  location: 'Purnea, Bihar, India',
  github: 'https://github.com/itsankit52',
  linkedin: 'https://www.linkedin.com/in/ankit-thakur-b75783310',
  resume: '/Ankit_Resume.pdf',
};

/* ── Navigation ─────────────────────────────────────────────── */
export const navLinks = [
  { href: '#home',       label: 'Home',       section: 'home' },
  { href: '#about',      label: 'About',      section: 'about' },
  { href: '#skills',     label: 'Skills',     section: 'skills' },
  { href: '#projects',   label: 'Projects',   section: 'projects' },
  { href: '#experience', label: 'Experience', section: 'experience' },
  { href: '#contact',    label: 'Contact',    section: 'contact' },
];

/* ── Hero ───────────────────────────────────────────────────── */
export const heroRoles = [
  'Full Stack Developer',
  'AI Engineer',
  'Problem Solver',
];

export const heroSocials = [
  { href: 'https://github.com/itsankit52',                       icon: 'fab fa-github',      label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/ankit-thakur-b75783310', icon: 'fab fa-linkedin-in', label: 'LinkedIn' },
  { href: 'https://leetcode.com/u/ankit_52/',                    icon: 'fas fa-code',        label: 'LeetCode' },
];

/* ── Skills — marquee rows ───────────────────────────────────── */
export const skillRows = [
  // Row A — scrolls left
  [
    { label: 'React.js',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',          isImg: true },
    { label: 'Node.js',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',        isImg: true },
    { label: 'JavaScript',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',isImg: true },
    { label: 'MongoDB',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',      isImg: true },
    { label: 'PostgreSQL',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',isImg: true },
    { label: 'Redux Toolkit', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg',          isImg: true },
    { label: 'Docker',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',        isImg: true },
    { label: 'Git',           icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',              isImg: true },
  ],
  // Row B — scrolls right
  [
    { label: 'Express.js',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',      isImg: true, imgStyle: { filter: 'invert(1)' } },
    { label: 'Tailwind CSS',  icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg', isImg: true },
    { label: 'C++',           icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',  isImg: true },
    { label: 'HTML5',         icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',          isImg: true },
    { label: 'CSS3',          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',            isImg: true },
    { label: 'GitHub',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',        isImg: true, imgStyle: { filter: 'invert(1)' } },
    { label: 'C',             icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg',                  isImg: true },
    { label: 'REST APIs',     icon: null, faIcon: 'fas fa-plug', faStyle: { color: '#00D9FF' }, isImg: false },
  ],
];

/* ── Projects — Bento grid ───────────────────────────────────── */
export const projects = [
  {
    id: 'documind',
    featured: true,
    title: 'DocuMind',
    subtitle: 'Multi-Tenant RAG Document Q&A Platform',
    category: 'AI · Full Stack',
    description:
      'A multi-tenant platform where organisations upload PDF and DOCX files and ask questions in natural language. Answers are generated with Retrieval-Augmented Generation (RAG), streamed to the browser in real time, and cite the exact source passages — with every organisation\'s documents, vectors, and conversations isolated at the database level.',
    tech: ['React 19', 'Vite', 'Tailwind CSS', 'Node.js', 'Express 5', 'PostgreSQL', 'Qdrant', 'Redis', 'RabbitMQ', 'Cloudflare Workers AI', 'Docker', 'Prometheus', 'Grafana'],
    features: ['Streaming answers with citations', 'PostgreSQL Row-Level Security', 'Role-based access control', 'Background processing with retries'],
    liveUrl: 'https://documind52.onrender.com',
    githubUrl: 'https://github.com/itsankit52/DocuMind---Multi-Tenant-RAG-Platform',
    accentColor: '#00D9FF',
    details: {
      overview:
        'DocuMind solves knowledge retrieval for document-heavy teams. Users upload PDFs and DOCX files once and query them in plain English. The platform combines semantic vector search with an LLM (Llama 3.3 70B) to return grounded answers that cite the passages they came from, and multi-turn conversations keep the context of earlier questions.',
      role: 'Sole developer — designed the multi-tenant data model and Row-Level Security policies, built the background ingestion pipeline and streaming RAG chat, and developed, deployed, and monitored the full-stack application.',
      features: [
        'Document Q&A over PDF/DOCX with source citations',
        'Real-time streaming answers via Server-Sent Events',
        'Multi-turn conversations that keep follow-up context',
        'Multi-tenant isolation with PostgreSQL Row-Level Security on every tenant table',
        'Role-based access (admin, member, viewer) with member invitations',
        'Email sign-in with verification, plus Google sign-in with explicit account linking',
        'Background document processing over RabbitMQ with automatic retries and recovery',
        'Rate limiting on sign-in, chat, and uploads',
        'Observability with Prometheus metrics, Grafana dashboards, alerts, and health checks',
      ],
      architecture: 'React 19 + Vite + Tailwind CSS frontend → Node.js/Express 5 API with Server-Sent Events → PostgreSQL 16 (RLS), Redis, and Qdrant. Uploads are stored in S3-compatible object storage (Backblaze B2) and queued on RabbitMQ; a background worker extracts text, splits it into overlapping page-aware chunks, embeds them with Cloudflare Workers AI, and stores tenant-tagged vectors in Qdrant. At query time, retrieval is filtered by organisation, results are re-verified in PostgreSQL, and the passages plus conversation history are sent to the LLM. Deployed with Docker on Render.',
      challenges: 'Guaranteeing zero cross-tenant leakage across both the relational and vector stores — per-request transaction-scoped tenant context, least-privilege database roles for the API and worker, and database re-verification of every vector hit. Benchmarks in a local test environment roughly halved document processing time (7.9 s → 4.2 s median) and cut stalled-job recovery from 30 minutes to about 1 second.',
    },
  },
  {
    id: 'acadin',
    title: 'AcadIn',
    category: 'AI · Full Stack · EdTech',
    description:
      'A web platform that bridges the gap between academia and industry. Students get AI-powered skill gap analysis, personalised learning recommendations, and access to internship and job opportunities — while companies post roles and institutions track student progress through a shared dashboard.',
    tech: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Gemini API', 'Tailwind CSS'],
    liveUrl: 'https://aip-qq08.onrender.com',
    githubUrl: null,
    accentColor: '#00D9FF',
    details: {
      overview:
        'AcadIn addresses the mismatch between what students learn in college and what the industry actually needs. By connecting three stakeholders — students, educational institutions, and companies — on one platform, it creates a feedback loop: companies publish real requirements, the AI analyses each student\'s current skills against those requirements, and the platform suggests targeted learning paths to close the gaps.',
      role: 'Full-stack developer — designed the data model, built the Express.js API, integrated Google Gemini for AI analysis, and built the React + TypeScript frontend with Tailwind CSS.',
      features: [
        'AI-powered skill gap analysis using Google Gemini API',
        'Personalised learning path recommendations',
        'Internship and job opportunity board',
        'Student digital portfolio and profile management',
        'Application tracking and management',
        'Role-based access — students, companies, and institutions',
        'Company dashboard for posting and managing roles',
        'Institution dashboard for tracking student progress',
      ],
      architecture: 'React.js + TypeScript frontend styled with Tailwind CSS → Node.js/Express.js REST API → MongoDB for document storage. Google Gemini API is called server-side to perform skill analysis and generate recommendations based on student profiles and company requirements.',
      challenges: 'Designing a flexible role-based access system that cleanly separates three distinct user types while keeping the data model normalised, and engineering effective prompts for Gemini to produce structured, actionable skill-gap reports.',
    },
  },
  {
    id: 'lms',
    title: 'Learning Management System',
    category: 'Full Stack · EdTech',
    description:
      'Full-stack LMS with secure authentication, role-based access control, course management, student enrollment, and real-time progress tracking.',
    tech: ['MERN Stack', 'Tailwind CSS', 'JWT', 'REST APIs'],
    liveUrl: 'https://nextgen-lne2.onrender.com/',
    githubUrl: null,
    accentColor: '#8B5CF6',
    details: {
      overview:
        'A full-featured Learning Management System that allows instructors to create and manage courses, and students to enrol, track their progress, and complete lessons. Built to handle real-world authentication and authorisation requirements with JWT and role-based access control.',
      role: 'Full-stack developer — built the entire application including the REST API, database schema, authentication system, and React frontend.',
      features: [
        'Secure JWT-based authentication and authorisation',
        'Role-based access control (admin, instructor, student)',
        'Course creation and content management for instructors',
        'Student enrolment and progress tracking',
        'Real-time progress indicators and completion status',
        'Responsive UI built with Tailwind CSS',
        'RESTful API with protected routes',
      ],
      architecture: 'MERN stack — React.js frontend with Tailwind CSS → Node.js/Express.js REST API → MongoDB. JWT tokens are stored client-side and validated on every protected API request.',
      challenges: 'Implementing a clean role-based permission model that prevents students from accessing instructor-only routes while keeping the API design consistent and scalable.',
    },
  },
  {
    id: 'mediascope',
    title: 'Media Scope',
    category: 'Frontend · API Integration',
    description:
      'A modern media search platform for discovering images, videos, and GIFs in real-time. Features personal collections and optimised API integration.',
    tech: ['React', 'Redux Toolkit', 'APIs', 'Axios'],
    liveUrl: 'https://mediascope52.netlify.app/',
    githubUrl: null,
    accentColor: '#00D9FF',
    details: {
      overview:
        'Media Scope lets users search for images, videos, and GIFs in real-time through an integrated media API. Users can save favourites to personal collections, making it a practical tool for designers and content creators who need to quickly find and organise visual assets.',
      role: 'Frontend developer — designed the UI, integrated the media APIs with Axios, and managed global state with Redux Toolkit.',
      features: [
        'Real-time search across images, videos, and GIFs',
        'Personal collections for saving favourite media',
        'Optimised API integration with request debouncing',
        'Global state management with Redux Toolkit',
        'Responsive masonry-style media grid',
        'Lazy loading for performance optimisation',
      ],
      architecture: 'React.js SPA with Redux Toolkit for global state. Axios handles API requests to the media provider with debounced search inputs to reduce unnecessary network calls. Deployed on Netlify.',
      challenges: 'Managing asynchronous API state cleanly with Redux Toolkit — structuring slices for search results, collections, and loading states without prop-drilling or redundant re-renders.',
    },
  },
  {
    id: 'ani',
    title: 'ANI AI Assistant',
    category: 'Frontend · JavaScript',
    description:
      'A conversational AI interface with dynamic command execution and interactive responses. Advanced DOM manipulation and responsive design.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://ani52.netlify.app/',
    githubUrl: null,
    accentColor: '#8B5CF6',
    details: {
      overview:
        'ANI is a browser-based AI assistant interface that processes user commands and returns dynamic responses. Built entirely with vanilla HTML, CSS, and JavaScript, it demonstrates advanced DOM manipulation, event handling, and responsive UI design without any framework dependencies.',
      role: 'Solo developer — designed the interface and implemented all interaction logic with vanilla JavaScript.',
      features: [
        'Conversational interface with command recognition',
        'Dynamic response generation and DOM updates',
        'Animated message rendering',
        'Command history and session management',
        'Responsive layout for all screen sizes',
        'Zero-dependency — pure HTML, CSS, and JavaScript',
      ],
      architecture: 'Single-page vanilla JavaScript application. All state is managed in-memory via JS objects. DOM is updated imperatively on each user interaction. No build step required.',
      challenges: 'Building a smooth, animated chat interface with pure DOM manipulation — managing message threading and scroll behaviour without a virtual DOM or state management library.',
    },
  },
  {
    id: 'goals',
    title: 'Goal Tracker',
    category: 'Frontend · Productivity',
    description:
      'A productivity app for tracking daily goals with visual progress indicators, real-time progress bars, and local storage persistence.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://taskify52.netlify.app/',
    githubUrl: null,
    accentColor: '#00D9FF',
    details: {
      overview:
        'Goal Tracker is a lightweight productivity application that helps users define, track, and complete daily goals. All data persists across sessions via localStorage, so users never lose their progress. The app features animated progress bars and visual completion indicators to keep users motivated.',
      role: 'Solo developer — designed the UX flow and implemented all functionality with vanilla JavaScript.',
      features: [
        'Create, edit, and delete daily goals',
        'Real-time animated progress bars',
        'Visual completion indicators and status tracking',
        'Local storage persistence across browser sessions',
        'Responsive design for desktop and mobile',
        'Clean, distraction-free UI',
      ],
      architecture: 'Vanilla JavaScript SPA. Goals are stored as JSON in localStorage and synced on every update. CSS animations drive the progress bar transitions.',
      challenges: 'Keeping the localStorage sync logic clean and conflict-free while supporting live updates to progress bars without full re-renders.',
    },
  },
  {
    id: 'cv',
    title: 'CV Maker',
    category: 'Frontend · Tools',
    description:
      'A clean resume builder with live preview functionality. Professional layout system with real-time editing updates.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://cvmaker-at52.netlify.app/',
    githubUrl: null,
    accentColor: '#8B5CF6',
    details: {
      overview:
        'CV Maker is a browser-based resume builder that shows a live preview of the formatted resume as the user types. No sign-up or backend required — the entire experience runs in the browser with a clean, professional layout system.',
      role: 'Solo developer — designed the layout engine and implemented the live two-panel preview system.',
      features: [
        'Live two-panel editor — form input on the left, formatted preview on the right',
        'Professional resume layout with consistent typography',
        'Section management — work experience, education, skills, contact',
        'Real-time updates with no page reload',
        'Print-ready output styling',
        'Zero backend — fully client-side',
      ],
      architecture: 'Vanilla JavaScript with a two-panel DOM layout. Input events on the form side are listened to with event delegation and immediately reflected in the preview panel via targeted DOM updates.',
      challenges: 'Synchronising a complex multi-section form with a pixel-accurate print layout in real time, handling edge cases like empty fields and long text gracefully.',
    },
  },
];

/* ── Education / Experience ──────────────────────────────────── */
export const education = [
  {
    id: 'btech',
    period: '2023 — Present',
    badge: 'Ongoing',
    title: 'B.Tech in Computer Science & Engineering',
    institution: 'Vidya Vihar Institute of Technology, Purnea',
    description:
      'Pursuing comprehensive studies in Computer Science with focus on software development, data structures, algorithms, and modern web technologies.',
    tags: ['DSA', 'DBMS', 'OOP', 'Web Dev', 'AI/ML'],
  },
  {
    id: '12th',
    period: '2021 — 2023',
    title: 'Higher Secondary (12th)',
    institution: 'Bihar School Examination Board',
    description:
      'Completed with focus on Physics, Chemistry, and Mathematics. Developed strong analytical and problem-solving skills foundational to programming.',
    tags: ['PCM', '60.8%'],
  },
  {
    id: '10th',
    period: '2020 — 2021',
    title: 'Secondary School (10th)',
    institution: 'Bihar School Examination Board',
    description:
      'Laid the foundation for technical education with strong academic performance and an early interest in technology.',
    tags: ['74.4%'],
  },
];

export const codingProfiles = [
  { href: 'https://leetcode.com/u/ankit_52/',                    icon: 'fas fa-code',        label: 'LeetCode' },
  { href: 'https://www.geeksforgeeks.org/user/ankit_52/',        icon: 'fab fa-google',      label: 'GeeksforGeeks' },
  { href: 'https://codeforces.com/profile/ankit0007',            icon: 'fas fa-chart-line',  label: 'Codeforces' },
];

/* ── Contact ─────────────────────────────────────────────────── */
export const contactInfo = [
  { icon: 'fas fa-envelope',      label: 'Email',    value: 'ankitthakur960ak@gmail.com',                              href: 'mailto:ankitthakur960ak@gmail.com' },
  { icon: 'fas fa-phone',         label: 'Phone',    value: '+91 9608103697',                                           href: 'tel:+919608103697' },
  { icon: 'fas fa-map-marker-alt',label: 'Location', value: 'Purnea, Bihar, India',                                     href: null },
];

export const contactSocials = [
  { href: 'https://github.com/itsankit52',                       icon: 'fab fa-github',      label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/ankit-thakur-b75783310', icon: 'fab fa-linkedin-in', label: 'LinkedIn' },
  { href: 'https://www.instagram.com/ankit_52_i',               icon: 'fab fa-instagram',   label: 'Instagram' },
  { href: 'https://x.com/ANKITTH90647858',                      icon: 'fab fa-x-twitter',   label: 'Twitter/X' },
];
