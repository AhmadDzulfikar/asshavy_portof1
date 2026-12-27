import { mapleLeafPath, mapleStemPath } from "./mapleLeafPath";

type MapleLeafProps = {
  className?: string;
  /** "solid" for the brand mark, "outline" for placeholders. */
  variant?: "solid" | "outline";
};

export function MapleLeaf({ className, variant = "solid" }: MapleLeafProps) {
  const solid = variant === "solid";
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <path
        d={mapleLeafPath}
        fill={solid ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={solid ? 2 : 0.9}
        strokeLinejoin="round"
      />
      <path d={mapleStemPath} fill="none" stroke="currentColor" strokeWidth={solid ? 4 : 0.9} strokeLinecap="round" />
    </svg>
  );
}
