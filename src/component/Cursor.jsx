import { useCursor } from "../hooks/Cursor";

export default function Cursor() {
  const { pos, trail, hovered } = useCursor();

  return (
    <>
      <div
        style={{
          position: "fixed",
          left: pos.x,
          top: pos.y,
          width: hovered ? 20 : 10,
          height: hovered ? 20 : 10,
          background: hovered ? "var(--accent2)" : "var(--accent)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9999,
          transform: "translate(-50%, -50%)",
          transition: "width 0.2s, height 0.2s, background 0.2s",
          mixBlendMode: "screen",
        }}
      />
      <div
        style={{
          position: "fixed",
          left: trail.x,
          top: trail.y,
          width: hovered ? 48 : 36,
          height: hovered ? 48 : 36,
          border: `1px solid ${hovered ? "rgba(255,60,110,0.5)" : "rgba(0,255,136,0.35)"}`,
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9998,
          transform: "translate(-50%, -50%)",
          transition: "width 0.2s, height 0.2s, border-color 0.2s",
        }}
      />
    </>
  );
}