/**
 * Projects page data — the single place to update the /projects gallery.
 *
 * Edit descriptions, screenshots, links, videos, technologies or certificates here.
 * Any optional link left out (videoUrl, liveUrl, certificate) is hidden automatically,
 * so never add a placeholder URL.
 */

export type GalleryCategory =
  | "ai"
  | "web"
  | "apps"
  | "hackathon"
  | "productivity";

export const GALLERY_FILTERS: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "ai", label: "AI & Machine Learning" },
  { id: "web", label: "Web Development" },
  { id: "apps", label: "Applications" },
  { id: "hackathon", label: "Hackathon Projects" },
  { id: "productivity", label: "Productivity & Innovation" },
];

export type PreviewStyle = "browser" | "voice" | "game" | "companion" | "terminal" | "neural" | "analytics" | "social";

export interface GalleryProject {
  id: string;
  name: string;
  category: string;
  tagline: string;
  /** Paragraphs of the detailed description. */
  description: string[];
  /** Heading shown above the feature list, e.g. "Highlights" or "Vision & roadmap". */
  featuresLabel: string;
  features: string[];
  /** Only technologies verified from the project's repository. */
  techStack: string[];
  filters: GalleryCategory[];
  githubUrl: string;
  liveUrl?: string;
  /** Label for the live button, defaults to "View Live Project". */
  liveLabel?: string;
  videoUrl?: string;
  /** Hackathon or challenge the project was built for. */
  event?: { kind: "Hackathon" | "Challenge"; name: string };
  /** Only add when a real certificate exists. */
  certificate?: { label: string; url: string };
  screenshot: string;
  screenshotAlt: string;
  accent: string;
  accent2: string;
  previewStyle: PreviewStyle;
}

export const galleryProjects: GalleryProject[] = [
  {
    id: "lumi",
    name: "Lumi",
    category: "Social Media Platform",
    tagline: "Your world. Your people. Your moments.",
    description: [
      "Lumi is a modern social media platform designed to bring people, creativity and digital interaction together in one engaging experience. Inspired by the way people connect and share their everyday lives online, Lumi focuses on creating a familiar yet polished environment where users can express themselves through photos, reels, stories and messages.",
      "The platform is designed around essential social networking experiences, including user profiles, following other users, sharing content, liking posts, commenting, saving content and receiving notifications. It aims to make digital interaction feel seamless by bringing multiple social features together in a single application.",
      "Real-time interactions and Firebase-powered data persistence form part of the platform's development approach, supporting a more connected and dynamic user experience.",
      "Lumi represents my exploration of social platform architecture, modern interface development, user interaction systems and building engaging digital products. It is an experiment in bringing familiar social experiences into a clean, intuitive and modern interface.",
    ],
    featuresLabel: "Highlights",
    features: [
      "Photo and content sharing",
      "Reels and stories",
      "User profiles",
      "Following system",
      "Likes and comments",
      "Saved posts",
      "Messaging",
      "Notifications",
      "Firebase-powered data persistence",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Firebase", "Framer Motion"],
    filters: ["web", "apps"],
    githubUrl: "https://github.com/Raj-max-pixal/Lumi",
    liveUrl: "https://lumi-max.vercel.app/",
    videoUrl: "https://youtu.be/JL7GgScYyEw",
    screenshot: "/images/projects/lumi.webp",
    screenshotAlt: "Lumi home feed with stories, post composer and people suggestions",
    accent: "#a855f7",
    accent2: "#6366f1",
    previewStyle: "social",
  },
  {
    id: "janvoice-ai",
    name: "JanVoice AI",
    category: "Artificial Intelligence / Civic Technology / Hackathon",
    tagline: "Every voice matters. Every concern deserves attention.",
    description: [
      "JanVoice AI is an AI-powered civic feedback platform designed to make communication between citizens and public representatives more accessible, intuitive and meaningful.",
      "The central idea behind JanVoice AI is to give people a more natural way to express their concerns and share feedback. Instead of depending entirely on traditional text-based complaint systems, the platform explores a voice-first approach that can make civic participation easier and more accessible.",
      "The project focuses on transforming individual feedback into meaningful information that can help identify public concerns, understand recurring issues and support better decision-making.",
      "By combining artificial intelligence with a citizen-focused digital experience, JanVoice AI explores how modern technology can help bridge communication gaps between communities and public administration.",
      "This project represents my interest in building AI solutions beyond entertainment and productivity, exploring how intelligent technology can contribute to real-world social impact.",
    ],
    featuresLabel: "Highlights",
    features: [
      "Voice-first civic feedback",
      "AI-powered feedback processing",
      "Citizen-focused interface",
      "Public concern identification",
      "Accessible digital communication",
      "Civic technology innovation",
    ],
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Firebase", "MongoDB", "Leaflet", "Chart.js"],
    filters: ["ai", "web", "hackathon"],
    githubUrl: "https://github.com/Raj-max-pixal/janvoice-ai",
    liveUrl: "https://janvoice-ai-gxcz.vercel.app/",
    videoUrl: "https://youtu.be/XbbxHpRO0C4",
    event: { kind: "Hackathon", name: "PromptWars — Google for Developers × Hack2skill" },
    screenshot: "/images/projects/janvoice.webp",
    screenshotAlt: "JanVoice AI landing page: Turn local feedback into visible action",
    accent: "#3b82f6",
    accent2: "#06b6d4",
    previewStyle: "voice",
  },
  {
    id: "rebound",
    name: "Rebound",
    category: "Productivity / Education Technology / Hackathon",
    tagline: "Fall behind. Find your focus. Bounce back stronger.",
    description: [
      "Rebound is a gamified student comeback platform designed to help students recover from missed work, overcome academic backlogs and rebuild productive study habits.",
      "Students often struggle not because they lack ambition, but because unfinished tasks, missed deadlines and distractions gradually make it difficult to regain momentum. Rebound approaches this problem differently by combining productivity systems with motivational game mechanics.",
      "The platform brings together smart study planning, AI-powered guidance, focused study sessions, progress tracking, experience points, rewards and achievements. Instead of treating productivity as another stressful checklist, Rebound aims to make the journey of getting back on track more engaging.",
      "Its playful virtual-world concept adds a sense of progression and achievement to everyday academic tasks. Students can work towards their goals, build consistency and experience a more motivating approach to managing their studies.",
      "Rebound represents my exploration of gamification, student productivity, intelligent assistance and user-centred application design. The core philosophy is simple: falling behind should not mean giving up. Everyone deserves another chance to make progress.",
    ],
    featuresLabel: "Highlights",
    features: [
      "Smart study planning",
      "AI-powered guidance",
      "Focus sessions",
      "Habit and progress tracking",
      "XP and rewards",
      "Achievements",
      "Gamified student experience",
      "Virtual-world-inspired experience",
    ],
    techStack: ["JavaScript", "HTML5", "CSS3", "Capacitor", "Electron", "Supabase"],
    filters: ["productivity", "apps", "hackathon"],
    githubUrl: "https://github.com/Raj-max-pixal/Rebound",
    liveUrl: "https://rebound-max.vercel.app/",
    videoUrl: "https://youtube.com/shorts/fIPylZMf1aA",
    event: { kind: "Hackathon", name: "CSC Back to School" },
    screenshot: "/images/projects/rebound.webp",
    screenshotAlt: "Rebound world screen with level, XP and Focustown missions",
    accent: "#10b981",
    accent2: "#facc15",
    previewStyle: "game",
  },
  {
    id: "maxie",
    name: "MAXie",
    category: "Artificial Intelligence / Desktop Application",
    tagline: "An AI companion that lives on your screen.",
    description: [
      "MAXie is an open-source AI desktop companion designed to bring a more personal and interactive artificial intelligence experience directly to the desktop.",
      "Rather than functioning like a conventional chatbot that users open only when they need an answer, MAXie explores the concept of an intelligent companion that lives on the user's screen and becomes part of their everyday digital environment.",
      "The project focuses on creating a virtual companion that can react to user interactions, learn patterns and evolve over time. One of its distinctive concepts is the ability to transform uploaded characters into personalized virtual pets, giving users the opportunity to create a companion that feels unique to them.",
      "With a focus on local AI, privacy-first design and customization, MAXie explores a more personal approach to human-computer interaction.",
      "The broader vision is to make AI feel less like a tool and more like an interactive digital companion that users can customize, engage with and build a connection with.",
    ],
    featuresLabel: "Highlights",
    features: [
      "AI desktop companion",
      "Interactive virtual character",
      "Custom character uploads",
      "Evolving companion concept",
      "Local AI direction",
      "Privacy-first design",
      "Desktop experience",
    ],
    techStack: ["Flutter", "Dart", "Electron", "Capacitor", "Python", "FastAPI", "Firebase"],
    filters: ["ai", "apps"],
    githubUrl: "https://github.com/Raj-max-pixal/Maxie",
    liveUrl: "https://maxie-download.vercel.app/",
    liveLabel: "Live Site & Download",
    videoUrl: "https://youtu.be/G7vL_V50Bc0",
    screenshot: "/images/projects/maxie.webp",
    screenshotAlt: "MAXie download site showing the MAXie companion character",
    accent: "#22d3ee",
    accent2: "#a78bfa",
    previewStyle: "companion",
  },
  {
    id: "graveyard",
    name: "Project Graveyard",
    category: "Developer Productivity / AI / Innovation",
    tagline: "Forgotten projects deserve another chance.",
    description: [
      "Project Graveyard is a developer recovery zone and workspace designed to help developers rediscover unfinished projects, understand why they became inactive and turn forgotten ideas into actionable development plans.",
      "Every developer has experienced it: an exciting project begins with enthusiasm, but eventually gets abandoned because of time constraints, technical challenges, changing priorities or a lack of direction.",
      "Graveyard explores a way to solve this problem by helping developers revisit their unfinished repositories, identify potential blockers and create structured roadmaps for bringing projects back to life.",
      "Rather than treating abandoned work as wasted effort, the platform encourages developers to see it as an opportunity to learn, improve and continue building.",
      "Its core philosophy is to transform forgotten repositories into actionable comeback opportunities through project analysis, blocker identification, smart revival roadmaps and cloud workspace concepts.",
      "This project represents my interest in developer productivity, AI-assisted workflows and building tools that solve problems developers genuinely experience.",
    ],
    featuresLabel: "Highlights",
    features: [
      "Developer recovery workspace",
      "Forgotten project discovery",
      "Repository analysis",
      "Blocker identification",
      "Revival roadmaps",
      "Project comeback planning",
      "Cloud workspace concept",
    ],
    techStack: ["React", "TypeScript", "Vite", "Firebase", "Recharts"],
    filters: ["productivity", "web", "ai"],
    githubUrl: "https://github.com/Raj-max-pixal/Grayveyard",
    liveUrl: "https://project-graveyard-xi.vercel.app/",
    screenshot: "/images/projects/graveyard.webp",
    screenshotAlt: "Project Graveyard overview: Unfinished isn't the end",
    accent: "#22c55e",
    accent2: "#06b6d4",
    previewStyle: "terminal",
  },
  {
    id: "multimax-ai-hub",
    name: "MultiMax AI Hub",
    category: "Artificial Intelligence / AI Productivity Platform",
    tagline: "One intelligent workspace. Endless possibilities.",
    description: [
      "MultiMax AI Hub is an ambitious all-in-one artificial intelligence platform built around the idea of bringing multiple AI capabilities into a unified digital workspace.",
      "The modern AI ecosystem is rapidly expanding, with users frequently switching between different applications for conversations, coding assistance, research, content creation, image generation, voice interactions and document processing.",
      "MultiMax AI Hub explores a more unified approach by bringing these capabilities together under one platform.",
      "Its vision is to create an intelligent workspace where users can interact with AI, generate and refine content, explore coding assistance, work with documents, use voice-based tools and eventually manage intelligent agents and automated workflows.",
      "The broader goal is to reduce the friction of using multiple disconnected AI applications and provide a centralized environment for intelligent productivity.",
      "MultiMax AI Hub is part of my larger MultiMax technology vision, focused on making advanced digital tools more accessible through a unified experience.",
    ],
    featuresLabel: "Vision & roadmap — some capabilities are still planned",
    features: [
      "AI chat",
      "Coding assistant",
      "Content generation",
      "Image generation",
      "Voice AI",
      "Document intelligence",
      "AI agents",
      "Research assistance",
      "Workflow automation",
      "Productivity workspace",
    ],
    techStack: ["Python", "FastAPI", "React", "TypeScript", "Vite", "Tailwind CSS", "SQLAlchemy", "Docker"],
    filters: ["ai", "productivity"],
    githubUrl: "https://github.com/Raj-max-pixal/multimax-ai-hub",
    liveUrl: "https://multimax-ai-hub.vercel.app/",
    screenshot: "/images/projects/multimax-hub.webp",
    screenshotAlt: "MultiMax AI Hub platform visual",
    accent: "#3b82f6",
    accent2: "#8b5cf6",
    previewStyle: "neural",
  },
  {
    id: "multimax-ai-growth-studio",
    name: "MultiMax AI Growth Studio",
    category: "Artificial Intelligence / Marketing Technology / Hackathon",
    tagline: "Create smarter. Market better. Grow faster.",
    description: [
      "MultiMax AI Growth Studio is an AI-powered marketing and business growth platform designed to help businesses approach digital marketing with greater intelligence, creativity and efficiency.",
      "Creating successful marketing campaigns involves multiple activities, including content development, campaign planning, competitor research, performance analysis and understanding the potential return on investment.",
      "MultiMax AI Growth Studio explores how artificial intelligence can bring these activities into a more connected workflow.",
      "The platform focuses on helping users generate marketing content, plan campaigns, analyze competitors, explore potential ROI and understand growth opportunities through AI-assisted insights.",
      "Instead of treating every marketing activity as an isolated task, the concept brings multiple parts of the marketing process together in a single workspace.",
      "The project reflects my interest in combining AI capabilities with practical business applications, exploring how intelligent systems can help creators, entrepreneurs and businesses make more informed marketing decisions.",
    ],
    featuresLabel: "Highlights",
    features: [
      "AI content generation",
      "Campaign planning",
      "Marketing automation concepts",
      "Competitor analysis",
      "ROI prediction",
      "Growth analytics",
      "AI-assisted marketing workflows",
    ],
    techStack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Firebase", "Gemini AI"],
    filters: ["ai", "web", "hackathon"],
    githubUrl: "https://github.com/Raj-max-pixal/multimax-ai-growth-studio",
    liveUrl: "https://multimax-ai-growth-studio.vercel.app/",
    videoUrl: "https://youtu.be/ye_i-oA8IGI",
    event: { kind: "Hackathon", name: "HackIndia" },
    screenshot: "/images/projects/growth-studio.webp",
    screenshotAlt: "MultiMax AI Growth Studio landing page: Grow your business with AI marketing",
    accent: "#6366f1",
    accent2: "#ec4899",
    previewStyle: "analytics",
  },
  {
    id: "saarthi-voice",
    name: "Saarthi Voice",
    category: "Artificial Intelligence / Voice Technology / Multilingual AI",
    tagline: "Speak naturally. Understand globally.",
    description: [
      "Saarthi Voice is a multilingual AI voice assistant developed to explore more natural, accessible and intelligent voice-based communication.",
      "Language differences can create barriers when people interact across different linguistic backgrounds. Saarthi Voice approaches this challenge through a voice-first experience that combines speech recognition, language intelligence and speech synthesis.",
      "The project integrates three specialized AI capabilities: Prisma for speech-to-text, Evon for language-model intelligence and Timbre for text-to-speech.",
      "This architecture allows spoken input to be converted into text, processed through an intelligent conversational system and transformed into natural speech output.",
      "The project explores how multiple AI services can work together to create a seamless voice interaction experience, reducing the need for traditional text-based communication.",
      "Built with a React frontend and Python FastAPI backend, Saarthi Voice demonstrates my interest in AI orchestration, speech technologies, multilingual applications and real-time conversational experiences.",
      "The project was developed as part of the Gnani AI Internship Challenge.",
    ],
    featuresLabel: "Highlights",
    features: [
      "Multilingual voice interaction",
      "Speech-to-text using Prisma",
      "Intelligent responses using Evon",
      "Text-to-speech using Timbre",
      "React frontend",
      "Python FastAPI backend",
      "AI service integration",
      "Voice-first conversational experience",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Python", "FastAPI"],
    filters: ["ai", "apps"],
    githubUrl: "https://github.com/Raj-max-pixal/Saarthi-Voice",
    liveUrl: "https://saarthi-voice-max.vercel.app/",
    videoUrl: "https://youtu.be/S9bQE1jspoo",
    event: { kind: "Challenge", name: "Gnani AI Internship Challenge" },
    screenshot: "/images/projects/saarthi.webp",
    screenshotAlt: "Saarthi Voice interface: Speak freely. Get clarity.",
    accent: "#8b5cf6",
    accent2: "#22d3ee",
    previewStyle: "voice",
  },
];
