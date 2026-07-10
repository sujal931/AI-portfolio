export interface SkillCategory {
  title: string;
  description: string;
  icon: string;
  skills: string[];
  color: string;
}

export const skillsData: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Core languages used across frontend, backend, and AI workflows.",
    icon: "Code",
    skills: ["JavaScript", "TypeScript", "Python", "Go", "SQL", "C", "C++", "HTML", "CSS"],
    color: "bg-indigo-50 border-indigo-100 text-indigo-700"
  },
  {
    title: "Frontend",
    description: "Modern UI development with responsive and animated interfaces.",
    icon: "Brain",
    skills: ["React.js", "Next.js", "TailwindCSS", "Material UI", "ShadCN UI", "GSAP", "Framer Motion", "Responsive Design"],
    color: "bg-violet-50 border-violet-100 text-violet-700"
  },
  {
    title: "Backend",
    description: "APIs, authentication, and server-side application development.",
    icon: "Workflow",
    skills: ["Node.js", "Express.js", "NestJS", "FastAPI", "REST APIs", "JWT Authentication", "OAuth", "RBAC"],
    color: "bg-emerald-50 border-emerald-100 text-emerald-700"
  },
  {
    title: "Databases",
    description: "Relational and vector databases used for scalable applications.",
    icon: "Server",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Pinecone Vector Database"],
    color: "bg-sky-50 border-sky-100 text-sky-700"
  },
  {
    title: "Artificial Intelligence",
    description: "AI platforms, LLMs, RAG, and agentic workflows.",
    icon: "Database",
    skills: ["Generative AI", "Gemini API", "OpenAI API", "LangChain", "LangGraph", "RAG", "AI Chatbots", "Prompt Engineering", "AI Agents", "Vector Search"],
    color: "bg-amber-50 border-amber-100 text-amber-700"
  },
  {
    title: "DevOps & Tools",
    description: "Deployment and productivity tools used in day-to-day development.",
    icon: "Tool",
    skills: ["Docker", "Git", "GitHub", "CI/CD", "Netlify", "Vercel", "Render", "VS Code", "Postman", "GitHub Copilot", "Jira"],
    color: "bg-rose-50 border-rose-100 text-rose-700"
  }
];
