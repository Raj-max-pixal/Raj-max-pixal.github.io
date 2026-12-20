export type ChannelCategory = "code" | "social" | "content" | "practice";

export interface CommunityHighlight {
  id: string;
  badge: string;
  title: string;
  role: string;
  metric: string;
  description: string;
  accent: string;
  tags: string[];
}

export interface CommunityPillar {
  id: string;
  number: string;
  title: string;
  description: string;
  accent: string;
  topics: string[];
}

export interface CommunityChannel {
  id: string;
  name: string;
  handle: string;
  description: string;
  url: string;
  color: string;
  category: ChannelCategory;
  actionLabel: string;
  svg: string;
}

export interface CommunityStat {
  value: string;
  label: string;
  sublabel: string;
}

export const COMMUNITY_STATS: CommunityStat[] = [
  { value: "20+", label: "Engineers Mentored", sublabel: "Architecture, Git & DSA" },
  { value: "10+", label: "Hackathons", sublabel: "Global & national sprints" },
  { value: "30+", label: "Open Repositories", sublabel: "AI, web & dev tools" },
  { value: "8", label: "Active Channels", sublabel: "Connect & collaborate" },
];

export const COMMUNITY_HIGHLIGHTS: CommunityHighlight[] = [
  {
    id: "google-student-ambassador",
    badge: "Leadership",
    title: "Google Student Ambassador",
    role: "Campus Developer Community",
    metric: "Cloud · AI · Peer Growth",
    description:
      "Championing student developer learning around Google Cloud, CI/CD pipelines, and practical AI builds while helping peers move from classroom theory to shipped software.",
    accent: "#4285F4",
    tags: ["Google Cloud", "Developer Outreach", "Cloud Build CI/CD"],
  },
  {
    id: "mentorship",
    badge: "Mentorship",
    title: "Peer & Junior Mentorship",
    role: "Full-Stack & Git Workflows",
    metric: "20+ Junior Engineers",
    description:
      "Guiding junior engineers through full-stack architecture, clean Git collaboration, pull-request habits, and algorithmic problem solving so they can ship confidently.",
    accent: "#22d3ee",
    tags: ["Full-Stack", "Git Workflows", "DSA", "Code Reviews"],
  },
  {
    id: "hackathon-builder",
    badge: "Collaboration",
    title: "Global Hackathon Ecosystems",
    role: "Rapid Prototyping & AI Teams",
    metric: "Microsoft · NASA · NVIDIA",
    description:
      "Building alongside teams and communities across Microsoft Hackathon, NASA Space Apps Challenge, Nebius × NVIDIA Global AI Hackathon, Hack2Skill, Devpost, and HackIndia.",
    accent: "#8b5cf6",
    tags: ["CareerForge AI", "FireWatch AI", "EcoMind AI", "48h Sprints"],
  },
  {
    id: "research-sharing",
    badge: "Knowledge Sharing",
    title: "Research, Writing & Demos",
    role: "Published & Open Learning",
    metric: "IJFMR · Medium · YouTube",
    description:
      "Sharing engineering lessons in public — from published IoT research in IJFMR to project walkthroughs on YouTube and technical notes across Medium, X, and Reddit.",
    accent: "#22c55e",
    tags: ["IJFMR Paper", "Build in Public", "Tech Walkthroughs"],
  },
];

export const COMMUNITY_PILLARS: CommunityPillar[] = [
  {
    id: "open-source",
    number: "01",
    title: "Open Source & Code",
    description:
      "Explore public repos, open issues, fork experiments, or collaborate on AI tools, web apps, and developer utilities on GitHub.",
    accent: "#3b7eff",
    topics: ["Pull Requests", "AI Tools", "Next.js & FastAPI"],
  },
  {
    id: "hackathon-teams",
    number: "02",
    title: "Hackathon Collaborations",
    description:
      "Always open to teaming up for AI, cloud, cybersecurity, and social-impact sprints where ideas turn into working demos fast.",
    accent: "#8b5cf6",
    topics: ["Rapid Prototyping", "LLM Systems", "Product Demos"],
  },
  {
    id: "mentorship-guidance",
    number: "03",
    title: "Student Mentorship",
    description:
      "Happy to help fellow students navigate first GitHub contributions, full-stack roadmaps, hackathon prep, and cloud fundamentals.",
    accent: "#22d3ee",
    topics: ["Roadmaps", "Git & GitHub", "Portfolio Feedback"],
  },
  {
    id: "cloudsecops",
    number: "04",
    title: "CloudSecOps & AI Circle",
    description:
      "Discussing secure cloud-native development, Docker, CI/CD security, LLM agents, and practical engineering beyond toy demos.",
    accent: "#22c55e",
    topics: ["CloudSecOps", "DevSecOps", "AI Agents"],
  },
];

export const CHANNEL_FILTERS: { id: "all" | ChannelCategory; label: string }[] = [
  { id: "all", label: "All Channels" },
  { id: "code", label: "Code & Build" },
  { id: "social", label: "Social & Network" },
  { id: "content", label: "Writing & Video" },
  { id: "practice", label: "Problem Solving" },
];

export const COMMUNITY_CHANNELS: CommunityChannel[] = [
  {
    id: "github",
    name: "GitHub",
    handle: "@Raj-max-pixal",
    description: "Source code, open-source repositories, project releases, and technical collaborations.",
    url: "https://github.com/Raj-max-pixal",
    color: "#efefef",
    category: "code",
    actionLabel: "Follow on GitHub",
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "Raja Saranya.T",
    description: "Career milestones, hackathon reflections, Google Student Ambassador updates, and networking.",
    url: "https://www.linkedin.com/in/raja-saranya-t-ba9545342/",
    color: "#0A66C2",
    category: "social",
    actionLabel: "Connect on LinkedIn",
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.7a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2z"/></svg>`,
  },
  {
    id: "x",
    name: "X / Twitter",
    handle: "@Raja_x_20",
    description: "Build-in-public logs, AI experiments, developer thoughts, and quick community conversations.",
    url: "https://x.com/Raja_x_20",
    color: "#60a5fa",
    category: "social",
    actionLabel: "Follow on X",
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  },
  {
    id: "youtube",
    name: "YouTube",
    handle: "@RajaSaranya-20",
    description: "Live product demos, hackathon submissions, and visual walkthroughs of shipped projects.",
    url: "https://youtube.com/@RajaSaranya-20",
    color: "#FF3B3B",
    category: "content",
    actionLabel: "Watch on YouTube",
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
  },
  {
    id: "medium",
    name: "Medium",
    handle: "@rajasaranyaraj20",
    description: "Deep dives, learnings from building AI apps, and engineering notes written for fellow builders.",
    url: "https://medium.com/@rajasaranyaraj20",
    color: "#e2e8f0",
    category: "content",
    actionLabel: "Read on Medium",
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42c1.87 0 3.38 2.88 3.38 6.42zm2.96 0c0 3.08-.47 5.57-1.06 5.57-.59 0-1.06-2.49-1.06-5.57s.47-5.57 1.06-5.57c.59 0 1.06 2.49 1.06 5.57z"/></svg>`,
  },
  {
    id: "reddit",
    name: "Reddit",
    handle: "u/Raj_x_20",
    description: "Developer discussions, feedback threads, and community discovery across AI and tech subreddits.",
    url: "https://reddit.com/user/Raj_x_20",
    color: "#FF6229",
    category: "social",
    actionLabel: "Join on Reddit",
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.562-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.688-.562-1.249-1.25-1.249zm-4.566 3.75a.39.39 0 0 0-.273.664c.758.758 1.996.953 3.089.953 1.093 0 2.331-.195 3.089-.953a.39.39 0 0 0-.546-.554c-.546.547-1.562.727-2.543.727-.981 0-1.997-.18-2.543-.727a.388.388 0 0 0-.273-.11z"/></svg>`,
  },
  {
    id: "leetcode",
    name: "LeetCode",
    handle: "@Raj_saran12",
    description: "Consistent algorithmic practice, data structures, and interview problem-solving progress.",
    url: "https://leetcode.com/u/Raj_saran12",
    color: "#FFA116",
    category: "practice",
    actionLabel: "View LeetCode",
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.038-1.901l-2.697-2.607a5.21 5.21 0 0 0-3.665-1.423c-1.425 0-2.85.545-3.935 1.63L3.847 10.96a5.53 5.53 0 0 0 0 7.846l4.332 4.363c1.085 1.085 2.51 1.63 3.935 1.63 1.425 0 2.85-.545 3.935-1.63l2.697-2.607c.515-.514.497-1.365-.038-1.901s-1.386-.553-1.901-.038zm5.727-8.156L10.748 1.41a1.35 1.35 0 0 0-1.91 0 1.35 1.35 0 0 0 0 1.91l11.081 8.364a1.35 1.35 0 0 0 1.91 0 1.35 1.35 0 0 0 0-1.91z"/></svg>`,
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@its.me_ra_s_12",
    description: "Behind-the-scenes snapshots, event moments, and creative updates outside the terminal.",
    url: "https://instagram.com/its.me_ra_s_12",
    color: "#E4405F",
    category: "social",
    actionLabel: "Follow on Instagram",
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
  },
];

export const COMMUNITY_EMAIL = "rajasaranyaraj20@gmail.com";
