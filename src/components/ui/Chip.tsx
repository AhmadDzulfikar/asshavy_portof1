import type { ReactNode } from "react";

export function Chip({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "gold" }) {
  const colors =
    tone === "gold" ? "border-gold/35 bg-gold/10 text-gold" : "border-line bg-surface-raised text-sand";
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-note ${colors}`}>{children}</span>
  );
}

export function ChipList({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="flex">
          <Chip>{item}</Chip>
        </li>
      ))}
    </ul>
  );
}
