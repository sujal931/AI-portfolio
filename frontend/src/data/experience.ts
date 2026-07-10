export interface Experience {
  id: string;
  period: string;
  company: string;
  role: string;
  startMonth: string;
  endMonth: string;
  ongoing: boolean;
  bullets: string[];
}

export const experienceData: Experience[] = [
  {
    id: "1",
    period: "June 2026 - Present",
    company: "Baudhika",
    role: "Full Stack AI Developer",
    startMonth: "Jun 2026",
    endMonth: "Present",
    ongoing: true,
    bullets: [
      "Develops responsive web applications using Next.js.",
      "Builds REST APIs and AI-powered chatbot systems.",
      "Integrates Gemini and OpenAI APIs.",
      "Implements secure authentication using JWT and RBAC and improves scalability."
    ]
  },
  {
    id: "2",
    period: "Feb 2026 - Apr 2026",
    company: "Infosys Springboard",
    role: "Full Stack Developer Intern",
    startMonth: "Feb 2026",
    endMonth: "Apr 2026",
    ongoing: false,
    bullets: [
      "Developed an inter-college event management platform.",
      "Built CRUD modules and optimized MongoDB queries.",
      "Improved dashboard performance."
    ]
  },
  {
    id: "3",
    period: "Dec 2025 - Mar 2026",
    company: "OpenBlockAI Pvt. Ltd.",
    role: "Full Stack Developer Intern",
    startMonth: "Dec 2025",
    endMonth: "Mar 2026",
    ongoing: false,
    bullets: [
      "Developed microservices using Golang and NestJS.",
      "Worked on PostgreSQL optimization and Dockerized applications.",
      "Built scalable backend APIs and integrated AI APIs."
    ]
  },
  {
    id: "4",
    period: "Aug 2025 - Sept 2025",
    company: "SmaranAI",
    role: "Full Stack Developer Intern",
    startMonth: "Aug 2025",
    endMonth: "Sept 2025",
    ongoing: false,
    bullets: [
      "Built a Google Sheets integration to fetch and display intern information, improving accessibility and reducing manual tracking by 40%.",
      "Developed a project assignment system for interns, enhancing coordination between HR and developers.",
      "Worked with MERN Stack, Google OAuth, and Google Sheets API."
    ]
  }
];
