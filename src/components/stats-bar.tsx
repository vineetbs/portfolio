"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  { value: 3, suffix: "+", label: "Projects Shipped" },
  { value: 8, suffix: "+", label: "Technologies" },
  { value: 1, suffix: "+", label: "Year Experience" },
  { value: 10, suffix: "k+", label: "Lines of Code" },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1500;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function StatsBar() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="glass rounded-xl p-4 text-center group hover:border-violet/40 transition-colors duration-300"
        >
          <div className="text-2xl font-heading font-bold text-gradient mb-1">
            <CountUp target={stat.value} suffix={stat.suffix} />
          </div>
          <div className="text-xs text-muted-foreground">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
