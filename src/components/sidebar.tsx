"use client";

import TypewriterText from "@/components/typewriter-text";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_SECTIONS = [
  { id: "about", label: "About", number: "01" },
  { id: "now", label: "Now", number: "02" },
  { id: "work", label: "Experience", number: "03" },
  { id: "education", label: "Education", number: "04" },
  { id: "skills", label: "Skills", number: "05" },
  { id: "projects", label: "Projects", number: "06" },
  { id: "contact", label: "Contact", number: "07" },
] as const;

export default function Sidebar() {
  const [activeId, setActiveId] = useState("about");

  useEffect(() => {
    const sectionIds = NAV_SECTIONS.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="hidden lg:flex lg:flex-col lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
      <div className="space-y-6">
        <div className="space-y-3">
          <h1 className="text-2xl font-bold tracking-tight font-heading">
            {DATA.name}
          </h1>
          <p className="text-sm text-muted-foreground">
            <TypewriterText />
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            SDE at StackMentalist. NestJS, React, TypeScript.
            <br />
            <span className="font-mono text-xs text-muted-foreground/80">
              {DATA.location}
            </span>
          </p>
        </div>

        <nav className="space-y-1" aria-label="Sections">
          {NAV_SECTIONS.map((section) => (
            <Link
              key={section.id}
              href={`#${section.id}`}
              className={cn(
                "group flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors",
                activeId === section.id
                  ? "text-foreground bg-muted/50"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
              )}
            >
              <span
                className={cn(
                  "font-mono text-xs tabular-nums",
                  activeId === section.id ? "text-primary" : "text-muted-foreground/60"
                )}
              >
                {section.number}.
              </span>
              <span>{section.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}
