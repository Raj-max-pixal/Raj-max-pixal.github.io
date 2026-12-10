"use client";

import { useRef } from "react";
import type { GalleryProject } from "@/data/projectGallery";

function hostOf(url?: string) {
  if (!url) return null;
  try { return new URL(url).host; } catch { return null; }
}

/** Decorative, style-specific motion accents layered around the real screenshot. */
function Accent({ style }: { style: GalleryProject["previewStyle"] }) {
  switch (style) {
    case "voice":
      return (
        <div className="pg-acc pg-acc-voice">
          <span className="pg-mic"><span /></span>
          <div className="pg-wave">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 0.08}s` }} />)}</div>
        </div>
      );
    case "game":
      return (
        <div className="pg-acc pg-acc-game">
          <span className="pg-xp">+XP</span>
          <div className="pg-progress"><i /></div>
          <span className="pg-spark s1">✦</span><span className="pg-spark s2">✦</span><span className="pg-spark s3">✦</span>
        </div>
      );
    case "companion":
      return <div className="pg-acc pg-acc-companion"><span className="pg-halo" /><span className="pg-halo h2" /></div>;
    case "terminal":
      return (
        <div className="pg-acc pg-acc-terminal">
          <code><span>$</span> revive --project<span className="pg-caret" /></code>
          <div className="pg-pulse-row"><i /><i /><i /></div>
        </div>
      );
    case "neural":
      return (
        <svg className="pg-acc pg-acc-neural" viewBox="0 0 200 120" aria-hidden="true">
          {[[20, 20, 100, 60], [180, 20, 100, 60], [20, 100, 100, 60], [180, 100, 100, 60], [100, 8, 100, 60]].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} style={{ animationDelay: `${i * 0.3}s` }} />
          ))}
          {[[20, 20], [180, 20], [20, 100], [180, 100], [100, 8], [100, 60]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={i === 5 ? 5 : 3} />)}
        </svg>
      );
    case "analytics":
      return (
        <div className="pg-acc pg-acc-analytics">
          <div className="pg-bars">{[40, 65, 50, 80, 70, 95].map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }} />)}</div>
        </div>
      );
    case "social":
      return (
        <div className="pg-acc pg-acc-social">
          <span className="pg-heart">♥</span><span className="pg-heart h2">♥</span><span className="pg-heart h3">♥</span>
        </div>
      );
    case "memory":
      return (
        <div className="pg-acc pg-acc-memory">
          <span className="pg-mem-core">AI</span>
          {["Goals", "Weak subjects", "Progress"].map((t, i) => <span key={t} className={`pg-mem-chip m${i}`}>{t}</span>)}
        </div>
      );
    case "pipeline":
      return (
        <div className="pg-acc pg-acc-pipeline">
          {["Capture", "Extract", "Verify", "Approve", "Track"].map((t, i) => (
            <span key={t} style={{ animationDelay: `${i * 0.45}s` }}>{t}</span>
          ))}
        </div>
      );
    case "geo":
      return (
        <div className="pg-acc pg-acc-geo">
          {[[18, 30], [42, 58], [66, 38], [30, 74], [78, 66]].map(([x, y], i) => (
            <i key={i} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.35}s` }} />
          ))}
        </div>
      );
    case "air":
      return (
        <div className="pg-acc pg-acc-air">
          <span className="pg-air-tag">PM2.5 · modeled</span>
          {Array.from({ length: 6 }, (_, i) => <i key={i} style={{ left: `${10 + i * 15}%`, animationDelay: `${i * 0.6}s` }} />)}
        </div>
      );
    case "health":
      return (
        <svg className="pg-acc pg-acc-health" viewBox="0 0 160 40" aria-hidden="true">
          <polyline points="0,22 40,22 50,8 60,34 70,22 95,22 103,14 111,22 160,22" />
        </svg>
      );
    case "market":
      return (
        <div className="pg-acc pg-acc-market">
          <span className="pg-market-tag">Mandi price ↗</span>
          <div className="pg-bars">{[35, 50, 45, 65, 60, 80].map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }} />)}</div>
        </div>
      );
    case "brand":
      return <div className="pg-acc pg-acc-brand"><span /></div>;
    default:
      return null;
  }
}

export function ProjectPreview({ project }: { project: GalleryProject }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const host = hostOf(project.liveUrl) ?? hostOf(project.githubUrl) ?? "rajasaranya.me";

  const onMove = (e: React.PointerEvent) => {
    const el = wrapRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - py) * 8}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * 10}deg`);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  };
  const onLeave = () => {
    const el = wrapRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="pg-preview" ref={wrapRef} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="pg-preview-glow" aria-hidden="true" />
      <div className="pg-browser">
        <div className="pg-browser-bar">
          <span className="pg-dots"><i /><i /><i /></span>
          <span className="pg-url">{host}</span>
        </div>
        <div className="pg-browser-body">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.screenshot} alt={project.screenshotAlt} loading="lazy" decoding="async" width={1440} height={900} />
          <div className="pg-light" aria-hidden="true" />
        </div>
      </div>
      <Accent style={project.previewStyle} />
    </div>
  );
}
