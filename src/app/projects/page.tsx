import type { Metadata } from "next";
import "./projects.css";
import { ProjectsPage } from "@/components/projects-page/ProjectsPage";

const title = "Projects — Rajasaranya.T | AI, Web & App Projects";
const description =
  "Eight real projects by Rajasaranya.T: Lumi, JanVoice AI, Rebound, MAXie, Project Graveyard, MultiMax AI Hub, MultiMax AI Growth Studio and Saarthi Voice — AI, full-stack, productivity and hackathon builds.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://rajasaranya.me/projects" },
  openGraph: {
    type: "website",
    url: "https://rajasaranya.me/projects",
    title,
    description,
    siteName: "Rajasaranya.T",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return <ProjectsPage />;
}
