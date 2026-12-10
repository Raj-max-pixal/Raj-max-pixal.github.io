"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { HeroScene } from "./HeroScene";

const WORDS = ["Ideas.", "Experiments.", "Products.", "Reality."];

function useCountUp(target: number, start: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 1400);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, start]);
  return n;
}

export function ProjectsHero({ total }: { total: number }) {
  const reduce = useReducedMotion();
  const count = useCountUp(total, true);

  return (
    <section className="pg-hero" aria-labelledby="pg-hero-title">
      <HeroScene />
      <div className="pg-hero-inner">
        <motion.nav
          aria-label="Breadcrumb"
          className="pg-breadcrumb"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ol>
            <li><Link href="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Projects</li>
          </ol>
        </motion.nav>

        <motion.p
          className="pg-eyebrow"
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.28em" }}
          transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
        >
          <span className="pg-eyebrow-dot" /> MY WORK • 2025 — 2026
        </motion.p>

        <h1 id="pg-hero-title" className="pg-hero-title">
          {WORDS.map((w, i) => (
            <span className="pg-word-mask" key={w}>
              <motion.span
                className={i === WORDS.length - 1 ? "pg-word pg-gradient-text" : "pg-word"}
                initial={reduce ? false : { y: "110%", rotateX: -40, opacity: 0 }}
                animate={{ y: "0%", rotateX: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.25 + i * 0.14, ease: [0.19, 1, 0.22, 1] }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="pg-hero-desc"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
        >
          Every project begins with a question, an idea, or a problem worth solving. This collection represents my journey
          through software engineering, artificial intelligence, full-stack development, automation, creative
          experimentation and real-world problem solving. From building intelligent AI experiences to developing
          applications that make everyday activities better, each project reflects my curiosity, technical growth and
          ambition to create technology that matters.
        </motion.p>

        <motion.div
          className="pg-hero-meta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1 }}
        >
          <div className="pg-count">
            <span className="pg-count-num">{String(count).padStart(2, "0")}</span>
            <span className="pg-count-label">projects in<br />this collection</span>
          </div>
          <Link href="/" className="pg-back-link">
            <ArrowLeft size={14} /> Back to home
          </Link>
        </motion.div>
      </div>

      <a href="#gallery" className="pg-scroll-indicator" aria-label="Scroll to projects">
        <span>Scroll</span>
        <span className="pg-scroll-line"><ChevronDown size={14} /></span>
      </a>
    </section>
  );
}
