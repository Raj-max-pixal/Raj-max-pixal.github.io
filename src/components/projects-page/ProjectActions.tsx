"use client";

import { useRef } from "react";
import { ArrowUpRight, Github, Play, Linkedin } from "lucide-react";
import type { GalleryProject } from "@/data/projectGallery";

function Magnetic({ children, className, href, label }: { children: React.ReactNode; className: string; href: string; label: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <a ref={ref} href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </a>
  );
}

export function ProjectActions({ project }: { project: GalleryProject }) {
  return (
    <div className="pg-actions">
      {project.liveUrl && (
        <Magnetic href={project.liveUrl} className="pg-btn pg-btn-primary" label={`${project.name} — ${project.liveLabel ?? "View Live Project"} (opens in a new tab)`}>
          {project.liveLabel ?? "View Live Project"} <ArrowUpRight size={15} />
        </Magnetic>
      )}
      {project.githubUrl && (
        <Magnetic href={project.githubUrl} className="pg-btn pg-btn-ghost" label={`${project.name} GitHub repository (opens in a new tab)`}>
          <Github size={14} /> GitHub Repository <ArrowUpRight size={14} />
        </Magnetic>
      )}
      {project.videoUrl && (
        <Magnetic href={project.videoUrl} className="pg-btn pg-btn-ghost pg-btn-video" label={`Watch ${project.name} project video on YouTube (opens in a new tab)`}>
          <span className="pg-play"><Play size={10} fill="currentColor" /></span> Watch Project Video
        </Magnetic>
      )}
      {project.extraLinks?.map(link => (
        <Magnetic key={link.url} href={link.url} className="pg-btn pg-btn-ghost" label={`${project.name} — ${link.label} (opens in a new tab)`}>
          {link.label} <ArrowUpRight size={14} />
        </Magnetic>
      ))}
      {project.certificate && (
        <Magnetic href={project.certificate.url} className="pg-btn pg-btn-ghost pg-btn-cert" label={`View ${project.name} certificate on LinkedIn (opens in a new tab)`}>
          <span className="pg-linkedin"><Linkedin size={10} fill="currentColor" /></span> View Certificate
        </Magnetic>
      )}
    </div>
  );
}
