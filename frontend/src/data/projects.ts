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
    thumbnail: "/assets/projects/voxvista_logo.png",
    description: "A real-time multilingual AI chat application with messaging, translation, summarization, and toxicity detection.",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB", "AI APIs"],
    links: [
      { label: "Live Site", url: "https://vox-vista.vercel.app/" },
      { label: "Portfolio", url: portfolioUrl },
      { label: "GitHub Profile", url: githubProfile }
    ],
    screenshots: [
      "/assets/projects/login.png",
      "/assets/projects/signup.png",
      "/assets/projects/chatlisting.png",
      "/assets/projects/chatSectionWLangSelOpt.png",
      "/assets/projects/sideProfileSection.png",
      "/assets/projects/translatedMsgs.png"
    ]
  },
  {
    id: "2",
    category: "E-learning",
    title: "Baudhika",
    thumbnail: "/assets/projects/baudhika_logo.png",
    description: "A modern e-learning platform with authentication, course management, student dashboards, and progress tracking.",
    technologies: ["Next.js", "MERN Stack", "TailwindCSS"],
    links: [
      { label: "Live Site", url: "https://baudhika.com/" },
      { label: "Portfolio", url: portfolioUrl },
      { label: "GitHub Profile", url: githubProfile }
    ],
    screenshots: []
  },
  {
    id: "3",
    category: "AI Chatbots",
    title: "DeadGPT",
    thumbnail: "/assets/projects/deadgpt_logo.jpg",
    description: "An AI-powered chatbot with context-aware conversations, memory caching, web search, and fast AI responses.",
    technologies: ["Node.js", "Express", "Gemini API"],
    links: [
      { label: "Live Site", url: "https://deadgpt.onrender.com/" },
      { label: "Portfolio", url: portfolioUrl },
      { label: "GitHub Profile", url: githubProfile }
    ],
    screenshots: []
  }
];
