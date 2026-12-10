"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { GalleryProject } from "@/data/projectGallery";
import { ProjectCard } from "./ProjectCard";

interface Props {
  items: { project: GalleryProject; number: number }[];
  onReset: () => void;
}

export function ProjectShowcase({ items, onReset }: Props) {
  return (
    <div className="pg-showcase">
      <AnimatePresence mode="popLayout" initial={false}>
        {items.map(({ project, number }, i) => (
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0, y: 40, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.97, filter: "blur(6px)", transition: { duration: 0.25 } }}
            transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
          >
            <ProjectCard project={project} number={number} reversed={i % 2 === 1} />
          </motion.div>
        ))}
      </AnimatePresence>

      {items.length === 0 && (
        <motion.div className="pg-empty glass" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="pg-empty-title">No projects match that search.</p>
          <p className="pg-empty-sub">Try another name or category.</p>
          <button type="button" className="pg-btn pg-btn-ghost" onClick={onReset}>Show all projects</button>
        </motion.div>
      )}
    </div>
  );
}
