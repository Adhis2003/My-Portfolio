import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = ["Home", "Skills", "Experience", "Projects", "Education", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: "0 2rem",
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled ? "rgba(5,5,8,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "background 0.4s, backdrop-filter 0.4s",
      }}
    >
      {/* Logo */}
      <motion.div
        whileHover={{ scale: 1.04 }}
        style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.5rem", letterSpacing: 3, color: "var(--accent)", cursor: "pointer" }}
        onClick={() => scrollTo("home")}
      >
        ADHI<span style={{ color: "var(--text)" }}>THYA</span>
      </motion.div>

      {/* Desktop Links */}
      <div style={{ display: "flex", gap: "2rem", alignItems: "center" }} className="desktop-nav">
        {links.map((link) => (
          <button
            key={link}
            onClick={() => scrollTo(link)}
            style={{
              background: "none", border: "none", color: "var(--muted)",
              fontFamily: "'Space Mono', monospace", fontSize: "0.72rem",
              letterSpacing: 2, cursor: "pointer", textTransform: "uppercase",
              transition: "color 0.2s",
              padding: "4px 0",
              position: "relative",
            }}
            onMouseEnter={(e) => e.target.style.color = "var(--accent)"}
            onMouseLeave={(e) => e.target.style.color = "var(--muted)"}
          >
            {link}
          </button>
        ))}
      </div>

      {/* Hamburger */}
      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ background: "none", border: "none", cursor: "pointer", display: "none", flexDirection: "column", gap: 5 }}
      >
        {[0, 1, 2].map(i => (
          <span key={i} style={{ display: "block", width: 24, height: 1.5, background: "var(--accent)", transition: "0.3s" }} />
        ))}
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: "fixed", top: 64, left: 0, right: 0,
              background: "rgba(5,5,8,0.97)", backdropFilter: "blur(20px)",
              padding: "2rem", display: "flex", flexDirection: "column", gap: "1.5rem",
              borderBottom: "1px solid var(--border)",
            }}
          >
            {links.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                style={{
                  background: "none", border: "none", color: "var(--text)",
                  fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.8rem",
                  letterSpacing: 4, cursor: "pointer", textAlign: "left",
                }}
              >
                {link}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}