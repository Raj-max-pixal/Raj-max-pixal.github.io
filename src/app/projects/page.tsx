import type { Metadata } from "next";
import "./projects.css";
import { ProjectsPage } from "@/components/projects-page/ProjectsPage";

const title = "Projects — Rajasaranya.T | AI, Web & App Projects";
const description =
  "17 real projects by Rajasaranya.T — from Lumi, JanVoice AI, MAXie and Study Buddy AI to FireWatch AI, CyberTrace AI and AgriDirect: AI, cybersecurity, education, environmental, agriculture and web builds.";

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
