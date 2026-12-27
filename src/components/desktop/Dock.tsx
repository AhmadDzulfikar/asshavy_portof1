"use client";

import type { ReactNode } from "react";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { contact } from "@/content/profile";
import { isMobileViewport } from "@/lib/hooks";
import { useWindows } from "@/store/windows";
import { appList } from "./apps";

const itemClass =
  "dock-item group relative flex h-14 w-12 items-center justify-center rounded-xl md:h-[62px] md:w-[56px] md:items-start";

function Tile({ gradient, children }: { gradient: string; children: ReactNode }) {
  return (
    <span
      className={`dock-tile flex size-11 items-center justify-center rounded-xl bg-linear-to-b text-cream shadow-lg shadow-black/40 inset-ring inset-ring-cream/15 md:size-[52px] md:rounded-[14px] ${gradient}`}
    >
      {children}
    </span>
  );
}

function Label({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-full left-1/2 mb-4 -translate-x-1/2 rounded-md border border-line bg-ink px-2.5 py-1 text-note whitespace-nowrap text-cream opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 max-md:hidden"
    >
      {children}
    </span>
  );
}

export function Dock() {
  const windows = useWindows((state) => state.windows);
  const open = useWindows((state) => state.open);

  return (
    <nav
      aria-label="Dock"
      className="shell-dock fixed inset-x-0 bottom-0 z-50 flex h-(--mobile-dock) items-center justify-around border-t border-line bg-ink/85 px-2 md:right-auto md:bottom-3 md:left-1/2 md:h-auto md:-translate-x-1/2 md:justify-start md:gap-2.5 md:rounded-[22px] md:border md:bg-ink/55 md:px-3 md:pt-2.5 md:pb-1 md:backdrop-blur-md"
    >
      {appList.map(({ id, title, icon: Icon, tile, preload }) => {
        const { status } = windows[id];
        const state = status === "open" ? ", open" : status === "minimized" ? ", minimized" : "";
        return (
          <button
            key={id}
            type="button"
            data-dock-icon={id}
            aria-label={`${title}${state}`}
            onPointerEnter={preload}
            onFocus={preload}
            onClick={() => open(id, { exclusive: isMobileViewport() })}
            className={itemClass}
          >
            <Tile gradient={tile}>
              <Icon className="size-5 md:size-6" strokeWidth={1.75} aria-hidden="true" />
            </Tile>
            <Label>{title}</Label>
            {status !== "closed" && (
              <span className="absolute bottom-0 left-1/2 size-[5px] -translate-x-1/2 rounded-full bg-gold" aria-hidden="true" />
            )}
          </button>
        );
      })}
      <span className="h-8 w-px bg-cream/20 md:mb-2.5 md:h-10" aria-hidden="true" />
      <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn, opens in a new tab" className={itemClass}>
        <Tile gradient="from-[#6b4130] to-[#33190f]">
          <LinkedInIcon className="size-5 md:size-6" />
        </Tile>
        <Label>LinkedIn</Label>
      </a>
    </nav>
  );
}
