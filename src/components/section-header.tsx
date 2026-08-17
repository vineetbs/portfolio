import TextScramble from "@/components/text-scramble";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
  className?: string;
  titleClassName?: string;
}

export default function SectionHeader({
  number,
  title,
  subtitle,
  className,
  titleClassName,
}: SectionHeaderProps) {
  return (
    <div className={cn("space-y-1", className)}>
      <h2
        className={cn(
          "text-xl font-bold flex items-baseline gap-2",
          titleClassName
        )}
      >
        <span className="font-mono text-sm text-primary tabular-nums">
          {number}.
        </span>
        <TextScramble text={title} as="span" className="inline" />
      </h2>
      {subtitle && (
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}
