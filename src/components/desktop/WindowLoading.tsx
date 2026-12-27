import { MapleLeaf } from "@/components/ui/MapleLeaf";

/** Shown for the short moment while window code is loading. */
export function WindowLoading() {
  return (
    <div className="flex h-64 items-center justify-center" role="status">
      <MapleLeaf className="size-8 animate-pulse text-sand/40" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
