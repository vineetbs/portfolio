export function BulletListItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <span className="text-primary mt-0.5 shrink-0">&#8227;</span>
      <span className="leading-relaxed">{children}</span>
    </li>
  );
}
