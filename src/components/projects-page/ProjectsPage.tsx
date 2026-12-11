"use client";

import { useMemo, useState } from "react";
import { Navigation } from "@/components/navigation/Navigation";
import { GlobalCursorNucleus } from "@/components/ui/GlobalCursorNucleus";
import { galleryProjects, type GalleryCategory } from "@/data/projectGallery";
import { AmbientBackground } from "./AmbientBackground";
import { ProjectsHero } from "./ProjectsHero";
import { ProjectFilters } from "./ProjectFilters";
import { ProjectShowcase } from "./ProjectShowcase";
import { DevelopmentPhilosophy } from "./DevelopmentPhilosophy";
import { ProjectsCTA } from "./ProjectsCTA";
import { ProjectsFooter } from "./ProjectsFooter";

export function ProjectsPage() {
  const [filter, setFilter] = useState<"all" | GalleryCategory>("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return galleryProjects
      .map((project, index) => ({ project, number: index + 1 }))
      .filter(({ project }) => filter === "all" || project.filters.includes(filter))
      .filter(({ project }) => {
        if (!q) return true;
        const haystack = [project.name, project.category, project.tagline, ...project.techStack].join(" ").toLowerCase();
        return haystack.includes(q);
      });
  }, [filter, query]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: galleryProjects.length };
    galleryProjects.forEach(p => p.filters.forEach(f => { c[f] = (c[f] ?? 0) + 1; }));
    return c;
  }, []);

  return (
    <main className="pg-root">
      {/* Same cursor as the homepage: the global CustomCursor (layout) + this nucleus glow. */}
      <GlobalCursorNucleus />
      <AmbientBackground />
      <Navigation />
      <ProjectsHero total={galleryProjects.length} />
      <section id="gallery" className="pg-gallery" aria-label="Project gallery">
        <ProjectFilters
          filter={filter}
          onFilter={setFilter}
          query={query}
          onQuery={setQuery}
          counts={counts}
          shown={visible.length}
          total={galleryProjects.length}
        />
        <ProjectShowcase
          items={visible}
          onReset={() => { setFilter("all"); setQuery(""); }}
        />
      </section>
      <DevelopmentPhilosophy />
      <ProjectsCTA />
      <ProjectsFooter />
    </main>
  );
}
