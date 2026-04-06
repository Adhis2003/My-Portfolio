import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollReveal } from "../hooks/ScrollReveal";
import { projects } from "../data/portfolio";

function ProjectCard({ project, index }) {
  const { ref, inView } = useScrollReveal();
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      data-hover
      onClick={() => setExpanded(!expanded)}
      style={{
        background: "var(--surface)",
        border: `1px solid ${expanded ? project.color + "40" : "var(--border)"}`,
        borderRadius: 16,
        padding: "2rem",
        cursor: "pointer",
        transition: "border-color 0.3s, box-shadow 0.3s",
        boxShadow: expanded ? `0 0 40px ${project.color}15` : "none",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Number */}
      <div style={{
        position: "absolute", top: "1.5rem", right: "1.5rem",
        fontFamily: "'Bebas Neue', sans-serif", fontSize: "4rem",
        color: "rgba(255,255,255,0.04)", lineHeight: 1, pointerEvents: "none",
      }}>
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* Color bar */}
      <div style={{ position: "absolute", top: 0, left: 0, bottom: 0, width: 3, background: expanded ? project.color : "transparent", borderRadius: "16px 0 0 16px", transition: "background 0.3s" }} />

      {/* Tech pills */}
      <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "1rem" }}>
        {project.tech.map((t) => (
          <span
            key={t}
            style={{
              fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", letterSpacing: 1,
              padding: "3px 10px", borderRadius: 100,
              border: `1px solid ${project.color}40`,
              color: project.color, background: `${project.color}10`,
            }}
          >
            {t}
          </span>
        ))}
      </div>

      <h3 style={{
        fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
        fontSize: "1.2rem", margin: "0 0 0.75rem", color: "var(--text)",
        lineHeight: 1.3, paddingRight: "3rem",
      }}>
        {project.title}
      </h3>

      <p style={{ color: "var(--muted)", lineHeight: 1.7, fontSize: "0.9rem", margin: "0 0 1rem" }}>
        {project.description}
      </p>

      {/* Expand indicator */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", letterSpacing: 2, color: project.color }}>
          {expanded ? "COLLAPSE" : "DETAILS"}
        </span>
        <motion.span
          animate={{ rotate: expanded ? 180 : 0 }}
          style={{ color: project.color, fontSize: "0.8rem", display: "inline-block" }}
        >
          ↓
        </motion.span>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div style={{ paddingTop: "1.25rem", borderTop: `1px solid ${project.color}20`, marginTop: "1rem" }}>
              {project.points.map((pt, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", marginBottom: "0.75rem" }}
                >
                  <span style={{ color: project.color, flexShrink: 0, marginTop: 2, fontSize: "0.75rem" }}>▹</span>
                  <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.88rem", lineHeight: 1.6 }}>{pt}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Projects() {
  const { ref, inView } = useScrollReveal();

  return (
    <section id="projects" style={{ padding: "8rem clamp(2rem, 8vw, 8rem)" }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{ marginBottom: "4rem" }}
      >
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", letterSpacing: 3, color: "var(--accent)", textTransform: "uppercase", marginBottom: "0.75rem" }}>04 / Projects</p>
        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: 3, margin: 0, lineHeight: 1 }}>
          THINGS I'VE<br />
          <span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.2)", color: "transparent" }}>BUILT</span>
        </h2>
        <p style={{ color: "var(--muted)", marginTop: "1rem", fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", letterSpacing: 1 }}>
          ↓ Click a card to expand details
        </p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
        {projects.map((project, i) => (
          <ProjectCard key={i} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}