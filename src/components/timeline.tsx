export function Timeline({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative ml-4 sm:ml-5 border-l-2 border-primary/20 pl-4 sm:pl-6 space-y-6">
      {children}
    </div>
  );
}

export function TimelineItem({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <div className="absolute -left-[23px] sm:-left-[33px] top-1 size-3 sm:size-4 rounded-full border-2 border-primary bg-background" />
      {children}
    </div>
  );
}
