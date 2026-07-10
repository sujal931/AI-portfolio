export interface Project {
  id: string;
  category: string;
  title: string;
  thumbnail: string;
  fallbackThumbnail?: string;
  description: string;
  technologies: string[];
  links: { label: string; url: string }[];
  screenshots: string[];
  fallbackScreenshots?: string[];
}

const githubProfile = "https://github.com/sujal931";
const portfolioUrl = "https://sujal-gupta.netlify.app";

export const projectsData: Project[] = [
  {
    id: "1",
    category: "Chat Applications",
    title: "VoxVista",
    thumbnail: "/assets/projects/solveiq-thumb.jpg",
    description: "A real-time multilingual AI chat application with messaging, translation, summarization, and toxicity detection.",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB", "AI APIs"],
    links: [
      { label: "Portfolio", url: portfolioUrl },
      { label: "GitHub Profile", url: githubProfile }
    ],
    screenshots: ["/assets/projects/solveiq-ss1.jpg", "/assets/projects/solveiq-ss2.jpg", "/assets/projects/solveiq-ss3.jpg"]
  },
  {
    id: "2",
    category: "E-learning",
    title: "Baudhika",
    thumbnail: "/assets/projects/agentflow-thumb.jpg",
    description: "A modern e-learning platform with authentication, course management, student dashboards, and progress tracking.",
    technologies: ["Next.js", "MERN Stack", "TailwindCSS"],
    links: [
      { label: "Portfolio", url: portfolioUrl },
      { label: "GitHub Profile", url: githubProfile }
    ],
    screenshots: []
  },
  {
    id: "3",
    category: "AI Chatbots",
    title: "DeadGPT",
    thumbnail: "/assets/projects/solveiq-thumb.jpg",
    description: "An AI-powered chatbot with context-aware conversations, memory caching, web search, and fast AI responses.",
    technologies: ["Node.js", "Express", "Gemini API"],
    links: [
      { label: "Portfolio", url: portfolioUrl },
      { label: "GitHub Profile", url: githubProfile }
    ],
    screenshots: []
  },
  {
    id: "4",
    category: "Healthcare",
    title: "HealthSync",
    thumbnail: "/assets/projects/agentflow-thumb.jpg",
    description: "A hackathon healthcare platform built to simplify hospital appointment booking across India.",
    technologies: ["Healthcare Platform", "Appointment Booking", "National Hackathon Project"],
    links: [
      { label: "Portfolio", url: portfolioUrl },
      { label: "GitHub Profile", url: githubProfile }
    ],
    screenshots: []
  }
];
