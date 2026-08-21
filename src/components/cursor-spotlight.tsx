"use client";

import { useEffect, useRef } from "react";
import { spotlightGradient } from "@/lib/utils";

export default function CursorSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      el.style.background = spotlightGradient(e.clientX, e.clientY, 400, 0.04);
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
