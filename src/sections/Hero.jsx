import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolio";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%";

function ScrambleText({ text, trigger }) {
  const [display, setDisplay] = useState(text);
  const interval = useRef(null);

  useEffect(() => {
    if (!trigger) return;
    let iter = 0;
    clearInterval(interval.current);
    interval.current = setInterval(() => {
      setDisplay(
        text.split("").map((ch, i) =>
          i < iter ? text[i] : ch === " " ? " " : CHARS[Math.floor(Math.random() * CHARS.length)]
        ).join("")
      );
      if (iter >= text.length) clearInterval(interval.current);
      iter += 0.4;
    }, 30);
    return () => clearInterval(interval.current);
  }, [trigger, text]);

  return <>{display}</>;
}

export default function Hero() {
  const [triggered, setTriggered] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    setTimeout(() => setTriggered(true), 400);
  }, []);

  // Particle grid background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    const cols = Math.floor(W / 40);
    const rows = Math.floor(H / 40);
    const dots = [];
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        dots.push({ x: c * 40 + 20, y: r * 40 + 20, size: Math.random() * 1.2 + 0.3, speed: Math.random() * 0.5 + 0.2, phase: Math.random() * Math.PI * 2 });
      }
    }

    let mouse = { x: W / 2, y: H / 2 };
    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    window.addEventListener("mousemove", onMove);

    let frame;
    let t = 0;
    const animate = () => {
      ctx.clearRect(0, 0, W, H);
      t += 0.01;
      for (const d of dots) {
        const dist = Math.hypot(d.x - mouse.x, d.y - mouse.y);
        const influence = Math.max(0, 1 - dist / 200);
        const alpha = 0.07 + influence * 0.5 + Math.sin(t * d.speed + d.phase) * 0.04;
        const size = d.size + influence * 2.5;
        ctx.beginPath();
        ctx.arc(d.x, d.y, size, 0, Math.PI * 2);
        ctx.fillStyle = influence > 0.3 ? `rgba(0,255,136,${alpha})` : `rgba(255,255,255,${alpha})`;
        ctx.fill();
      }
      frame = requestAnimationFrame(animate);
    };
    animate();

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section id="home" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, zIndex: 0 }} />

      {/* Gradient orbs */}
      <div style={{ position: "absolute", top: "10%", right: "10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,255,136,0.06) 0%, transparent 70%)", zIndex: 1 }} />
      <div style={{ position: "absolute", bottom: "15%", left: "5%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(60,142,255,0.07) 0%, transparent 70%)", zIndex: 1 }} />

      <div style={{ position: "relative", zIndex: 2, padding: "0 clamp(2rem, 8vw, 8rem)", maxWidth: 1200, width: "100%" }}>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(0,255,136,0.08)", border: "1px solid rgba(0,255,136,0.2)", borderRadius: 100, padding: "6px 16px", marginBottom: "2rem" }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", display: "inline-block", boxShadow: "0 0 8px var(--accent)", animation: "pulse 2s infinite" }} />
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", color: "var(--accent)", letterSpacing: 2 }}>AVAILABLE FOR WORK</span>
        </motion.div>

        {/* Name */}
        <div style={{ overflow: "hidden", marginBottom: "0.5rem" }}>
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(4rem, 12vw, 10rem)", lineHeight: 0.9, letterSpacing: 4, color: "var(--text)", margin: 0 }}
          >
            <ScrambleText text="ADHITHYA" trigger={triggered} />
          </motion.h1>
        </div>
        <div style={{ overflow: "hidden", marginBottom: "2rem" }}>
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(4rem, 12vw, 10rem)", lineHeight: 0.9, letterSpacing: 4, margin: 0 }}
          >
            <span style={{ WebkitTextStroke: "1px var(--accent)", color: "transparent" }}>
              <ScrambleText text="ASHOK" trigger={triggered} />
            </span>
          </motion.h1>
        </div>

        {/* Role line */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 }}
          style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}
        >
          <div style={{ width: 40, height: 1, background: "var(--accent)" }} />
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.8rem", color: "var(--muted)", letterSpacing: 3, textTransform: "uppercase" }}>
            Frontend Developer · Salesforce Certified
          </span>
        </motion.div>

        {/* Summary */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          style={{ maxWidth: 560, color: "var(--muted)", lineHeight: 1.8, fontSize: "1rem", marginBottom: "3rem" }}
        >
          Building modern, scalable web apps with React — bringing security-conscious, performance-first development from Chennai.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
        >
          <button
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              background: "var(--accent)", color: "#050508", border: "none",
              padding: "14px 32px", fontFamily: "'Space Mono', monospace",
              fontSize: "0.75rem", letterSpacing: 2, textTransform: "uppercase",
              cursor: "pointer", fontWeight: 700, borderRadius: 2,
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 24px rgba(0,255,136,0.3)"; }}
            onMouseLeave={(e) => { e.target.style.transform = "none"; e.target.style.boxShadow = "none"; }}
          >
            View Projects
          </button>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            style={{
              background: "transparent", color: "var(--text)",
              border: "1px solid rgba(255,255,255,0.15)",
              padding: "14px 32px", fontFamily: "'Space Mono', monospace",
              fontSize: "0.75rem", letterSpacing: 2, textTransform: "uppercase",
              cursor: "pointer", borderRadius: 2, textDecoration: "none",
              display: "inline-block", transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--accent)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.color = "var(--text)"; }}
          >
            GitHub ↗
          </a>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          style={{ position: "absolute", bottom: "3rem", right: "clamp(2rem, 8vw, 8rem)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}
        >
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", letterSpacing: 3, color: "var(--muted)", writingMode: "vertical-rl" }}>SCROLL</span>
          <div style={{ width: 1, height: 60, background: "linear-gradient(to bottom, var(--muted), transparent)", animation: "scrollPulse 2s infinite" }} />
        </motion.div>
      </div>
    </section>
  );
}