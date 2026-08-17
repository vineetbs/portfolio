"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*";

interface TextScrambleProps {
  text: string;
  className?: string;
  as?: "h2" | "h3" | "span" | "p";
}

export default function TextScramble({
  text,
  className = "",
  as: Tag = "h2",
}: TextScrambleProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState(text);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    const finalText = text;
    const duration = 900; // ms
    const steps = 10;
    const stepDuration = duration / steps;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      const progress = step / steps;
      const revealed = Math.floor(progress * finalText.length);

      let result = "";
      for (let i = 0; i < finalText.length; i++) {
        if (i < revealed) {
          result += finalText[i];
        } else if (finalText[i] === " ") {
          result += " ";
        } else {
          result += chars[Math.floor(Math.random() * chars.length)];
        }
      }
      setDisplay(result);

      if (step >= steps) {
        clearInterval(interval);
        setDisplay(finalText);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [isInView, text]);

  return (
    <Tag ref={ref as any} className={className}>
      {display}
    </Tag>
  );
}
