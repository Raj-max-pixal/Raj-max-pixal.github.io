"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Mail } from "lucide-react";

export function ProjectsCTA() {
  return (
    <section className="pg-cta" aria-labelledby="pg-cta-title">
      <div className="pg-cta-glow" aria-hidden="true" />
      <div className="pg-container pg-cta-inner">
        <motion.h2
          id="pg-cta-title"
          className="pg-cta-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
        >
          Have an idea? <br /><span className="pg-gradient-text">Let&apos;s build something extraordinary.</span>
        </motion.h2>
        <motion.p
          className="pg-cta-desc"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          I&apos;m always interested in exploring innovative ideas, collaborating with creative people and building meaningful technology.
        </motion.p>
        <motion.div
          className="pg-cta-actions"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          <a href="mailto:rajasaranyaraj20@gmail.com" className="pg-btn pg-btn-primary pg-btn-lg">
            <Mail size={16} /> Let&apos;s Connect
          </a>
          <a href="https://github.com/Raj-max-pixal" target="_blank" rel="noopener noreferrer" className="pg-btn pg-btn-ghost pg-btn-lg">
            <Github size={16} /> Explore My GitHub <ArrowUpRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
