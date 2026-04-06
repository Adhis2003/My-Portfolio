import { useState } from "react";
import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/ScrollReveal";
import { personalInfo } from "../data/portfolio";

const contactLinks = [
  { label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}`, color: "#00ff88" },
  { label: "GitHub", value: "Adhis2003", href: personalInfo.github, color: "#3c8eff" },
  { label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}`, color: "#ff3c6e" },
];

export default function Contact() {
  const { ref, inView } = useScrollReveal();
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <section id="contact" style={{ padding: "8rem clamp(2rem, 8vw, 8rem)", position: "relative", overflow: "hidden" }}>
      {/* Big watermark */}
      <div style={{ position: "absolute", bottom: "-4rem", right: "-2rem", fontFamily: "'Bebas Neue', sans-serif", fontSize: "20vw", color: "rgba(255,255,255,0.015)", letterSpacing: 10, pointerEvents: "none", lineHeight: 1 }}>
        HELLO
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{ marginBottom: "4rem" }}
      >
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", letterSpacing: 3, color: "var(--accent)", textTransform: "uppercase", marginBottom: "0.75rem" }}>06 / Contact</p>
        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: 3, margin: 0, lineHeight: 1 }}>
          LET'S BUILD<br />
          <span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.2)", color: "transparent" }}>SOMETHING</span>
        </h2>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start", flexWrap: "wrap", maxWidth: 900 }} className="contact-grid">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "1rem", marginBottom: "2.5rem" }}>
            I'm currently open to new opportunities. Whether you have a project, a question, or just want to connect — my inbox is always open.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {contactLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  display: "flex", alignItems: "center", gap: "1rem",
                  textDecoration: "none", padding: "1rem 1.25rem",
                  borderRadius: 10,
                  border: `1px solid ${hoveredIdx === i ? link.color + "40" : "var(--border)"}`,
                  background: hoveredIdx === i ? link.color + "08" : "transparent",
                  transition: "all 0.25s",
                }}
              >
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: link.color, boxShadow: hoveredIdx === i ? `0 0 12px ${link.color}` : "none", transition: "box-shadow 0.25s", flexShrink: 0 }} />
                <div>
                  <p style={{ margin: 0, fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", letterSpacing: 2, color: link.color, textTransform: "uppercase", marginBottom: 2 }}>{link.label}</p>
                  <p style={{ margin: 0, color: "var(--text)", fontSize: "0.9rem" }}>{link.value}</p>
                </div>
                <span style={{ marginLeft: "auto", color: "var(--muted)", fontSize: "0.9rem", opacity: hoveredIdx === i ? 1 : 0, transition: "opacity 0.2s" }}>↗</span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right - location card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3 }}
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 16, padding: "2rem",
            position: "relative", overflow: "hidden",
          }}
        >
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, var(--accent), var(--accent3))" }} />
          
          <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>📍</div>
          <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.8rem", letterSpacing: 2, margin: "0 0 0.25rem", color: "var(--text)" }}>CHENNAI</h4>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", color: "var(--muted)", letterSpacing: 2, margin: "0 0 2rem" }}>INDIA · IST (UTC+5:30)</p>

          <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1.5rem" }}>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", letterSpacing: 2, color: "var(--accent)", margin: "0 0 0.5rem" }}>STATUS</p>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent)", boxShadow: "0 0 10px var(--accent)", display: "inline-block", animation: "pulse 2s infinite" }} />
              <span style={{ color: "var(--text)", fontSize: "0.9rem" }}>Open to opportunities</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}