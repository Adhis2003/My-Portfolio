import { useEffect, useState } from "react";

export function useCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    let raf;
    const lerp = (a, b, t) => a + (b - a) * t;
    let cx = trail.x, cy = trail.y;
    const animate = () => {
      cx = lerp(cx, pos.x, 0.12);
      cy = lerp(cy, pos.y, 0.12);
      setTrail({ x: cx, y: cy });
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [pos]);

  useEffect(() => {
    const over = () => setHovered(true);
    const out = () => setHovered(false);
    const els = document.querySelectorAll("a,button,[data-hover]");
    els.forEach((el) => { el.addEventListener("mouseenter", over); el.addEventListener("mouseleave", out); });
    return () => els.forEach((el) => { el.removeEventListener("mouseenter", over); el.removeEventListener("mouseleave", out); });
  });

  return { pos, trail, hovered };
}