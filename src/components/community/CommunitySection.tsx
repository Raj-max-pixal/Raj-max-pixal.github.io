"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { ProjectNetwork } from "@/components/projects/ProjectNetwork";
import { COMMUNITY_HIGHLIGHTS, COMMUNITY_STATS } from "@/data/community";

export function CommunitySection() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="community"
      ref={ref}
      aria-label="Community"
      className="section-pad"
      style={{ borderTop: "1px solid var(--border)", position: "relative", overflow: "hidden" }}
    >
      {/* Matching constellation background */}
      <ProjectNetwork style={{ opacity: 0.55 }} />

      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "-8%",
          top: "12%",
          width: "560px",
          height: "560px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(59,126,255,0.06) 0%, rgba(34,211,238,0.03) 45%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1.5rem",
            marginBottom: "3rem",
          }}
        >
          <div>
            <span className="section-label" style={{ marginBottom: "1.5rem", display: "inline-flex" }}>
              Community
            </span>
            <h2
              className="t-display"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(20px)",
                transition: "opacity 0.8s var(--ease-expo), transform 0.8s var(--ease-expo)",
              }}
            >
              Build, Learn &amp;
              <br />
              <span style={{ color: "var(--text-secondary)" }}>Grow Together.</span>
            </h2>
          </div>

          <p
            className="t-body"
            style={{
              color: "var(--text-secondary)",
              maxWidth: "380px",
              opacity: inView ? 1 : 0,
              transform: inView ? "none" : "translateY(14px)",
              transition: "opacity 0.8s var(--ease-expo) 0.1s, transform 0.8s var(--ease-expo) 0.1s",
            }}
          >
            Mentoring junior engineers, collaborating in global hackathons, and sharing AI, cloud, and open-source work in public.
          </p>
        </div>

        {/* Highlight cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1rem",
            marginBottom: "2.25rem",
          }}
        >
          {COMMUNITY_HIGHLIGHTS.map((item, i) => {
            const isHovered = hovered === item.id;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setHovered(item.id)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  position: "relative",
                  background: "var(--bg-surface)",
                  border: `1px solid ${isHovered ? item.accent + "60" : "var(--border)"}`,
                  borderRadius: "var(--r-xl)",
                  padding: "1.6rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                  overflow: "hidden",
                  opacity: inView ? 1 : 0,
                  transform: inView ? (isHovered ? "translateY(-6px)" : "none") : "translateY(22px)",
                  boxShadow: isHovered
                    ? `0 20px 50px rgba(0,0,0,0.35), 0 0 0 1px ${item.accent}25`
                    : "none",
                  transition: "all 0.35s var(--ease-expo)",
                  transitionDelay: inView ? "0s" : `${i * 0.08}s`,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                  <span
                    style={{
                      padding: "0.18rem 0.6rem",
                      background: `${item.accent}14`,
                      border: `1px solid ${item.accent}30`,
                      borderRadius: "var(--r-full)",
                      fontSize: "0.6rem",
                      fontWeight: 700,
                      letterSpacing: "0.11em",
                      color: item.accent,
                      textTransform: "uppercase",
                    }}
                  >
                    {item.badge}
                  </span>
                  <span style={{ fontSize: "0.68rem", color: "var(--text-tertiary)" }}>
                    {item.metric}
                  </span>
                </div>

                <div>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.015em", marginBottom: "0.2rem" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.78rem", color: item.accent, fontWeight: 500 }}>
                    {item.role}
                  </p>
                </div>

                <p className="t-small" style={{ color: "var(--text-secondary)", lineHeight: 1.65, flex: 1 }}>
                  {item.description}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "0.25rem" }}>
                  {item.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="tag" style={{ fontSize: "0.66rem" }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "1.5rem",
                    right: "1.5rem",
                    bottom: 0,
                    height: "2px",
                    background: item.accent,
                    opacity: isHovered ? 0.6 : 0,
                    transition: "opacity 0.25s ease",
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Mini stats + CTA bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1.5rem",
            padding: "1.5rem clamp(1.25rem, 3vw, 2rem)",
            background: "var(--bg-surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--r-xl)",
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateY(16px)",
            transition: "opacity 0.8s var(--ease-expo) 0.22s, transform 0.8s var(--ease-expo) 0.22s",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "clamp(1.25rem, 3vw, 2.5rem)", alignItems: "center" }}>
            {COMMUNITY_STATS.slice(0, 3).map(stat => (
              <div key={stat.label}>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.45rem",
                    fontWeight: 800,
                    color: "var(--text-primary)",
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </p>
                <p style={{ fontSize: "0.72rem", color: "var(--text-tertiary)", marginTop: "0.25rem" }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
            <Link
              href="/community"
              id="community-section-cta"
              className="btn-primary"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
            >
              <Users size={15} />
              Community
              <ArrowRight size={15} />
            </Link>
            <a
              href="https://github.com/Raj-max-pixal"
              target="_blank"
              rel="noopener noreferrer"
              id="community-github-cta"
              className="btn-outline"
              style={{ padding: "0.8rem 1.5rem" }}
            >
              Collaborate on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
