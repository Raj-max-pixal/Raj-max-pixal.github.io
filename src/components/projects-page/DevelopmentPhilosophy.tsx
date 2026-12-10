"use client";

import { motion } from "framer-motion";

const CARDS = [
  { n: "01", t: "BUILD", d: "Turning ideas into practical digital experiences." },
  { n: "02", t: "EXPLORE", d: "Experimenting with AI, software, automation and emerging technologies." },
  { n: "03", t: "INNOVATE", d: "Learning through experimentation and creating solutions that matter." },
];

export function DevelopmentPhilosophy() {
  return (
    <section className="pg-philo" aria-labelledby="pg-philo-title">
      <div className="pg-container">
        <motion.p className="pg-eyebrow" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <span className="pg-eyebrow-dot" /> DEVELOPMENT PHILOSOPHY
        </motion.p>
        <motion.h2
          id="pg-philo-title"
          className="pg-section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
        >
          More than just <span className="pg-gradient-text">lines of code.</span>
        </motion.h2>
        <motion.div
          className="pg-philo-text"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
        >
          <p>I believe development is not simply about writing code. It is about identifying problems, exploring possibilities, experimenting with ideas and continuously learning how technology can improve the world around us.</p>
          <p>Every project teaches something new. Some challenge my technical understanding, some push my creativity and others help me explore entirely new areas of engineering.</p>
          <p>My journey continues through building applications, exploring artificial intelligence, experimenting with automation and developing products under the MultiMax vision.</p>
        </motion.div>

        <div className="pg-philo-cards">
          {CARDS.map((c, i) => (
            <motion.div
              key={c.n}
              className="pg-philo-card glass"
              initial={{ opacity: 0, y: 40, rotateX: 12 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.19, 1, 0.22, 1] }}
              whileHover={{ y: -6 }}
            >
              <span className="pg-philo-n">{c.n}</span>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
              <span className="pg-philo-shine" aria-hidden="true" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
