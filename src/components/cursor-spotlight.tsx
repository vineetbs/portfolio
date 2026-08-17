"use client";

import { useEffect, useRef } from "react";

export default function CursorSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      el.style.background = `radial-gradient(400px circle at ${e.clientX}px ${e.clientY}px, hsl(243 75% 65% / 0.04), transparent 60%)`;
    };

    const handleMouseLeave = () => {
      el.style.background = "transparent";
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return <div ref={spotlightRef} className="cursor-spotlight" aria-hidden />;
}
