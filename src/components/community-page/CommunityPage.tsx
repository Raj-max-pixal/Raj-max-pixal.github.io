"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { Navigation } from "@/components/navigation/Navigation";
import { GlobalCursorNucleus } from "@/components/ui/GlobalCursorNucleus";
import {
  CHANNEL_FILTERS,
  COMMUNITY_CHANNELS,
  COMMUNITY_EMAIL,
  COMMUNITY_HIGHLIGHTS,
  COMMUNITY_PILLARS,
  COMMUNITY_STATS,
  type ChannelCategory,
} from "@/data/community";

const EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

export function CommunityPage() {
  const [filter, setFilter] = useState<"all" | ChannelCategory>("all");
  const [copied, setCopied] = useState(false);

  const visibleChannels = useMemo(() => {
    if (filter === "all") return COMMUNITY_CHANNELS;
    return COMMUNITY_CHANNELS.filter(c => c.category === filter);
  }, [filter]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: COMMUNITY_CHANNELS.length };
    COMMUNITY_CHANNELS.forEach(c => {
      map[c.category] = (map[c.category] ?? 0) + 1;
    });
    return map;
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMMUNITY_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: leave mailto link accessible
    }
  };

  return (
    <main className="cm-root">
      <GlobalCursorNucleus />

      {/* Ambient theme background */}
      <div className="cm-ambient" aria-hidden="true">
        <div className="cm-grid" />
        <div className="cm-orb cm-orb-a" />
        <div className="cm-orb cm-orb-b" />
        <div className="cm-orb cm-orb-c" />
      </div>

      <Navigation />

      {/* ── Hero ──────────────────────────────────────────────── */}
      <header className="cm-hero">
        <div className="cm-container">
          <nav className="cm-breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Community</li>
            </ol>
          </nav>

          <motion.div
            className="cm-eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <span className="cm-eyebrow-dot" aria-hidden="true" />
            Rajasaranya.T · Community Hub
          </motion.div>

          <motion.h1
            className="cm-hero-title"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.06, ease: EASE }}
          >
            People, Code &amp;{" "}
            <span className="cm-gradient-text">Shared Builds.</span>
          </motion.h1>

          <motion.p
            className="cm-hero-desc"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: EASE }}
          >
            Welcome to the community space — where mentorship, global hackathons, open-source engineering, and AI learning come together. Connect across platforms, explore collaborations, or reach out to build something real.
          </motion.p>

          <motion.div
            className="cm-hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: EASE }}
          >
            <a href="#channels" className="cm-btn cm-btn-primary">
              Explore Channels <ArrowUpRight size={15} />
            </a>
            <a
              href="https://github.com/Raj-max-pixal"
              target="_blank"
              rel="noopener noreferrer"
              className="cm-btn cm-btn-ghost"
            >
              Join on GitHub <ArrowUpRight size={15} />
            </a>
            <Link href="/" className="cm-btn cm-btn-ghost">
              <ArrowLeft size={14} /> Back to Portfolio
            </Link>
          </motion.div>

          {/* Stats strip */}
          <div className="cm-stats">
            {COMMUNITY_STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="cm-glass cm-stat-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.28 + i * 0.06, ease: EASE }}
              >
                <p className="cm-stat-value">{stat.value}</p>
                <p className="cm-stat-label">{stat.label}</p>
                <p className="cm-stat-sub">{stat.sublabel}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </header>

      {/* ── Highlights & Programs ─────────────────────────────── */}
      <section className="cm-section" aria-labelledby="cm-highlights-title">
        <div className="cm-container">
          <div className="cm-section-head">
            <div>
              <span className="section-label">Impact &amp; Programs</span>
              <h2 id="cm-highlights-title" className="cm-section-title">
                Where I Show Up
              </h2>
            </div>
            <p className="cm-section-desc">
              From campus leadership and mentoring to rapid-build hackathons and open research, community drives how I learn and ship.
            </p>
          </div>

          <div className="cm-highlights-grid">
            {COMMUNITY_HIGHLIGHTS.map((item, i) => (
              <motion.article
                key={item.id}
                className="cm-glass cm-highlight-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: i * 0.07, ease: EASE }}
                style={{ borderColor: `${item.accent}28` }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: "180px",
                    height: "180px",
                    background: `radial-gradient(circle at top right, ${item.accent}18 0%, transparent 70%)`,
                    pointerEvents: "none",
                  }}
                />
                <div className="cm-highlight-top">
                  <span
                    className="cm-badge"
                    style={{
                      background: `${item.accent}18`,
                      border: `1px solid ${item.accent}38`,
                      color: item.accent,
                    }}
                  >
                    {item.badge}
                  </span>
                  <span className="cm-highlight-metric">{item.metric}</span>
                </div>

                <h3 className="cm-highlight-title">{item.title}</h3>
                <p className="cm-highlight-role" style={{ color: item.accent }}>
                  {item.role}
                </p>
                <p className="cm-highlight-desc">{item.description}</p>

                <div className="cm-tags">
                  {item.tags.map(tag => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Ways to Collaborate ───────────────────────────────── */}
      <section className="cm-section" aria-labelledby="cm-pillars-title">
        <div className="cm-container">
          <div className="cm-section-head">
            <div>
              <span className="section-label">Collaborate</span>
              <h2 id="cm-pillars-title" className="cm-section-title">
                Ways to Build Together
              </h2>
            </div>
            <p className="cm-section-desc">
              Whether you&apos;re a student starting out, a hackathon teammate, or an engineer exploring AI &amp; CloudSecOps, there&apos;s room to connect.
            </p>
          </div>

          <div className="cm-pillars-grid">
            {COMMUNITY_PILLARS.map((pillar, i) => (
              <motion.article
                key={pillar.id}
                className="cm-glass cm-pillar-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: i * 0.06, ease: EASE }}
              >
                <span className="cm-pillar-num" style={{ color: pillar.accent }}>
                  {pillar.number}
                </span>
                <h3 className="cm-pillar-title">{pillar.title}</h3>
                <p className="cm-pillar-desc">{pillar.description}</p>
                <div className="cm-tags">
                  {pillar.topics.map(topic => (
                    <span key={topic} className="tag" style={{ fontSize: "0.66rem" }}>
                      {topic}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Community Channels ────────────────────────────────── */}
      <section id="channels" className="cm-section" aria-labelledby="cm-channels-title">
        <div className="cm-container">
          <div className="cm-section-head">
            <div>
              <span className="section-label">Channels</span>
              <h2 id="cm-channels-title" className="cm-section-title">
                Find Me Across the Web
              </h2>
            </div>
            <p className="cm-section-desc">
              Pick the platform you hang out on most — code reviews on GitHub, updates on LinkedIn &amp; X, demos on YouTube, or notes on Medium.
            </p>
          </div>

          <div className="cm-filters" role="tablist" aria-label="Filter community channels">
            {CHANNEL_FILTERS.map(f => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`cm-filter-btn ${active ? "active" : ""}`}
                >
                  <span>{f.label}</span>
                  <span className="cm-filter-count">{counts[f.id] ?? 0}</span>
                </button>
              );
            })}
          </div>

          <div className="cm-channels-grid">
            {visibleChannels.map(channel => (
              <a
                key={channel.id}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="cm-glass cm-channel-card"
                aria-label={`${channel.name} (${channel.handle})`}
              >
                <div className="cm-channel-head">
                  <div
                    className="cm-channel-icon"
                    style={{
                      background: `${channel.color}18`,
                      border: `1px solid ${channel.color}38`,
                      color: channel.color,
                    }}
                  >
                    <span
                      style={{ width: "19px", height: "19px", display: "flex", alignItems: "center", justifyContent: "center" }}
                      className="svg-icon-wrap"
                      dangerouslySetInnerHTML={{ __html: channel.svg }}
                    />
                  </div>
                  <ArrowUpRight size={16} color="var(--cm-dim)" />
                </div>

                <div>
                  <h3 className="cm-channel-name">{channel.name}</h3>
                  <p className="cm-channel-handle">{channel.handle}</p>
                </div>

                <p className="cm-channel-desc">{channel.description}</p>

                <span className="cm-channel-cta" style={{ color: channel.color }}>
                  {channel.actionLabel}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────────── */}
      <section className="cm-section" aria-labelledby="cm-cta-title">
        <div className="cm-container">
          <div className="cm-glass cm-cta-card">
            <div className="cm-cta-glow" aria-hidden="true" />
            <h2 id="cm-cta-title" className="cm-cta-title">
              Ready to <span className="cm-gradient-text">Connect?</span>
            </h2>
            <p className="cm-cta-desc">
              Have a hackathon idea, want feedback on a project, interested in collaborating on AI or CloudSecOps, or just want to say hello? Drop a message anytime.
            </p>
            <div className="cm-cta-actions">
              <a href={`mailto:${COMMUNITY_EMAIL}`} className="cm-btn cm-btn-primary">
                <Mail size={16} /> Send an Email
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="cm-btn cm-btn-ghost"
                aria-label="Copy email address"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? "Email Copied" : COMMUNITY_EMAIL}
              </button>
              <Link href="/projects" className="cm-btn cm-btn-ghost">
                View Projects <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────── */}
      <footer
        style={{
          borderTop: "1px solid var(--cm-line)",
          padding: "2.5rem 0",
        }}
      >
        <div
          className="cm-container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <Link
            href="/"
            style={{
              fontSize: "1rem",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              textDecoration: "none",
              background: "linear-gradient(90deg, #3b7eff 0%, #06b6d4 50%, #efefef 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Rajasaranya.T
          </Link>

          <nav aria-label="Footer navigation" style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
            {[
              { label: "Home", href: "/" },
              { label: "Projects", href: "/projects" },
              { label: "Community", href: "/community" },
              { label: "Contact", href: "/#contact" },
            ].map(link => (
              <Link
                key={link.label}
                href={link.href}
                style={{
                  fontSize: "0.8rem",
                  color: link.href === "/community" ? "var(--cm-cyan)" : "var(--cm-muted)",
                  textDecoration: "none",
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p style={{ fontSize: "0.76rem", color: "var(--cm-dim)" }}>
            © 2026 Rajasaranya.T · Chennai, India
          </p>
        </div>
      </footer>
    </main>
  );
}
