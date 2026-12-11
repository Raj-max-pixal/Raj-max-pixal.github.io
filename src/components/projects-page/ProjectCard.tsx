"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Check, Info } from "lucide-react";
import type { GalleryProject } from "@/data/projectGallery";
import { ProjectPreview } from "./ProjectPreview";
import { ProjectActions } from "./ProjectActions";

interface Props {
  project: GalleryProject;
  number: number;
  reversed: boolean;
}

const ease = [0.19, 1, 0.22, 1] as const;

export function ProjectCard({ project, number, reversed }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [lead, ...rest] = project.description;
  const num = String(number).padStart(2, "0");

  return (
    <article
      id={project.id}
      className={`pg-card ${reversed ? "is-reversed" : ""}`}
      style={{ "--pa": project.accent, "--pb": project.accent2 } as React.CSSProperties}
      aria-labelledby={`${project.id}-title`}
    >
      <div className="pg-separator" aria-hidden="true"><span /></div>

      <div className="pg-card-grid">
        <motion.div
          className="pg-card-info"
          initial={{ opacity: 0, x: reversed ? 40 : -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease }}
        >
          <div className="pg-num-row">
            <motion.span
              className="pg-num"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease }}
            >
              {num}
            </motion.span>
            <span className="pg-num-line" />
            <span className="pg-category">{project.category}</span>
          </div>

          <h2 id={`${project.id}-title`} className="pg-card-title">{project.name}</h2>
          <p className="pg-tagline">{project.tagline}</p>

          {project.event && (
            <div className="pg-event">
              <Trophy size={13} aria-hidden="true" />
              <span><strong>{project.event.kind}:</strong> {project.event.name}</span>
              {project.affiliations && project.affiliations.length > 0 && (
                <span className="pg-event-logos">
                  {project.affiliations.map(a => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={a.name} src={a.logo} alt={a.name} title={a.name} loading="lazy" decoding="async" />
                  ))}
                </span>
              )}
            </div>
          )}

          <div className="pg-desc">
            <p>{lead}</p>
            <motion.div
              initial={false}
              animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
              transition={{ duration: 0.45, ease }}
              style={{ overflow: "hidden" }}
              aria-hidden={!expanded}
              id={`${project.id}-more`}
            >
              {rest.map((p, i) => <p key={i}>{p}</p>)}
            </motion.div>
            {rest.length > 0 && (
              <button
                type="button"
                className="pg-readmore"
                onClick={() => setExpanded(e => !e)}
                aria-expanded={expanded}
                aria-controls={`${project.id}-more`}
              >
                {expanded ? "Show less" : "Read the full story"}
              </button>
            )}
          </div>

          {project.note && (
            <p className="pg-note"><Info size={13} aria-hidden="true" /> {project.note}</p>
          )}

          <div className="pg-features">
            <p className="pg-mini-label">{project.featuresLabel}</p>
            <ul>
              {project.features.map((f, i) => (
                <motion.li
                  key={f}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.04 * i }}
                >
                  <Check size={12} aria-hidden="true" /> {f}
                </motion.li>
              ))}
            </ul>
          </div>

          {project.techStack.length > 0 && (
            <div className="pg-tech">
              <p className="pg-mini-label">Built with</p>
              <div className="pg-tech-list">
                {project.techStack.map(t => <span key={t} className="pg-chip">{t}</span>)}
              </div>
            </div>
          )}

          <ProjectActions project={project} />

          {project.certificate && (
            <div className="pg-cert glass">
              <Trophy size={14} aria-hidden="true" />
              <span>{project.certificate.label}</span>
            </div>
          )}
        </motion.div>

        <motion.div
          className="pg-card-media"
          initial={{ opacity: 0, x: reversed ? -50 : 50, scale: 0.96 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease, delay: 0.1 }}
        >
          <ProjectPreview project={project} />
        </motion.div>
      </div>
    </article>
  );
}
