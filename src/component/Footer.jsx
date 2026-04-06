export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      padding: "2rem clamp(2rem, 8vw, 8rem)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: "1rem",
      background: "var(--surface)",
    }}>
      <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.2rem", letterSpacing: 3, color: "var(--muted)" }}>
        ADHITHYA <span style={{ color: "var(--accent)" }}>A</span>
      </span>
    </footer>
  );
}