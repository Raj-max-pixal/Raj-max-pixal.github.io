"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, VolumeX, X } from "lucide-react";
import type { GalleryProject } from "@/data/projectGallery";

function hostOf(url?: string) {
  if (!url) return null;
  try { return new URL(url).host; } catch { return null; }
}

function youtubeIdOf(url?: string) {
  if (!url) return null;
  try {
    const u = new URL(url);
    let id: string | null = null;
    if (u.hostname === "youtu.be") id = u.pathname.slice(1).split("/")[0];
    else if (u.pathname.startsWith("/shorts/")) id = u.pathname.split("/")[2];
    else if (u.pathname.startsWith("/embed/")) id = u.pathname.split("/")[2];
    else id = u.searchParams.get("v");
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

function initialsOf(name: string) {
  return name
    .split("/")[0]
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0])
    .join("")
    .toUpperCase();
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

type Slide =
  | { kind: "identity"; id: string }
  | { kind: "image"; id: string; src: string; alt: string; fit: "cover" | "contain" }
  | { kind: "video"; id: string; url: string; youtubeId: string };

function slideLabel(slide: Slide) {
  if (slide.kind === "identity") return "Project identity";
  if (slide.kind === "video") return "Silent video preview";
  return slide.alt;
}

/** Decorative, style-specific motion accents layered around the real media. */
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

interface LightboxProps {
  src: string;
  alt: string;
  projectName: string;
  onClose: () => void;
}

function ImageLightbox({ src, alt, projectName, onClose }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      previousFocus.current?.focus();
    };
  }, [onClose]);

  return createPortal(
    <div className="pg-lightbox" role="dialog" aria-modal="true" aria-label={`${projectName}: ${alt}`} onClick={onClose}>
      <button ref={closeRef} type="button" className="pg-lb-close" aria-label="Close enlarged image" onClick={onClose}>
        <X size={20} />
      </button>
      <figure className="pg-lb-figure" onClick={e => e.stopPropagation()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
        <figcaption>
          <strong>{projectName}</strong>
          <span>{alt}</span>
        </figcaption>
      </figure>
      <p className="pg-lb-hint">Click outside or press Esc to close</p>
    </div>,
    document.body
  );
}

export function ProjectPreview({ project }: { project: GalleryProject }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  const slides = useMemo<Slide[]>(() => {
    const list: Slide[] = [
      { kind: "identity", id: "identity" },
      { kind: "image", id: "screenshot", src: project.screenshot, alt: project.screenshotAlt, fit: "cover" },
    ];
    project.keyArt?.forEach((art, i) => {
      list.push({ kind: "image", id: `keyart-${i}`, src: art.src, alt: art.alt, fit: art.fit ?? "cover" });
    });
    const youtubeId = youtubeIdOf(project.videoUrl);
    if (youtubeId && project.videoUrl) {
      list.push({ kind: "video", id: "video", url: project.videoUrl, youtubeId });
    }
    return list;
  }, [project]);

  const active = slides[Math.min(index, slides.length - 1)];
  const host = hostOf(project.liveUrl) ?? hostOf(project.githubUrl) ?? "rajasaranya.me";
  const initials = initialsOf(project.name);

  const go = useCallback((dir: number) => {
    setIndex(i => (i + dir + slides.length) % slides.length);
  }, [slides.length]);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  /* Auto-advance, paused on hover, keyboard focus, lightbox and off-screen. */
  useEffect(() => {
    if (reduce || paused || !inView || lightbox || slides.length < 2) return;
    const delay = active?.kind === "video" ? 7000 : 4800;
    const timer = window.setTimeout(() => setIndex(i => (i + 1) % slides.length), delay);
    return () => window.clearTimeout(timer);
  }, [active, index, paused, inView, reduce, lightbox, slides.length]);

  /* Stop videos and timers when the card leaves the viewport. */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "140px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    pointerStart.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      suppressClick.current = true;
      go(dx < 0 ? 1 : -1);
      window.setTimeout(() => { suppressClick.current = false; }, 80);
    }
  };

  const openImage = (src: string, alt: string) => {
    if (suppressClick.current) return;
    setLightbox({ src, alt });
  };

  const onMove = (e: React.PointerEvent) => {
    const el = wrapRef.current;
    if (!el || e.pointerType !== "mouse" || reduce) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - py) * 8}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * 10}deg`);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  };
  const onLeave = () => {
    const el = wrapRef.current;
    setPaused(false);
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      className={`pg-preview ${active?.kind === "identity" ? "is-identity" : ""}`}
      ref={wrapRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${project.name} media gallery`}
      tabIndex={0}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerEnter={e => { if (e.pointerType === "mouse") setPaused(true); }}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false); }}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <div className="pg-preview-glow" aria-hidden="true" />
      <div className="pg-browser">
        <div className="pg-browser-bar">
          <span className="pg-dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="pg-url">{host}</span>
          <span className="pg-media-count" aria-hidden="true">{pad(index + 1)} / {pad(slides.length)}</span>
        </div>

        <div className="pg-browser-body">
          {slides.map((slide, i) => {
            const isActive = i === index;
            return (
              <div
                key={slide.id}
                className={[
                  "pg-slide",
                  `pg-slide-${slide.kind}`,
                  slide.kind === "image" && slide.fit === "contain" ? "is-contain" : "",
                  isActive ? "is-active" : "",
                ].filter(Boolean).join(" ")}
                aria-hidden={!isActive}
                inert={!isActive}
              >
                {slide.kind === "identity" && (
                  <div className="pg-slide-id">
                    <span className="pg-id-mark" aria-hidden="true">{initials}</span>
                    <span className="pg-id-eyebrow">{project.category}</span>
                    <span className="pg-id-name">{project.name}</span>
                    <span className="pg-id-tag">{project.tagline}</span>
                  </div>
                )}

                {slide.kind === "image" && (
                  <button
                    type="button"
                    className="pg-slide-image-btn"
                    onClick={() => openImage(slide.src, slide.alt)}
                    aria-label={`Enlarge image: ${slide.alt}`}
                    tabIndex={isActive ? 0 : -1}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={slide.src} alt={slide.alt} loading="lazy" decoding="async" width={1440} height={900} />
                    <span className="pg-zoom-hint"><Maximize2 size={13} aria-hidden="true" /> Click to enlarge</span>
                  </button>
                )}

                {slide.kind === "video" && (
                  <div className="pg-slide-video">
                    {isActive && inView ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${slide.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${slide.youtubeId}&controls=0&modestbranding=1&rel=0&playsinline=1&disablekb=1&iv_load_policy=3`}
                        title={`${project.name} — muted video preview`}
                        loading="lazy"
                        tabIndex={-1}
                        allow="autoplay; encrypted-media; picture-in-picture; compute-pressure; fullscreen"
                        referrerPolicy="strict-origin-when-cross-origin"
                      />
                    ) : (
                      <span className="pg-video-placeholder" aria-hidden="true" />
                    )}
                    <span className="pg-video-badge"><VolumeX size={12} aria-hidden="true" /> Silent preview</span>
                    <a href={slide.url} target="_blank" rel="noopener noreferrer" className="pg-video-link" tabIndex={isActive ? 0 : -1}>
                      Watch on YouTube <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}

          <div className="pg-light" aria-hidden="true" />

          {slides.length > 1 && (
            <>
              <button type="button" className="pg-slide-arrow is-prev" onClick={() => go(-1)} aria-label="Previous media">
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button type="button" className="pg-slide-arrow is-next" onClick={() => go(1)} aria-label="Next media">
                <ChevronRight size={18} aria-hidden="true" />
              </button>

              <div className="pg-slide-dots" role="group" aria-label="Choose project media">
                {slides.map((slide, i) => (
                  <button
                    key={slide.id}
                    type="button"
                    className={`pg-slide-dot ${i === index ? "is-active" : ""}`}
                    aria-label={`Show ${slideLabel(slide)}`}
                    aria-current={i === index ? "true" : undefined}
                    onClick={() => setIndex(i)}
                  >
                    <span />
                  </button>
                ))}
              </div>
            </>
          )}

          <p className="sr-only" aria-live="polite">
            Media {index + 1} of {slides.length}: {active ? slideLabel(active) : ""}
          </p>
        </div>
      </div>

      <Accent style={project.previewStyle} />

      {lightbox && (
        <ImageLightbox
          src={lightbox.src}
          alt={lightbox.alt}
          projectName={project.name}
          onClose={closeLightbox}
        />
      )}
    </div>
  );
}
