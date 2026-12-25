export const profile = {
  name: "Shivam Mishra",
  role: "Software Developer",
  tagline:
    "A software developer building full-stack products and actively learning AI: LLMs, RAG, and AI agents alongside sharpening DSA skills.",
  availability:
    "Available for freelance and internship opportunities.",
  email: "sm2275470@gmail.com",
  github: "https://github.com/Developer-shivamMishra",
  githubUsername: "Developer-shivamMishra",
  aboutImage: "/about/galaxy.png",
};

export const socials = [
  {
    name: "X (Twitter)",
    url: "https://x.com/cheaf25master",
    handle: "@cheaf25master",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/shivam-mishra-a6302429b/",
    handle: "/in/shivam-mishra-a6302429b",
  },
  {
    name: "GitHub",
    url: "https://github.com/Developer-shivamMishra",
    handle: "/Developer-shivamMishra",
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/Shivam25mishra/",
    handle: "/u/Shivam25mishra",
  },
 
 

  {
    name: "Email",
    url: "https://mail.google.com/mail/u/0/?fs=1&to=sm2275470@gmail.com&tf=cm",
    handle: "Contact me",
  },
];

export type TechStackIcon =
  | "javascript"
  | "typescript"
  | "html"
  | "css"
  | "cpp"
  | "python"
  | "react"
  | "tailwind"
  | "nodejs"
  | "express"
  | "mongodb"
  | "redis"
  | "restapi"
  | "git"
  | "github"
  | "postman"
  | "docker"
  | "cicd"
  | "microservices"
  | "llm"
  | "rag"
  | "aiagents";

export type TechStackItem = {
  name: string;
  icon: TechStackIcon;
};

export type TechStackGroup = {
  category: string;
  items: TechStackItem[];
};

export const techStack: TechStackGroup[] = [
  {
    category: "Languages",
    items: [
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "C++", icon: "cpp" },
      { name: "Python", icon: "python" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React.js", icon: "react" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    category: "Backend, API & Cloud",
    items: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express.js", icon: "express" },
     
      { name: "REST API", icon: "restapi" },
      { name: "Docker", icon: "docker" },
      { name: "CI/CD", icon: "cicd" },
      { name: "Microservices", icon: "microservices" },
    ],
  },
  {
    category: "AI & Learning",
    items: [
      { name: "LLM", icon: "llm" },
      { name: "RAG", icon: "rag" },
      { name: "AI Agents", icon: "aiagents" },
    ],
  },
  {
    category: "Database, Technology Testing & Tools",
    items: [
      { name: "MongoDB", icon: "mongodb" },
      { name: "Redis", icon: "redis" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Postman", icon: "postman" },
    ],
  },
];

export const skills = [
  "MERN",
  "Tailwind",
  "MongoDB",
  "Postman",
  "Git",
  "GitHub",
  "Cpp",
  "CI/CD",
];

export type Project = {
  name: string;
  tech: string;
  desc: string;
  status: "live" | "in-progress";
  liveLink?: string;
  image?: string;
  /** Drawing shown until there is a real screenshot */
  sketch?: "document-qa" | "voice-agent";
  sourceLink?: string;
};

export const projects: Project[] = [
  {
    name: "InterviewPack",
    tech: "REACT • TAILWIND • NODE.JS • MONGODB • REDIS • GEMINI AI • PUPPETEER",
    desc:
      "Interview prep for students. Upload a resume and a job description to get tailored questions, a 7-day study plan, timed voice mock interviews with AI follow-ups, and a finished resume PDF. Login and payments are built in.",
    status: "live",
    liveLink: "https://interviewpack.site",
    image: "/interviewpack.png",
  },
  {
    name: "Document Q&A",
    tech: "PYTHON • LANGCHAIN • VECTOR DATABASE • REACT",
    desc:
      "Upload a PDF and ask it questions. Every answer shows the page it came from, and the app says so when the answer is not in the document.",
    status: "in-progress",
    sketch: "document-qa",
  },
  {
    name: "Voice Agent with Memory",
    tech: "PYTHON • LANGGRAPH • GEMINI • MONGODB",
    desc:
      "Talk to an AI agent that remembers earlier conversations. It can use tools to get work done, and it asks before running anything on your computer.",
    status: "in-progress",
    sketch: "voice-agent",
  },
];
