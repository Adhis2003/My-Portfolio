import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/ScrollReveal";
import { experience } from "../data/portfolio";

export default function Experience() {
  const { ref, inView } = useScrollReveal();

  return (
    <section id="experience" style={{ padding: "8rem clamp(2rem, 8vw, 8rem)", background: "var(--surface)", position: "relative", overflow: "hidden" }}>
      {/* Big background text */}
      <div style={{ position: "absolute", top: "50%", right: "-2rem", transform: "translateY(-50%)", fontFamily: "'Bebas Neue', sans-serif", fontSize: "20vw", color: "rgba(255,255,255,0.02)", letterSpacing: 10, pointerEvents: "none", whiteSpace: "nowrap", lineHeight: 1 }}>
        WORK
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{ marginBottom: "4rem" }}
      >
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", letterSpacing: 3, color: "var(--accent)", textTransform: "uppercase", marginBottom: "0.75rem" }}>03 / Experience</p>
        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: 3, margin: 0, lineHeight: 1 }}>
          WHERE I'VE<br />
          <span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.2)", color: "transparent" }}>WORKED</span>
        </h2>
      </motion.div>

      {experience.map((job, i) => (
        <ExperienceCard key={i} job={job} index={i} />
      ))}
    </section>
  );
}

function ExperienceCard({ job, index }) {
  const { ref, inView } = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{ display: "flex", gap: "3rem", flexWrap: "wrap", maxWidth: 900 }}
    >
      {/* Left column */}
      <div style={{ minWidth: 200 }}>
        <div style={{
          display: "inline-block",
          background: "rgba(0,255,136,0.08)",
          border: "1px solid rgba(0,255,136,0.2)",
          borderRadius: 4,
          padding: "4px 12px",
          fontFamily: "'Space Mono', monospace",
          fontSize: "0.65rem",
          color: "var(--accent)",
          letterSpacing: 2,
          marginBottom: "1rem",
        }}>
          CURRENT
        </div>
        <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", letterSpacing: 2, margin: "0 0 0.5rem", color: "var(--text)" }}>
          {job.company}
        </h3>
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", color: "var(--muted)", letterSpacing: 1, margin: "0 0 0.25rem" }}>
          {job.role}
        </p>
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", color: "var(--accent)", letterSpacing: 1, margin: 0 }}>
          {job.period}
        </p>
      </div>

      {/* Divider */}
      <div style={{ width: 1, background: "linear-gradient(to bottom, var(--accent), transparent)", minHeight: 200, flexShrink: 0 }} />

      {/* Right column */}
      <div style={{ flex: 1, minWidth: 280 }}>
        {job.highlights.map((point, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 + idx * 0.1 }}
            style={{ display: "flex", gap: "1rem", alignItems: "flex-start", marginBottom: "1.25rem" }}
          >
            <span style={{ color: "var(--accent)", fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", flexShrink: 0, marginTop: 3 }}>▹</span>
            <p style={{ margin: 0, color: "var(--muted)", lineHeight: 1.7, fontSize: "0.95rem" }}>{point}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}