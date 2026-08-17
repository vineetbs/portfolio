"use client";

import { DATA } from "@/data/resume";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border/40 pt-8 pb-24 lg:pb-8">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p className="font-mono text-xs">
          © {new Date().getFullYear()} {DATA.name}
        </p>
        <div className="flex items-center gap-4">
          {Object.entries(DATA.contact.social).map(([name, social]) => (
            <Link
              key={name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
              aria-label={social.name}
            >
              <social.icon className="size-4" />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
