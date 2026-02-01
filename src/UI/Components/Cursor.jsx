import { useTheme } from "../Theme/ThemeContext";
import { useState, useEffect } from "react";

function DotCursor({ mousePos }) {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const handleMouseOver = (e) => {
      // Check if the element or its parent is interactive
      const isInteractive = e.target.closest(
        'button, a, [role="button"], input, select',
      );
      setIsHovering(!!isInteractive);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <>
      {/* Main Cursor Dot */}
      <div
        className="fixed top-0 left-0 w-3 h-3 rounded-full pointer-events-none z-[9999] transition-transform duration-100 ease-out mix-blend-difference"
        style={{
          transform: `translate3d(${mousePos.x - 6}px, ${mousePos.y - 6}px, 0) scale(${isClicking ? 0.8 : 1})`,
          backgroundColor: "var(--color-cursor)",
        }}
      />

      {/* Outer Ring / Aura */}
      <div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9998] transition-all duration-300 ease-out border"
        style={{
          width: isHovering ? "60px" : "30px",
          height: isHovering ? "60px" : "30px",
          transform: `translate3d(${mousePos.x - (isHovering ? 30 : 15)}px, ${mousePos.y - (isHovering ? 30 : 15)}px, 0)`,
          borderColor: isHovering
            ? "var(--surf-cursor)"
            : "var(--color-border)",
          backgroundColor: isHovering ? "var(--surf-cursor)" : "transparent",
          opacity: isHovering ? 0.2 : 0.5,
          boxShadow: isHovering ? "0 0 20px var(--surf-cursor)" : "none",
        }}
      />
      <div
        className="fixed inset-0 pointer-events-none z-[9997] transition-opacity duration-500"
        style={{
          background: `radial-gradient(450px at ${mousePos.x}px ${mousePos.y}px,var(--cursor-glow), transparent 100%)`,
          opacity: 0.08,
        }}
      />
    </>
  );
}

export default DotCursor;
