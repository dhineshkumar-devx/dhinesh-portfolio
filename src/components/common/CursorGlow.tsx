import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function CursorGlow() {
  const prefersReduced = useReducedMotion();
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: -200,
    y: -200,
    visible: false,
  });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onLeave = () => setPos((prev) => ({ ...prev, visible: false }));

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [prefersReduced]);

  if (prefersReduced || !pos.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 hidden lg:block"
      style={{
        background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(34, 211, 238, 0.065), rgba(139, 92, 246, 0.035) 35%, transparent 70%)`,
      }}
    />
  );
}
