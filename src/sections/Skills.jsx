import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/ScrollReveal";
import { skills } from "../data/portfolio";

const categoryColors = {
  Languages: { accent: "#00ff88", glow: "rgba(0,255,136,0.15)" },
  Tools: { accent: "#3c8eff", glow: "rgba(60,142,255,0.15)" },
  Technologies: { accent: "#ff3c6e", glow: "rgba(255,60,110,0.15)" },
};

function SkillPill({ name, color, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.06 }}
      whileHover={{ scale: 1.08, y: -2 }}
      style={{
        padding: "8px 18px",
        border: `1px solid ${color}40`,
        borderRadius: 100,
        fontFamily: "'Space Mono', monospace",
        fontSize: "0.72rem",
        letterSpacing: 1,
        color,
        background: `${color}10`,
        cursor: "default",
        transition: "box-shadow 0.2s",
        whiteSpace: "nowrap",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 0 20px ${color}30`)}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
    >
      {name}
    </motion.div>
  );
}

function SkillCard({ category, items, colors, index }) {
  const { ref, inView } = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 16,
        padding: "2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top accent bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${colors.accent}, transparent)` }} />
      
      {/* Glow blob */}
      <div style={{ position: "absolute", top: -40, right: -40, width: 120, height: 120, borderRadius: "50%", background: colors.glow, filter: "blur(30px)", pointerEvents: "none" }} />

      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: colors.accent, boxShadow: `0 0 10px ${colors.accent}` }} />
        <h3 style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", letterSpacing: 3, color: colors.accent, textTransform: "uppercase", margin: 0 }}>{category}</h3>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        {items.map((item, i) => (
          <SkillPill key={item} name={item} color={colors.accent} index={i} />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { ref, inView } = useScrollReveal();

  return (
    <section id="skills" style={{ padding: "8rem clamp(2rem, 8vw, 8rem)" }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{ marginBottom: "4rem" }}
      >
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", letterSpacing: 3, color: "var(--accent)", textTransform: "uppercase", marginBottom: "0.75rem" }}>02 / Skills</p>
        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: 3, margin: 0, lineHeight: 1 }}>
          MY TECH<br />
          <span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.2)", color: "transparent" }}>ARSENAL</span>
        </h2>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
        {Object.entries(skills).map(([category, items], i) => (
          <SkillCard
            key={category}
            category={category}
            items={items}
            colors={categoryColors[category]}
            index={i}
          />
        ))}
      </div>
    </section>
  );
}