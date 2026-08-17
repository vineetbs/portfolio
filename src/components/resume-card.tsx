"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

interface ResumeCardProps {
  logoUrl: string;
  altText: string;
  title: string;
  subtitle?: string;
  href?: string;
  badges?: readonly string[];
  period: string;
  description?: string;
  highlights?: readonly string[];
}
export const ResumeCard = ({
  logoUrl,
  altText,
  title,
  subtitle,
  href,
  badges,
  period,
  description,
  highlights,
}: ResumeCardProps) => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const expandable = Boolean(highlights?.length || description);
  const isClickable = Boolean(href || expandable);

  const cardContent = (
    <Card className={cn("glass flex transition-all duration-300 p-3 sm:p-4", isClickable && "cursor-pointer")}>
      <div className="flex-none">
        <Avatar className="border size-10 sm:size-12 m-auto bg-muted-background dark:bg-foreground">
          <AvatarImage
            src={logoUrl}
            alt={altText}
            className="object-contain"
          />
          <AvatarFallback className="text-xs sm:text-sm font-semibold">{altText[0]}</AvatarFallback>
        </Avatar>
      </div>
      <div className="flex-grow ml-3 sm:ml-4 min-w-0 flex flex-col group">
        <CardHeader className="p-0">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h3 className="inline-flex items-center gap-1.5 font-semibold text-xs sm:text-sm flex-wrap">
              <span className="truncate">{title}</span>
              {badges && (
                <span className="inline-flex gap-x-1">
                  {badges.map((badge, index) => (
                    <Badge
                      variant="secondary"
                      className="align-middle text-[10px] px-1.5 py-0"
                      key={index}
                    >
                      {badge}
                    </Badge>
                  ))}
                </span>
              )}
              {expandable && (
                <ChevronRightIcon
                  className={cn(
                    "size-3.5 sm:size-4 shrink-0 transition-transform duration-300 ease-out",
                    isExpanded ? "rotate-90 text-primary" : "rotate-0 text-muted-foreground group-hover:translate-x-0.5"
                  )}
                />
              )}
            </h3>
            <div className="text-[11px] sm:text-xs tabular-nums font-mono text-muted-foreground sm:text-right shrink-0">
              {period}
            </div>
          </div>
          {subtitle && (
            <div className="font-sans text-xs text-muted-foreground mt-0.5">
              {subtitle}
            </div>
          )}
        </CardHeader>
        {expandable && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: isExpanded ? 1 : 0,
              height: isExpanded ? "auto" : 0,
            }}
            transition={{
              duration: 0.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-2.5 text-xs sm:text-sm text-muted-foreground overflow-hidden"
          >
            {highlights?.length ? (
              <ul className="space-y-2">
                {highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2">
                    <span className="text-primary mt-0.5 shrink-0">&#8227;</span>
                    <span className="leading-relaxed">{highlight}</span>
                  </li>
                ))}
              </ul>
            ) : (
              description
            )}
          </motion.div>
        )}
      </div>
    </Card>
  );

  if (href) {
    return (
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        {cardContent}
      </Link>
    );
  }

  if (expandable) {
    return (
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsExpanded(!isExpanded);
          }
        }}
        className="block select-none"
      >
        {cardContent}
      </div>
    );
  }

  return <div className="block">{cardContent}</div>;
};
