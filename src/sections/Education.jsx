import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/ScrollReveal";
import { education } from "../data/portfolio";

export default function Education() {
  const { ref, inView } = useScrollReveal();

  return (
    <section id="education" style={{ padding: "8rem clamp(2rem, 8vw, 8rem)", background: "var(--surface)", position: "relative", overflow: "hidden" }}>
      {/* Background grid */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{ marginBottom: "4rem", position: "relative" }}
      >
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", letterSpacing: 3, color: "var(--accent)", textTransform: "uppercase", marginBottom: "0.75rem" }}>05 / Education</p>
        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: 3, margin: 0, lineHeight: 1 }}>
          ACADEMIC<br />
          <span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.2)", color: "transparent" }}>BACKGROUND</span>
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.2, duration: 0.7 }}
        style={{
          maxWidth: 760,
          background: "var(--bg)",
          border: "1px solid var(--border)",
          borderRadius: 20,
          padding: "3rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Top accent */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, var(--accent3), var(--accent))" }} />

        {/* GPA badge */}
        <div style={{
          position: "absolute", top: "2rem", right: "2rem",
          background: "rgba(0,255,136,0.08)",
          border: "1px solid rgba(0,255,136,0.2)",
          borderRadius: 12,
          padding: "1rem",
          textAlign: "center",
        }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2.5rem", color: "var(--accent)", lineHeight: 1 }}>8.88</div>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", color: "var(--muted)", letterSpacing: 2, marginTop: 4 }}>GPA / 10</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(60,142,255,0.12)", border: "1px solid rgba(60,142,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}>
            🎓
          </div>
          <div>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", letterSpacing: 2, color: "var(--accent3)", margin: 0, textTransform: "uppercase" }}>Bachelor of Technology</p>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", letterSpacing: 1, color: "var(--muted)", margin: 0 }}>Information Technology</p>
          </div>
        </div>

        <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "1.4rem", margin: "0 0 0.5rem", color: "var(--text)", paddingRight: "6rem" }}>
          {education.institution}
        </h3>

        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", color: "var(--muted)", letterSpacing: 2, margin: 0 }}>
          {education.period}
        </p>
      </motion.div>
    </section>
  );
}