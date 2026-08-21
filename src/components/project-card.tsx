"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, MouseEvent } from "react";

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
  featured?: boolean;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  link,
  image,
  video,
  links,
  className,
  featured,
}: Props) {
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D tilt motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 200,
    damping: 25,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 200,
    damping: 25,
  });

  // Inner spotlight position
  const spotlightX = useMotionValue(0);
  const spotlightY = useMotionValue(0);
  const spotlightOpacity = useMotionValue(0);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
    spotlightX.set(e.clientX - rect.left);
    spotlightY.set(e.clientY - rect.top);
    spotlightOpacity.set(1);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
    spotlightOpacity.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 800,
      }}
      className={cn("relative group", className)}
    >
      {/* Inner spotlight overlay */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useTransform(
            [spotlightX, spotlightY],
            ([x, y]) =>
              `radial-gradient(350px circle at ${x}px ${y}px, hsl(243 75% 65% / 0.06), transparent 60%)`
          ),
        }}
      />
      <Card
        className={cn(
          "glass flex flex-col overflow-hidden h-full rounded-xl transition-all duration-300",
          featured && "sm:flex-row items-stretch"
        )}
      >
        <Link
          href={href || "#"}
          className={cn(
            "block cursor-pointer overflow-hidden relative bg-muted/20 flex items-center justify-center",
            featured ? "sm:w-1/2 min-h-[200px] sm:min-h-full" : "w-full aspect-video"
          )}
        >
          {video && (
            <video
              src={video}
              autoPlay
              loop
              muted
              playsInline
              className={cn(
                "pointer-events-none w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              )}
            />
          )}
          {!video && image && (
            <Image
              src={image}
              alt={title}
              width={500}
              height={300}
              className={cn(
                "w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              )}
            />
          )}
        </Link>
        <div className={cn("flex flex-col flex-1", featured && "sm:w-1/2")}>
          <CardHeader className="p-3.5 sm:p-4">
            <div className="space-y-1">
              <CardTitle className={cn("mt-0.5", featured ? "text-base sm:text-lg" : "text-sm sm:text-base")}>
                {title}
              </CardTitle>
              {dates && (
                <time className="font-sans text-xs text-muted-foreground block">
                  {dates}
                </time>
              )}
              <div className="hidden font-sans text-xs underline print:visible">
                {link
                  ?.replace("https://", "")
                  .replace("www.", "")
                  .replace("/", "")}
              </div>
              <Markdown
                className={cn(
                  "prose max-w-full text-pretty font-sans text-muted-foreground dark:prose-invert text-xs sm:text-sm leading-relaxed"
                )}
              >
                {description}
              </Markdown>
            </div>
          </CardHeader>
          <CardContent className="mt-auto flex flex-col p-3.5 pt-0 sm:p-4 sm:pt-0">
            {tags && tags.length > 0 && (
              <div className="mt-1 flex flex-wrap gap-1">
                {tags?.map((tag) => (
                  <Badge
                    className="px-1.5 py-0.5 text-[10px] font-mono"
                    variant="secondary"
                    key={tag}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
          <CardFooter className="p-3.5 pt-0 sm:p-4 sm:pt-0 pb-3.5 sm:pb-4">
            {links && links.length > 0 && (
              <div className="flex flex-row flex-wrap items-start gap-1.5">
                {links?.map((link, idx) => (
                  <Link
                    href={link?.href}
                    key={idx}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Badge
                      key={idx}
                      className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] cursor-pointer hover:bg-primary/10 transition-colors"
                      variant="secondary"
                    >
                      {link.icon}
                      {link.type}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}
          </CardFooter>
        </div>
      </Card>
    </motion.div>
  );
}
