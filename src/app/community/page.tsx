import type { Metadata } from "next";
import "./community.css";
import { CommunityPage } from "@/components/community-page/CommunityPage";

const title = "Community — Rajasaranya.T | Mentorship, Hackathons & Open Source";
const description =
  "Join the community space of Rajasaranya.T — Google Student Ambassador, mentor to 20+ junior engineers, global hackathon builder, and open-source creator.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://rajasaranya.me/community" },
  openGraph: {
    type: "website",
    url: "https://rajasaranya.me/community",
    title,
    description,
    siteName: "Rajasaranya.T",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return <CommunityPage />;
}
