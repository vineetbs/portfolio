"use client";

import { SkillIcon } from "@/components/skill-icons";
import { DATA } from "@/data/resume";

const SKILL_THEME_COLORS: Record<string, { light: string; dark: string }> = {
  TypeScript: { light: "#3178c6", dark: "#38bdf8" },
  JavaScript: { light: "#ca8a04", dark: "#facc15" },
  Python: { light: "#3776ab", dark: "#38bdf8" },
  "C++": { light: "#00599c", dark: "#60a5fa" },
  PostgreSQL: { light: "#336791", dark: "#60a5fa" },
  MongoDB: { light: "#16a34a", dark: "#4ade80" },
  Redis: { light: "#dc2626", dark: "#f87171" },
  React: { light: "#0284c7", dark: "#38bdf8" },
  "React Native": { light: "#0284c7", dark: "#38bdf8" },
  "Next.js": { light: "#0f172a", dark: "#f8fafc" },
  NestJS: { light: "#e11d48", dark: "#fb7185" },
  "Express.js": { light: "#334155", dark: "#e2e8f0" },
  FastAPI: { light: "#0d9488", dark: "#2dd4bf" },
  "Node.js": { light: "#16a34a", dark: "#4ade80" },
  "Tailwind CSS": { light: "#0891b2", dark: "#22d3ee" },
  Git: { light: "#ea580c", dark: "#fb923c" },
  Prisma: { light: "#4f46e5", dark: "#818cf8" },
  Zod: { light: "#2563eb", dark: "#60a5fa" },
  WebSocket: { light: "#7c3aed", dark: "#a78bfa" },
  Docker: { light: "#2563eb", dark: "#60a5fa" },
  BullMQ: { light: "#e11d48", dark: "#fb7185" },
};

export default function SkillsGrid() {
  return (
    <div className="space-y-6">
      {DATA.skillCategories.map((category) => (
        <div key={category.title} className="space-y-3">
          <h3 className="text-sm font-medium font-mono text-muted-foreground">
            {category.title}
          </h3>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {category.skills.map((skill) => (
              <div
                key={skill.name}
                className="skill-badge glass flex items-center gap-1.5 sm:gap-2 rounded-lg px-2.5 py-1.5 sm:px-3 sm:py-2 text-xs sm:text-sm cursor-default max-w-full transition-all duration-200"
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  const isDark = document.documentElement.classList.contains("dark");
                  const colorPair = SKILL_THEME_COLORS[skill.name];
                  const color = colorPair
                    ? isDark
                      ? colorPair.dark
                      : colorPair.light
                    : skill.color;

                  if (isDark) {
                    el.style.boxShadow = `0 0 16px ${color}55, 0 0 32px ${color}33`;
                  } else {
                    el.style.boxShadow = `0 0 14px ${color}40, 0 4px 12px ${color}20`;
                  }
                  el.style.borderColor = color;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "";
                  el.style.borderColor = "";
                }}
              >
                <SkillIcon name={skill.name} />
                <span className="truncate">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
