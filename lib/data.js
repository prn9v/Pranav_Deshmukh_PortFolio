export const profile = {
  name: "Pranav Deshmukh",
  role: "Full-Stack Developer & GenAI Engineer",
  location: "Nagpur, Maharashtra, India",
  email: "pranavdeshmukh5454@gmail.com",
  phone: "+91 7263803183",
  cgpa: "9.54",
  college: "Shri Ramdeobaba College of Engineering & Management, Nagpur",
  leetcode: "650+",
  links: {
    github: "https://github.com/prn9v",
    linkedin: "https://linkedin.com/in/pranav-deshmukh-rcoem",
    codolio: "https://codolio.com/profile/dir_pranav",
  },
  roles: [
    "Full-stack developer",
    "GenAI and RAG engineer",
    "Microservices builder",
    "650+ LeetCode solved",
  ],
};

export const skills = {
  Languages: ["Java", "Python", "TypeScript", "JavaScript", "SQL", "HTML/CSS"],
  Frameworks: [
    "Spring Boot",
    "Spring Cloud",
    "Spring Security",
    "Next.js",
    "NestJS",
    "Node.js",
    "React",
    "Express.js",
    "Tailwind CSS",
    "Flask",
  ],
  Databases: ["PostgreSQL", "MySQL", "MongoDB", "Prisma ORM"],
  Tools: ["Git", "GitHub", "Docker", "Swagger", "Postman", "Vercel", "Render", "CI/CD", "RabbitMQ", "Resilience4j", "Redis", "BullMQ"],
  "AI / APIs": ["Gemini API", "LangGraph", "RAG Systems", "Razorpay API", "Axios"],
  Concepts: [
    "DSA",
    "REST API Design",
    "JWT Auth",
    "OAuth2",
    "Microservices",
    "System Design",
  ],
};

// `uses` (optional) lists extra skills a project or job touches, beyond its visible
// stack. The skills keyboard reads both to show where each skill was used.
export const experience = [
  {
    role: "Full Stack Developer Intern",
    org: "Infigon Futures",
    location: "Remote, Mumbai",
    period: "Aug 2025 – Dec 2025",
    uses: ["Next.js", "NestJS", "PostgreSQL", "Prisma ORM"],
    points: [
      "Designed and developed production-grade full-stack applications using Next.js, NestJS, PostgreSQL and Prisma, applying SDLC automation to reduce manual effort.",
      "Built and deployed StudyAbroad marketplace features including course discovery, ROI/IELTS calculators, and education-loan recommendation systems.",
      "Improved technical SEO and web performance, contributing to first-page rankings on Yahoo and Bing.",
    ],
  },
  {
    role: "Technical Team Lead, GFG RBU",
    org: "Shri Ramdeobaba College of Engineering and Management",
    location: "Nagpur, India",
    period: "2024 – Present",
    points: [
      "Designed and deployed event websites for 200+ attendees while leading team, mentoring juniors, and conducting GenAI & GitHub sessions.",
      "Organized a large-scale technical hackathon with 1500+ participants, boosting engagement and accessibility.",
    ],
  },
];

export const projects = [
  {
    id: "patchguard",
    image: "/projects/patchguard.png",
    name: "PatchGuard",
    tag: "Autonomous AI Code Reviewer",
    difficulty: 5,
    description:
      "Reviews GitHub pull requests for bugs, security problems and regressions. AI agents investigate each new commit, a Docker sandbox tests what they find, and nothing is posted until a person approves it.",
    highlights: [
      "LangGraph agent pipeline that plans, explores, rates, investigates, criticizes and verifies. Every finding must quote real code and survive a second agent that tries to disprove it.",
      "Project tests run before and after the change in containers with no network, no secrets and no root.",
      "Tree-sitter analysis of TypeScript, JavaScript, Python and Java, plus a 32-PR benchmark for precision, recall and false positives.",
    ],
    stack: ["Next.js", "NestJS", "TypeScript", "LangGraph", "Gemini API", "PostgreSQL", "Redis", "BullMQ", "Docker"],
    uses: ["React", "Prisma ORM", "Tailwind CSS", "Swagger", "GitHub", "JavaScript"],
    links: {
      frontendDeploy: "https://patch-guard-autonomous-ai-code-revi.vercel.app/",
      backendRepo: "https://github.com/prn9v/PatchGuard-Autonomous-AI-Code-Reviewer",
    },
  },
  {
    id: "payflow",
    image: "/projects/payflow.png",
    name: "PayFlow",
    tag: "Payment Infrastructure",
    difficulty: 5,
    description:
      "Microservices-based payment gateway with 7 independent Spring Boot services (Auth, Merchant, Payment, Wallet, Notification) using Spring Cloud Gateway and Eureka service discovery, with JWT authentication and secure identity header propagation across services.",
    highlights: [
      "Event-driven transaction pipeline via RabbitMQ decoupling payment processing from wallet updates and notifications.",
      "Resilience4j circuit breakers for fault-tolerant, idempotent ledger updates.",
      "Full-stack Next.js frontend with role-based dashboards (Merchant, Admin, Customer), Razorpay Checkout, and Redis-cached credentials for sub-second latency.",
    ],
    stack: ["Java", "Spring Boot", "Next.js", "RabbitMQ", "Redis", "MySQL", "Razorpay API"],
    uses: ["Spring Cloud", "Microservices", "JWT Auth", "Resilience4j", "Swagger"],
    links: {
      frontendDeploy: "https://pay-flow-frontend-jade.vercel.app/",
      backendDeploy: "https://payflow-api-gateway-t4wi.onrender.com/swagger-ui.html",
      backendRepo: "https://github.com/prn9v/PayFlow-JAVA-SPRINGBOOT-PROJECT",
      frontendRepo: "https://github.com/prn9v/PayFlow-Frontend",
    },
  },
  {
    id: "creatora",
    image: "/projects/creatora.png",
    name: "Creatora",
    tag: "GenAI Creator Platform",
    difficulty: 4,
    description:
      "AI Creator Growth Platform applying Generative AI automation for content generation and insights. REST APIs orchestrated via NestJS, cutting API response time by 25% and speeding developer onboarding by 15% via Swagger documentation.",
    highlights: [
      "Self-built Retrieval-Augmented Generation (RAG) chatbot on FastAPI + Google Gemini API — retrieves relevant knowledge-base chunks via cosine similarity over cached embeddings.",
      "Answers are grounded strictly in retrieved context to prevent hallucinated product claims; the bot says it's unsure when no relevant context exists.",
      "Runs entirely on Gemini's free tier with exponential backoff for rate-limit resilience.",
    ],
    stack: ["GenAI", "Next.js", "NestJS", "TypeScript", "PostgreSQL", "FastAPI", "Gemini API"],
    uses: ["RAG Systems", "Swagger", "REST API Design", "Python"],
    links: {
      frontendDeploy: "https://creatora-frontend.vercel.app/",
      backendDeploy: "https://creatora-backend.onrender.com/docs#",
      backendRepo: "https://github.com/prn9v/Creatora-Backend",
      frontendRepo: "https://github.com/prn9v/Creatora-Frontend",
    },
  },
  {
    id: "synctube",
    image: "/projects/synctube.png",
    name: "SyncTube",
    tag: "Real-Time Collaboration",
    difficulty: 3,
    description:
      "Real-time collaborative music streaming platform for concurrent users, built on the Spotify API with CI/CD, increasing collaborative productivity.",
    highlights: [
      "Secure Auth.js authentication.",
      "Responsive UI built with Next.js, Tailwind CSS & Shadcn/ui in an agile environment.",
    ],
    stack: ["Next.js", "Node.js", "MongoDB", "Spotify API"],
    uses: ["Tailwind CSS", "CI/CD"],
    links: {
      frontendDeploy: "https://sync-tube-seven.vercel.app/",
      backendRepo: "https://github.com/prn9v/SyncTube",
    },
  },
  {
    id: "mysafesites",
    image: "/projects/mysafesites.png",
    name: "MySafeSites",
    tag: "Browser Security Extension",
    difficulty: 3,
    description:
      "A real-time website safety analysis and blocking system: a Chrome extension paired with a serverless decision-engine backend that scores visited URLs for risk before the page loads.",
    highlights: [
      "POST /api/safety evaluates a URL and returns a danger flag, a 0–100 maliciousScore, and a reason message.",
      "GET /api/blocklist syncs a centralized, dynamically-updated blocklist across all installed extensions in real time.",
      "Stateless, privacy-first design — only the URL is evaluated, no personal tracking — deployed serverless on Vercel for low-latency global access.",
    ],
    stack: ["JavaScript", "Next.js API Routes", "Chrome Extension APIs", "Vercel"],
    uses: ["Next.js"],
    links: {
      frontendDeploy: "https://my-safe-sites-website-blocker.vercel.app/",
      backendRepo: "https://github.com/prn9v/MySafeSites-website-blocker",
      extensionRepo: "https://github.com/prn9v/MySafeSites-chrome-extension",
    },
  },
  {
    id: "thumbforge",
    image: "/projects/thumbforge.png",
    name: "ThumbForge",
    tag: "AI Thumbnail Generator",
    difficulty: 3,
    description:
      "An AI-powered YouTube thumbnail generator (\"Forge thumbnails that demand the click\") — upload a photo, describe the video, pick a theme and style, and get a scroll-stopping 1280×720 HD thumbnail in seconds.",
    highlights: [
      "6+ theme-aware AI generation styles.",
      "~8s average generation time to a full HD, YouTube-ready 16:9 thumbnail.",
      "One-click download and regenerate flow.",
    ],
    stack: ["Next.js", "JavaScript", "AI Image Generation"],
    links: {
      frontendDeploy: "https://youtube-thumbnail-editor.vercel.app/",
      backendRepo: "https://github.com/prn9v/Youtube-Thumbnail-Editor",
    },
  },
  {
    id: "recruitpro",
    image: "/projects/recruitpro.png",
    name: "RecruitPro",
    tag: "Job Portal Platform",
    difficulty: 3,
    description:
      "A full job-portal platform connecting job seekers with employers — job search and filtering, streamlined applications, and account-based access for both sides of the hiring process.",
    highlights: [
      "Easy job search with filtering across thousands of potential listings.",
      "Quick-apply flow and real-time application-status tracking with notifications.",
      "Auth-gated Sign In / Sign Up flows backed by Prisma ORM for data modeling.",
    ],
    stack: ["Next.js", "JavaScript", "Prisma"],
    uses: ["Prisma ORM"],
    links: {
      frontendDeploy: "https://recruit-pro.vercel.app/",
      backendRepo: "https://github.com/prn9v/RecruitPro",
    },
  },
];
